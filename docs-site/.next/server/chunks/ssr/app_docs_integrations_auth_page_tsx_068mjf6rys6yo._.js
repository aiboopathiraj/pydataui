module.exports=[56683,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(46424),j=a.i(42630),k=b([h,i]);[h,i]=k.then?(await k)():k;let l=[{id:"complete-example",title:"Complete example"},{id:"setup",title:"1. Set up users & routes"},{id:"login-ui",title:"2. Ready-made UI components"},{id:"protecting-pages",title:"3. Protect pages & endpoints"},{id:"api-keys",title:"4. API keys for pipelines"},{id:"oauth",title:"OAuth & OIDC"},{id:"csrf",title:"CSRF for API clients"},{id:"endpoints",title:"Auth endpoints"},{id:"production",title:"Security checklist"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/integrations/auth",toc:l,children:[(0,d.jsxs)(j.P,{children:["PyDataUI ships built-in auth for data portals and pipelines: JWT sessions, role-based access and scoped"," ",(0,d.jsx)(j.e,{children:"pdu_live_…"})," API keys — using stdlib ",(0,d.jsx)(j.e,{children:"hashlib.pbkdf2_hmac"})," for passwords and PyJWT for tokens. There is no extra auth service to run, and pages are protected by default once auth is configured."]}),(0,d.jsx)(j.Q,{id:"complete-example",children:"Complete example"}),(0,d.jsxs)(j.P,{children:["A single file with two users, a login page, a protected dashboard and an admin-only route. Anonymous browsers hitting ",(0,d.jsx)(j.e,{children:"/"})," are redirected to ",(0,d.jsx)(j.e,{children:"/login"})," before the dashboard function ever runs."]}),(0,d.jsx)(i.f,{path:"examples/docs/auth_quickstart.py"}),(0,d.jsxs)(j.P,{children:["Run it with ",(0,d.jsx)(j.e,{children:"python examples/docs/auth_quickstart.py"})," and sign in as ",(0,d.jsx)(j.e,{children:"jane"})," /"," ",(0,d.jsx)(j.e,{children:"JanePassword456!"})," or ",(0,d.jsx)(j.e,{children:"admin"})," / ",(0,d.jsx)(j.e,{children:"SuperSecurePassword123!"}),"."]}),(0,d.jsx)(j.Q,{id:"setup",children:"1. Set up users & routes"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"AuthManager"})," holds users, tokens, API keys and login throttling. Pass a long random secret — the default placeholder is rejected with a ",(0,d.jsx)(j.e,{children:"ValueError"}),", and in production you should generate one with"," ",(0,d.jsx)(j.e,{children:"secrets.token_urlsafe(48)"}),". Then mount the REST surface with ",(0,d.jsx)(j.e,{children:"app.setup_auth(auth)"}),":"]}),(0,d.jsx)(h.f,{filename:"auth_setup.py",code:`import secrets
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

app.setup_auth(auth)   # mounts /api/auth/* endpoints and enables page guards`}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"setup_auth"})," mounts the login, profile, logout, registration and API-key endpoints, and turns on default page protection: any ",(0,d.jsx)(j.e,{children:"@app.page(...)"})," or ",(0,d.jsx)(j.e,{children:"@pdu.page(...)"})," registered without"," ",(0,d.jsx)(j.e,{children:"public=True"})," now requires a signed-in user."]}),(0,d.jsx)(j.Q,{id:"login-ui",children:"2. Ready-made UI components"}),(0,d.jsx)(j.P,{children:"Auth ships with prebuilt components so you do not hand-roll a login form, user menu or key manager:"}),(0,d.jsx)(j.s,{head:["Component","Purpose"],rows:[[(0,d.jsx)(j.e,{children:"LoginPage(title=..., subtitle=..., redirect_to=...)"},"a"),"Sign-in page with username/password, OAuth buttons and error states"],[(0,d.jsx)(j.e,{children:"UserMenu(current_user.get())"},"b"),"Avatar dropdown with the signed-in user and logout"],[(0,d.jsx)(j.e,{children:"APIKeyManager(keys=...)"},"c"),"Create, list and revoke scoped API keys"],[(0,d.jsx)(j.e,{children:'AuthGuard(*children, redirect_to="/login")'},"d"),"Renders a fallback or redirects when the user is not authenticated"]]}),(0,d.jsx)(h.f,{filename:"login_ui.py",code:`from pydataui import App, Container, Heading, Text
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
    )`}),(0,d.jsx)(g.f,{kind:"info",title:"Register /login first",children:(0,d.jsxs)("p",{children:["When auth is configured, unauthenticated HTML requests are redirected to ",(0,d.jsx)(j.e,{children:"/login?next=…"}),". Make sure a page is registered at ",(0,d.jsx)(j.e,{children:"/login"})," (the auth layer always allows it) — otherwise users land on a 404 after the redirect."]})}),(0,d.jsx)(j.Q,{id:"protecting-pages",children:"3. Protect pages & endpoints"}),(0,d.jsx)(j.P,{children:"Default protection covers whole pages. For finer control use role decorators, procedural guards, or API-key protection on raw FastAPI routes:"}),(0,d.jsx)(h.f,{filename:"guards.py",code:`from pydataui.auth import require_auth, require_role, require_api_key

# Declarative page: stack decorators under @app.page / @pdu.page.
@app.page("/admin/keys", roles=("admin",))
@require_role("admin", redirect_to="/login")
def key_admin():
    return Container(Heading("Admin \xb7 API keys", level=1))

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
    return {"rows": 128}`}),(0,d.jsxs)("ul",{children:[(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:'@require_auth(redirect_to="/login")'})," — any signed-in user."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:'@require_role("admin", "data_engineer")'})," — at least one of the listed roles."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:'@require_api_key(scopes=["read"])'})," — requires ",(0,d.jsx)(j.e,{children:"Authorization: Bearer pdu_live_…"})," ","with the listed scopes."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:"roles=()"})," on ",(0,d.jsx)(j.e,{children:"@app.page"})," / ",(0,d.jsx)(j.e,{children:"@pdu.page"})," — restrict a page to a role set at the routing level."]})]}),(0,d.jsxs)(j.P,{children:["How do pages know who is signed in? ",(0,d.jsx)(j.e,{children:"current_user.get()"})," returns the active ",(0,d.jsx)(j.e,{children:"User"})," (or"," ",(0,d.jsx)(j.e,{children:"None"})," on public pages), and the bundled ",(0,d.jsx)(j.e,{children:"LoginState"})," mirrors the session in reactive state."]}),(0,d.jsx)(j.Q,{id:"api-keys",children:"4. API keys for pipelines"}),(0,d.jsxs)(j.P,{children:["Machine callers — ETL jobs, cron scripts, notebooks — should not log in with passwords. Issue scoped"," ",(0,d.jsx)(j.e,{children:"pdu_live_…"})," keys instead. The raw key is shown only once at creation; PyDataUI stores a SHA-256 digest and verifies it on each request."]}),(0,d.jsx)(h.f,{filename:"api_keys.py",code:`# Issue a key programmatically — raw token is returned only here.
key = auth.create_api_key("continuous-training", jane.id, scopes=["read", "write"], expires_days=90)
raw_token = key.key        # "pdu_live_…" — store it in your secret manager

# Or let users manage keys in the UI:
@app.page("/settings/keys")
def keys_page():
    user = current_user.get()
    keys = auth.list_api_keys(user.id) if user else []
    return Container(Heading("API keys", level=1), APIKeyManager(keys=keys))`}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:`# Pipelines authenticate with a Bearer API key
curl localhost:8000/api/v1/metrics \\
  -H "Authorization: Bearer pdu_live_..."`}),(0,d.jsx)(j.s,{head:["Scope","Allows"],rows:[[(0,d.jsx)(j.e,{children:"read"},"a"),'GET endpoints guarded by @require_api_key(scopes=["read"])'],[(0,d.jsx)(j.e,{children:"write"},"b"),'Mutating endpoints; a read-only key gets 403 "Insufficient scopes"'],[(0,d.jsx)(j.e,{children:"expires_days"},"c"),"1–3650 days; expired keys fail verification automatically"],[(0,d.jsx)(j.e,{children:"revoke"},"d"),(0,d.jsxs)("span",{children:["From ",(0,d.jsx)(j.e,{children:"APIKeyManager"})," or the ",(0,d.jsx)(j.e,{children:"/api/auth/keys"})," endpoints — revoke as soon as a job dies"]},"e")]]}),(0,d.jsx)(j.Q,{id:"oauth",children:"OAuth & OIDC"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"GitHubOAuth"}),", ",(0,d.jsx)(j.e,{children:"GoogleOAuth"})," and ",(0,d.jsx)(j.e,{children:"OIDCProvider"})," (Auth0, Okta, Keycloak, any OIDC issuer) plug into the same session system. Register providers with ",(0,d.jsx)(j.e,{children:"app.enable_oauth(...)"})," — the bundled"," ",(0,d.jsx)(j.e,{children:"LoginPage"}),' then shows the right "Continue with GitHub / Google" buttons automatically:']}),(0,d.jsx)(h.f,{filename:"oauth.py",code:`from pydataui import App
from pydataui.auth import GitHubOAuth, GoogleOAuth, OIDCProvider, LoginPage

app = App(title="Data Portal", session_secret="replace-with-a-long-random-secret")

app.enable_oauth(
    GitHubOAuth(client_id="...", client_secret="..."),
    GoogleOAuth(client_id="...", client_secret="..."),
    OIDCProvider("okta", client_id="...", client_secret="...", issuer="https://idp.example.com"),
)

@app.page("/login")
def login():
    return LoginPage()`}),(0,d.jsx)(g.f,{kind:"warn",title:"Session secret",children:(0,d.jsxs)("p",{children:["Declarative apps also need a strong ",(0,d.jsx)(j.e,{children:"session_secret"})," (64+ random characters) in production. In the"," ",(0,d.jsx)(j.e,{children:"enable_oauth"})," path the auth routes live under ",(0,d.jsx)(j.e,{children:"/_pdu/auth/oauth/<provider>"}),"."]})}),(0,d.jsx)(j.Q,{id:"csrf",children:"CSRF for API clients"}),(0,d.jsxs)(j.P,{children:["State-changing requests (POST / PUT / PATCH / DELETE) from a browser session are CSRF-protected. PyDataUI's own UI sends the token automatically via the ",(0,d.jsx)(j.e,{children:"X-CSRF-Token"})," header (also exposed in the"," ",(0,d.jsx)(j.e,{children:"pdu-csrf-token"})," meta tag). Requests carrying an explicit ",(0,d.jsx)(j.e,{children:"Authorization: Bearer …"})," header are exempt because they do not rely on ambient cookies. For anything else, fetch a token bound to your session cookie first:"]}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:`# Fetch a CSRF token + session cookie in one request
curl -s -c cookies.txt localhost:8000/_pdu/csrf
# → {"csrf_token":"..."}

# Send it back on mutations with the same cookie jar
curl -s -b cookies.txt -X POST localhost:8000/api/CounterState/increment \\
  -H "X-CSRF-Token: <token from above>"
# → {"count":1}

# Missing or wrong token:
# 403 {"error":"CSRF validation failed"}`}),(0,d.jsx)(g.f,{kind:"info",title:"Why it is safe by default",children:(0,d.jsxs)("p",{children:["Cookie-authenticated mutations without a matching ",(0,d.jsx)(j.e,{children:"X-CSRF-Token"})," are rejected with 403. If your own HTML form posts to a framework endpoint, include the token as a hidden ",(0,d.jsx)(j.e,{children:"csrf_token"})," field or the"," ",(0,d.jsx)(j.e,{children:"X-CSRF-Token"})," header. ",(0,d.jsx)(j.e,{children:"pdu.form()"})," forms handle this for you."]})}),(0,d.jsx)(j.Q,{id:"endpoints",children:"Auth endpoints"}),(0,d.jsx)(j.s,{head:["Endpoint","Method","Purpose"],rows:[[(0,d.jsx)(j.e,{children:"/api/auth/login"},"a"),"POST",(0,d.jsxs)("span",{children:["JSON ",(0,d.jsx)(j.e,{children:"{username, password}"})," → ",(0,d.jsx)(j.e,{children:"{token}"})," (JWT)"]},"b")],[(0,d.jsx)(j.e,{children:"/api/auth/me"},"c"),"GET",(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:"Authorization: Bearer <jwt>"})," → ",(0,d.jsx)(j.e,{children:"{user}"})]},"d")],[(0,d.jsx)(j.e,{children:"/api/auth/logout"},"e"),"POST","Invalidate the current session token"],[(0,d.jsx)(j.e,{children:"/api/auth/register"},"f"),"POST","Self-registration when allowed by setup_auth(allow_registration=True)"],[(0,d.jsx)(j.e,{children:"/api/auth/keys"},"g"),"GET / POST / DELETE","List, create and revoke scoped API keys for the signed-in user"],[(0,d.jsx)(j.e,{children:"/_pdu/csrf"},"h"),"GET","Issue a CSRF token and bind it to the session cookie"]]}),(0,d.jsx)(j.P,{children:"Tested end to end with curl:"}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:`# 1) Login → JWT
curl -s -X POST localhost:8000/api/auth/login \\
  -H 'Content-Type: application/json' \\
  -d '{"username":"jane","password":"JanePassword456!"}'

# 2) Call the API with the JWT
curl -s localhost:8000/api/auth/me -H "Authorization: Bearer <jwt>"

# 3) Or with a pipeline API key
curl -s localhost:8000/api/auth/me -H "Authorization: Bearer pdu_live_..."`}),(0,d.jsx)(j.Q,{id:"production",children:"Security checklist"}),(0,d.jsxs)("ol",{children:[(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Long random secret"})," — ",(0,d.jsx)(j.e,{children:"AuthManager(secret_key=secrets.token_urlsafe(48))"}),"; never commit the real value or ship the example strings."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Protect by default"})," — keep ",(0,d.jsx)(j.e,{children:"public=False"})," on pages unless they are intentionally public; add ",(0,d.jsx)(j.e,{children:"roles="})," or ",(0,d.jsx)(j.e,{children:"@require_role"})," for sensitive screens."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Scope and expire API keys"})," — prefer ",(0,d.jsx)(j.e,{children:"read"})," unless writes are required; set"," ",(0,d.jsx)(j.e,{children:"expires_days"}),"; revoke dead keys."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Short token lifetime"})," — tune ",(0,d.jsx)(j.e,{children:"token_expire_hours"})," to your team's workflow; login throttling (5 attempts, 15-minute lockout) is on by default."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"TLS and proxies"})," — terminate HTTPS at your reverse proxy and run with ",(0,d.jsx)(j.e,{children:"--proxy-headers"}),"; keep ",(0,d.jsx)(j.e,{children:"PYDATAUI_DEBUG=false"})," in production."]})]}),(0,d.jsxs)(j.P,{children:["Multi-worker deployments, storage configuration and Docker templates are on the"," ",(0,d.jsx)(e.default,{href:"/docs/deployment",children:"Deployment"})," page."]}),(0,d.jsx)(j.K,{items:[{title:"Auto-REST from State",body:(0,d.jsxs)(e.default,{href:"/docs/core/state#state-classes",children:["State actions become ",(0,d.jsx)("code",{children:"/api/{StateName}"})," endpoints →"]})},{title:"Share the process with FastAPI",body:(0,d.jsx)(e.default,{href:"/docs/integrations/fastapi",children:"Use Depends() and middleware alongside the UI →"})},{title:"Production defaults",body:(0,d.jsx)(e.default,{href:"/docs/deployment#security",children:"Security defaults and storage →"})},{title:"Complete auth example",body:(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:"examples/docs/auth_quickstart.py"})," · ",(0,d.jsx)(j.e,{children:"examples/ml_portal_app.py"})]})}]})]})},"metadata",0,{title:"Auth & security",description:"Authentication, RBAC and scoped API keys in PyDataUI: AuthManager, LoginPage, @require_role, pdu_live_ API keys, OAuth and CSRF."}]),c()}catch(a){c(a)}},!1)},70289,function(a){a.n(a.i(56683))}];

//# sourceMappingURL=app_docs_integrations_auth_page_tsx_068mjf6rys6yo._.js.map