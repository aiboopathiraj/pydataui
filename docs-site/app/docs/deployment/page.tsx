import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Deployment',
  description:
    'Deploy PyDataUI to production: Uvicorn and Granian commands, Docker, multi-worker storage, security defaults, capabilities, limits and troubleshooting.',
};

const toc = [
  { id: 'entry-points', title: 'Entry points' },
  { id: 'run', title: 'Run it' },
  { id: 'storage', title: 'Multi-worker storage' },
  { id: 'docker', title: 'Docker' },
  { id: 'security', title: 'Security defaults' },
  { id: 'capabilities-limitations', title: 'Capabilities & limitations' },
  { id: 'surfaces', title: 'Other surfaces' },
  { id: 'bench', title: 'Benchmark your app' },
  { id: 'troubleshooting', title: 'Troubleshooting' },
];

export default function DeploymentPage() {
  return (
    <DocsShell href="/docs/deployment" toc={toc}>
      <P>
        PyDataUI is a standard FastAPI/Starlette ASGI app in production — deploy it like any FastAPI service. There is
        no proprietary runtime, no special proxy and no vendor account: one Python process (or several) serving your UI,
        API and OpenAPI docs.
      </P>

      <H2 id="entry-points">Entry points</H2>
      <Table
        head={['App style', 'ASGI object', 'Example uvicorn target']}
        rows={[
          ['Procedural (pdu.*)', <IC key="a">pdu.get_fastapi()</IC>, <span key="b">Expose <IC>api = pdu.get_fastapi()</IC>, run <IC>uvicorn app:api</IC></span>],
          ['Declarative (App)', <IC key="c">app.asgi_app</IC>, <IC key="d">uvicorn app:app.asgi_app</IC>],
          ['Either — launcher', '—', <IC key="e">python app.py</IC>],
        ]}
      />
      <Callout kind="info" title="Which object do I point uvicorn at?">
        <p>
          If your file calls <IC>pdu.*</IC> helpers directly, create <IC>api = pdu.get_fastapi()</IC> at module level and
          serve <IC>app:api</IC>. If you build an <IC>App(...)</IC> instance, serve <IC>app:app.asgi_app</IC>. Both are the
          same ASGI app underneath.
        </p>
      </Callout>

      <H2 id="run">Run it</H2>
      <P>Two supported production runners:</P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# Uvicorn (Python, uvloop) — the standard choice
pip install "uvicorn[standard]" uvloop httptools
uvicorn app:app.asgi_app --host 0.0.0.0 --port 8000 --workers 4 \\
  --loop uvloop --http httptools --proxy-headers

# Granian (Rust/Tokio ASGI runner) — higher throughput on the same app
pip install granian
granian --interface asgi app:app.asgi_app --host 0.0.0.0 --port 8000 \\
  --workers 4 --threads 2 --backlog 2048`}
      />
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# Procedural apps expose api = pdu.get_fastapi()
uvicorn app:api --host 0.0.0.0 --port 8000 --workers 4 --proxy-headers`}
      />
      <P>
        Put the app behind a TLS reverse proxy (nginx, Caddy, ALB) and forward the <IC>Host</IC> and{' '}
        <IC>X-Forwarded-*</IC> headers. Health checks can target <IC>/api/health</IC>; the API catalog lives at{' '}
        <IC>/api</IC> and Swagger at <IC>/docs</IC>.
      </P>

      <H2 id="storage">Multi-worker storage</H2>
      <Callout kind="warn" title="Workers do not share memory">
        <p>
          With <IC>--workers 4</IC> (or multiple containers), each worker has its own Python memory. Sessions and
          cached state must live in a shared store, or requests will bounce between workers and lose session state.
        </p>
      </Callout>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# Point storage at a shared SQLite file on a mounted volume
export PYDATAUI_STORAGE="sqlite:///var/data/pydataui_storage.db"

# Or use the Redis extra for sessions/caching across workers
pip install "pydataui[redis]"
export PYDATAUI_STORAGE="redis://localhost:6379/0"`}
      />
      <P>
        Keep heavy objects out of <IC>session_state</IC>: store DataFrames, models and query caches in app-level caches,
        Redis or your database and pass references into components. For background jobs that must survive restarts and
        coordinate across workers, use Celery or ARQ over Redis rather than in-process tasks.
      </P>

      <H2 id="docker">Docker</H2>
      <CodeBlock
        lang="dockerfile"
        filename="Dockerfile"
        code={`FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV PYTHONUNBUFFERED=1 PYDATAUI_HOST=0.0.0.0 PYDATAUI_PORT=8000 PYDATAUI_DEBUG=false
EXPOSE 8000
CMD ["uvicorn", "app:app.asgi_app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]`}
      />
      <P>
        <IC>requirements.txt</IC> should contain <IC>pydataui</IC> plus any extras and app dependencies — for example{' '}
        <IC>pydataui[data]</IC>, <IC>uvicorn[standard]</IC>, <IC>httpx</IC>. Generate a lock with{' '}
        <IC>pip freeze</IC> or use your normal tooling. If you run multiple workers in a container, mount a volume for{' '}
        <IC>PYDATAUI_STORAGE</IC> or point it at Redis.
      </P>

      <H2 id="security">Security defaults</H2>
      <P>
        Secure-by-default behaviour changed in the 0.2.1 hardening release: protected routes, CSRF on mutations, session
        lifetimes and API-key storage are no longer opt-in. Before going live, check these:
      </P>
      <ol>
        <li>
          <strong>Set a long random <IC>AuthManager(secret_key=...)</IC></strong> (32+ chars; generate with{' '}
          <IC>secrets.token_urlsafe(48)</IC>) — never the example value.
        </li>
        <li>
          <strong>Require auth on everything not intentionally public</strong> — pages are protected by default once
          auth is configured; keep <IC>public=False</IC> and add <IC>@require_role</IC> / <IC>roles=</IC> where needed.
        </li>
        <li>
          <strong>Scope API keys</strong> (<IC>pdu_live_…</IC>) per caller and revoke them when a job dies.
        </li>
        <li>
          <strong>Use TLS</strong> — terminate HTTPS at your reverse proxy and keep <IC>cookie_secure</IC> enabled.
        </li>
        <li>
          <strong>Keep debug off</strong> — <IC>App(debug=False)</IC> / <IC>PYDATAUI_DEBUG=false</IC> in production.
        </li>
        <li>
          <strong>Expect CSRF on mutations</strong> — session-cookie API calls need <IC>X-CSRF-Token</IC>; Bearer-token
          calls are exempt. Details on <Link href="/docs/integrations/auth#csrf">Auth &amp; security</Link>.
        </li>
      </ol>

      <H2 id="capabilities-limitations">Capabilities &amp; limitations</H2>
      <P>Honest boundaries, so you can plan around them:</P>
      <H3 id="built-in">Built in</H3>
      <ul>
        <li>Reactive server-rendered UI with fragment swaps through HTMX</li>
        <li>FastAPI embedding and mounting into an existing service</li>
        <li>Auto-REST and OpenAPI from <IC>State</IC> actions, JWT/RBAC and scoped API keys</li>
        <li>SSE AI streaming, WebSocket channels, background tasks with progress</li>
        <li>Shared SQLite/Redis storage for workers, 52 themes, TUI/desktop/mobile extras</li>
      </ul>
      <H3 id="partial">Partial — plan a workaround</H3>
      <ul>
        <li>
          <strong>Offline mode</strong> queues mutations locally (up to 50) without CRDT-style conflict resolution.
        </li>
        <li>
          <strong>Background tasks</strong> run in-process — use Celery/ARQ over Redis for durable, cross-restart jobs.
        </li>
        <li>
          <strong>CPU-bound work</strong> needs <IC>--workers N</IC> or <IC>mode=&quot;process&quot;</IC> tasks because of
          the GIL.
        </li>
        <li>
          <strong>Performance numbers</strong> depend on your workload — vendor microbenchmarks are not your app.
        </li>
      </ul>
      <H3 id="not-possible">Not possible by design</H3>
      <ul>
        <li>
          Running server Python logic in the browser while offline. Client-side logic belongs in{' '}
          <IC>@pdu.island</IC>, <IC>ClientState</IC> expressions or canvas/Plotly.
        </li>
        <li>
          60–120 FPS interaction loops over HTTP round-trips — use client JavaScript or a JS canvas library for those.
        </li>
      </ul>
      <P>
        PyDataUI is also not a replacement for a bespoke, consumer-grade React frontend. If you need that, keep FastAPI
        for the API and build the frontend separately — PyDataUI can share the same process or run in its own.
      </P>

      <H2 id="surfaces">Other surfaces</H2>
      <P>The core is always the web UI; these extras let the same app reach other audiences without rewrites:</P>
      <Table
        head={['Surface', 'How', 'Good for']}
        rows={[
          ['Public demo link', <IC key="a">pdu.run(port=8000, share=True)</IC>, 'Stakeholder demos, bug reports (needs pydataui[tunnel])'],
          ['Terminal UI', <IC key="b">pdu.run_tui()</IC>, 'SSH sessions and GPU boxes with no free ports'],
          ['Notebooks', <IC key="c">import pydataui as pdu</IC>, 'Jupyter / Colab previews without nest_asyncio hacks'],
          ['Desktop / mobile', <IC key="d">pdu.run(desktop=True)</IC>, 'Packaged Tauri/Capacitor shells (optional extras)'],
        ]}
      />

      <H2 id="bench">Benchmark your app</H2>
      <P>
        Vendor benchmarks compare minimal handlers; your sessions, auth and HTML size dominate real latency. Measure your
        own app with the built-in concurrency check:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`pydataui bench app.py -n 200 -c 25                # concurrency/latency check
pydataui bench app.py --json --fail-p95-ms 250    # CI-friendly threshold`}
      />
      <P>
        Then load-test with k6 or Locust using realistic session sizes, and keep large DataFrames out of{' '}
        <IC>session_state</IC> — store them in app-level/db/Redis caches and pass references into components.
      </P>

      <H2 id="troubleshooting">Troubleshooting</H2>
      <InfoCards
        items={[
          { title: 'App 500s only under workers', body: 'Shared storage is not configured. Set PYDATAUI_STORAGE to a shared SQLite file or Redis.' },
          { title: 'Widget value is a component, not a number', body: 'You used the return value. Use key= + pdu.session_state.get(...) in procedural mode.' },
          { title: 'Route conflicts when mounting', body: 'The mount path overlaps your API prefixes. Use /ui for the UI and /api/... for the API.' },
          { title: 'Debug locally first', body: 'Run app.run(debug=True) and open /docs Swagger — it usually surfaces the failing route or event in seconds.' },
        ]}
      />
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={`# Quick diagnostic loop
pydataui check app.py             # validate syntax and routes
pydataui dev app.py --reload      # hot reload in development
python app.py                     # launcher with debug output`}
      />
      <P>
        Need auth details, API-key scopes or CSRF flows? See <Link href="/docs/integrations/auth">Auth &amp; security</Link>.
        Need CLI flags? See <Link href="/docs/cli">CLI reference</Link>.
      </P>
    </DocsShell>
  );
}
