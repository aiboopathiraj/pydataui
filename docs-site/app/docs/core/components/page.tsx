import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Components',
  description:
    'The PyDataUI component gallery: layout, inputs, feedback, overlays, data display, charts and chat — procedural pdu.* calls and declarative equivalents.',
};

const toc = [
  { id: 'two-ways', title: 'Two ways to use components' },
  { id: 'layout', title: 'Layout' },
  { id: 'text', title: 'Text & headings' },
  { id: 'feedback', title: 'Feedback & status' },
  { id: 'inputs', title: 'Inputs & widgets' },
  { id: 'overlays', title: 'Overlays & dialogs' },
  { id: 'data', title: 'Data display' },
  { id: 'charts', title: 'Charts' },
  { id: 'chat', title: 'Chat & AI blocks' },
  { id: 'next', title: 'Go deeper' },
];

export default function ComponentsPage() {
  return (
    <DocsShell href="/docs/core/components" toc={toc}>
      <P>
        PyDataUI ships a large component library built on Tailwind and shadcn/ui design tokens — layout, typography,
        forms, feedback, overlays, data tables, charts and AI chat blocks. Every component is available two ways:{' '}
        <strong>procedural</strong> (<IC>pdu.title(...)</IC>, Streamlit-shaped) and <strong>declarative</strong> (
        <IC>Heading(...)</IC>, <IC>Card(...)</IC> returned from an <IC>@app.page</IC> function). Pick per screen and
        mix freely.
      </P>

      <H2 id="two-ways">Two ways to use components</H2>
      <Table
        head={['Family', 'Procedural pdu.*', 'Declarative components']}
        rows={[
          ['Layout', <IC key="1">columns, sidebar, tabs, expander, container, popover</IC>, <IC key="2">Row, Col, Grid, Flex, Stack, Container, Card, BentoGrid</IC>],
          ['Text', <IC key="3">title, header, subheader, markdown, caption, divider</IC>, <IC key="4">Heading, Text, Paragraph, Code, Divider, Link</IC>],
          ['Feedback', <IC key="5">success, warning, error, info, toast, progress, spinner, status</IC>, <IC key="6">Badge, Stat, Progress, Spinner</IC>],
          ['Inputs', <IC key="7">text_input, selectbox, slider, checkbox, switch, file_uploader, chat_input, button, download_button</IC>, <IC key="8">Button, Input, Select, Slider, Form, FileUpload</IC>],
          ['Overlays', <IC key="9">dialog, popover, toast</IC>, <IC key="10">Modal, Drawer</IC>],
          ['Data', <IC key="11">dataframe, table, virtual_table, data_editor, metric, badge, json</IC>, <IC key="12">DataTable, Table, Stat, Badge</IC>],
          ['Charts', <IC key="13">line_chart, bar_chart, area_chart, scatter_chart, plotly_chart, sparkline</IC>, <IC key="14">LineChart, BarChart, PlotlyChart</IC>],
          ['Chat / AI', <IC key="15">chat_message, chat_input, stream_chat, thinking, prompt_chips</IC>, <IC key="16">Chat, ThinkingBlock, PromptChips</IC>],
        ]}
      />
      <Callout kind="info" title="Import style">
        <p>
          In procedural scripts everything hangs off the <IC>pdu</IC> namespace. In declarative modules import from{' '}
          <IC>pydataui.components</IC> (and top-level <IC>pydataui</IC> for <IC>App</IC>, <IC>State</IC>,{' '}
          <IC>Row</IC>, <IC>Col</IC>, <IC>Chat</IC> and friends):
        </p>
        <CodeBlock
          lang="python"
          filename="imports.py"
          code={`import pydataui as pdu                                       # pdu.title(...)
from pydataui import App, State                              # declarative core
from pydataui.components import Container, Card, Heading     # component classes`}
        />
      </Callout>

      <H2 id="layout">Layout</H2>
      <P>
        <IC>pdu.columns()</IC> returns column contexts; <IC>with pdu.sidebar():</IC> routes everything inside the block
        to the sidebar (collapsible with ⌘B); <IC>pdu.expander()</IC> creates a collapsible panel and{' '}
        <IC>pdu.tabs()</IC> returns tab contexts.
      </P>
      <CodeBlock
        filename="layout.py"
        code={`import pydataui as pdu

pdu.set_page_config(title="Ops Console", layout="wide", theme="zinc")

with pdu.sidebar():
    pdu.title("Filters")
    pdu.selectbox("Environment", ["Production", "Staging"], key="env")

col1, col2, col3 = pdu.columns([1, 1, 1])
with col1:
    pdu.metric("Active sessions", "2,840", delta="+12.4%")
with col2:
    pdu.metric("Error rate", "0.18%", delta="-0.04%")
with col3:
    pdu.metric("P95 latency", "142 ms", delta="-8 ms")

with pdu.expander("Raw payload", expanded=False):
    pdu.json({"region": "us-east-1", "replicas": 6, "healthy": True})

overview, traces = pdu.tabs(["Overview", "Traces"])
with overview:
    pdu.write("Summary tab content.")
with traces:
    pdu.table([{"trace": "a91f", "ms": 121}, {"trace": "b02c", "ms": 148}])

with pdu.container(border=True):
    pdu.write("Anything inside a bordered container moves together.")
    pdu.button("Refresh", on_click=lambda: pdu.toast("Refreshed", variant="success"))

with pdu.popover("Export", position="bottom"):
    pdu.download_button("Download JSON", data={"ok": True}, file_name="export.json", mime="application/json")`}
      />
      <P>
        Declarative equivalents — <IC>Container</IC>, <IC>Card</IC>, <IC>Row</IC>, <IC>Col</IC>, <IC>Grid</IC>,{' '}
        <IC>Flex</IC>, <IC>Stack</IC>, <IC>BentoGrid</IC> — accept children positionally or via <IC>children=[...]</IC>{' '}
        and style with Tailwind <IC>class_name</IC>:
      </P>
      <CodeBlock
        filename="layout_declarative.py"
        code={`from pydataui import App
from pydataui.components import Container, Card, Heading, Text, Divider

app = App(title="Layout")

@app.page("/")
def home():
    return Container(
        Card(
            Heading("GPU Cluster", level=2),
            Text("All 12 nodes are within thermal limits."),
            Divider(),
            Text("Region: us-east-1"),
        ),
        class_name="max-w-4xl py-8",
    )`}
      />

      <H2 id="text">Text &amp; headings</H2>
      <CodeBlock
        filename="text.py"
        code={`pdu.title("GPU Cluster Telemetry")      # <h1>
pdu.header("Section")                   # <h2>
pdu.subheader("24-hour trend")          # <h3>
pdu.markdown("Supports **markdown**, \`inline code\`, and [links](https://example.com).")
pdu.caption("Updated 2 minutes ago")
pdu.code("SELECT count(*) FROM jobs WHERE status = 'done'", language="sql")
pdu.divider()`}
      />

      <H2 id="feedback">Feedback &amp; status</H2>
      <CodeBlock
        filename="feedback.py"
        code={`pdu.success("All nodes operational.")
pdu.info("Deploy scheduled for 02:00 UTC.")
pdu.warning("VRAM above 90% on node-3.")
pdu.error("Job failed: CUDA out of memory.")

pdu.progress(0.62)                      # 0.0 – 1.0
with pdu.spinner("Loading model weights…"):
    pdu.write("This block renders while the spinner is shown.")

pdu.toast("Saved", variant="success", duration=3000)

# Multi-step status with expandable logs (Streamlit st.status equivalent)
with pdu.status("Loading cluster telemetry…", expanded=True) as s:
    pdu.write("Connecting to nodes…")
    s.update(label="Cluster ready", state="complete", expanded=False)

pdu.json({"nodes": 12, "healthy": 12})  # collapsible JSON viewer`}
      />

      <H2 id="inputs">Inputs &amp; widgets</H2>
      <Callout kind="warn" title="Remember the rule">
        <p>
          Every input takes <IC>key=</IC>; read its value from <IC>pdu.session_state</IC>. Writing{' '}
          <IC>x = pdu.text_input(...)</IC> stores the component, not the string.
        </p>
      </Callout>
      <CodeBlock
        filename="inputs.py"
        code={`pdu.text_input("Dataset name", key="dataset", placeholder="orders")
pdu.text_area("Prompt", key="prompt", height=120)
pdu.password_input("API token", key="token")
pdu.selectbox("Model", ["qwen2.5:7b", "llama-3.3-70b"], key="model")
pdu.multiselect("Columns", ["region", "revenue", "orders"], default=["region"], key="columns")
pdu.radio("Split", ["Train", "Validation", "Test"], key="split")
pdu.slider("Temperature", 0.0, 1.5, 0.7, key="temperature")
pdu.number_input("Max tokens", min_value=64, max_value=8192, value=1024, step=64, key="max_tokens")
pdu.checkbox("Stream tokens", value=True, key="stream")
pdu.switch("Share publicly", value=False, key="share")
pdu.date_input("Start date", key="start")
pdu.file_uploader("Evaluation dataset", accept=[".jsonl", ".parquet"], key="dataset_file")

pdu.chat_input("Ask the assistant…", key="question")

name = pdu.session_state.get("dataset", "orders")
pdu.write(f"Selected dataset: **{name}**")

pdu.button("Run evaluation", on_click=run_eval)        # calls a plain Python function
pdu.download_button("Export CSV", data=csv_bytes, file_name="metrics.csv", mime="text/csv")`}
      />
      <P>
        A click handler is just a function. Fill <IC>session_state</IC> or mutate your reactive state inside it and the
        affected fragment re-renders:
      </P>
      <CodeBlock
        filename="handlers.py"
        code={`def run_eval():
    model = pdu.session_state.get("model", "qwen2.5:7b")
    pdu.session_state["result"] = evaluate(model)     # triggers a fragment re-render

pdu.button("Run evaluation", on_click=run_eval)
result = pdu.session_state.get("result")
if result:
    pdu.success(f"Accuracy: {result['accuracy']:.2%}")`}
      />

      <H2 id="overlays">Overlays &amp; dialogs</H2>
      <P>
        <IC>pdu.dialog(title)</IC> works as a context manager or as a decorator and renders a modal overlay. In
        declarative trees use <IC>Modal</IC> and <IC>Drawer</IC>; <IC>pdu.popover()</IC> anchors floating content to a
        trigger and <IC>pdu.toast()</IC> shows transient notifications.
      </P>
      <CodeBlock
        filename="overlays.py"
        code={`# Context manager form
with pdu.dialog("Delete confirmation"):
    pdu.write("This permanently removes the run and its artifacts.")
    pdu.button("Delete now", on_click=delete_run, type="danger")

# Decorator form — open programmatically
@pdu.dialog("Edit profile")
def edit_profile(name: str = "Ada"):
    pdu.text_input("Display name", value=name, key="display_name")
    pdu.button("Save", on_click=save_profile)

edit_profile("Ada")

with pdu.popover("Options"):
    pdu.write("Any components can live inside a popover.")`}
      />
      <CodeBlock
        filename="modals_declarative.py"
        code={`from pydataui import App, Modal, Drawer
from pydataui.components import Text, Button

app = App(title="Overlays")

@app.page("/")
def page():
    return pdu.Container(
        Modal(Text("Are you sure?"), title="Confirm delete", trigger=Button("Delete")),
        Drawer(Text("Filters"), title="Navigation", trigger="Open Drawer"),
    )`}
      />

      <H2 id="data">Data display</H2>
      <P>
        Metrics, tables, JSON trees and editable grids are built in. <IC>pdu.dataframe()</IC> renders pandas, Polars
        or Arrow tables; <IC>pdu.table()</IC> takes lists of dicts, lists of lists, component trees, or a callable for
        live data. Full detail on <Link href="/docs/core/data">Data &amp; charts</Link>.
      </P>
      <CodeBlock
        filename="data_display.py"
        code={`JOBS = [
    {"id": "job-101", "model": "llama-3.3-70b", "latency_ms": 14.2, "status": "done"},
    {"id": "job-102", "model": "qwen2.5:7b", "latency_ms": 8.6, "status": "running"},
]

pdu.metric("Active sessions", "2,840", delta="+12.4%")
pdu.metric("Total jobs", lambda: str(len(JOBS)), delta="live")      # callable = live value
pdu.badge("healthy", color="emerald")
pdu.table(JOBS)
pdu.table(lambda: list(reversed(JOBS)))                              # live callable rows
pdu.virtual_table(JOBS, height=320)                                  # virtualized long lists
pdu.json({"region": "us-east-1", "replicas": 6})`}
      />
      <P>
        <IC>pdu.data_editor(data, key=&quot;models_table&quot;)</IC> renders an editable spreadsheet; read edits back
        from session state under the same key. With the <IC>[data]</IC> extra, <IC>pdu.dataframe(df)</IC> accepts
        pandas / Polars / Arrow DataFrames and <IC>pdu.plotly_chart(fig)</IC> accepts Plotly figures.
      </P>

      <H2 id="charts">Charts</H2>
      <P>
        Plain Python lists work with zero extra dependencies. Multi-series data, custom colors and Plotly come along
        with <IC>pydataui[data]</IC>:
      </P>
      <CodeBlock
        filename="charts.py"
        code={`WEEK = [42, 55, 48, 61, 58, 74, 69]          # thousands of $ per day

pdu.line_chart(WEEK)
pdu.bar_chart(WEEK)
pdu.area_chart(WEEK)
pdu.scatter_chart([{"x": 1, "y": 42}, {"x": 2, "y": 55}, {"x": 3, "y": 48}], x="x", y="y")
pdu.sparkline(WEEK, color="emerald")     # zero-dependency inline SVG

# Multi-series line chart with custom palette
pdu.line_chart(
    {"labels": ["Mon", "Tue", "Wed", "Thu", "Fri"], "datasets": [
        {"label": "This week", "data": [42, 55, 48, 61, 58]},
        {"label": "Last week", "data": [38, 47, 44, 52, 50]},
    ]},
    color=["#818cf8", "#22d3ee"],
)

# Plotly figure (requires pip install "pydataui[data]")
pdu.plotly_chart(fig)`}
      />
      <P>
        Charts respect the active theme&apos;s palette and dark mode automatically. See{' '}
        <Link href="/docs/customize/themes">Themes</Link>.
      </P>

      <H2 id="chat">Chat &amp; AI blocks</H2>
      <P>
        Conversation bubbles, prompt inputs, reasoning blocks and streamed chat UIs are first-class components:
      </P>
      <CodeBlock
        filename="chat.py"
        code={`with pdu.chat_message("user"):
    pdu.write("Any memory anomalies on worker nodes?")
with pdu.chat_message("assistant"):
    pdu.write("All nodes are within normal thermal and VRAM limits.")

pdu.chat_input("Ask the operations assistant…", key="question")

pdu.thinking(
    "Checked 12 nodes; peak VRAM 71% on node-4.",
    steps=["Queried node metrics", "Compared with 7-day baseline", "Checked alert history"],
    summary="Reasoning trace",
)

pdu.prompt_chips(["Check ETL pipeline health", "Show Q4 revenue", "Summarize slow queries"])`}
      />
      <P>
        For token-by-token LLM streaming over SSE, use <IC>pdu.stream_chat(endpoint=..., title=..., suggestions=[...])</IC>{' '}
        paired with <IC>@app.ai_stream(...)</IC> — or the declarative <IC>Chat</IC> component with state-driven
        messages. Full guide: <Link href="/docs/integrations/ai">AI &amp; streaming</Link>.
      </P>

      <H2 id="next">Go deeper</H2>
      <InfoCards
        items={[
          { title: 'Forms & validation', body: <Link href="/docs/core/forms">Batched forms, Pydantic schemas, inline errors →</Link> },
          { title: 'Data & charts', body: <Link href="/docs/core/data">DataFrames, caching, SQL and data-science blocks →</Link> },
          { title: 'Themes', body: <Link href="/docs/customize/themes">52 themes, live picker and custom tokens →</Link> },
          { title: 'Cheat sheet', body: <Link href="/docs/cheat-sheet">The whole component API on one page →</Link> },
        ]}
      />
    </DocsShell>
  );
}
