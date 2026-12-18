import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'FastAPI embedding',
  description:
    'Embed PyDataUI in FastAPI or mount it into an existing service: get_fastapi(), APIRouter, Depends(), middleware, BackgroundTasks and shared memory.',
};

const toc = [
  { id: 'complete-example', title: 'Complete example' },
  { id: 'shared-memory', title: 'Shared memory, shared process' },
  { id: 'get-fastapi', title: 'Get the real FastAPI app' },
  { id: 'standard-features', title: 'Depends, middleware & tasks' },
  { id: 'mount', title: 'Mount into an existing app' },
  { id: 'entrypoints', title: 'ASGI entry points' },
  { id: 'next', title: 'Next' },
];

export default function FastApiPage() {
  return (
    <DocsShell href="/docs/integrations/fastapi" toc={toc}>
      <P>
        The killer feature: <strong>the UI and your API are the same process, the same memory.</strong> No CORS
        configuration, no HTTP hop between frontend and backend, no duplicated Pydantic models. PyDataUI is not a
        wrapper around FastAPI — it <em>is</em> a FastAPI app with a reactive Python UI layer on top.
      </P>

      <H2 id="complete-example">Complete example</H2>
      <P>
        One file with a PyDataUI dashboard, an <IC>APIRouter</IC> under <IC>/api/v1</IC>, a Pydantic request model and a
        shared in-memory <IC>JOBS</IC> list. The UI shows how many jobs the API has accepted; the API appends to the
        same list the UI reads.
      </P>
      <CodeFile path="examples/docs/fastapi_mount.py" />
      <CodeBlock lang="bash" filename="terminal" code={'python examples/docs/fastapi_mount.py                 # PyDataUI launcher (UI + /docs)\nuvicorn fastapi_mount:api --reload --port 8000     # or plain uvicorn — same result'} />
      <P>
        Then open:
      </P>
      <ul>
        <li>
          <IC>http://127.0.0.1:8000/</IC> — the UI dashboard
        </li>
        <li>
          <IC>http://127.0.0.1:8000/api/v1/health</IC> — JSON: <IC>&#123;&quot;status&quot;: &quot;healthy&quot;, &quot;jobs&quot;: 0&#125;</IC>
        </li>
        <li>
          <IC>http://127.0.0.1:8000/docs</IC> — interactive Swagger for every route
        </li>
      </ul>

      <H2 id="shared-memory">Shared memory, shared process</H2>
      <P>
        In the example, <IC>POST /api/v1/infer</IC> appends a dict to the module-level <IC>JOBS</IC> list, and the page
        handler renders <IC>len(JOBS)</IC>. There is no database round-trip, no HTTP request from the page to the API and
        no JSON serialization between them — they touch the same Python object.
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`$ curl -s -X POST localhost:8000/api/v1/infer \\
    -H 'Content-Type: application/json' \\
    -d '{"prompt": "summarize Q4 revenue", "model": "llama-3.3-70b"}'
{"id":"job-102","model":"llama-3.3-70b","latency_ms":12.0}

$ curl -s localhost:8000/api/v1/health
{"status":"healthy","jobs":2}`}
      />
      <Callout kind="tip" title="Why this beats separate services">
        <p>
          Internal tools usually start as a dashboard and grow an API for pipelines or notebooks. With PyDataUI both
          sides share models, caches, DB connections and background tasks from day one — and you can use{' '}
          <IC>Depends()</IC> to reuse the same auth across UI and API.
        </p>
      </Callout>

      <H2 id="get-fastapi">Get the real FastAPI app</H2>
      <P>
        <IC>api = pdu.get_fastapi()</IC> returns the actual <IC>fastapi.FastAPI</IC> instance. Everything you already
        know works — routers, dependencies, exception handlers, lifespan events, middleware and <IC>TestClient</IC>:
      </P>
      <CodeBlock
        filename="gateway.py"
        code={`from fastapi import APIRouter, Depends, Header, HTTPException, BackgroundTasks
from starlette.middleware.cors import CORSMiddleware
import pydataui as pdu

api = pdu.get_fastapi()                      # the real FastAPI app underneath

api.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_current_user(authorization: str = Header(default="")) -> str:
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    return "analyst@company.com"             # replace with real token verification

def record_job(payload: dict) -> None:
    audit_log.append(payload)                # runs after the response is sent

router = APIRouter(prefix="/api/v1", tags=["gateway"])

@router.post("/infer")
async def infer(payload: dict, bg: BackgroundTasks, user: str = Depends(get_current_user)):
    bg.add_task(record_job, payload)
    return {"accepted": True, "user": user}

api.include_router(router)                   # now at /api/v1/infer and in /docs`}
      />

      <H2 id="standard-features">Depends, middleware &amp; tasks</H2>
      <P>
        Because the UI is served by the same FastAPI app, standard FastAPI features apply to both sides:
      </P>
      <Table
        head={['FastAPI feature', 'What works in PyDataUI']}
        rows={[
          [<IC key="a">APIRouter</IC>, 'Include as many routers as you like with prefixes, tags and dependencies'],
          [<IC key="b">Depends()</IC>, 'Header/query/cookie dependencies, shared auth helpers and generator dependencies'],
          [<IC key="c">BackgroundTasks</IC>, 'Runs after the response — pair with @pdu.background for long UI-visible jobs'],
          [<IC key="d">Middleware</IC>, 'CORS, trusted hosts, request IDs, timing — attached to pdu.get_fastapi()'],
          [<IC key="e">Exception handlers</IC>, 'Custom JSON error shapes and validation responses via the FastAPI instance'],
          [<IC key="f">Lifespan events</IC>, 'Load models or pools at startup and clean up at shutdown'],
          [<IC key="g">TestClient</IC>, 'Exercise UI routes, API routes and auth in pytest with no server process'],
          [<IC key="h">OpenAPI / Swagger</IC>, 'Free interactive docs at /docs and schema at /openapi.json'],
        ]}
      />
      <P>
        A larger worked example — header-token auth dependency, CORS, background tasks and Swagger filtering — lives in{' '}
        <IC>examples/fastapi_track1_unified.py</IC> in the repository.
      </P>

      <H2 id="mount">Mount into an existing app</H2>
      <P>
        Already have a production FastAPI service? Serve PyDataUI under a path instead of running a separate process:
      </P>
      <CodeBlock
        filename="existing_api.py"
        code={`from fastapi import FastAPI
import pydataui as pdu

api = FastAPI(title="Existing API")          # your existing app

@api.get("/api/v1/health")
def health():
    return {"status": "healthy"}

# UI now lives at /ui — keep it clear of your /api prefixes.
pdu.mount(api, pdu.get_app(), path="/ui")`}
      />
      <Callout kind="warn" title="Avoid route collisions when mounting">
        <p>
          Mount the UI on a path that does not overlap your API prefixes — UI at <IC>/ui</IC> and API under{' '}
          <IC>/api/...</IC> is the tested layout. Then run <IC>uvicorn existing_api:api --reload</IC> and open{' '}
          <IC>http://127.0.0.1:8000/ui</IC>.
        </p>
      </Callout>

      <H2 id="entrypoints">ASGI entry points</H2>
      <Table
        head={['App style', 'Example entry point', 'Command']}
        rows={[
          ['Procedural (pdu.*)', <IC key="a">app:api — from pdu.get_fastapi()</IC>, <IC key="b">uvicorn app:api --reload --port 8000</IC>],
          ['Declarative (App)', <IC key="c">app:app.asgi_app</IC>, <IC key="d">uvicorn app:app.asgi_app --host 0.0.0.0 --port 8000</IC>],
          ['Either — dev reload', <IC key="e">app.py</IC>, <IC key="f">pydataui dev app.py --reload</IC>],
          ['Either — launcher', <IC key="g">app.py</IC>, <IC key="h">python app.py</IC>],
        ]}
      />
      <P>
        Production commands, multi-worker storage and Docker are covered in{' '}
        <Link href="/docs/deployment">Deployment</Link>. For real-time streaming inside FastAPI, see{' '}
        <Link href="/docs/integrations/ai">AI &amp; streaming</Link>.
      </P>

      <H2 id="next">Next</H2>
      <InfoCards
        items={[
          { title: 'Protect the API', body: <Link href="/docs/integrations/auth#api-keys">JWT, RBAC and pdu_live_… API keys →</Link> },
          { title: 'Share state with the UI', body: <Link href="/docs/core/state">session_state, State classes and live values →</Link> },
          { title: 'Streaming & channels', body: <Link href="/docs/integrations/ai">AI SSE endpoints, background tasks, WebSockets →</Link> },
          { title: 'Full example file', body: <span><IC>examples/fastapi_track1_unified.py</IC> in the repository</span> },
        ]}
      />
    </DocsShell>
  );
}
