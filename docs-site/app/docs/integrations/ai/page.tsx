import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'AI & streaming',
  description:
    'Build AI copilots in PyDataUI: the Chat component, SSE token streaming with ai_stream + stream_chat, background tasks and WebSocket channels.',
};

const toc = [
  { id: 'chat-ui', title: 'AI copilot chat' },
  { id: 'how-chat-works', title: 'How the copilot fits together' },
  { id: 'sse-streaming', title: 'SSE token streaming' },
  { id: 'ai-blocks', title: 'Streaming building blocks' },
  { id: 'background-tasks', title: 'Background tasks' },
  { id: 'channels', title: 'WebSocket channels' },
  { id: 'next', title: 'Related' },
];

export default function AiPage() {
  return (
    <DocsShell href="/docs/integrations/ai" toc={toc}>
      <P>
        PyDataUI treats AI interfaces as first-class UI: conversation components, token-by-token streaming over
        Server-Sent Events, tool-call rendering, citations, background jobs and WebSocket channels — all without
        writing JavaScript. Because UI and model client share a process, you can import your model or HTTP client
        directly in the same handler.
      </P>

      <H2 id="chat-ui">AI copilot chat</H2>
      <P>
        A production-shaped copilot UI: reactive state object, an <IC>@s.action</IC> agent step, and a <IC>Chat</IC>{' '}
        component with suggestion chips, loading state and a clear button. Swap the mock responder for Ollama, OpenAI
        or any HTTP LLM and the UI code does not change:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={'pip install pydataui httpx'}
      />
      <CodeFile path="examples/docs/ai_copilot.py" />
      <P>
        Run it with <IC>python examples/docs/ai_copilot.py</IC> and ask about &quot;pipeline&quot; or &quot;model&quot;
        to hit the mock agent branches. To go live, replace the mock reply in <IC>handle_chat</IC> with a real model
        call — the UI code stays exactly the same.
      </P>

      <H2 id="how-chat-works">How the copilot fits together</H2>
      <ul>
        <li>
          <IC>pdu.state(messages=[...], is_loading=False, ...)</IC> creates a reactive session state object; mutating{' '}
          <IC>s.messages</IC>, <IC>s.is_loading</IC> or <IC>s.total_tokens</IC> re-renders the affected components.
        </li>
        <li>
          <IC>@s.action def handle_chat(message, **kwargs)</IC> is the handler the chat bubble dispatches to. Sync or
          async both work; each session has its own isolated state.
        </li>
        <li>
          <IC>
            pdu.Chat(messages=s.messages, on_send=handle_chat, on_clear=clear_chat, suggestions=[...],
            loading=s.is_loading, title=..., placeholder=...)
          </IC>{' '}
          renders bubbles, auto-scroll, loading indicators, suggestion chips and the input bar.
        </li>
        <li>
          The rest of the page binds live fields — <IC>pdu.Badge(s.model_name)</IC>,{' '}
          <IC>pdu.Badge(f&quot;Tokens: &#123;s.total_tokens&#125;&quot;)</IC> — so header metrics update as the
          conversation grows.
        </li>
      </ul>
      <CodeBlock
        filename="copilot_handler.py"
        code={`s = pdu.state(messages=[{"role": "assistant", "content": "Ask me about pipelines or models."}], is_loading=False)

@s.action
def handle_chat(message: str = "", **kwargs):
    if not message.strip():
        return
    s.messages.append({"role": "user", "content": message.strip()})
    s.is_loading = True
    reply = my_agent(message)                 # direct Python call — same process
    s.messages.append({"role": "assistant", "content": reply})
    s.is_loading = False

pdu.Chat(messages=s.messages, on_send=handle_chat, suggestions=["Check pipeline health"], loading=s.is_loading)`}
      />

      <H2 id="sse-streaming">SSE token streaming</H2>
      <P>
        For token-by-token output, register an async generator with <IC>@app.ai_stream(path)</IC> and mount the
        streaming chat UI with <IC>pdu.stream_chat(endpoint=...)</IC>. The endpoint streams Server-Sent Events; the
        browser UI posts messages and renders tokens, tool calls, components and citations as they arrive:
      </P>
      <CodeFile path="examples/docs/ai_streaming.py" />
      <P>
        Run it with <IC>python examples/docs/ai_streaming.py</IC> and open <IC>http://127.0.0.1:8000</IC>. The stream
        endpoint is <IC>POST /_pdu/ai/chat</IC>; it is public in this example (<IC>public=True</IC> by default) and
        CSRF-protected — the bundled UI includes the token automatically.
      </P>
      <Callout kind="tip" title="Calling the stream endpoint yourself">
        <p>
          Session-cookie clients (curl, tests) must send <IC>X-CSRF-Token</IC> obtained from{' '}
          <IC>GET /_pdu/csrf</IC> along with their session cookie. The response content type is{' '}
          <IC>text/event-stream</IC>. Browser code using <IC>pdu.stream_chat()</IC> needs no manual token handling.
        </p>
      </Callout>

      <H2 id="ai-blocks">Streaming building blocks</H2>
      <P>
        Inside an <IC>@app.ai_stream</IC> generator you can yield four event helpers. Yield them in the order you want
        the UI to show them:
      </P>
      <CodeBlock
        filename="ai_events.py"
        code={`from pydataui import App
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
    yield pdu.ai_citation("Q4 Revenue Report", url="https://example.com/q4", snippet="EMEA revenue +42% QoQ")`}
      />
      <Table
        head={['Event', 'Renders']}
        rows={[
          [<IC key="a">pdu.ai_token(text)</IC>, 'Streaming assistant text — appended incrementally as tokens arrive'],
          [<IC key="b">pdu.ai_tool_call(name, status=..., input=..., output=...)</IC>, 'Collapsible tool / function-call trace with running and done states'],
          [<IC key="c">pdu.ai_component(component)</IC>, 'Any live PyDataUI component embedded inline in the answer (badges, metrics, tables)'],
          [<IC key="d">pdu.ai_citation(title, url=..., snippet=...)</IC>, 'Source citation card with link and snippet'],
        ]}
      />
      <P>
        Pair the generator with the UI in the same app:
      </P>
      <CodeBlock
        filename="stream_ui.py"
        code={`@pdu.page("/", public=True)
def home():
    return pdu.Container(
        pdu.Heading("Streaming Copilot", level=1),
        pdu.stream_chat(
            endpoint="/_pdu/ai/chat",
            title="Ask your data",
            suggestions=["Which region grew fastest?", "Show Q4 revenue"],
        ),
        class_name="max-w-3xl py-8",
    )`}
      />

      <H2 id="background-tasks">Background tasks</H2>
      <P>
        Decorate a function with <IC>@pdu.background</IC> to run it off the request thread and return a task id
        immediately. Call <IC>pdu.task_progress(pct, message)</IC> from inside the job and render{' '}
        <IC>pdu.task_status(task_id, label=...)</IC> on the page for a live progress bar:
      </P>
      <CodeFile path="examples/docs/background_jobs.py" />
      <P>
        Run it with <IC>python examples/docs/background_jobs.py</IC>. Clicking <em>Start training</em> returns
        immediately with a task id; the progress bar updates as the worker thread reports epochs, and the final
        message renders <IC>Trained 8 epochs — accuracy 0.964</IC>.
      </P>
      <CodeBlock
        filename="background_modes.py"
        code={`@pdu.background                      # default: mode="thread" — I/O-bound work, model calls
def fetch_reports():
    ...

@pdu.background(mode="process")      # CPU-bound work: separate process, escapes the GIL
def train_model():
    ...`}
      />
      <Callout kind="warn" title="In-process by design">
        <p>
          Background tasks live inside your app process. They are ideal for progress UI and short jobs, but they do not
          survive restarts and do not coordinate across workers. For durable, cross-restart jobs use Celery or ARQ over
          Redis. In tests, <IC>from pydataui import tasks; tasks.registry.wait(task_id, timeout=10)</IC> waits for
          completion deterministically.
        </p>
      </Callout>
      <P>
        Related helpers exported by the runtime: <IC>pdu.get_task(task_id)</IC>, <IC>pdu.cancel_task(task_id)</IC> and{' '}
        <IC>pdu.broadcast(channel, message)</IC>.
      </P>

      <H2 id="channels">WebSocket channels</H2>
      <P>
        For continuous server-pushed streams — metric tickers, log tails, agent progress — register an async generator
        channel. It is served at <IC>/_pdu/ws/&#123;name&#125;</IC> and mounted into the page with{' '}
        <IC>pdu.live_channel(name)</IC>:
      </P>
      <CodeBlock
        filename="channels.py"
        code={`@pdu.channel("metrics")
async def metrics():
    while True:
        yield pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
        await asyncio.sleep(2)

# In the page — the component tree streams in over the WebSocket:
with pdu.live_channel("metrics"):
    pdu.metric("Jobs processed", str(len(JOBS)), delta="live")

# Push a one-off update to every connected client (returns client count):
clients = pdu.broadcast("metrics", pdu.toast("Pipeline finished"))`}
      />
      <P>
        A complete runnable example combining <IC>pdu.state</IC>, <IC>@s.action</IC>, a channel and live tables lives at{' '}
        <IC>examples/docs/state_live.py</IC> — also shown on the{' '}
        <Link href="/docs/core/state#channels">State &amp; reactivity</Link> page.
      </P>

      <H2 id="next">Related</H2>
      <InfoCards
        items={[
          { title: 'Chat components', body: <Link href="/docs/core/components#chat">chat_message, thinking, prompt_chips and more →</Link> },
          { title: 'State & actions', body: <Link href="/docs/core/state">pdu.state, @s.action and live values →</Link> },
          { title: 'FastAPI streaming', body: <Link href="/docs/integrations/fastapi">Mount AI routes alongside the rest of your API →</Link> },
          { title: 'Production limits', body: <Link href="/docs/deployment#capabilities-limitations">What background tasks do and do not guarantee →</Link> },
        ]}
      />
    </DocsShell>
  );
}
