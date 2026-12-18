import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile, Shell } from '@/components/CodeFile';
import { InstallCard } from '@/components/InstallCard';
import { Tabs } from '@/components/Tabs';
import { DocCards, H2, H3, IC, P, Steps, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Quickstart',
  description: 'Install PyDataUI and run your first reactive dashboard in about two minutes.',
};

const toc = [
  { id: 'install', title: '1. Install' },
  { id: 'create-app', title: '2. Create app.py' },
  { id: 'run-it', title: '3. Run it' },
  { id: 'share', title: '4. Share a demo link' },
  { id: 'declarative', title: 'Prefer declarative?' },
  { id: 'next-steps', title: 'Where to next' },
];

export default function GettingStartedPage() {
  return (
    <DocsShell href="/docs/getting-started" toc={toc}>
      <P>
        From zero to a running app in about two minutes. Requires <strong>Python 3.9+</strong>. The only required
        dependency is the core library — everything else is an optional extra you add when you need it.
      </P>

      <H2 id="install">1. Install</H2>
      <InstallCard />
      <p style={{ color: 'var(--muted)', fontSize: 14 }}>
        Optional extras, only if you need them:
      </p>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pip install "pydataui[data]"      # pandas, plotly, pyarrow — for data-heavy apps
pip install "pydataui[tunnel]"    # public share links (share=True)
pip install "pydataui[pyrustapi]" # optional Rust HTTP core
pip install "pydataui[redis]"     # Redis-backed sessions/caching for multi-worker deploys
pip install "pydataui[all]"       # everything`}
      />

      <H2 id="create-app">2. Create app.py</H2>
      <P>
        The smallest useful PyDataUI app has sidebar controls, live metrics, a line chart and a bar chart — in pure
        Python, top to bottom. Save it as <IC>app.py</IC>:
      </P>
      <CodeFile path="examples/docs/quickstart_dashboard.py" />
      <P>Three things to notice:</P>
      <ol>
        <li>
          <strong>Widgets take a <IC>key=</IC></strong> and their value lands in <IC>pdu.session_state</IC> — read it
          back anywhere with <IC>pdu.session_state.get(&quot;goal&quot;, 60)</IC>.
        </li>
        <li>
          <strong>No re-runs:</strong> moving the slider re-renders only the affected HTML fragment via HTMX. Your
          Python process, data and models stay put.
        </li>
        <li>
          <strong>Charts accept plain lists</strong> — <IC>pdu.line_chart(WEEK)</IC> — or DataFrames and Plotly
          figures with the <IC>[data]</IC> extra.
        </li>
      </ol>

      <H2 id="run-it">3. Run it</H2>
      <CodeBlock lang="bash" filename="terminal" code={'python app.py'} />
      <div className="terminal-output">
        <span className="ok">UI Dashboard:</span>  http://127.0.0.1:8000/{'\n'}
        <span className="ok">Swagger Docs:</span>  http://127.0.0.1:8000/docs
      </div>
      <P>
        Open <IC>http://127.0.0.1:8000</IC>. You now have a reactive UI <strong>and</strong> a FastAPI backend in one
        process — every route you add later is automatically documented at <IC>/docs</IC>.
      </P>
      <P>Prefer a reload loop while developing?</P>
      <CodeBlock lang="bash" filename="terminal" code={'pydataui dev app.py --reload\n# or serve with uvicorn directly:\nuvicorn app:api --reload --port 8000'} />
      <Callout kind="info" title="Why app:api?">
        <p>
          <IC>pdu.get_fastapi()</IC> returns the real FastAPI app; the launcher exposes it as <IC>app:api</IC> for
          uvicorn when your script uses the procedural API. Declarative apps expose <IC>app:app.asgi_app</IC>. See{' '}
          <Link href="/docs/deployment">Deployment</Link> for production commands.
        </p>
      </Callout>

      <H2 id="share">4. Share a demo link</H2>
      <P>
        Change the last line of your app to <IC>pdu.run(port=8000, share=True)</IC> (after{' '}
        <IC>pip install &quot;pydataui[tunnel]&quot;</IC>) and PyDataUI prints a public HTTPS tunnel URL — handy for
        stakeholder demos and bug reports.
      </P>
      <CodeBlock lang="python" filename="app.py (last line)" code={'pdu.run(port=8000, share=True)   # prints https://*.trycloudflare.com link'} />

      <H2 id="declarative">Prefer declarative components?</H2>
      <P>
        PyDataUI also has a component-tree API (<IC>App</IC>, <IC>State</IC>, <IC>Container</IC>, <IC>Card</IC>,{' '}
        <IC>Button</IC>, …) for larger structured apps. It is the same engine underneath, and State actions become
        automatic REST endpoints. The canonical 20-line example is{' '}
        <IC>examples/counter_app.py</IC>:
      </P>
      <CodeFile path="examples/counter_app.py" />
      <P>
        Both styles can live in the same app. <Link href="/docs/core/state">State &amp; reactivity</Link> explains
        the trade-offs.
      </P>

      <H2 id="next-steps">Where to next</H2>
      <Table
        head={['You want to…', 'Go to']}
        rows={[
          ['Understand state, actions and re-renders', <Link key="s" href="/docs/core/state">State &amp; reactivity</Link>],
          ['Use the component library', <Link key="c" href="/docs/core/components">Components gallery</Link>],
          ['Add forms with Pydantic validation', <Link key="f" href="/docs/core/forms">Forms &amp; validation</Link>],
          ['Add real data, charts and caching', <Link key="d" href="/docs/core/data">Data &amp; charts</Link>],
          ['Use your existing FastAPI app', <Link key="fa" href="/docs/integrations/fastapi">FastAPI embedding</Link>],
          ['Require login, roles and API keys', <Link key="a" href="/docs/integrations/auth">Auth &amp; security</Link>],
          ['Build an AI copilot with streaming', <Link key="ai" href="/docs/integrations/ai">AI &amp; streaming</Link>],
          ['Migrate existing Streamlit code', <Link key="m" href="/docs/core/state#streamlit-migration">Streamlit migration table</Link>],
          ['Look up any export or import path', <Link key="r" href="/docs/reference/api">API reference</Link>],
          ['Ship to production', <Link key="p" href="/docs/deployment">Deployment</Link>],
        ]}
      />
    </DocsShell>
  );
}
