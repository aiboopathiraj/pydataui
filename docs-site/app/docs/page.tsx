import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile, Shell } from '@/components/CodeFile';
import { Tabs } from '@/components/Tabs';
import { DocCards, H2, H3, IC, InfoCards, P } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Introduction',
  description: 'What PyDataUI is, how it works, and where to start. Streamlit-simple Python UI on real FastAPI.',
};

const toc = [
  { id: 'what-is', title: 'What is PyDataUI?' },
  { id: 'same-process', title: 'One process, three surfaces' },
  { id: 'two-apis', title: 'Two APIs, one engine' },
  { id: 'why-switch', title: 'Why developers switch' },
  { id: 'pick-your-path', title: 'Pick your path' },
  { id: 'honest-limits', title: 'Honest limits' },
];

export default function IntroPage() {
  return (
    <DocsShell href="/docs" toc={toc}>
      <P>
        <strong>PyDataUI is a Streamlit-shaped Python UI layer built natively on FastAPI.</strong> You write
        top-to-bottom Python and get a reactive web app, an automatic REST API and Swagger docs — in one process.
        No JavaScript required, no full-script re-runs, no separate frontend to maintain.
      </P>

      <Callout kind="info" title="Current release — v2.26.1">
        <p>
          Python 3.9+ · MIT licensed · native FastAPI/Starlette core (optional <IC>pydataui[pyrustapi]</IC> Rust HTTP
          accelerator). Install with <IC>pip install pydataui</IC> and run <IC>python app.py</IC>.
        </p>
      </Callout>

      <H2 id="what-is">What is PyDataUI?</H2>
      <P>
        If you have used Streamlit, the procedural API will feel familiar: <IC>pdu.title()</IC>,{' '}
        <IC>pdu.sidebar()</IC>, <IC>pdu.metric()</IC>, <IC>pdu.dataframe()</IC>. The difference is what happens under
        the hood. Instead of re-executing your whole script on every click, PyDataUI runs a Python event handler,
        renders only the changed HTML fragment on the server, and swaps it into the page with HTMX.
      </P>
      <P>
        Because the UI is just a FastAPI app, everything FastAPI gives you is already there:{' '}
        <IC>APIRouter</IC>, <IC>Depends()</IC>, middleware, <IC>BackgroundTasks</IC>, OpenAPI docs and{' '}
        <IC>TestClient</IC>. Your routes and your UI share the same process and the same Python objects.
      </P>

      <CodeFile path="examples/docs/quickstart_dashboard.py" />

      <Tabs
        items={[
          {
            label: 'pip',
            content: <CodeBlock lang="bash" filename="terminal" code={'pip install pydataui\npython examples/docs/quickstart_dashboard.py'} />,
          },
          {
            label: 'uv',
            content: <CodeBlock lang="bash" filename="terminal" code={'uv add pydataui\npython examples/docs/quickstart_dashboard.py'} />,
          },
          {
            label: 'all extras',
            content: <CodeBlock lang="bash" filename="terminal" code={'pip install "pydataui[all]"\npython examples/docs/quickstart_dashboard.py'} />,
          },
        ]}
      />

      <H2 id="same-process">One process, three surfaces</H2>
      <P>
        A single PyDataUI app serves the UI, your JSON API and Swagger UI from one ASGI process. There is no CORS
        setup, no HTTP hop between frontend and backend and no duplicated Pydantic models.
      </P>
      <InfoCards
        cols={3}
        items={[
          { title: 'UI · GET /', body: 'Server-rendered HTML with surgical HTMX fragment swaps.' },
          { title: 'JSON · /api/*', body: 'Your FastAPI routers, plus auto-generated State endpoints.' },
          { title: 'OpenAPI · GET /docs', body: 'Interactive Swagger generated from your real routes.' },
        ]}
      />
      <P>
        Start a new app with <IC>pdu.get_fastapi()</IC>, or mount PyDataUI into an existing FastAPI service with{' '}
        <IC>pdu.mount(api, pdu.get_app(), path=&quot;/ui&quot;)</IC>. Details in{' '}
        <Link href="/docs/integrations/fastapi">FastAPI embedding</Link>.
      </P>

      <H2 id="two-apis">Two APIs, one engine</H2>
      <P>
        The same component library is exposed two ways. Use either, or mix them in one app — most real projects do.
      </P>
      <Tabs
        items={[
          {
            label: 'Procedural — pdu.*',
            content: (
              <>
                <p style={{ margin: '2px 4px 12px', color: 'var(--muted)', fontSize: 14 }}>
                  Streamlit-shaped and fastest to start. Widgets take <IC>key=</IC>; read values from{' '}
                  <IC>pdu.session_state</IC>.
                </p>
                <CodeBlock
                  filename="app.py"
                  code={`import pydataui as pdu

pdu.set_page_config(title="Demo", layout="wide", theme="zinc")

with pdu.sidebar():
    pdu.selectbox("Region", ["All", "EMEA", "APAC"], key="region")

region = pdu.session_state.get("region", "All")
pdu.title("Revenue")
pdu.metric("Revenue", "$318k", delta="+12.4%")
pdu.line_chart([42, 55, 48, 61, 58, 74, 69])

if __name__ == "__main__":
    pdu.run(port=8000)`}
                />
              </>
            ),
          },
          {
            label: 'Declarative — App + State',
            content: (
              <>
                <p style={{ margin: '2px 4px 12px', color: 'var(--muted)', fontSize: 14 }}>
                  Typed <IC>State</IC> classes become reactive fields and auto-generated REST endpoints. Pages return
                  component trees.
                </p>
                <CodeBlock
                  filename="app.py"
                  code={`from pydataui import App, State
from pydataui.components import Container, Card, Heading, Button

class CounterState(State):
    count: int = 0
    def increment(self):
        self.count += 1

app = App(title="Counter")

@app.page("/")
def home():
    return Container(Card(Heading(CounterState.count), Button("+", on_click=CounterState.increment)))

if __name__ == "__main__":
    app.run()`}
                />
              </>
            ),
          },
        ]}
      />

      <H2 id="why-switch">Why developers switch</H2>
      <ul>
        <li>
          <strong>Zero full-script re-runs</strong> — an interaction runs a Python handler and swaps only the affected
          fragment through HTMX. Your models and data stay in memory.
        </li>
        <li>
          <strong>Runs inside FastAPI</strong> — <IC>pdu.get_fastapi()</IC> returns the real app: routers,{' '}
          <IC>Depends()</IC>, middleware and background tasks all work.
        </li>
        <li>
          <strong>Automatic REST + Swagger</strong> — eligible <IC>State</IC> actions become JSON endpoints at{' '}
          <IC>/api/&#123;StateName&#125;</IC>, documented at <IC>/docs</IC> for free.
        </li>
        <li>
          <strong>Auth built in</strong> — JWT sessions, role-based pages and scoped <IC>pdu_live_…</IC> API keys
          using stdlib PBKDF2 and PyJWT. No auth service to run.
        </li>
        <li>
          <strong>AI and streaming without JS</strong> — SSE token streaming, tool calls, citations, live components,
          WebSocket channels and background tasks are first-class primitives.
        </li>
        <li>
          <strong>52 built-in themes</strong> — 20 shadcn palettes and 32 curated themes with light and dark tokens,
          plus a live picker and custom palettes.
        </li>
      </ul>

      <H2 id="pick-your-path">Pick your path</H2>
      <DocCards
        items={[
          { href: '/docs/getting-started', title: 'Quickstart', desc: 'Install, write your first app and run it in about two minutes.' },
          { href: '/docs/core/state', title: 'State & reactivity', desc: 'session_state, State classes, actions, fragments, client state and channels.' },
          { href: '/docs/core/components', title: 'Components', desc: 'Layout, text, inputs, data, charts, chat and overlays — with runnable examples.' },
          { href: '/docs/core/forms', title: 'Forms & validation', desc: 'Batched forms, Pydantic schemas, inline errors and submit handlers.' },
          { href: '/docs/core/data', title: 'Data & charts', desc: 'DataFrames, Plotly, tables, caching, SQL and data-science blocks.' },
          { href: '/docs/core/routing', title: 'Routing & pages', desc: 'Multi-page apps, navigation links, URL state and 404 handling.' },
          { href: '/docs/integrations/fastapi', title: 'FastAPI embedding', desc: 'get_fastapi(), mount(), APIRouter, Depends() and shared memory.' },
          { href: '/docs/integrations/auth', title: 'Auth & security', desc: 'AuthManager, JWT login, RBAC, scoped API keys and CSRF.' },
          { href: '/docs/integrations/ai', title: 'AI & streaming', desc: 'Copilot chat, SSE streaming, background tasks and WebSocket channels.' },
          { href: '/docs/customize/themes', title: 'Themes', desc: 'All 52 themes, live switching and custom design tokens.' },
          { href: '/docs/deployment', title: 'Deployment', desc: 'Uvicorn, Granian, Docker, multi-worker storage and security defaults.' },
          { href: '/docs/cli', title: 'CLI reference', desc: 'Scaffold, dev server, build, db migrate, bench and desktop/mobile shells.' },
          { href: '/docs/reference/api', title: 'API reference', desc: 'All 407 public exports by module — filter and copy import statements.' },
          { href: '/docs/cheat-sheet', title: 'Cheat sheet', desc: 'The whole framework compressed onto one page.' },
        ]}
      />

      <H2 id="honest-limits">Honest limits</H2>
      <P>
        PyDataUI is not a replacement for a bespoke React frontend, and heavy client-side interaction (60–120 FPS
        canvases) belongs in client JavaScript via <IC>@pdu.island</IC> or a JS charting library. Background tasks run
        in-process — use Celery or ARQ over Redis for durable cross-restart jobs. We document exactly what is built in,
        what is partial and what is out of scope on the{' '}
        <Link href="/docs/deployment#capabilities-limitations">capabilities &amp; limitations</Link> page.
      </P>

      <Callout kind="tip" title="Like what you see?">
        <p>
          PyDataUI is open source and built in public. A{' '}
          <a href="https://github.com/aiboopathiraj/pydataui" target="_blank" rel="noreferrer">
            GitHub star
          </a>{' '}
          takes one click and helps other Python developers find it.
        </p>
      </Callout>
    </DocsShell>
  );
}
