import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { Tabs } from '@/components/Tabs';
import { H2, H3, IC, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Cheat sheet',
  description:
    'The one-page PyDataUI cheat sheet: minimal apps, state rules, component families, run & share commands, auth, auto REST and CLI.',
};

const toc = [
  { id: 'minimal-apps', title: 'Minimal apps' },
  { id: 'state', title: 'State rules' },
  { id: 'components', title: 'Everyday components' },
  { id: 'themes', title: 'Themes' },
  { id: 'data', title: 'Data & forms' },
  { id: 'run-share', title: 'Run, share & deploy' },
  { id: 'auth', title: 'Auth in 6 lines' },
  { id: 'rest', title: 'Automatic REST (CSRF)' },
  { id: 'cli', title: 'CLI essentials' },
  { id: 'next', title: 'Keep learning' },
];

export default function CheatSheetPage() {
  return (
    <DocsShell href="/docs/cheat-sheet" toc={toc}>
      <P>
        The one-page version of everything. Print it, pin it, or keep it open in a second tab. Every section links to a
        deeper page with complete runnable files.
      </P>

      <H2 id="minimal-apps">Minimal apps</H2>
      <Tabs
        items={[
          {
            label: 'Procedural (recommended start)',
            content: (
              <CodeBlock
                filename="app.py"
                code={`import pydataui as pdu

pdu.set_page_config(title="App", layout="wide", theme="zinc")   # 20 shadcn palettes
with pdu.sidebar():
    pdu.selectbox("Region", ["All", "EMEA", "APAC"], key="region")

region = pdu.session_state.get("region", "All")
pdu.title("Hello")
pdu.metric("Revenue", "$318k", delta="+12.4%")
pdu.line_chart([42, 55, 48, 61, 58, 74, 69])

if __name__ == "__main__":
    pdu.run(port=8000)                          # UI + Swagger at /docs`}
              />
            ),
          },
          {
            label: 'Declarative',
            content: (
              <CodeBlock
                filename="app.py"
                code={`from pydataui import App, State
from pydataui.components import Container, Heading, Button

class S(State):
    count: int = 0
    def inc(self):
        self.count += 1

app = App(title="Counter")

@app.page("/")
def home():
    return Container(Heading(S.count, level=2), Button("+", on_click=S.inc))

if __name__ == "__main__":
    app.run()`}
              />
            ),
          },
        ]}
      />

      <H2 id="state">State rules</H2>
      <CodeBlock
        filename="state_rules.py"
        code={`pdu.slider("Batch", 1, 64, 16, key="batch")        # widget + key=
n = pdu.session_state.get("batch", 16)             # read-back (procedural)
pdu.metric("Jobs", lambda: str(len(JOBS)))         # callable = live value

s = pdu.state(messages=[], is_loading=False)       # reactive state object
@s.action                                          # handler; mutate s.* freely
def clear():
    s.messages = []

# Poll an isolated fragment every 3 seconds:
@pdu.fragment(run_every="3s")
def live():
    pdu.metric("Queue depth", str(queue.qsize()))

# Typed shareable URL filters (syncs session_state + coerces types):
filters = pdu.query_state({"region": "Global", "year": 2026})`}
      />
      <Callout kind="warn" title="The two cardinal rules">
        <p>
          1) Procedural widgets return <strong>components</strong>, not values — use <IC>key=</IC> +{' '}
          <IC>pdu.session_state.get()</IC>. 2) Declarative handlers are passed unbound:{' '}
          <IC>on_click=CounterState.increment</IC>, not <IC>CounterState().increment</IC>.
        </p>
      </Callout>

      <H2 id="components">Everyday components</H2>
      <Table
        head={['Family', 'Procedural pdu.*', 'Declarative']}
        rows={[
          ['Layout', <IC key="1">columns, sidebar, tabs, expander, container, popover</IC>, <IC key="2">Row, Col, Grid, Flex, Stack, Container, Card, BentoGrid</IC>],
          ['Text', <IC key="3">title, header, subheader, write, markdown, caption, code, divider</IC>, <IC key="4">Heading, Text, Paragraph, Code, Divider, Link</IC>],
          ['Feedback', <IC key="5">success, info, warning, error, toast, progress, spinner, status, json</IC>, <IC key="6">Badge, Stat, Progress, Spinner</IC>],
          ['Inputs', <IC key="7">text_input, text_area, password_input, selectbox, multiselect, radio, slider, number_input, checkbox, switch, date_input, file_uploader, chat_input, button, download_button</IC>, <IC key="8">Button, Input, Select, Slider, Form, FileUpload</IC>],
          ['Overlays', <IC key="9">dialog, popover, toast</IC>, <IC key="10">Modal, Drawer</IC>],
          ['Data', <IC key="11">dataframe, table, virtual_table, data_editor, metric, badge, json</IC>, <IC key="12">DataTable, Table, Stat, Badge</IC>],
          ['Charts', <IC key="13">line_chart, bar_chart, area_chart, scatter_chart, plotly_chart, sparkline</IC>, <IC key="14">LineChart, BarChart, PlotlyChart</IC>],
          ['Chat / AI', <IC key="15">chat_message, chat_input, stream_chat, thinking, prompt_chips</IC>, <IC key="16">Chat, ThinkingBlock, PromptChips</IC>],
        ]}
      />
      <P>
        Full gallery with snippets: <Link href="/docs/core/components">Components</Link>.
      </P>

      <H2 id="themes">Themes</H2>
      <CodeBlock
        filename="themes.py"
        code={`pdu.set_page_config(theme="zinc", dark_mode=True)       # 20 shadcn palettes
# zinc, slate, stone, neutral, gray, emerald, green, teal, cyan, blue,
# indigo, violet, purple, fuchsia, pink, rose, red, orange, amber, yellow

App(title="Hub", theme="linear")                        # 32 curated themes
# arc, aurora_glass, bauhaus, catppuccin, claude, claude_retro, cursor, cyber_neo,
# dracula, espresso, figma, gitdiagram, lavender, linear, matcha, midnight_ink,
# mintlify, monokai, neo_amber, neo_lime, neo_sky, nordic, notion, openai,
# paperback, perplexity, raycast, stripe, sunset_retro, supabase, tokyo_night, vercel

pdu.set_page_config(theme={"primary": "#7c3aed", "dark_bg": "#0b0714"})   # custom palette

with pdu.sidebar():
    pdu.theme_toggle()                                  # light / dark switch
    pdu.theme_picker()                                  # live palette picker`}
      />
      <P>
        Theme gallery with copyable names: <Link href="/docs/customize/themes">Themes</Link>.
      </P>

      <H2 id="data">Data &amp; forms</H2>
      <CodeBlock
        filename="data_forms.py"
        code={`# Data — plain lists work; pip install "pydataui[data]" for pandas/Polars/Arrow/Plotly
pdu.dataframe(df)                                  # pandas / Polars / Arrow
pdu.table(lambda: list(reversed(JOBS)))            # live callable rows
pdu.virtual_table(ROWS, height="480px")             # virtualized long lists
pdu.data_editor(df, key="edits")                   # editable grid → session_state["edits"]
pdu.line_chart(WEEK); pdu.bar_chart(WEEK); pdu.sparkline(WEEK)
pdu.plotly_chart(fig)                              # with pydataui[data]
pdu.download_button("Export CSV", data=csv_bytes, file_name="export.csv", mime="text/csv")

@pdu.cache_data(ttl=300, max_entries=128)
def load_revenue(region: str): ...
load_revenue.clear()

# Forms — batched widgets + Pydantic schema validation
class Signup(BaseModel):
    username: str = Field(min_length=4, max_length=16, pattern=r"^[a-z0-9_]+$")
    email: str = Field(min_length=5)
    team_size: int = Field(ge=1, le=500)

def on_signup(username: str = "", email: str = "", team_size: int = 1):
    pdu.session_state["saved"] = username

with pdu.form("signup", schema=Signup, clear_on_submit=False, redirect_to=None):
    pdu.text_input("Username", key="username")
    pdu.text_input("Work email", key="email")
    pdu.number_input("Team size", min_value=1, max_value=500, value=5, key="team_size")
    pdu.form_submit_button("Create", on_click=on_signup)`}
      />
      <P>
        Deeper: <Link href="/docs/core/data">Data &amp; charts</Link> ·{' '}
        <Link href="/docs/core/forms">Forms &amp; validation</Link>.
      </P>

      <H2 id="run-share">Run, share &amp; deploy</H2>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`python app.py                          # PyDataUI launcher
pydataui dev app.py --reload           # dev server with auto-reload
pydataui check app.py                  # validate syntax and routes
uvicorn app:api --workers 4            # procedural: api = pdu.get_fastapi()
uvicorn app:app.asgi_app --workers 4   # declarative App entry point
pydataui run app.py --share            # public HTTPS tunnel link (pydataui[tunnel])
pydataui tui app.py --once             # terminal render
pydataui bench app.py -n 200 -c 25     # concurrency / latency check`}
      />
      <CodeBlock
        filename="fastapi_and_mount.py"
        code={`api = pdu.get_fastapi()                          # real FastAPI app: routers, Depends(), middleware
pdu.mount(existing_api, pdu.get_app(), path="/ui")   # UI under /ui of an existing FastAPI service`}
      />
      <P>
        Deploy: <Link href="/docs/deployment">Uvicorn, Granian, Docker, storage and security defaults</Link> · CLI:{' '}
        <Link href="/docs/cli">CLI reference</Link>.
      </P>

      <H2 id="auth">Auth in 6 lines</H2>
      <CodeBlock
        filename="auth.py"
        code={`import secrets
from pydataui import App, Container, Heading
from pydataui.auth import (
    AuthManager, Role, LoginPage, APIKeyManager,
    require_role, require_auth, require_api_key,
)

app = App(title="Portal")
auth = AuthManager(secret_key=secrets.token_urlsafe(48), token_expire_hours=24)
app.setup_auth(auth)                                  # mounts /api/auth/* and guards pages by default
auth.get_or_create_user("admin", "SuperSecurePassword123!", roles=[Role.ADMIN])

@app.page("/login", public=True)
def login():
    return LoginPage(title="Sign in", redirect_to="/")

@app.page("/admin")
@require_role("admin", redirect_to="/login")
def admin_page():
    return Container(Heading("Admin", level=1))

# Or restrict on the route itself: @app.page("/reports", roles=("admin", "data_analyst"))`}
      />
      <Callout kind="info" title="Auth essentials">
        <p>
          Pages are protected by default once auth is configured — use <IC>public=True</IC> for intentionally public
          pages. API keys (<IC>pdu_live_…</IC>) use <IC>Authorization: Bearer pdu_live_…</IC> and scopes{' '}
          <IC>read</IC> / <IC>write</IC>. Full guide: <Link href="/docs/integrations/auth">Auth &amp; security</Link>.
        </p>
      </Callout>

      <H2 id="rest">Automatic REST (CSRF)</H2>
      <P>
        State actions appear under <IC>/api/&#123;State&#125;</IC> — inspect and try them at <IC>/docs</IC>. State
        paths are case-sensitive. Reads are open; mutations are CSRF-protected:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`curl localhost:8000/api/CounterState                  # state snapshot: {"count": 0}
curl localhost:8000/api                               # API catalog
curl localhost:8000/docs                              # Swagger UI

# Mutations need the CSRF token bound to your session cookie:
TOKEN=$(curl -sc cookies.txt localhost:8000/_pdu/csrf \\
  | python3 -c "import sys,json;print(json.load(sys.stdin)['csrf_token'])")
curl -X POST localhost:8000/api/CounterState/increment \\
  -b cookies.txt -H "X-CSRF-Token: $TOKEN"
# → {"count": 1}      (missing/wrong token → 403 {"error":"CSRF validation failed"})`}
      />

      <H2 id="cli">CLI essentials</H2>
      <Table
        head={['Command', 'Use']}
        rows={[
          [<IC key="a">pydataui new &lt;name&gt; --template dashboard</IC>, 'Scaffold a new project (basic, dashboard, crud, ml-dashboard, data-pipeline, auth)'],
          [<IC key="b">pydataui dev app.py --reload</IC>, 'Dev server with reload'],
          [<IC key="c">pydataui run app.py --workers 4</IC>, 'Production server (also --share, --tui, --desktop)'],
          [<IC key="d">pydataui tui app.py --once</IC>, 'Rich terminal render (great for CI screenshots)'],
          [<IC key="e">pydataui build app.py --export</IC>, 'Static export of @static_page routes + sitemap/robots'],
          [<IC key="f">pydataui db migrate app.py</IC>, 'Create tables and apply additive migrations'],
          [<IC key="g">pydataui generate key</IC>, 'Generate a production API key'],
          [<IC key="h">pydataui desktop init / mobile preview</IC>, 'Optional native shells'],
        ]}
      />

      <H2 id="next">Keep learning</H2>
      <Table
        head={['Topic', 'Page']}
        rows={[
          ['Install & first app', <Link key="1" href="/docs/getting-started">Quickstart</Link>],
          ['Reactivity, state & channels', <Link key="2" href="/docs/core/state">State &amp; reactivity</Link>],
          ['Component gallery', <Link key="3" href="/docs/core/components">Components</Link>],
          ['Batched forms + Pydantic', <Link key="4" href="/docs/core/forms">Forms &amp; validation</Link>],
          ['DataFrames, charts, caching, SQL', <Link key="5" href="/docs/core/data">Data &amp; charts</Link>],
          ['Multi-page apps + URL state', <Link key="6" href="/docs/core/routing">Routing &amp; pages</Link>],
          ['FastAPI in the same process', <Link key="7" href="/docs/integrations/fastapi">FastAPI embedding</Link>],
          ['AI copilots + SSE streaming', <Link key="8" href="/docs/integrations/ai">AI &amp; streaming</Link>],
          ['Full theme gallery', <Link key="9" href="/docs/customize/themes">Themes</Link>],
          ['Ship to production', <Link key="10" href="/docs/deployment">Deployment</Link>],
        ]}
      />
      <Callout kind="tip" title="Found something missing?">
        <p>
          Open an issue or PR at{' '}
          <a href="https://github.com/aiboopathiraj/pydataui" target="_blank" rel="noreferrer">
            github.com/aiboopathiraj/pydataui
          </a>{' '}
          — and if the library saves you time, a star helps other Python developers find it.
        </p>
      </Callout>
    </DocsShell>
  );
}
