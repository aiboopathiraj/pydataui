---
title: PyDataUI — Streamlit-simple Python UI on real FastAPI
description: Build reactive web apps in pure Python. No JavaScript, no script re-runs, runs inside your FastAPI app.
---

<div class="hero" markdown>
![PyDataUI](assets/pydataui_banner.svg){ .hero-banner }

# Streamlit-simple Python UI. Real FastAPI underneath.

**Write top-to-bottom Python → get a reactive web app + automatic REST API.**
No JavaScript. No full-script re-runs. No separate frontend to maintain.

<div class="hero-cta" markdown>
[⭐ Star on GitHub](https://github.com/rajboopathiking/pydataui){ .md-button .md-button--primary }
[▶ 5-minute quickstart](getting-started.md){ .md-button }
</div>

[![PyPI](https://img.shields.io/pypi/v/pydataui)](https://pypi.org/project/pydataui/)
[![Downloads](https://img.shields.io/pepy/dt/pydataui)](https://pypi.org/project/pydataui/)
[![Python](https://img.shields.io/pypi/pyversions/pydataui)](https://pypi.org/project/pydataui/)
[![CI](https://github.com/rajboopathiking/pydataui/actions/workflows/tests.yml/badge.svg)](https://github.com/rajboopathiking/pydataui/actions)
[![License](https://img.shields.io/github/license/rajboopathiking/pydataui)](https://github.com/rajboopathiking/pydataui/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/rajboopathiking/pydataui?style=social)](https://github.com/rajboopathiking/pydataui)
</div>

## The 10-second app

This is the whole thing — a dashboard with sidebar controls, live metrics and charts, in **pure Python**:

```python
--8<-- "examples/docs/quickstart_dashboard.py"
```

/// tab | pip
```bash
pip install pydataui
python app.py          # → http://127.0.0.1:8000   (Swagger API docs at /docs)
```
///

/// tab | uv
```bash
uv add pydataui
python app.py
```
///

???+ note "Why 0 script re-runs?"
Streamlit re-executes your whole script on every interaction. PyDataUI executes a Python *event handler*
and swaps only the changed HTML fragment (HTMX), so your models/data stay in the same process memory.
That's the whole trick — details in [State & reactivity](concepts/state.md).

## Coming from Streamlit? 30-second conversion

| Streamlit | PyDataUI | Notes |
|---|---|---|
| `import streamlit as st` | `import pydataui as pdu` | Same procedural style |
| `st.set_page_config(...)` | `pdu.set_page_config(...)` | + `theme=` (32 curated themes) |
| `st.sidebar()` | `with pdu.sidebar():` | Hide/expand with ⌘B built in |
| `st.columns(3)` | `pdu.columns([1,1,1])` | |
| `st.metric("Sales", "$12k")` | `pdu.metric("Sales", "$12k")` | |
| `st.dataframe(df)` | `pdu.dataframe(df)` | pandas/polars/Arrow accepted |
| `st.chat_input(...)` | `pdu.chat_input(...)` | + `pdu.chat_message("user"):` |
| `st.session_state["x"]` | `pdu.session_state.get("x")` | Widgets: give them `key="x"` |
| *(nothing)* | `pdu.get_fastapi()` | Your real FastAPI app: routers, `Depends()`, middleware |
| `streamlit run app.py` | `python app.py` or `uvicorn app:api` | + automatic Swagger at `/docs` |

Full side-by-side with runnable before/after code: [Streamlit migration guide](guides/streamlit-migration.md).

## Why developers switch

- **0 full-script re-runs** — surgical HTMX fragment updates; only the changed DOM moves.
- **Runs *inside* FastAPI** — `pdu.get_fastapi()` gives you the real app: `APIRouter`, `Depends()`, CORS, background tasks, one process. Or mount the UI at `/ui` in an existing service.
- **Automatic REST + Swagger** — eligible `State` actions become OpenAPI endpoints at `/api/{State}`, documented at `/docs` for free.
- **Auth built in** — JWT sessions, RBAC (`@require_auth`, `@require_role`), scoped `pdu_live_...` API keys for pipelines.
- **Share in one line** — `pdu.run(share=True)` gives you a public HTTPS tunnel link for demos.
- **Zero JavaScript to write** — Tailwind + shadcn/ui components, 32 themes, dark mode. (Optional extras: `pydataui[pyrustapi]` Rust HTTP core, TUI, desktop/mobile packaging.)

## Pick your path

<div class="grid cards" markdown>

-   **I have a FastAPI app**

    ---

    Embed the UI in the same process — no CORS, no serialization hops.

    [Embed PyDataUI in FastAPI :octicons-arrow-right-24:](guides/fastapi.md)

-   **I'm migrating from Streamlit**

    ---

    Keep your procedural code; lose the re-runs. Worked conversion included.

    [Migrate from Streamlit :octicons-arrow-right-24:](guides/streamlit-migration.md)

-   **I'm building a dashboard / AI app**

    ---

    Start from a complete runnable app, then add auth and charts.

    [Build a dashboard :octicons-arrow-right-24:](guides/dashboard.md)

</div>

## Honest limits

PyDataUI is **not** a replacement for a bespoke React frontend, and some surfaces (the optional
Rust core, TUI, mobile packaging) are extras on top of the FastAPI core. We document exactly what's
supported, what needs config, and what's out of scope: [Capabilities & limitations](production.md#capabilities-limitations).

---

<div class="star-strip" markdown>
**Bookmark it with a star** — it takes one click and helps other Python devs find the project.

[⭐ Star rajboopathiking/pydataui](https://github.com/rajboopathiking/pydataui){ .md-button .md-button--primary }
</div>

<script>/* smooth-scroll offset for anchored cards */</script>
