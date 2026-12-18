import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Routing & pages',
  description:
    'Multi-page PyDataUI apps: @pdu.page routes, page links, shareable typed URL query state, layouts, redirects and custom 404 pages.',
};

const toc = [
  { id: 'complete-example', title: 'Complete example' },
  { id: 'pages', title: 'Registering pages' },
  { id: 'navigation', title: 'Navigation between pages' },
  { id: 'url-state', title: 'URL state & deep links' },
  { id: 'layouts', title: 'Layouts & titles' },
  { id: 'not-found', title: 'Redirects & 404s' },
  { id: 'declarative', title: 'Declarative pages' },
];

export default function RoutingPage() {
  return (
    <DocsShell href="/docs/core/routing" toc={toc}>
      <P>
        Every page is a plain Python function registered with <IC>@pdu.page(&quot;/path&quot;)</IC> or{' '}
        <IC>@app.page(&quot;/path&quot;)</IC>. Routes are real server-rendered URLs — bookmarkable, shareable, and
        enhanced with layout-preserving navigation links. Query-string filters bind directly to typed Python values with{' '}
        <IC>pdu.query_state</IC>.
      </P>

      <H2 id="complete-example">Complete example</H2>
      <P>
        A two-page sales portal: a home page linking to a reports page whose region and year filters live in the URL, so{' '}
        <IC>/reports?region=EMEA&amp;year=2025</IC> restores the exact view for anyone you share it with.
      </P>
      <CodeFile path="examples/docs/routing_pages.py" />
      <P>
        Run it with <IC>python examples/docs/routing_pages.py</IC>. Open{' '}
        <IC>http://127.0.0.1:8000/reports?region=EMEA&amp;year=2025</IC> and the page renders{' '}
        <IC>Showing EMEA for 2025</IC> with the sidebar controls prefilled to match.
      </P>

      <H2 id="pages">Registering pages</H2>
      <P>
        <IC>@pdu.page(path, title=..., layout=..., public=False, roles=())</IC> registers a GET route that renders the
        function. Inside, use the procedural API as usual. Pages are evaluated per request for that session, so state
        reads and sidebar filters work exactly as on a single-page app.
      </P>
      <CodeBlock
        filename="pages.py"
        code={`import pydataui as pdu

pdu.set_page_config(title="Operations Portal", layout="wide", theme="zinc")

@pdu.page("/")
def home():
    pdu.title("Operations Portal")
    pdu.write("Pick a workspace to continue.")
    pdu.page_link("/jobs", label="Training jobs →", icon="🧪")
    pdu.page_link("/reports", label="Revenue reports →", icon="📊")

@pdu.page("/jobs", title="Training jobs", layout="wide")
def jobs():
    pdu.title("Training jobs")
    pdu.write("Queue and run model training jobs.")

@pdu.page("/reports", title="Revenue reports", layout="wide")
def reports():
    pdu.title("Revenue reports")
    pdu.write("Filterable, shareable report view.")`}
      />
      <Callout kind="info" title="Auth changes the default">
        <p>
          Once authentication is configured with <IC>app.setup_auth(auth)</IC>, pages are protected by default and
          anonymous browsers are redirected to <IC>/login</IC>. Mark genuinely public pages with{' '}
          <IC>public=True</IC>, or the login page itself. See <Link href="/docs/integrations/auth">Auth &amp; security</Link>.
        </p>
      </Callout>

      <H2 id="navigation">Navigation between pages</H2>
      <P>
        <IC>pdu.page_link(page, label=..., icon=...)</IC> renders a styled link that keeps the app shell in place, and{' '}
        <IC>pdu.navigation()</IC> renders a modern sidebar navigation menu. For programmatic navigation inside a handler,
        return <IC>pdu.switch_page(path)</IC> or <IC>pdu.redirect(url)</IC>:
      </P>
      <CodeBlock
        filename="navigation.py"
        code={`# Inline links — exact= controls active matching; prefetch and transitions are on by default
pdu.page_link("/reports", label="Reports", icon="📊", exact=True)
pdu.page_link("/settings/keys", label="API keys", icon="🔑")

# Auto sidebar navigation from every registered page:
pdu.navigation()

# Inside a handler — navigate after saving:
def open_report():
    return pdu.switch_page("/reports")

def go_home():
    return pdu.redirect("/", status_code=303)`}
      />
      <Table
        head={['Call', 'What it does']}
        rows={[
          [<IC key="a">pdu.page_link(page, label=..., icon=...)</IC>, 'Layout-preserving link to another registered page'],
          [<IC key="b">pdu.navigation()</IC>, 'Styled sidebar navigation menu for registered pages'],
          [<IC key="c">pdu.switch_page(path)</IC>, 'Programmatic in-app navigation (returns a Response)'],
          [<IC key="d">pdu.redirect(url, status_code=307)</IC>, 'HTTP redirect that also works for HTMX partial requests'],
        ]}
      />

      <H2 id="url-state">URL state &amp; deep links</H2>
      <P>
        <IC>pdu.query_state(schema_or_defaults, push_url=True)</IC> is the bridge between the URL and Python. Pass a
        dict of defaults — or a Pydantic model — and it:
      </P>
      <ul>
        <li>reads matching query parameters from the request URL,</li>
        <li>coerces values to the types of your defaults (ints, floats, booleans, lists),</li>
        <li>syncs them into <IC>pdu.session_state</IC> so matching widgets pick them up,</li>
        <li>keeps the URL in sync when filters change, giving every view a shareable link.</li>
      </ul>
      <CodeBlock
        filename="url_state.py"
        code={`@pdu.page("/reports")
def reports():
    # Defaults define both the schema and the types.
    filters = pdu.query_state({"region": "Global", "year": 2026, "tags": ["all"], "active": True})

    with pdu.sidebar():
        pdu.selectbox("Region", ["Global", "US-East", "EU-Central", "APAC"], key="region")
        pdu.slider("Year", 2022, 2026, 2026, key="year")

    pdu.title("Revenue report")
    pdu.write(f"Showing **{filters['region']}** for **{filters['year']}**.\")
    pdu.metric("Filtered revenue", f"\${(filters['year'] - 2015) * 42}k", delta="+12.4% YoY")`}
      />
      <Callout kind="tip" title="Why this matters for dashboards">
        <p>
          Analysts paste report URLs into tickets and chat. With <IC>query_state</IC> they get the same filtered
          view — not the default page — and you write zero query-string parsing code.
        </p>
      </Callout>

      <H2 id="layouts">Layouts &amp; titles</H2>
      <P>
        Set app-wide defaults once with <IC>pdu.set_page_config(title=..., layout=..., theme=...)</IC> and override
        per page via the decorator:
      </P>
      <CodeBlock
        filename="layouts.py"
        code={`pdu.set_page_config(title="Sales Portal", layout="wide", theme="linear")

@pdu.page("/reports", title="Revenue reports", layout="wide")
def reports():
    ...

@pdu.page("/login", title="Sign in", layout="centered", public=True)
def login():
    ...`}
      />
      <Table
        head={['Option', 'Values', 'Effect']}
        rows={[
          [<IC key="a">title</IC>, 'string', 'Browser tab title and header brand'],
          [<IC key="b">layout</IC>, <IC key="c">&quot;wide&quot; | &quot;centered&quot;</IC>, 'Content width for the page'],
          [<IC key="d">theme</IC>, 'palette or curated theme name', 'Palette for the whole app (see Themes)'],
          [<IC key="e">public</IC>, 'bool (default False)', 'Bypass auth gating when auth is configured'],
          [<IC key="f">roles</IC>, 'tuple of role names', 'Restrict a page to specific roles'],
        ]}
      />

      <H2 id="not-found">Redirects &amp; custom 404s</H2>
      <P>
        Register a custom 404 boundary with <IC>@app.not_found</IC>, abort rendering mid-handler with{' '}
        <IC>pdu.abort_not_found()</IC>, and redirect old URLs with <IC>pdu.redirect</IC>:
      </P>
      <CodeBlock
        filename="not_found.py"
        code={`from pydataui import App
import pydataui as pdu

app = App(title="Portal")

@app.not_found
def custom_404(request=None):
    return pdu.Container(
        pdu.Heading("404 — report not found", level=1),
        pdu.Text("The report you asked for was moved or deleted."),
        pdu.page_link("/", label="Back to dashboard"),
    )

@app.page("/reports/{slug}", public=True)
def report_detail(slug: str):
    record = find_report(slug)
    if record is None:
        pdu.abort_not_found()          # renders the custom 404 boundary
    return pdu.Container(pdu.Heading(record["title"], level=1), pdu.Text(record["summary"]))

@app.page("/old-reports", public=True)
def legacy_reports():
    return pdu.redirect("/reports", status_code=307)`}
      />
      <Callout kind="info" title="Dynamic path parameters">
        <p>
          Route parameters like <IC>/reports/&#123;slug&#125;</IC> arrive as function arguments on declarative{' '}
          <IC>@app.page</IC> handlers. Use <IC>abort_not_found()</IC> rather than returning a string when a lookup
          misses, so the status code is a real 404.
        </p>
      </Callout>

      <H2 id="declarative">Declarative pages</H2>
      <P>
        With <IC>App</IC>, pages return component trees and can pass per-page metadata as a callable — useful for
        dynamic titles:
      </P>
      <CodeBlock
        filename="declarative_pages.py"
        code={`from pydataui import App
import pydataui as pdu
from pydataui.components import Container, Heading, Text

app = App(title="Portal", theme="linear")

@app.page("/")
def home():
    return Container(
        Heading("Portal", level=1),
        Text("Choose a destination below."),
        pdu.page_link("/reports", label="Revenue reports →"),
    )

@app.page("/reports/{report_id}", metadata=lambda report_id: {"title": f"Report {report_id}"})
def report(report_id: str):
    data = load_report(int(report_id))
    if not data:
        pdu.abort_not_found()
    return Container(Heading(data["title"], level=1), Text(data["summary"]))`}
      />

      <InfoCards
        items={[
          { title: 'URL state in depth', body: <Link href="/docs/core/state#url-state">query_state, client state and channels →</Link> },
          { title: 'Protecting pages', body: <Link href="/docs/integrations/auth">Auth, roles and public pages →</Link> },
          { title: 'Full runnable portal', body: <span><IC>examples/client_side_simple.py</IC> and <IC>examples/todo_app.py</IC> in the repo</span> },
          { title: 'Deploying', body: <Link href="/docs/deployment">Uvicorn, Granian, Docker and storage →</Link> },
        ]}
      />
    </DocsShell>
  );
}
