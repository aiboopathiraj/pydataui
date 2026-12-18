# Embed PyDataUI in FastAPI

The killer feature: **the UI and your API are the same process, the same memory.**
No CORS config, no HTTP hop between frontend and backend, no duplicated models.

## The pattern (complete, runnable)

```python
--8<-- "examples/docs/fastapi_mount.py"
```

Run it either way:

```bash
python app.py                         # PyDataUI launcher (UI + /docs)
uvicorn app:api --reload --port 8000  # plain uvicorn — same result
```

Then: UI at `/`, JSON at `/api/v1/health`, interactive Swagger at `/docs`.
`POST /api/v1/infer` and the UI read/write the **same `JOBS` list** — that's the point.

## The three integration moves

### 1. Get the real FastAPI app — `pdu.get_fastapi()`

`api = pdu.get_fastapi()` returns the actual `fastapi.FastAPI` instance. Everything you know works:

```python
import pydataui as pdu
from fastapi import APIRouter, Depends, BackgroundTasks
from starlette.middleware.cors import CORSMiddleware

api = pdu.get_fastapi()
api.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"], allow_methods=["*"])

router = APIRouter(prefix="/api/v1")

@router.post("/infer")
async def infer(payload: dict, bg: BackgroundTasks, user: str = Depends(get_current_user)):
    bg.add_task(record_job, payload)
    return {"accepted": True}

api.include_router(router)
```

### 2. Mount the UI inside an existing FastAPI service — `pdu.mount(...)`

Already have a production API? Serve PyDataUI under a path instead of a separate process:

```python
from fastapi import FastAPI
import pydataui as pdu

api = FastAPI()                 # your existing app
pdu.mount(api, pdu.get_app(), path="/ui")   # UI now lives at /ui
```

### 3. Standard FastAPI features keep working

`Depends()` with header tokens, `BackgroundTasks`, exception handlers, lifespan events,
`TestClient` — if it's FastAPI, it works here, because it *is* FastAPI. Full worked example
(auth header dependency, CORS, background tasks, Swagger filtering) in the repo:
[`examples/fastapi_track1_unified.py`](https://github.com/rajboopathiking/pydataui/blob/main/examples/fastapi_track1_unified.py).

## WebSockets & streaming

Real-time channels use the same process too:

```python
@pdu.channel("metrics")
async def metrics(ws):
    while True:
        await ws.send_json({"jobs": len(JOBS)})
```

Channels render into the page via HTMX WebSocket extensions (`/_pdu/ws/{channel}`).
See [State & reactivity](../concepts/state.md#live-channels-websockets).

## Next

- [Dashboard guide](dashboard.md) — put data behind the UI
- [Auth guide](auth.md) — protect pages and endpoints with the same FastAPI dependencies
