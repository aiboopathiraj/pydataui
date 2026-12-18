# Production & deployment

PyDataUI is a standard FastAPI/Starlette ASGI app in production — deploy it like any FastAPI service.

## Run it

For declarative apps the ASGI entry point is `app.asgi_app`; for procedural apps use the FastAPI
instance from `pdu.get_fastapi()` (`uvicorn app:api`). Two supported runners:

```bash
# Uvicorn (Python, uvloop) — the standard choice
pip install uvicorn[standard] uvloop httptools
uvicorn app:app.asgi_app --host 0.0.0.0 --port 8000 --workers 4 --loop uvloop --http httptools --proxy-headers

# Granian (Rust/Tokio ASGI runner) — higher throughput on the same app
pip install granian
granian --interface asgi app:app.asgi_app --host 0.0.0.0 --port 8000 --workers 4 --threads 2 --backlog 2048
```

!!! warning "Multi-worker storage"
With `--workers 4+` (or container volume mounts), point storage at a shared SQLite file so sessions
survive across workers: `PYDATAUI_STORAGE=sqlite:///var/data/pydataui_storage.db`.
For Redis-backed sessions/caching, use the `pydataui[redis]` extra.

## Docker

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV PYTHONUNBUFFERED=1 PYDATAUI_HOST=0.0.0.0 PYDATAUI_PORT=8000 PYDATAUI_DEBUG=false
EXPOSE 8000
CMD ["uvicorn", "app:app.asgi_app", "--host", "0.0.0.0", "--port", "8000", "--workers", "4"]
```

(`requirements.txt` should contain `pydataui` plus your app's deps; generate it with
`pip freeze` or list extras explicitly, e.g. `pydataui[data]`.)

## Security defaults — check these first

From the 0.2.1 hardening onwards, defaults are **secure-by-default** and several behaviors changed
(protected routes, CSRF on mutations, session lifetimes, API-key storage). Before going live:

1. Set a long random `AuthManager(secret_key=...)` (32+ chars) — never the example value.
2. Require auth on every page/endpoint that isn't intentionally public (`@require_auth`, `@require_role`, `@require_api_key`) — see [Auth](guides/auth.md).
3. Scope API keys (`pdu_live_...`) per caller; revoke from the key manager when a job dies.
4. Put the app behind your usual TLS reverse proxy (nginx/Caddy/ALB) and terminate HTTPS there.
5. Keep `debug=False` in production (`App(debug=False)` / `PYDATAUI_DEBUG=false`).

## Capabilities & limitations

Honest boundaries, so you can plan around them:

**Built in:** reactive SSR with fragment swaps, FastAPI embedding/mounting, auto-REST + OpenAPI,
JWT/RBAC/API keys, WebSocket channels, background tasks, SQLite/Redis storage, themes, TUI/desktop/mobile extras.

**Partial — plan a workaround:** offline mode queues mutations locally (up to 50) without CRDT-style
conflict resolution; background tasks run in-process (use Celery/ARQ over Redis for durable,
cross-restart jobs); heavy CPU work needs `--workers N` or process-mode tasks because of the GIL;
dataframe/benchmark numbers depend on *your* workload — microbenchmarks in write-ups are not your app.

**Not possible by design:** running server Python logic in the browser while offline, and 60–120 FPS
interaction loops over HTTP round-trips. Those belong in client JavaScript (`@pdu.island`, canvas,
Plotly) — PyDataUI doesn't pretend otherwise.

## Benchmark your own app

Vendor benchmarks compare minimal handlers; your sessions, auth and HTML size dominate real latency:

```bash
pydataui bench app.py -n 200 -c 25   # built-in concurrency/latency check
```

Then load-test with k6/Locust using realistic session sizes. Keep large DataFrames out of
`session_state` — store them in app-level/db/Redis caches and pass references into components.

## Troubleshooting

- **App 500s only under workers** → shared storage not configured (see warning above).
- **Widget value is a component, not a number** → you used the return value; use `key=` +
  `pdu.session_state.get(...)` (procedural) — see [State](concepts/state.md).
- **Route conflicts when mounting** → mount path must not collide with your API prefixes; UI at `/ui`, API at `/api/...` is the tested layout ([FastAPI guide](guides/fastapi.md)).
- **Debug locally first:** `app.run(debug=True)` and the `/docs` Swagger page usually surface the failing route/event in seconds.
