# State & reactivity

One idea powers everything: **mutate Python state → the server re-renders only the changed HTML
fragment → HTMX swaps it in the browser.** No JavaScript on your side, no full-page reload, and —
unlike Streamlit — no re-execution of your whole script.

```
browser ──event──▶ Python handler ──▶ state mutation ──▶ render fragment ──▶ HTMX swap
                     (same process: your data & models stay resident)
```

## Style 1 — procedural (fastest to start)

State lives in `pdu.session_state`. Widgets opt in with `key=`:

```python
import pydataui as pdu

pdu.set_page_config(title="Controls")
pdu.slider("Batch size", 1, 64, 16, key="batch")          # key= registers the value
batch_size = pdu.session_state.get("batch", 16)           # read it back anywhere below
pdu.write(f"Running with batch size **{batch_size}**")
```

Use this for prototypes, dashboards and internal tools — it's the
[quickstart pattern](../getting-started.md#2-create-apppy).

## Style 2 — declarative (`State` classes)

For structured apps, subclass `State`: typed class attributes become reactive fields,
methods become event handlers (and automatic REST endpoints):

```python
--8<-- "examples/counter_app.py"
```

Notes that matter in practice:

- Bind a field anywhere a value goes — `Heading(CounterState.count)` — and it updates live.
- `on_click=CounterState.increment` passes the *unbound* handler; PyDataUI resolves the session's instance.
- Eligible state actions are exposed as JSON at `/api/{StateName}` with OpenAPI docs at `/docs`
  (see [Production](../production.md) for which endpoints are exposed and how to lock them down).

## Live values without re-rendering the page

`pdu.metric` and `pdu.table` accept callables for continuously-updated fragments:

```python
pdu.metric("Total jobs", lambda: str(len(JOBS)), delta="live")
pdu.table(lambda: list(reversed(JOBS)))
```

## Live channels (WebSockets)

Push from the server on your own schedule — metrics tickers, job progress, log tails:

```python
@pdu.channel("metrics")
async def metrics(ws):
    while True:
        await ws.send_json({"jobs": len(JOBS)})
```

Rendered into the page through HTMX WebSocket extensions at `/_pdu/ws/metrics`.
Combine with `pdu.background(...)` / `pdu.task_status(...)` for long jobs with progress.

## Which style should I pick?

| | Procedural `pdu.*` | Declarative `App`/`State` |
|---|---|---|
| Best for | prototypes, dashboards, notebooks, FastAPI-embedded UI | multi-page apps, shared state models, auto-REST |
| Entry point | `pdu.set_page_config(...)`, `pdu.run()` | `App(title=...)`, `@app.page("/")`, `app.run()` |
| State | `pdu.session_state` + widget `key=` | typed `State` subclass fields |
| Mix them? | Yes — same engine, same process; most real apps do | |
