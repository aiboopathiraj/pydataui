module.exports=[89125,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(46424),j=a.i(42630),k=b([h,i]);[h,i]=k.then?(await k)():k;let l=[{id:"chat-ui",title:"AI copilot chat"},{id:"how-chat-works",title:"How the copilot fits together"},{id:"sse-streaming",title:"SSE token streaming"},{id:"ai-blocks",title:"Streaming building blocks"},{id:"background-tasks",title:"Background tasks"},{id:"channels",title:"WebSocket channels"},{id:"next",title:"Related"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/integrations/ai",toc:l,children:[(0,d.jsx)(j.P,{children:"PyDataUI treats AI interfaces as first-class UI: conversation components, token-by-token streaming over Server-Sent Events, tool-call rendering, citations, background jobs and WebSocket channels — all without writing JavaScript. Because UI and model client share a process, you can import your model or HTTP client directly in the same handler."}),(0,d.jsx)(j.Q,{id:"chat-ui",children:"AI copilot chat"}),(0,d.jsxs)(j.P,{children:["A production-shaped copilot UI: reactive state object, an ",(0,d.jsx)(j.e,{children:"@s.action"})," agent step, and a ",(0,d.jsx)(j.e,{children:"Chat"})," ","component with suggestion chips, loading state and a clear button. Swap the mock responder for Ollama, OpenAI or any HTTP LLM and the UI code does not change:"]}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:"pip install pydataui httpx"}),(0,d.jsx)(i.f,{path:"examples/docs/ai_copilot.py"}),(0,d.jsxs)(j.P,{children:["Run it with ",(0,d.jsx)(j.e,{children:"python examples/docs/ai_copilot.py"}),' and ask about "pipeline" or "model" to hit the mock agent branches. To go live, replace the mock reply in ',(0,d.jsx)(j.e,{children:"handle_chat"})," with a real model call — the UI code stays exactly the same."]}),(0,d.jsx)(j.Q,{id:"how-chat-works",children:"How the copilot fits together"}),(0,d.jsxs)("ul",{children:[(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:"pdu.state(messages=[...], is_loading=False, ...)"})," creates a reactive session state object; mutating"," ",(0,d.jsx)(j.e,{children:"s.messages"}),", ",(0,d.jsx)(j.e,{children:"s.is_loading"})," or ",(0,d.jsx)(j.e,{children:"s.total_tokens"})," re-renders the affected components."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:"@s.action def handle_chat(message, **kwargs)"})," is the handler the chat bubble dispatches to. Sync or async both work; each session has its own isolated state."]}),(0,d.jsxs)("li",{children:[(0,d.jsx)(j.e,{children:"pdu.Chat(messages=s.messages, on_send=handle_chat, on_clear=clear_chat, suggestions=[...], loading=s.is_loading, title=..., placeholder=...)"})," ","renders bubbles, auto-scroll, loading indicators, suggestion chips and the input bar."]}),(0,d.jsxs)("li",{children:["The rest of the page binds live fields — ",(0,d.jsx)(j.e,{children:"pdu.Badge(s.model_name)"}),","," ",(0,d.jsx)(j.e,{children:'pdu.Badge(f"Tokens: {s.total_tokens}")'})," — so header metrics update as the conversation grows."]})]}),(0,d.jsx)(h.f,{filename:"copilot_handler.py",code:`s = pdu.state(messages=[{"role": "assistant", "content": "Ask me about pipelines or models."}], is_loading=False)

@s.action
def handle_chat(message: str = "", **kwargs):
    if not message.strip():
        return
    s.messages.append({"role": "user", "content": message.strip()})
    s.is_loading = True
    reply = my_agent(message)                 # direct Python call — same process
    s.messages.append({"role": "assistant", "content": reply})
    s.is_loading = False

pdu.Chat(messages=s.messages, on_send=handle_chat, suggestions=["Check pipeline health"], loading=s.is_loading)`}),(0,d.jsx)(j.Q,{id:"sse-streaming",children:"SSE token streaming"}),(0,d.jsxs)(j.P,{children:["For token-by-token output, register an async generator with ",(0,d.jsx)(j.e,{children:"@app.ai_stream(path)"})," and mount the streaming chat UI with ",(0,d.jsx)(j.e,{children:"pdu.stream_chat(endpoint=...)"}),". The endpoint streams Server-Sent Events; the browser UI posts messages and renders tokens, tool calls, components and citations as they arrive:"]}),(0,d.jsx)(i.f,{path:"examples/docs/ai_streaming.py"}),(0,d.jsxs)(j.P,{children:["Run it with ",(0,d.jsx)(j.e,{children:"python examples/docs/ai_streaming.py"})," and open ",(0,d.jsx)(j.e,{children:"http://127.0.0.1:8000"}),". The stream endpoint is ",(0,d.jsx)(j.e,{children:"POST /_pdu/ai/chat"}),"; it is public in this example (",(0,d.jsx)(j.e,{children:"public=True"})," by default) and CSRF-protected — the bundled UI includes the token automatically."]}),(0,d.jsx)(g.f,{kind:"tip",title:"Calling the stream endpoint yourself",children:(0,d.jsxs)("p",{children:["Session-cookie clients (curl, tests) must send ",(0,d.jsx)(j.e,{children:"X-CSRF-Token"})," obtained from"," ",(0,d.jsx)(j.e,{children:"GET /_pdu/csrf"})," along with their session cookie. The response content type is"," ",(0,d.jsx)(j.e,{children:"text/event-stream"}),". Browser code using ",(0,d.jsx)(j.e,{children:"pdu.stream_chat()"})," needs no manual token handling."]})}),(0,d.jsx)(j.Q,{id:"ai-blocks",children:"Streaming building blocks"}),(0,d.jsxs)(j.P,{children:["Inside an ",(0,d.jsx)(j.e,{children:"@app.ai_stream"})," generator you can yield four event helpers. Yield them in the order you want the UI to show them:"]}),(0,d.jsx)(h.f,{filename:"ai_events.py",code:`from pydataui import App
import pydataui as pdu

app = App(title="Streaming Copilot", theme="linear")

@app.ai_stream("/_pdu/ai/chat")
async def copilot(message: str = "", history=None):
    yield pdu.ai_token("Checking the warehouse… ")

    yield pdu.ai_tool_call(
        "sql_runner",
        status="running",
        input={"sql": "SELECT region, SUM(amount) FROM orders GROUP BY region"},
    )
    result = run_sql("SELECT region, SUM(amount) FROM orders GROUP BY region")
    yield pdu.ai_tool_call("sql_runner", status="done", output=f"{len(result)} rows")

    yield pdu.ai_token("EMEA grew 42% QoQ. ")
    yield pdu.ai_component(pdu.badge("Verified by sql_runner", variant="success"))
    yield pdu.ai_citation("Q4 Revenue Report", url="https://example.com/q4", snippet="EMEA revenue +42% QoQ")`}),(0,d.jsx)(j.s,{head:["Event","Renders"],rows:[[(0,d.jsx)(j.e,{children:"pdu.ai_token(text)"},"a"),"Streaming assistant text — appended incrementally as tokens arrive"],[(0,d.jsx)(j.e,{children:"pdu.ai_tool_call(name, status=..., input=..., output=...)"},"b"),"Collapsible tool / function-call trace with running and done states"],[(0,d.jsx)(j.e,{children:"pdu.ai_component(component)"},"c"),"Any live PyDataUI component embedded inline in the answer (badges, metrics, tables)"],[(0,d.jsx)(j.e,{children:"pdu.ai_citation(title, url=..., snippet=...)"},"d"),"Source citation card with link and snippet"]]}),(0,d.jsx)(j.P,{children:"Pair the generator with the UI in the same app:"}),(0,d.jsx)(h.f,{filename:"stream_ui.py",code:`@pdu.page("/", public=True)
def home():
    return pdu.Container(
        pdu.Heading("Streaming Copilot", level=1),
        pdu.stream_chat(
            endpoint="/_pdu/ai/chat",
            title="Ask your data",
            suggestions=["Which region grew fastest?", "Show Q4 revenue"],
        ),
        class_name="max-w-3xl py-8",
    )`}),(0,d.jsx)(j.Q,{id:"background-tasks",children:"Background tasks"}),(0,d.jsxs)(j.P,{children:["Decorate a function with ",(0,d.jsx)(j.e,{children:"@pdu.background"})," to run it off the request thread and return a task id immediately. Call ",(0,d.jsx)(j.e,{children:"pdu.task_progress(pct, message)"})," from inside the job and render"," ",(0,d.jsx)(j.e,{children:"pdu.task_status(task_id, label=...)"})," on the page for a live progress bar:"]}),(0,d.jsx)(i.f,{path:"examples/docs/background_jobs.py"}),(0,d.jsxs)(j.P,{children:["Run it with ",(0,d.jsx)(j.e,{children:"python examples/docs/background_jobs.py"}),". Clicking ",(0,d.jsx)("em",{children:"Start training"})," returns immediately with a task id; the progress bar updates as the worker thread reports epochs, and the final message renders ",(0,d.jsx)(j.e,{children:"Trained 8 epochs — accuracy 0.964"}),"."]}),(0,d.jsx)(h.f,{filename:"background_modes.py",code:`@pdu.background                      # default: mode="thread" — I/O-bound work, model calls
def fetch_reports():
    ...

@pdu.background(mode="process")      # CPU-bound work: separate process, escapes the GIL
def train_model():
    ...`}),(0,d.jsx)(g.f,{kind:"warn",title:"In-process by design",children:(0,d.jsxs)("p",{children:["Background tasks live inside your app process. They are ideal for progress UI and short jobs, but they do not survive restarts and do not coordinate across workers. For durable, cross-restart jobs use Celery or ARQ over Redis. In tests, ",(0,d.jsx)(j.e,{children:"from pydataui import tasks; tasks.registry.wait(task_id, timeout=10)"})," waits for completion deterministically."]})}),(0,d.jsxs)(j.P,{children:["Related helpers exported by the runtime: ",(0,d.jsx)(j.e,{children:"pdu.get_task(task_id)"}),", ",(0,d.jsx)(j.e,{children:"pdu.cancel_task(task_id)"})," and"," ",(0,d.jsx)(j.e,{children:"pdu.broadcast(channel, message)"}),"."]}),(0,d.jsx)(j.Q,{id:"channels",children:"WebSocket channels"}),(0,d.jsxs)(j.P,{children:["For continuous server-pushed streams — metric tickers, log tails, agent progress — register an async generator channel. It is served at ",(0,d.jsx)(j.e,{children:"/_pdu/ws/{name}"})," and mounted into the page with"," ",(0,d.jsx)(j.e,{children:"pdu.live_channel(name)"}),":"]}),(0,d.jsx)(h.f,{filename:"channels.py",code:`@pdu.channel("metrics")
async def metrics():
    while True:
        yield pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
        await asyncio.sleep(2)

# In the page — the component tree streams in over the WebSocket:
with pdu.live_channel("metrics"):
    pdu.metric("Jobs processed", str(len(JOBS)), delta="live")

# Push a one-off update to every connected client (returns client count):
clients = pdu.broadcast("metrics", pdu.toast("Pipeline finished"))`}),(0,d.jsxs)(j.P,{children:["A complete runnable example combining ",(0,d.jsx)(j.e,{children:"pdu.state"}),", ",(0,d.jsx)(j.e,{children:"@s.action"}),", a channel and live tables lives at"," ",(0,d.jsx)(j.e,{children:"examples/docs/state_live.py"})," — also shown on the"," ",(0,d.jsx)(e.default,{href:"/docs/core/state#channels",children:"State & reactivity"})," page."]}),(0,d.jsx)(j.Q,{id:"next",children:"Related"}),(0,d.jsx)(j.K,{items:[{title:"Chat components",body:(0,d.jsx)(e.default,{href:"/docs/core/components#chat",children:"chat_message, thinking, prompt_chips and more →"})},{title:"State & actions",body:(0,d.jsx)(e.default,{href:"/docs/core/state",children:"pdu.state, @s.action and live values →"})},{title:"FastAPI streaming",body:(0,d.jsx)(e.default,{href:"/docs/integrations/fastapi",children:"Mount AI routes alongside the rest of your API →"})},{title:"Production limits",body:(0,d.jsx)(e.default,{href:"/docs/deployment#capabilities-limitations",children:"What background tasks do and do not guarantee →"})}]})]})},"metadata",0,{title:"AI & streaming",description:"Build AI copilots in PyDataUI: the Chat component, SSE token streaming with ai_stream + stream_chat, background tasks and WebSocket channels."}]),c()}catch(a){c(a)}},!1)},65305,function(a){a.n(a.i(89125))}];

//# sourceMappingURL=app_docs_integrations_ai_page_tsx_0qq4ote-1gkjq._.js.map