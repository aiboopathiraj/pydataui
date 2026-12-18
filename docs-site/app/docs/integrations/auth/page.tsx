import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Auth & security',
  description:
    'Authentication, RBAC and scoped API keys in PyDataUI: AuthManager, LoginPage, @require_role, pdu_live_ API keys, OAuth and CSRF.',
};

const toc = [
  { id: 'complete-example', title: 'Complete example' },
  { id: 'setup', title: '1. Set up users & routes' },
  { id: 'login-ui', title: '2. Ready-made UI components' },
  { id: 'protecting-pages', title: '3. Protect pages & endpoints' },
  { id: 'api-keys', title: '4. API keys for pipelines' },
  { id: 'oauth', title: 'OAuth & OIDC' },
  { id: 'csrf', title: 'CSRF for API clients' },
  { id: 'endpoints', title: 'Auth endpoints' },
  { id: 'production', title: 'Security checklist' },
];

export default function AuthPage() {
  return (
    <DocsShell href="/docs/integrations/auth" toc={toc}>
      <P>
        PyDataUI ships built-in auth for data portals and pipelines: JWT sessions, role-based access and scoped{' '}
        <IC>pdu_live_…</IC> API keys — using stdlib <IC>hashlib.pbkdf2_hmac</IC> for passwords and PyJWT for tokens.
        There is no extra auth service to run, and pages are protected by default once auth is configured.
      </P>

      <H2 id="complete-example">Complete example</H2>
      <P>
        A single file with two users, a login page, a protected dashboard and an admin-only route. Anonymous browsers
        hitting <IC>/</IC> are redirected to <IC>/login</IC> before the dashboard function ever runs.
      </P>
      <CodeFile path="examples/docs/auth_quickstart.py" />
      <P>
        Run it with <IC>python examples/docs/auth_quickstart.py</IC> and sign in as <IC>jane</IC> /{' '}
        <IC>JanePassword456!</IC> or <IC>admin</IC> / <IC>SuperSecurePassword123!</IC>.
      </P>

      <H2 id="setup">1. Set up users &amp; routes</H2>
      <P>
        <IC>AuthManager</IC> holds users, tokens, API keys and login throttling. Pass a long random secret — the
        default placeholder is rejected with a <IC>ValueError</IC>, and in production you should generate one with{' '}
        <IC>secrets.token_urlsafe(48)</IC>. Then mount the REST surface with <IC>app.setup_auth(auth)</IC>:
      </P>
      <CodeBlock
        filename="auth_setup.py"
        code={`import secrets
from pydataui import App
from pydataui.auth import AuthManager, Role

app = App(title="Corporate Analytics")

auth = AuthManager(
    secret_key=secrets.token_urlsafe(48),      # 32+ chars required
    token_expire_hours=24,
)

# get_or_create_user is idempotent — safe to call on every boot.
auth.get_or_create_user(
    "admin", "SuperSecurePassword123!",
    email="admin@company.com", roles=[Role.ADMIN],
)
auth.get_or_create_user(
    "jane", "JanePassword456!",
    email="jane@company.com", roles=[Role.DATA_ANALYST],
)

app.setup_auth(auth)   # mounts /api/auth/* endpoints and enables page guards`}
      />
      <P>
        <IC>setup_auth</IC> mounts the login, profile, logout, registration and API-key endpoints, and turns on default
        page protection: any <IC>@app.page(...)</IC> or <IC>@pdu.page(...)</IC> registered without{' '}
        <IC>public=True</IC> now requires a signed-in user.
      </P>

      <H2 id="login-ui">2. Ready-made UI components</H2>
      <P>
        Auth ships with prebuilt components so you do not hand-roll a login form, user menu or key manager:
      </P>
      <Table
        head={['Component', 'Purpose']}
        rows={[
          [<IC key="a">LoginPage(title=..., subtitle=..., redirect_to=...)</IC>, 'Sign-in page with username/password, OAuth buttons and error states'],
          [<IC key="b">UserMenu(current_user.get())</IC>, 'Avatar dropdown with the signed-in user and logout'],
          [<IC key="c">APIKeyManager(keys=...)</IC>, 'Create, list and revoke scoped API keys'],
          [<IC key="d">AuthGuard(*children, redirect_to=&quot;/login&quot;)</IC>, 'Renders a fallback or redirects when the user is not authenticated'],
        ]}
      />
      <CodeBlock
        filename="login_ui.py"
        code={`from pydataui import App, Container, Heading, Text
from pydataui.auth import LoginPage, UserMenu, current_user

app = App(title="Corporate Analytics")
auth = AuthManager(secret_key=secrets.token_urlsafe(48))
app.setup_auth(auth)

@app.page("/login")
def login_view():
    return LoginPage(
        title="Corporate Analytics",
        subtitle="Sign in with your team credentials",
        redirect_to="/",
    )

@app.page("/")
def dashboard():
    # Protected by default: the auth guard runs before this function.
    return Container(
        Heading("Confidential revenue dashboard", level=1),
        Text("Signed-in users only."),
        UserMenu(current_user.get()),
    )`}
      />
      <Callout kind="info" title="Register /login first">
        <p>
          When auth is configured, unauthenticated HTML requests are redirected to <IC>/login?next=…</IC>. Make sure a
          page is registered at <IC>/login</IC> (the auth layer always allows it) — otherwise users land on a 404 after
          the redirect.
        </p>
      </Callout>

      <H2 id="protecting-pages">3. Protect pages &amp; endpoints</H2>
      <P>
        Default protection covers whole pages. For finer control use role decorators, procedural guards, or API-key
        protection on raw FastAPI routes:
      </P>
      <CodeBlock
        filename="guards.py"
        code={`from pydataui.auth import require_auth, require_role, require_api_key

# Declarative page: stack decorators under @app.page / @pdu.page.
@app.page("/admin/keys", roles=("admin",))
@require_role("admin", redirect_to="/login")
def key_admin():
    return Container(Heading("Admin · API keys", level=1))

# Declarative role tuple directly on the route decorator:
@app.page("/reports", roles=("admin", "data_analyst"))
def reports():
    return Container(Heading("Reports", level=1))

# Procedural page: call the guard at the top of the function.
@pdu.page("/billing")
def billing():
    if not pdu.require_auth(roles=["admin"], redirect_to="/login"):
        return
    pdu.title("Billing")

# Raw FastAPI route protected by a scoped pdu_live_ API key:
@api.get("/api/v1/metrics")
@require_api_key(scopes=["read"])
def metrics(request):
    return {"rows": 128}`}
      />
      <ul>
        <li>
          <IC>@require_auth(redirect_to=&quot;/login&quot;)</IC> — any signed-in user.
        </li>
        <li>
          <IC>@require_role(&quot;admin&quot;, &quot;data_engineer&quot;)</IC> — at least one of the listed roles.
        </li>
        <li>
          <IC>@require_api_key(scopes=[&quot;read&quot;])</IC> — requires <IC>Authorization: Bearer pdu_live_…</IC>{' '}
          with the listed scopes.
        </li>
        <li>
          <IC>roles=()</IC> on <IC>@app.page</IC> / <IC>@pdu.page</IC> — restrict a page to a role set at the routing
          level.
        </li>
      </ul>
      <P>
        How do pages know who is signed in? <IC>current_user.get()</IC> returns the active <IC>User</IC> (or{' '}
        <IC>None</IC> on public pages), and the bundled <IC>LoginState</IC> mirrors the session in reactive state.
      </P>

      <H2 id="api-keys">4. API keys for pipelines</H2>
      <P>
        Machine callers — ETL jobs, cron scripts, notebooks — should not log in with passwords. Issue scoped{' '}
        <IC>pdu_live_…</IC> keys instead. The raw key is shown only once at creation; PyDataUI stores a SHA-256 digest
        and verifies it on each request.
      </P>
      <CodeBlock
        filename="api_keys.py"
        code={`# Issue a key programmatically — raw token is returned only here.
key = auth.create_api_key("continuous-training", jane.id, scopes=["read", "write"], expires_days=90)
raw_token = key.key        # "pdu_live_…" — store it in your secret manager

# Or let users manage keys in the UI:
@app.page("/settings/keys")
def keys_page():
    user = current_user.get()
    keys = auth.list_api_keys(user.id) if user else []
    return Container(Heading("API keys", level=1), APIKeyManager(keys=keys))`}
      />
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# Pipelines authenticate with a Bearer API key
curl localhost:8000/api/v1/metrics \\
  -H "Authorization: Bearer pdu_live_..."`}
      />
      <Table
        head={['Scope', 'Allows']}
        rows={[
          [<IC key="a">read</IC>, 'GET endpoints guarded by @require_api_key(scopes=["read"])'],
          [<IC key="b">write</IC>, 'Mutating endpoints; a read-only key gets 403 "Insufficient scopes"'],
          [<IC key="c">expires_days</IC>, '1–3650 days; expired keys fail verification automatically'],
          [<IC key="d">revoke</IC>, <span key="e">From <IC>APIKeyManager</IC> or the <IC>/api/auth/keys</IC> endpoints — revoke as soon as a job dies</span>],
        ]}
      />

      <H2 id="oauth">OAuth &amp; OIDC</H2>
      <P>
        <IC>GitHubOAuth</IC>, <IC>GoogleOAuth</IC> and <IC>OIDCProvider</IC> (Auth0, Okta, Keycloak, any OIDC issuer)
        plug into the same session system. Register providers with <IC>app.enable_oauth(...)</IC> — the bundled{' '}
        <IC>LoginPage</IC> then shows the right &quot;Continue with GitHub / Google&quot; buttons automatically:
      </P>
      <CodeBlock
        filename="oauth.py"
        code={`from pydataui import App
from pydataui.auth import GitHubOAuth, GoogleOAuth, OIDCProvider, LoginPage

app = App(title="Data Portal", session_secret="replace-with-a-long-random-secret")

app.enable_oauth(
    GitHubOAuth(client_id="...", client_secret="..."),
    GoogleOAuth(client_id="...", client_secret="..."),
    OIDCProvider("okta", client_id="...", client_secret="...", issuer="https://idp.example.com"),
)

@app.page("/login")
def login():
    return LoginPage()`}
      />
      <Callout kind="warn" title="Session secret">
        <p>
          Declarative apps also need a strong <IC>session_secret</IC> (64+ random characters) in production. In the{' '}
          <IC>enable_oauth</IC> path the auth routes live under <IC>/_pdu/auth/oauth/&lt;provider&gt;</IC>.
        </p>
      </Callout>

      <H2 id="csrf">CSRF for API clients</H2>
      <P>
        State-changing requests (POST / PUT / PATCH / DELETE) from a browser session are CSRF-protected. PyDataUI&apos;s
        own UI sends the token automatically via the <IC>X-CSRF-Token</IC> header (also exposed in the{' '}
        <IC>pdu-csrf-token</IC> meta tag). Requests carrying an explicit <IC>Authorization: Bearer …</IC> header are
        exempt because they do not rely on ambient cookies. For anything else, fetch a token bound to your session
        cookie first:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# Fetch a CSRF token + session cookie in one request
curl -s -c cookies.txt localhost:8000/_pdu/csrf
# → {"csrf_token":"..."}

# Send it back on mutations with the same cookie jar
curl -s -b cookies.txt -X POST localhost:8000/api/CounterState/increment \\
  -H "X-CSRF-Token: <token from above>"
# → {"count":1}

# Missing or wrong token:
# 403 {"error":"CSRF validation failed"}`}
      />
      <Callout kind="info" title="Why it is safe by default">
        <p>
          Cookie-authenticated mutations without a matching <IC>X-CSRF-Token</IC> are rejected with 403. If your own
          HTML form posts to a framework endpoint, include the token as a hidden <IC>csrf_token</IC> field or the{' '}
          <IC>X-CSRF-Token</IC> header. <IC>pdu.form()</IC> forms handle this for you.
        </p>
      </Callout>

      <H2 id="endpoints">Auth endpoints</H2>
      <Table
        head={['Endpoint', 'Method', 'Purpose']}
        rows={[
          [<IC key="a">/api/auth/login</IC>, 'POST', <span key="b">JSON <IC>&#123;username, password&#125;</IC> → <IC>&#123;token&#125;</IC> (JWT)</span>],
          [<IC key="c">/api/auth/me</IC>, 'GET', <span key="d"><IC>Authorization: Bearer &lt;jwt&gt;</IC> → <IC>&#123;user&#125;</IC></span>],
          [<IC key="e">/api/auth/logout</IC>, 'POST', 'Invalidate the current session token'],
          [<IC key="f">/api/auth/register</IC>, 'POST', 'Self-registration when allowed by setup_auth(allow_registration=True)'],
          [<IC key="g">/api/auth/keys</IC>, 'GET / POST / DELETE', 'List, create and revoke scoped API keys for the signed-in user'],
          [<IC key="h">/_pdu/csrf</IC>, 'GET', 'Issue a CSRF token and bind it to the session cookie'],
        ]}
      />
      <P>Tested end to end with curl:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# 1) Login → JWT
curl -s -X POST localhost:8000/api/auth/login \\
  -H 'Content-Type: application/json' \\
  -d '{"username":"jane","password":"JanePassword456!"}'

# 2) Call the API with the JWT
curl -s localhost:8000/api/auth/me -H "Authorization: Bearer <jwt>"

# 3) Or with a pipeline API key
curl -s localhost:8000/api/auth/me -H "Authorization: Bearer pdu_live_..."`}
      />

      <H2 id="production">Security checklist</H2>
      <ol>
        <li>
          <strong>Long random secret</strong> — <IC>AuthManager(secret_key=secrets.token_urlsafe(48))</IC>; never
          commit the real value or ship the example strings.
        </li>
        <li>
          <strong>Protect by default</strong> — keep <IC>public=False</IC> on pages unless they are intentionally
          public; add <IC>roles=</IC> or <IC>@require_role</IC> for sensitive screens.
        </li>
        <li>
          <strong>Scope and expire API keys</strong> — prefer <IC>read</IC> unless writes are required; set{' '}
          <IC>expires_days</IC>; revoke dead keys.
        </li>
        <li>
          <strong>Short token lifetime</strong> — tune <IC>token_expire_hours</IC> to your team&apos;s workflow; login
          throttling (5 attempts, 15-minute lockout) is on by default.
        </li>
        <li>
          <strong>TLS and proxies</strong> — terminate HTTPS at your reverse proxy and run with <IC>--proxy-headers</IC>;
          keep <IC>PYDATAUI_DEBUG=false</IC> in production.
        </li>
      </ol>
      <P>
        Multi-worker deployments, storage configuration and Docker templates are on the{' '}
        <Link href="/docs/deployment">Deployment</Link> page.
      </P>

      <InfoCards
        items={[
          { title: 'Auto-REST from State', body: <Link href="/docs/core/state#state-classes">State actions become <code>/api/&#123;StateName&#125;</code> endpoints →</Link> },
          { title: 'Share the process with FastAPI', body: <Link href="/docs/integrations/fastapi">Use Depends() and middleware alongside the UI →</Link> },
          { title: 'Production defaults', body: <Link href="/docs/deployment#security">Security defaults and storage →</Link> },
          { title: 'Complete auth example', body: <span><IC>examples/docs/auth_quickstart.py</IC> · <IC>examples/ml_portal_app.py</IC></span> },
        ]}
      />
    </DocsShell>
  );
}
