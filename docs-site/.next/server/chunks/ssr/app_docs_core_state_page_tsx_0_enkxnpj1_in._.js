module.exports=[51533,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(46424),j=a.i(42630),k=b([h,i]);[h,i]=k.then?(await k)():k;let l=[{id:"how-it-works",title:"How reactivity works"},{id:"procedural",title:"Procedural session_state"},{id:"state-classes",title:"Declarative State classes"},{id:"state-objects",title:"pdu.state() objects"},{id:"live-values",title:"Live values & callables"},{id:"fragments",title:"Fragments & polling"},{id:"client-side-state",title:"Client-side state"},{id:"channels",title:"Live channels (WebSockets)"},{id:"url-state",title:"URL & query state"},{id:"choosing",title:"Which style to pick"},{id:"streamlit-migration",title:"Coming from Streamlit?"},{id:"pitfalls",title:"Pitfalls"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/core/state",toc:l,children:[(0,d.jsxs)(j.P,{children:["One idea powers everything in PyDataUI:"," ",(0,d.jsx)("strong",{children:"mutate Python state → the server re-renders only the changed HTML fragment → HTMX swaps it in the browser."})," ","There is no JavaScript on your side, no full-page reload and — unlike Streamlit — no re-execution of your whole script."]}),(0,d.jsx)(j.Q,{id:"how-it-works",children:"How reactivity works"}),(0,d.jsx)(h.f,{lang:"text",filename:"request flow",code:`browser ──event──▶ Python handler ──▶ state mutation ──▶ render fragment ──▶ HTMX swap
                     (same process: your data & models stay resident)`}),(0,d.jsx)(j.P,{children:"An event from the browser (button click, form submit, slider change) is posted to a Python handler registered on the server. The handler mutates state, PyDataUI re-renders only the affected component, and the response is swapped into the DOM in place. Your process memory — DataFrames, loaded models, DB connections — is never torn down and rebuilt."}),(0,d.jsx)(j.Q,{id:"procedural",children:"Procedural session_state"}),(0,d.jsxs)(j.P,{children:["State lives in ",(0,d.jsx)(j.e,{children:"pdu.session_state"}),", a per-user mapping. Widgets opt in with ",(0,d.jsx)(j.e,{children:"key="})," and you read the value back anywhere below — the pattern you will use for dashboards and prototypes:"]}),(0,d.jsx)(h.f,{filename:"state_procedural.py",code:`import pydataui as pdu

pdu.set_page_config(title="Controls")
pdu.slider("Batch size", 1, 64, 16, key="batch")          # key= registers the value
batch_size = pdu.session_state.get("batch", 16)           # read it back anywhere below
pdu.write(f"Running with batch size **{batch_size}**")`}),(0,d.jsx)(g.f,{kind:"warn",title:"Widgets return components, not values",children:(0,d.jsxs)("p",{children:["In procedural mode ",(0,d.jsx)(j.e,{children:'env = pdu.selectbox(..., key="env")'})," assigns the component object, not the selected string. Always read the value with ",(0,d.jsx)(j.e,{children:'pdu.session_state.get("env")'}),"."]})}),(0,d.jsx)(j.Q,{id:"state-classes",children:"Declarative State classes"}),(0,d.jsxs)(j.P,{children:["For structured apps, subclass ",(0,d.jsx)(j.e,{children:"State"}),". Typed class attributes become reactive fields, and methods become event handlers — and, when eligible, automatic REST endpoints at ",(0,d.jsx)(j.e,{children:"/api/{StateName}"})," documented at ",(0,d.jsx)(j.e,{children:"/docs"}),". This is the canonical counter:"]}),(0,d.jsx)(i.f,{path:"examples/counter_app.py"}),(0,d.jsxs)("ul",{children:[(0,d.jsxs)("li",{children:["Bind a field anywhere a value goes — ",(0,d.jsx)(j.e,{children:"Heading(CounterState.count)"})," — and it updates live."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:"on_click=CounterState.increment"})," passes the ",(0,d.jsx)("em",{children:"unbound"})," handler; PyDataUI resolves the session's own instance per request."]}),(0,d.jsx)("li",{children:"Mutating a field re-renders only the components that depend on that state."}),(0,d.jsxs)("li",{children:["The state name is case-sensitive in API paths: ",(0,d.jsx)(j.e,{children:"/api/CounterState"}),", not"," ",(0,d.jsx)(j.e,{children:"/api/counterstate"}),". Reads are open; mutations are CSRF-protected (see"," ",(0,d.jsx)(e.default,{href:"/docs/integrations/auth#csrf",children:"CSRF"}),")."]})]}),(0,d.jsx)(j.Q,{id:"state-objects",children:"pdu.state() objects"}),(0,d.jsxs)(j.P,{children:["When you want the ergonomics of ",(0,d.jsx)(j.e,{children:"State"})," inside a procedural script, call ",(0,d.jsx)(j.e,{children:"pdu.state(...)"})," to get a reactive object without writing a class. Decorate handlers with ",(0,d.jsx)(j.e,{children:"@s.action"})," and mutate fields directly:"]}),(0,d.jsx)(h.f,{filename:"live_ops.py",code:`import asyncio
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
    pdu.run(port=8000)`}),(0,d.jsxs)("p",{className:"snippet-source",children:["Full verified file in the repo: ",(0,d.jsx)("code",{children:"examples/docs/state_live.py"})," — run it with"," ",(0,d.jsx)("code",{children:"python examples/docs/state_live.py"}),"."]}),(0,d.jsx)(j.Q,{id:"live-values",children:"Live values & callables"}),(0,d.jsx)(j.P,{children:"Components that display data accept callables. PyDataUI evaluates the callable whenever the fragment is re-rendered, so the displayed value is always derived from current state rather than a stale snapshot:"}),(0,d.jsx)(h.f,{filename:"live_values.py",code:`pdu.metric("Total jobs", lambda: str(len(JOBS)), delta="live")
pdu.table(lambda: list(reversed(JOBS)))`}),(0,d.jsxs)(j.P,{children:["This pairs naturally with ",(0,d.jsx)(j.e,{children:"@pdu.cache_data"})," (cached expensive reads) and background tasks that update shared state. See ",(0,d.jsx)(e.default,{href:"/docs/core/data#caching",children:"caching"})," and"," ",(0,d.jsx)(e.default,{href:"/docs/integrations/ai#background-tasks",children:"background tasks"}),"."]}),(0,d.jsx)(j.Q,{id:"fragments",children:"Fragments & polling"}),(0,d.jsxs)(j.P,{children:["A fragment is an isolated piece of UI with its own render boundary. Interactions inside a fragment re-render only that fragment, and ",(0,d.jsx)(j.e,{children:"run_every"})," adds automatic polling:"]}),(0,d.jsx)(h.f,{filename:"fragments.py",code:`@pdu.fragment(run_every="3s")
def live_metrics():
    pdu.metric("Realtime latency", "12 ms")
    pdu.metric("Queue depth", str(queue.qsize()))

live_metrics()   # renders as an isolated fragment; polls every 3 seconds`}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"run_every"})," accepts seconds as a number or a duration string such as ",(0,d.jsx)(j.e,{children:'"3s"'}),". Combine fragments with ",(0,d.jsx)(j.e,{children:"pdu.background"})," and ",(0,d.jsx)(j.e,{children:"pdu.task_status"})," for long-running work with progress bars."]}),(0,d.jsx)(j.Q,{id:"client-side-state",children:"Client-side state (zero round-trips)"}),(0,d.jsxs)(j.P,{children:["Not every interaction needs the server. PyDataUI supports Alpine-backed client state for instant UI — toggle panels, tabs, in-browser filtering — with no network request at all. Seed a store in procedural mode with"," ",(0,d.jsx)(j.e,{children:"pdu.client_state({...})"}),", mark widgets ",(0,d.jsx)(j.e,{children:"client=True"}),", and embed a dataset once with"," ",(0,d.jsx)(j.e,{children:"pdu.client_dataset"}),":"]}),(0,d.jsx)(h.f,{filename:"client_filters.py",code:`pdu.set_page_config(title="Client filters", layout="wide")
pdu.client_state({"day_filter": "All"})
pdu.client_dataset("tips", rows)                     # embedded once at render time

with pdu.sidebar():
    pdu.selectbox("Day", ["All", "Thu", "Fri", "Sat", "Sun"], key="day_filter", client=True)

# Filtered in the browser in 0 ms — no server round-trip.
pdu.metric("Total", f"$\{total:,.2f}", dataset="tips", col="total_bill",
           agg="sum", fmt="$\{:,.2f}", filters={"day": "day_filter"})
pdu.dataframe(rows, dataset="tips", filters={"day": "day_filter"}, max_rows=25)`}),(0,d.jsxs)(j.P,{children:["In declarative code, subclass ",(0,d.jsx)(j.e,{children:"ClientState"})," and use ",(0,d.jsx)(j.e,{children:"bind="}),", ",(0,d.jsx)(j.e,{children:"show="})," and"," ",(0,d.jsx)(j.e,{children:"on_click=Field.open.toggle()"}),"; ",(0,d.jsx)(j.e,{children:"@client_computed"})," defines derived zero-round-trip formulas:"]}),(0,d.jsx)(h.f,{filename:"client_state.py",code:`from pydataui import App, ClientState, client_when, client_computed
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
    )`}),(0,d.jsx)(g.f,{kind:"tip",title:"See it run",children:(0,d.jsxs)("p",{children:["A fuller runnable example lives at ",(0,d.jsx)(j.e,{children:"examples/client_side_simple.py"})," (needs the"," ",(0,d.jsx)(j.e,{children:"pydataui[data]"})," extra for Plotly and pandas)."]})}),(0,d.jsx)(j.Q,{id:"channels",children:"Live channels (WebSockets)"}),(0,d.jsxs)(j.P,{children:["Push from the server on your own schedule — metric tickers, job progress, log tails — with an async generator channel. It is served at ",(0,d.jsx)(j.e,{children:"/_pdu/ws/{name}"})," and rendered into the page through"," ",(0,d.jsx)(j.e,{children:'with pdu.live_channel("..."):'}),":"]}),(0,d.jsx)(h.f,{filename:"channels.py",code:`@pdu.channel("metrics")
async def metrics():
    while True:
        yield pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
        await asyncio.sleep(2)

with pdu.live_channel("metrics"):
    pdu.metric("Jobs processed", str(len(JOBS)), delta="live")

# Push to every connected client from anywhere in your code:
pdu.broadcast("metrics", pdu.toast("Pipeline finished"))`}),(0,d.jsxs)(j.P,{children:["Channels run in the same process as your FastAPI app, so they can read shared state directly. For job-style work, prefer ",(0,d.jsx)(j.e,{children:"@pdu.background"})," + ",(0,d.jsx)(j.e,{children:"pdu.task_status()"})," — the polling and progress rendering are handled for you. See ",(0,d.jsx)(e.default,{href:"/docs/integrations/ai#channels",children:"WebSocket channels"}),"."]}),(0,d.jsx)(j.Q,{id:"url-state",children:"URL & query state"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"pdu.query_state({...})"})," binds URL query parameters to typed filters, coerces types, syncs"," ",(0,d.jsx)(j.e,{children:"pdu.session_state"})," and keeps the URL in sync so views are shareable and bookmarkable:"]}),(0,d.jsx)(h.f,{filename:"deep_links.py",code:`filters = pdu.query_state({"region": "Global", "year": 2026})

# GET /reports?region=EMEA&year=2025  →
# filters == {"region": "EMEA", "year": 2025}   (types coerced)
pdu.write(f"Showing **{filters['region']}** for **{filters['year']}**")`}),(0,d.jsxs)(j.P,{children:["Lists and booleans are supported too: ",(0,d.jsx)(j.e,{children:'pdu.query_state({"tags": ["all"], "active": True})'}),". Full multi-page example on"," ",(0,d.jsx)(e.default,{href:"/docs/core/routing#url-state",children:"Routing & pages"}),"."]}),(0,d.jsx)(j.Q,{id:"choosing",children:"Which style to pick?"}),(0,d.jsx)(j.s,{head:["","Procedural pdu.*","Declarative App / State"],rows:[["Best for","Prototypes, dashboards, notebooks, FastAPI-embedded UI","Multi-page apps, shared state models, auto-REST"],["Entry point",(0,d.jsx)(j.e,{children:"pdu.set_page_config(...)"},"a"),(0,d.jsx)(j.e,{children:"App(title=...)"},"b")],["State",(0,d.jsx)(j.e,{children:"pdu.session_state"},"c"),(0,d.jsxs)("span",{children:["Typed ",(0,d.jsx)(j.e,{children:"State"})," subclass fields"]},"d")],["Handlers",(0,d.jsx)(j.e,{children:"on_click=my_fn"},"e"),(0,d.jsx)(j.e,{children:"State.method or on_click=State.method"},"f")],["Auto REST + OpenAPI","Only for State objects","Yes — /api/{StateName} + /docs"],["Mix them?","Yes — same engine, same process; most real apps do","Yes"]]}),(0,d.jsx)(j.Q,{id:"streamlit-migration",children:"Coming from Streamlit?"}),(0,d.jsx)(j.P,{children:"The procedural API is deliberately Streamlit-shaped, so migration is mostly renaming — plus you gain a real FastAPI backend, Swagger docs and no full-script re-runs. Use the table below as your checklist:"}),(0,d.jsx)(j.s,{head:["Streamlit","PyDataUI","Difference to know"],rows:[[(0,d.jsx)(j.e,{children:"import streamlit as st"},"1"),(0,d.jsx)(j.e,{children:"import pydataui as pdu"},"2"),"Same procedural style"],[(0,d.jsx)(j.e,{children:"st.set_page_config(title=, layout=)"},"3"),(0,d.jsx)(j.e,{children:"pdu.set_page_config(title=, layout=, theme=)"},"4"),"theme= picks 1 of 52 themes"],[(0,d.jsx)(j.e,{children:"with st.sidebar:"},"5"),(0,d.jsx)(j.e,{children:"with pdu.sidebar():"},"6"),"Sidebar collapses with ⌘B"],["st.selectbox(l, opts) → value",(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:'pdu.selectbox(l, opts, key="name")'})," then ",(0,d.jsx)(j.e,{children:'pdu.session_state.get("name")'})]},"7"),"Widgets return components; key= is how you read values"],["st.slider(l, min, max, val)",(0,d.jsx)("span",{children:(0,d.jsx)(j.e,{children:'pdu.slider(l, min, max, val, key="name")'})},"8"),"Same session_state read-back"],[(0,d.jsx)(j.e,{children:"st.columns(3)"},"9"),(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:"pdu.columns([1,1,1])"})," or ",(0,d.jsx)(j.e,{children:"pdu.columns(3)"})]},"10"),""],[(0,d.jsx)(j.e,{children:"st.metric(l, v, delta=)"},"11"),(0,d.jsx)(j.e,{children:"pdu.metric(l, v, delta=)"},"12"),(0,d.jsx)("span",{children:"Accepts a callable for live values"},"13")],[(0,d.jsx)(j.e,{children:"st.dataframe(df)"},"14"),(0,d.jsx)(j.e,{children:"pdu.dataframe(df)"},"15"),"pandas / Polars / Arrow"],[(0,d.jsx)(j.e,{children:"st.chat_input(...)"},"16"),(0,d.jsx)(j.e,{children:"pdu.chat_input(...)"},"17"),(0,d.jsx)("span",{children:(0,d.jsx)(j.e,{children:'with pdu.chat_message("user"):'})},"18")],[(0,d.jsx)(j.e,{children:'st.session_state["x"]'},"19"),(0,d.jsx)("span",{children:(0,d.jsx)(j.e,{children:'pdu.session_state.get("x", default)'})},"20"),""],[(0,d.jsx)(j.e,{children:"st.rerun()"},"21"),"usually unnecessary","State mutation re-renders the fragment automatically"],["—",(0,d.jsx)(j.e,{children:"pdu.get_fastapi()"},"22"),"New: add routers, Depends() and middleware to the same app"],[(0,d.jsx)(j.e,{children:"streamlit run app.py"},"23"),(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:"python app.py"})," · ",(0,d.jsx)(j.e,{children:"uvicorn app:api"})]},"24"),"Swagger UI free at /docs"]]}),(0,d.jsx)(g.f,{kind:"warn",title:"The one habit to unlearn",children:(0,d.jsxs)("p",{children:["Streamlit code reads widget return values directly (",(0,d.jsx)(j.e,{children:"env = st.selectbox(...)"})," then uses"," ",(0,d.jsx)(j.e,{children:"env"}),"). In PyDataUI procedural mode, give the widget a ",(0,d.jsx)(j.e,{children:"key="})," and read"," ",(0,d.jsx)(j.e,{children:"pdu.session_state.get(key)"}),". In declarative mode, state fields just work."]})}),(0,d.jsx)(j.Q,{id:"pitfalls",children:"Pitfalls"}),(0,d.jsxs)("ul",{children:[(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Using the widget return value"})," instead of ",(0,d.jsx)(j.e,{children:"key="})," + ",(0,d.jsx)(j.e,{children:"session_state"})," — the most common migration bug."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Forgetting CSRF on API mutations"})," — POST/PUT/PATCH/DELETE calls to State endpoints need the CSRF token bound to the session cookie. Fetch it from ",(0,d.jsx)(j.e,{children:"GET /_pdu/csrf"})," and send"," ",(0,d.jsx)(j.e,{children:"X-CSRF-Token"}),"."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Storing huge DataFrames in session_state"})," — keep heavy objects in app-level caches or your database and pass references into components."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)("strong",{children:"Unbound vs bound handlers"})," — pass ",(0,d.jsx)(j.e,{children:"CounterState.increment"})," (unbound), not"," ",(0,d.jsx)(j.e,{children:"CounterState().increment"}),", so each session resolves its own instance."]})]})]})},"metadata",0,{title:"State & reactivity",description:"How PyDataUI reactivity works: session_state, State classes, actions, fragments, live values, client-side state, channels and URL state."}]),c()}catch(a){c(a)}},!1)},45709,function(a){a.n(a.i(51533))}];

//# sourceMappingURL=app_docs_core_state_page_tsx_0_enkxnpj1_in._.js.map