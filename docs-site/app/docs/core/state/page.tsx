import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { Tabs } from '@/components/Tabs';
import { H2, H3, IC, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'State & reactivity',
  description:
    'How PyDataUI reactivity works: session_state, State classes, actions, fragments, live values, client-side state, channels and URL state.',
};

const toc = [
  { id: 'how-it-works', title: 'How reactivity works' },
  { id: 'procedural', title: 'Procedural session_state' },
  { id: 'state-classes', title: 'Declarative State classes' },
  { id: 'state-objects', title: 'pdu.state() objects' },
  { id: 'live-values', title: 'Live values & callables' },
  { id: 'fragments', title: 'Fragments & polling' },
  { id: 'client-side-state', title: 'Client-side state' },
  { id: 'channels', title: 'Live channels (WebSockets)' },
  { id: 'url-state', title: 'URL & query state' },
  { id: 'choosing', title: 'Which style to pick' },
  { id: 'streamlit-migration', title: 'Coming from Streamlit?' },
  { id: 'pitfalls', title: 'Pitfalls' },
];

export default function StatePage() {
  return (
    <DocsShell href="/docs/core/state" toc={toc}>
      <P>
        One idea powers everything in PyDataUI:{' '}
        <strong>
          mutate Python state → the server re-renders only the changed HTML fragment → HTMX swaps it in the browser.
        </strong>{' '}
        There is no JavaScript on your side, no full-page reload and — unlike Streamlit — no re-execution of your
        whole script.
      </P>

      <H2 id="how-it-works">How reactivity works</H2>
      <CodeBlock
        lang="text"
        filename="request flow"
        code={`browser ──event──▶ Python handler ──▶ state mutation ──▶ render fragment ──▶ HTMX swap
                     (same process: your data & models stay resident)`}
      />
      <P>
        An event from the browser (button click, form submit, slider change) is posted to a Python handler registered
        on the server. The handler mutates state, PyDataUI re-renders only the affected component, and the response is
        swapped into the DOM in place. Your process memory — DataFrames, loaded models, DB connections — is never
        torn down and rebuilt.
      </P>

      <H2 id="procedural">Procedural session_state</H2>
      <P>
        State lives in <IC>pdu.session_state</IC>, a per-user mapping. Widgets opt in with <IC>key=</IC> and you read
        the value back anywhere below — the pattern you will use for dashboards and prototypes:
      </P>
      <CodeBlock
        filename="state_procedural.py"
        code={`import pydataui as pdu

pdu.set_page_config(title="Controls")
pdu.slider("Batch size", 1, 64, 16, key="batch")          # key= registers the value
batch_size = pdu.session_state.get("batch", 16)           # read it back anywhere below
pdu.write(f"Running with batch size **{batch_size}**")`}
      />
      <Callout kind="warn" title="Widgets return components, not values">
        <p>
          In procedural mode <IC>env = pdu.selectbox(..., key=&quot;env&quot;)</IC> assigns the component object, not
          the selected string. Always read the value with <IC>pdu.session_state.get(&quot;env&quot;)</IC>.
        </p>
      </Callout>

      <H2 id="state-classes">Declarative State classes</H2>
      <P>
        For structured apps, subclass <IC>State</IC>. Typed class attributes become reactive fields, and methods become
        event handlers — and, when eligible, automatic REST endpoints at <IC>/api/&#123;StateName&#125;</IC> documented
        at <IC>/docs</IC>. This is the canonical counter:
      </P>
      <CodeFile path="examples/counter_app.py" />
      <ul>
        <li>
          Bind a field anywhere a value goes — <IC>Heading(CounterState.count)</IC> — and it updates live.
        </li>
        <li>
          <IC>on_click=CounterState.increment</IC> passes the <em>unbound</em> handler; PyDataUI resolves the
          session&apos;s own instance per request.
        </li>
        <li>
          Mutating a field re-renders only the components that depend on that state.
        </li>
        <li>
          The state name is case-sensitive in API paths: <IC>/api/CounterState</IC>, not{' '}
          <IC>/api/counterstate</IC>. Reads are open; mutations are CSRF-protected (see{' '}
          <Link href="/docs/integrations/auth#csrf">CSRF</Link>).
        </li>
      </ul>

      <H2 id="state-objects">pdu.state() objects</H2>
      <P>
        When you want the ergonomics of <IC>State</IC> inside a procedural script, call <IC>pdu.state(...)</IC> to get
        a reactive object without writing a class. Decorate handlers with <IC>@s.action</IC> and mutate fields
        directly:
      </P>
      <CodeBlock
        filename="live_ops.py"
        code={`import asyncio
import pydataui as pdu

pdu.set_page_config(title="Live Ops", layout="wide", theme="zinc")
JOBS = [{"id": "job-101", "model": "llama-3.3-70b", "status": "done"}]

s = pdu.state(runs=0, last_result="No runs yet")

@s.action
def run_query():
    s.runs += 1
    s.last_result = f"Returned 25 rows in {s.runs * 12} ms"
    JOBS.append({"id": f"job-{100 + len(JOBS)}", "model": "qwen2.5:7b", "status": "done"})

with pdu.sidebar():
    pdu.title("Controls")
    pdu.button("Run query", on_click=run_query)

pdu.title("Live Ops")
pdu.write(f"Query runs: **{s.runs}** — {s.last_result}")

@pdu.channel("job_counter")
async def job_counter():
    while True:
        yield pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
        await asyncio.sleep(2)

pdu.subheader("Live jobs")
with pdu.live_channel("job_counter"):
    pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
pdu.table(lambda: list(reversed(JOBS)))

if __name__ == "__main__":
    pdu.run(port=8000)`}
      />
      <p className="snippet-source">
        Full verified file in the repo: <code>examples/docs/state_live.py</code> — run it with{' '}
        <code>python examples/docs/state_live.py</code>.
      </p>

      <H2 id="live-values">Live values &amp; callables</H2>
      <P>
        Components that display data accept callables. PyDataUI evaluates the callable whenever the fragment is
        re-rendered, so the displayed value is always derived from current state rather than a stale snapshot:
      </P>
      <CodeBlock
        filename="live_values.py"
        code={`pdu.metric("Total jobs", lambda: str(len(JOBS)), delta="live")
pdu.table(lambda: list(reversed(JOBS)))`}
      />
      <P>
        This pairs naturally with <IC>@pdu.cache_data</IC> (cached expensive reads) and background tasks that update
        shared state. See <Link href="/docs/core/data#caching">caching</Link> and{' '}
        <Link href="/docs/integrations/ai#background-tasks">background tasks</Link>.
      </P>

      <H2 id="fragments">Fragments &amp; polling</H2>
      <P>
        A fragment is an isolated piece of UI with its own render boundary. Interactions inside a fragment re-render
        only that fragment, and <IC>run_every</IC> adds automatic polling:
      </P>
      <CodeBlock
        filename="fragments.py"
        code={`@pdu.fragment(run_every="3s")
def live_metrics():
    pdu.metric("Realtime latency", "12 ms")
    pdu.metric("Queue depth", str(queue.qsize()))

live_metrics()   # renders as an isolated fragment; polls every 3 seconds`}
      />
      <P>
        <IC>run_every</IC> accepts seconds as a number or a duration string such as <IC>&quot;3s&quot;</IC>. Combine
        fragments with <IC>pdu.background</IC> and <IC>pdu.task_status</IC> for long-running work with progress bars.
      </P>

      <H2 id="client-side-state">Client-side state (zero round-trips)</H2>
      <P>
        Not every interaction needs the server. PyDataUI supports Alpine-backed client state for instant UI — toggle
        panels, tabs, in-browser filtering — with no network request at all. Seed a store in procedural mode with{' '}
        <IC>pdu.client_state(&#123;...&#125;)</IC>, mark widgets <IC>client=True</IC>, and embed a dataset once with{' '}
        <IC>pdu.client_dataset</IC>:
      </P>
      <CodeBlock
        filename="client_filters.py"
        code={`pdu.set_page_config(title="Client filters", layout="wide")
pdu.client_state({"day_filter": "All"})
pdu.client_dataset("tips", rows)                     # embedded once at render time

with pdu.sidebar():
    pdu.selectbox("Day", ["All", "Thu", "Fri", "Sat", "Sun"], key="day_filter", client=True)

# Filtered in the browser in 0 ms — no server round-trip.
pdu.metric("Total", f"\${total:,.2f}", dataset="tips", col="total_bill",
           agg="sum", fmt="\${:,.2f}", filters={"day": "day_filter"})
pdu.dataframe(rows, dataset="tips", filters={"day": "day_filter"}, max_rows=25)`}
      />
      <P>
        In declarative code, subclass <IC>ClientState</IC> and use <IC>bind=</IC>, <IC>show=</IC> and{' '}
        <IC>on_click=Field.open.toggle()</IC>; <IC>@client_computed</IC> defines derived zero-round-trip formulas:
      </P>
      <CodeBlock
        filename="client_state.py"
        code={`from pydataui import App, ClientState, client_when, client_computed
from pydataui.components import Container, Button, Text, Input, Slider

class FilterUI(ClientState):
    open: bool = False
    tab: str = "overview"
    query: str = ""
    zoom: int = 50

    @client_computed
    def zoom_label(self):
        return self.zoom.format(suffix="%")

app = App(title="ClientState App")

@app.page("/")
def index():
    return Container(
        Button("Toggle filters", on_click=FilterUI.open.toggle()),
        Button("Tab data", on_click=FilterUI.tab.set("data")),
        Input("Search", bind=FilterUI.query),
        Slider(min=0, max=100, bind=FilterUI.zoom),
        client_when(FilterUI.open, Text(FilterUI.query)),
        Text(FilterUI.zoom_label),
    )`}
      />
      <Callout kind="tip" title="See it run">
        <p>
          A fuller runnable example lives at <IC>examples/client_side_simple.py</IC> (needs the{' '}
          <IC>pydataui[data]</IC> extra for Plotly and pandas).
        </p>
      </Callout>

      <H2 id="channels">Live channels (WebSockets)</H2>
      <P>
        Push from the server on your own schedule — metric tickers, job progress, log tails — with an async generator
        channel. It is served at <IC>/_pdu/ws/&#123;name&#125;</IC> and rendered into the page through{' '}
        <IC>with pdu.live_channel(&quot;...&quot;):</IC>:
      </P>
      <CodeBlock
        filename="channels.py"
        code={`@pdu.channel("metrics")
async def metrics():
    while True:
        yield pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
        await asyncio.sleep(2)

with pdu.live_channel("metrics"):
    pdu.metric("Jobs processed", str(len(JOBS)), delta="live")

# Push to every connected client from anywhere in your code:
pdu.broadcast("metrics", pdu.toast("Pipeline finished"))`}
      />
      <P>
        Channels run in the same process as your FastAPI app, so they can read shared state directly. For job-style
        work, prefer <IC>@pdu.background</IC> + <IC>pdu.task_status()</IC> — the polling and progress rendering are
        handled for you. See <Link href="/docs/integrations/ai#channels">WebSocket channels</Link>.
      </P>

      <H2 id="url-state">URL &amp; query state</H2>
      <P>
        <IC>pdu.query_state(&#123;...&#125;)</IC> binds URL query parameters to typed filters, coerces types, syncs{' '}
        <IC>pdu.session_state</IC> and keeps the URL in sync so views are shareable and bookmarkable:
      </P>
      <CodeBlock
        filename="deep_links.py"
        code={`filters = pdu.query_state({"region": "Global", "year": 2026})

# GET /reports?region=EMEA&year=2025  →
# filters == {"region": "EMEA", "year": 2025}   (types coerced)
pdu.write(f"Showing **{filters['region']}** for **{filters['year']}**")`}
      />
      <P>
        Lists and booleans are supported too: <IC>pdu.query_state(&#123;&quot;tags&quot;: [&quot;all&quot;], &quot;active&quot;: True&#125;)</IC>. Full multi-page example on{' '}
        <Link href="/docs/core/routing#url-state">Routing &amp; pages</Link>.
      </P>

      <H2 id="choosing">Which style to pick?</H2>
      <Table
        head={['', 'Procedural pdu.*', 'Declarative App / State']}
        rows={[
          ['Best for', 'Prototypes, dashboards, notebooks, FastAPI-embedded UI', 'Multi-page apps, shared state models, auto-REST'],
          ['Entry point', <IC key="a">pdu.set_page_config(...)</IC>, <IC key="b">App(title=...)</IC>],
          ['State', <IC key="c">pdu.session_state</IC>, <span key="d">Typed <IC>State</IC> subclass fields</span>],
          ['Handlers', <IC key="e">on_click=my_fn</IC>, <IC key="f">State.method or on_click=State.method</IC>],
          ['Auto REST + OpenAPI', 'Only for State objects', 'Yes — /api/{StateName} + /docs'],
          ['Mix them?', 'Yes — same engine, same process; most real apps do', 'Yes'],
        ]}
      />

      <H2 id="streamlit-migration">Coming from Streamlit?</H2>
      <P>
        The procedural API is deliberately Streamlit-shaped, so migration is mostly renaming — plus you gain a real
        FastAPI backend, Swagger docs and no full-script re-runs. Use the table below as your checklist:
      </P>
      <Table
        head={['Streamlit', 'PyDataUI', 'Difference to know']}
        rows={[
          [<IC key="1">import streamlit as st</IC>, <IC key="2">import pydataui as pdu</IC>, 'Same procedural style'],
          [<IC key="3">st.set_page_config(title=, layout=)</IC>, <IC key="4">pdu.set_page_config(title=, layout=, theme=)</IC>, 'theme= picks 1 of 52 themes'],
          [<IC key="5">with st.sidebar:</IC>, <IC key="6">with pdu.sidebar():</IC>, 'Sidebar collapses with ⌘B'],
          ['st.selectbox(l, opts) → value', <span key="7"><IC>pdu.selectbox(l, opts, key=&quot;name&quot;)</IC> then <IC>pdu.session_state.get(&quot;name&quot;)</IC></span>, 'Widgets return components; key= is how you read values'],
          ['st.slider(l, min, max, val)', <span key="8"><IC>pdu.slider(l, min, max, val, key=&quot;name&quot;)</IC></span>, 'Same session_state read-back'],
          [<IC key="9">st.columns(3)</IC>, <span key="10"><IC>pdu.columns([1,1,1])</IC> or <IC>pdu.columns(3)</IC></span>, ''],
          [<IC key="11">st.metric(l, v, delta=)</IC>, <IC key="12">pdu.metric(l, v, delta=)</IC>, <span key="13">Accepts a callable for live values</span>],
          [<IC key="14">st.dataframe(df)</IC>, <IC key="15">pdu.dataframe(df)</IC>, 'pandas / Polars / Arrow'],
          [<IC key="16">st.chat_input(...)</IC>, <IC key="17">pdu.chat_input(...)</IC>, <span key="18"><IC>with pdu.chat_message(&quot;user&quot;):</IC></span>],
          [<IC key="19">st.session_state[&quot;x&quot;]</IC>, <span key="20"><IC>pdu.session_state.get(&quot;x&quot;, default)</IC></span>, ''],
          [<IC key="21">st.rerun()</IC>, 'usually unnecessary', 'State mutation re-renders the fragment automatically'],
          ['—', <IC key="22">pdu.get_fastapi()</IC>, 'New: add routers, Depends() and middleware to the same app'],
          [<IC key="23">streamlit run app.py</IC>, <span key="24"><IC>python app.py</IC> · <IC>uvicorn app:api</IC></span>, 'Swagger UI free at /docs'],
        ]}
      />
      <Callout kind="warn" title="The one habit to unlearn">
        <p>
          Streamlit code reads widget return values directly (<IC>env = st.selectbox(...)</IC> then uses{' '}
          <IC>env</IC>). In PyDataUI procedural mode, give the widget a <IC>key=</IC> and read{' '}
          <IC>pdu.session_state.get(key)</IC>. In declarative mode, state fields just work.
        </p>
      </Callout>

      <H2 id="pitfalls">Pitfalls</H2>
      <ul>
        <li>
          <strong>Using the widget return value</strong> instead of <IC>key=</IC> + <IC>session_state</IC> — the most
          common migration bug.
        </li>
        <li>
          <strong>Forgetting CSRF on API mutations</strong> — POST/PUT/PATCH/DELETE calls to State endpoints need the
          CSRF token bound to the session cookie. Fetch it from <IC>GET /_pdu/csrf</IC> and send{' '}
          <IC>X-CSRF-Token</IC>.
        </li>
        <li>
          <strong>Storing huge DataFrames in session_state</strong> — keep heavy objects in app-level caches or your
          database and pass references into components.
        </li>
        <li>
          <strong>Unbound vs bound handlers</strong> — pass <IC>CounterState.increment</IC> (unbound), not{' '}
          <IC>CounterState().increment</IC>, so each session resolves its own instance.
        </li>
      </ul>
    </DocsShell>
  );
}
