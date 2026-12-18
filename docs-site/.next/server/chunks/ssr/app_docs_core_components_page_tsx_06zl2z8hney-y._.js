module.exports=[16764,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(42630),j=b([h]);[h]=j.then?(await j)():j;let k=[{id:"two-ways",title:"Two ways to use components"},{id:"layout",title:"Layout"},{id:"text",title:"Text & headings"},{id:"feedback",title:"Feedback & status"},{id:"inputs",title:"Inputs & widgets"},{id:"overlays",title:"Overlays & dialogs"},{id:"data",title:"Data display"},{id:"charts",title:"Charts"},{id:"chat",title:"Chat & AI blocks"},{id:"next",title:"Go deeper"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/core/components",toc:k,children:[(0,d.jsxs)(i.P,{children:["PyDataUI ships a large component library built on Tailwind and shadcn/ui design tokens — layout, typography, forms, feedback, overlays, data tables, charts and AI chat blocks. Every component is available two ways:"," ",(0,d.jsx)("strong",{children:"procedural"})," (",(0,d.jsx)(i.e,{children:"pdu.title(...)"}),", Streamlit-shaped) and ",(0,d.jsx)("strong",{children:"declarative"})," (",(0,d.jsx)(i.e,{children:"Heading(...)"}),", ",(0,d.jsx)(i.e,{children:"Card(...)"})," returned from an ",(0,d.jsx)(i.e,{children:"@app.page"})," function). Pick per screen and mix freely."]}),(0,d.jsx)(i.Q,{id:"two-ways",children:"Two ways to use components"}),(0,d.jsx)(i.s,{head:["Family","Procedural pdu.*","Declarative components"],rows:[["Layout",(0,d.jsx)(i.e,{children:"columns, sidebar, tabs, expander, container, popover"},"1"),(0,d.jsx)(i.e,{children:"Row, Col, Grid, Flex, Stack, Container, Card, BentoGrid"},"2")],["Text",(0,d.jsx)(i.e,{children:"title, header, subheader, markdown, caption, divider"},"3"),(0,d.jsx)(i.e,{children:"Heading, Text, Paragraph, Code, Divider, Link"},"4")],["Feedback",(0,d.jsx)(i.e,{children:"success, warning, error, info, toast, progress, spinner, status"},"5"),(0,d.jsx)(i.e,{children:"Badge, Stat, Progress, Spinner"},"6")],["Inputs",(0,d.jsx)(i.e,{children:"text_input, selectbox, slider, checkbox, switch, file_uploader, chat_input, button, download_button"},"7"),(0,d.jsx)(i.e,{children:"Button, Input, Select, Slider, Form, FileUpload"},"8")],["Overlays",(0,d.jsx)(i.e,{children:"dialog, popover, toast"},"9"),(0,d.jsx)(i.e,{children:"Modal, Drawer"},"10")],["Data",(0,d.jsx)(i.e,{children:"dataframe, table, virtual_table, data_editor, metric, badge, json"},"11"),(0,d.jsx)(i.e,{children:"DataTable, Table, Stat, Badge"},"12")],["Charts",(0,d.jsx)(i.e,{children:"line_chart, bar_chart, area_chart, scatter_chart, plotly_chart, sparkline"},"13"),(0,d.jsx)(i.e,{children:"LineChart, BarChart, PlotlyChart"},"14")],["Chat / AI",(0,d.jsx)(i.e,{children:"chat_message, chat_input, stream_chat, thinking, prompt_chips"},"15"),(0,d.jsx)(i.e,{children:"Chat, ThinkingBlock, PromptChips"},"16")]]}),(0,d.jsxs)(g.f,{kind:"info",title:"Import style",children:[(0,d.jsxs)("p",{children:["In procedural scripts everything hangs off the ",(0,d.jsx)(i.e,{children:"pdu"})," namespace. In declarative modules import from"," ",(0,d.jsx)(i.e,{children:"pydataui.components"})," (and top-level ",(0,d.jsx)(i.e,{children:"pydataui"})," for ",(0,d.jsx)(i.e,{children:"App"}),", ",(0,d.jsx)(i.e,{children:"State"}),","," ",(0,d.jsx)(i.e,{children:"Row"}),", ",(0,d.jsx)(i.e,{children:"Col"}),", ",(0,d.jsx)(i.e,{children:"Chat"})," and friends):"]}),(0,d.jsx)(h.f,{lang:"python",filename:"imports.py",code:`import pydataui as pdu                                       # pdu.title(...)
from pydataui import App, State                              # declarative core
from pydataui.components import Container, Card, Heading     # component classes`})]}),(0,d.jsx)(i.Q,{id:"layout",children:"Layout"}),(0,d.jsxs)(i.P,{children:[(0,d.jsx)(i.e,{children:"pdu.columns()"})," returns column contexts; ",(0,d.jsx)(i.e,{children:"with pdu.sidebar():"})," routes everything inside the block to the sidebar (collapsible with ⌘B); ",(0,d.jsx)(i.e,{children:"pdu.expander()"})," creates a collapsible panel and"," ",(0,d.jsx)(i.e,{children:"pdu.tabs()"})," returns tab contexts."]}),(0,d.jsx)(h.f,{filename:"layout.py",code:`import pydataui as pdu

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
    pdu.download_button("Download JSON", data={"ok": True}, file_name="export.json", mime="application/json")`}),(0,d.jsxs)(i.P,{children:["Declarative equivalents — ",(0,d.jsx)(i.e,{children:"Container"}),", ",(0,d.jsx)(i.e,{children:"Card"}),", ",(0,d.jsx)(i.e,{children:"Row"}),", ",(0,d.jsx)(i.e,{children:"Col"}),", ",(0,d.jsx)(i.e,{children:"Grid"}),","," ",(0,d.jsx)(i.e,{children:"Flex"}),", ",(0,d.jsx)(i.e,{children:"Stack"}),", ",(0,d.jsx)(i.e,{children:"BentoGrid"})," — accept children positionally or via ",(0,d.jsx)(i.e,{children:"children=[...]"})," ","and style with Tailwind ",(0,d.jsx)(i.e,{children:"class_name"}),":"]}),(0,d.jsx)(h.f,{filename:"layout_declarative.py",code:`from pydataui import App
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
    )`}),(0,d.jsx)(i.Q,{id:"text",children:"Text & headings"}),(0,d.jsx)(h.f,{filename:"text.py",code:`pdu.title("GPU Cluster Telemetry")      # <h1>
pdu.header("Section")                   # <h2>
pdu.subheader("24-hour trend")          # <h3>
pdu.markdown("Supports **markdown**, \`inline code\`, and [links](https://example.com).")
pdu.caption("Updated 2 minutes ago")
pdu.code("SELECT count(*) FROM jobs WHERE status = 'done'", language="sql")
pdu.divider()`}),(0,d.jsx)(i.Q,{id:"feedback",children:"Feedback & status"}),(0,d.jsx)(h.f,{filename:"feedback.py",code:`pdu.success("All nodes operational.")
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

pdu.json({"nodes": 12, "healthy": 12})  # collapsible JSON viewer`}),(0,d.jsx)(i.Q,{id:"inputs",children:"Inputs & widgets"}),(0,d.jsx)(g.f,{kind:"warn",title:"Remember the rule",children:(0,d.jsxs)("p",{children:["Every input takes ",(0,d.jsx)(i.e,{children:"key="}),"; read its value from ",(0,d.jsx)(i.e,{children:"pdu.session_state"}),". Writing"," ",(0,d.jsx)(i.e,{children:"x = pdu.text_input(...)"})," stores the component, not the string."]})}),(0,d.jsx)(h.f,{filename:"inputs.py",code:`pdu.text_input("Dataset name", key="dataset", placeholder="orders")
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
pdu.download_button("Export CSV", data=csv_bytes, file_name="metrics.csv", mime="text/csv")`}),(0,d.jsxs)(i.P,{children:["A click handler is just a function. Fill ",(0,d.jsx)(i.e,{children:"session_state"})," or mutate your reactive state inside it and the affected fragment re-renders:"]}),(0,d.jsx)(h.f,{filename:"handlers.py",code:`def run_eval():
    model = pdu.session_state.get("model", "qwen2.5:7b")
    pdu.session_state["result"] = evaluate(model)     # triggers a fragment re-render

pdu.button("Run evaluation", on_click=run_eval)
result = pdu.session_state.get("result")
if result:
    pdu.success(f"Accuracy: {result['accuracy']:.2%}")`}),(0,d.jsx)(i.Q,{id:"overlays",children:"Overlays & dialogs"}),(0,d.jsxs)(i.P,{children:[(0,d.jsx)(i.e,{children:"pdu.dialog(title)"})," works as a context manager or as a decorator and renders a modal overlay. In declarative trees use ",(0,d.jsx)(i.e,{children:"Modal"})," and ",(0,d.jsx)(i.e,{children:"Drawer"}),"; ",(0,d.jsx)(i.e,{children:"pdu.popover()"})," anchors floating content to a trigger and ",(0,d.jsx)(i.e,{children:"pdu.toast()"})," shows transient notifications."]}),(0,d.jsx)(h.f,{filename:"overlays.py",code:`# Context manager form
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
    pdu.write("Any components can live inside a popover.")`}),(0,d.jsx)(h.f,{filename:"modals_declarative.py",code:`from pydataui import App, Modal, Drawer
from pydataui.components import Text, Button

app = App(title="Overlays")

@app.page("/")
def page():
    return pdu.Container(
        Modal(Text("Are you sure?"), title="Confirm delete", trigger=Button("Delete")),
        Drawer(Text("Filters"), title="Navigation", trigger="Open Drawer"),
    )`}),(0,d.jsx)(i.Q,{id:"data",children:"Data display"}),(0,d.jsxs)(i.P,{children:["Metrics, tables, JSON trees and editable grids are built in. ",(0,d.jsx)(i.e,{children:"pdu.dataframe()"})," renders pandas, Polars or Arrow tables; ",(0,d.jsx)(i.e,{children:"pdu.table()"})," takes lists of dicts, lists of lists, component trees, or a callable for live data. Full detail on ",(0,d.jsx)(e.default,{href:"/docs/core/data",children:"Data & charts"}),"."]}),(0,d.jsx)(h.f,{filename:"data_display.py",code:`JOBS = [
    {"id": "job-101", "model": "llama-3.3-70b", "latency_ms": 14.2, "status": "done"},
    {"id": "job-102", "model": "qwen2.5:7b", "latency_ms": 8.6, "status": "running"},
]

pdu.metric("Active sessions", "2,840", delta="+12.4%")
pdu.metric("Total jobs", lambda: str(len(JOBS)), delta="live")      # callable = live value
pdu.badge("healthy", color="emerald")
pdu.table(JOBS)
pdu.table(lambda: list(reversed(JOBS)))                              # live callable rows
pdu.virtual_table(JOBS, height=320)                                  # virtualized long lists
pdu.json({"region": "us-east-1", "replicas": 6})`}),(0,d.jsxs)(i.P,{children:[(0,d.jsx)(i.e,{children:'pdu.data_editor(data, key="models_table")'})," renders an editable spreadsheet; read edits back from session state under the same key. With the ",(0,d.jsx)(i.e,{children:"[data]"})," extra, ",(0,d.jsx)(i.e,{children:"pdu.dataframe(df)"})," accepts pandas / Polars / Arrow DataFrames and ",(0,d.jsx)(i.e,{children:"pdu.plotly_chart(fig)"})," accepts Plotly figures."]}),(0,d.jsx)(i.Q,{id:"charts",children:"Charts"}),(0,d.jsxs)(i.P,{children:["Plain Python lists work with zero extra dependencies. Multi-series data, custom colors and Plotly come along with ",(0,d.jsx)(i.e,{children:"pydataui[data]"}),":"]}),(0,d.jsx)(h.f,{filename:"charts.py",code:`WEEK = [42, 55, 48, 61, 58, 74, 69]          # thousands of $ per day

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
pdu.plotly_chart(fig)`}),(0,d.jsxs)(i.P,{children:["Charts respect the active theme's palette and dark mode automatically. See"," ",(0,d.jsx)(e.default,{href:"/docs/customize/themes",children:"Themes"}),"."]}),(0,d.jsx)(i.Q,{id:"chat",children:"Chat & AI blocks"}),(0,d.jsx)(i.P,{children:"Conversation bubbles, prompt inputs, reasoning blocks and streamed chat UIs are first-class components:"}),(0,d.jsx)(h.f,{filename:"chat.py",code:`with pdu.chat_message("user"):
    pdu.write("Any memory anomalies on worker nodes?")
with pdu.chat_message("assistant"):
    pdu.write("All nodes are within normal thermal and VRAM limits.")

pdu.chat_input("Ask the operations assistant…", key="question")

pdu.thinking(
    "Checked 12 nodes; peak VRAM 71% on node-4.",
    steps=["Queried node metrics", "Compared with 7-day baseline", "Checked alert history"],
    summary="Reasoning trace",
)

pdu.prompt_chips(["Check ETL pipeline health", "Show Q4 revenue", "Summarize slow queries"])`}),(0,d.jsxs)(i.P,{children:["For token-by-token LLM streaming over SSE, use ",(0,d.jsx)(i.e,{children:"pdu.stream_chat(endpoint=..., title=..., suggestions=[...])"})," ","paired with ",(0,d.jsx)(i.e,{children:"@app.ai_stream(...)"})," — or the declarative ",(0,d.jsx)(i.e,{children:"Chat"})," component with state-driven messages. Full guide: ",(0,d.jsx)(e.default,{href:"/docs/integrations/ai",children:"AI & streaming"}),"."]}),(0,d.jsx)(i.Q,{id:"next",children:"Go deeper"}),(0,d.jsx)(i.K,{items:[{title:"Forms & validation",body:(0,d.jsx)(e.default,{href:"/docs/core/forms",children:"Batched forms, Pydantic schemas, inline errors →"})},{title:"Data & charts",body:(0,d.jsx)(e.default,{href:"/docs/core/data",children:"DataFrames, caching, SQL and data-science blocks →"})},{title:"Themes",body:(0,d.jsx)(e.default,{href:"/docs/customize/themes",children:"52 themes, live picker and custom tokens →"})},{title:"Cheat sheet",body:(0,d.jsx)(e.default,{href:"/docs/cheat-sheet",children:"The whole component API on one page →"})}]})]})},"metadata",0,{title:"Components",description:"The PyDataUI component gallery: layout, inputs, feedback, overlays, data display, charts and chat — procedural pdu.* calls and declarative equivalents."}]),c()}catch(a){c(a)}},!1)},25289,function(a){a.n(a.i(16764))}];

//# sourceMappingURL=app_docs_core_components_page_tsx_06zl2z8hney-y._.js.map