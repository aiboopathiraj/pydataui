# Migrate from Streamlit

PyDataUI's procedural API (`pdu.*`) is deliberately Streamlit-shaped, so migration is mostly
renaming — plus you gain a real FastAPI backend, automatic Swagger docs, and no full-script re-runs.

## Side-by-side: the same prototype both ways

**Streamlit version**

```python
import streamlit as st
import pandas as pd

st.set_page_config(title="Telemetry", layout="wide")

with st.sidebar:
    env = st.selectbox("Environment", ["Production", "Staging"])
    batch = st.slider("Batch size", 1, 64, 16)

st.title("GPU Cluster Telemetry")
c1, c2, c3 = st.columns(3)
c1.metric("Active Sessions", "2,840", delta="+12.4%")
st.dataframe(pd.DataFrame({"node": ["n1", "n2"], "gpu": [88, 92]}))
st.line_chart([65, 72, 80, 85])
```

**PyDataUI version** — same structure, runs inside FastAPI:

```python
import pydataui as pdu
import pandas as pd

pdu.set_page_config(title="Telemetry", layout="wide", theme="zinc")

with pdu.sidebar():
    pdu.selectbox("Environment", ["Production", "Staging"], key="env")
    pdu.slider("Batch size", 1, 64, 16, key="batch")

env = pdu.session_state.get("env", "Production")
batch = pdu.session_state.get("batch", 16)

pdu.title("GPU Cluster Telemetry")
col1, col2, col3 = pdu.columns([1, 1, 1])
with col1:
    pdu.metric("Active Sessions", "2,840", delta="+12.4%")
pdu.dataframe(pd.DataFrame({"node": ["n1", "n2"], "gpu": [88, 92]}))
pdu.line_chart([65, 72, 80, 85])

pdu.run(port=8000)   # UI here, Swagger at /docs
```

Runnable originals: [`examples/streamlit_style_prototype.py`](https://github.com/rajboopathiking/pydataui/blob/main/examples/streamlit_style_prototype.py)
in the repo.

## Conversion table

| Streamlit | PyDataUI | Difference to know |
|---|---|---|
| `st.set_page_config(title=, layout=)` | `pdu.set_page_config(title=, layout=, theme=)` | `theme=` picks 1 of 32 curated themes |
| `with st.sidebar:` | `with pdu.sidebar():` | Sidebar collapses with ⌘B |
| `st.selectbox(l, opts)` → value | `pdu.selectbox(l, opts, key="name")` then `pdu.session_state.get("name")` | **Widgets return components; `key=` is how you read values** |
| `st.slider(l, min, max, val)` | `pdu.slider(l, min, max, val, key="name")` | Same `session_state` read-back |
| `st.columns(3)` | `pdu.columns([1,1,1])` or `pdu.columns(3)` | |
| `st.metric(l, v, delta=)` | `pdu.metric(l, v, delta=)` | Accepts a callable for live values: `pdu.metric("Jobs", lambda: str(len(JOBS)))` |
| `st.dataframe(df)` | `pdu.dataframe(df)` | pandas / Polars / Arrow |
| `st.chat_input(...)`, `st.chat_message(r)` | `pdu.chat_input(...)`, `with pdu.chat_message(r):` | |
| `st.session_state["x"]` | `pdu.session_state.get("x", default)` or `pdu.session_state["x"]` | |
| `st.rerun()` | *(usually unnecessary)* | State mutation re-renders the fragment automatically |
| — | `pdu.get_fastapi()` | **New:** add routers/`Depends()`/middleware to the same app |
| `streamlit run app.py` | `python app.py` · `uvicorn app:api` · `pydataui dev app.py --reload` | |
| deploy: separate frontend/service | `pdu.run()` · Docker/`TestClient` | Swagger UI free at `/docs` |

## What you gain after migrating

1. **No re-runs** — interactions execute a handler and swap the changed fragment; your models stay resident.
2. **A real API** — `pdu.get_fastapi()` + `APIRouter` in the same file ([FastAPI guide](fastapi.md)).
3. **Auth** — JWT/RBAC/API keys instead of hand-rolled session hacks ([Auth guide](auth.md)).
4. **Sharing** — `pdu.run(share=True)` one-line public link ([Sharing](../concepts/sharing.md)).

???+ warning "The one habit to unlearn"
Streamlit code often reads widget return values directly (`env = st.selectbox(...)` then uses `env`).
In PyDataUI procedural mode, give the widget a `key=` and read `pdu.session_state.get(key)` —
the pattern in every example here. In declarative mode (`App`/`State` classes), state fields just work:
see [State & reactivity](../concepts/state.md).
