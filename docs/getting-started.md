# Getting started

From zero to a running app in about two minutes. Requires **Python 3.9+**.

## 1. Install

/// tab | pip
```bash
pip install pydataui
```
///

/// tab | uv
```bash
uv add pydataui
```
///

Optional extras, only if you need them:

```bash
pip install "pydataui[data]"      # pandas, plotly, pyarrow — for data-heavy apps
pip install "pydataui[tunnel]"    # public share links (share=True)
pip install "pydataui[pyrustapi]" # optional Rust HTTP core
pip install "pydataui[all]"       # everything
```

## 2. Create `app.py`

The smallest useful PyDataUI app — procedural style, like Streamlit:

```python
--8<-- "examples/docs/quickstart_dashboard.py"
```

Three things to notice:

1. **Widgets take a `key=`** and their value lands in `pdu.session_state` — read it back with
   `pdu.session_state.get("goal", 60)`. (Same pattern as Streamlit's `st.session_state`.)
2. **No re-runs:** moving the slider re-renders only the affected HTML fragment via HTMX —
   your Python process, data and models stay put.
3. **Charts take plain lists** — `pdu.line_chart(WEEK)` — or DataFrames/figures with the `[data]` extra.

## 3. Run it

```bash
python app.py
```

```
UI Dashboard:  http://127.0.0.1:8000/
Swagger Docs:  http://127.0.0.1:8000/docs
```

Open <http://127.0.0.1:8000>. You now have a reactive UI **and** a FastAPI backend in one process —
every route you add later is automatically documented at `/docs`.

Prefer the CLI or a reload loop?

```bash
pydataui dev app.py --reload     # auto-reload on save
# or serve with uvicorn directly (see the FastAPI guide):
uvicorn app:api --reload --port 8000
```

???+ tip "Share a demo link in one line"
Change the last line to `pdu.run(port=8000, share=True)` and PyDataUI prints a public
HTTPS tunnel URL — handy for stakeholder demos. See [Sharing & notebooks](concepts/sharing.md).

## 4. Where to next

| You want to… | Go to |
|---|---|
| Understand state & re-renders | [State & reactivity](concepts/state.md) |
| Add real data/charts | [Dashboard guide](guides/dashboard.md) |
| Use your existing FastAPI app | [FastAPI guide](guides/fastapi.md) |
| Require login / roles | [Auth guide](guides/auth.md) |
| Migrate Streamlit code | [Streamlit migration](guides/streamlit-migration.md) |
| Look up any component | [Component reference](reference/components.md) · [Cheat sheet](reference/quickref.md) |

## Prefer declarative components?

PyDataUI also has a component-tree API (`App`, `State`, `Container`, `Card`, `Button`, …) for larger,
structured apps. It's the same engine underneath. The counter in
[`examples/counter_app.py`](https://github.com/rajboopathiking/pydataui/blob/main/examples/counter_app.py)
is the canonical 20-line example — and [State & reactivity](concepts/state.md) explains both styles.
