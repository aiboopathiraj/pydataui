# Cheat sheet

The one-page version. Full signatures: [Component reference](components.md).

## Minimal apps

```python
# Procedural (recommended start)
import pydataui as pdu
pdu.set_page_config(title="App", layout="wide", theme="zinc")   # 20 palettes
pdu.title("Hello")
pdu.run(port=8000)                                              # UI + Swagger at /docs
```

```python
# Declarative
from pydataui import App, State
from pydataui.components import Container, Heading, Text

class S(State):
    count: int = 0
    def inc(self): self.count += 1

app = App(title="Counter")
@app.page("/")
def home():
    return Container(Heading(S.count, level=2))   # fields bind live; methods are handlers
app.run()
```

## State rules

```python
pdu.slider("Batch", 1, 64, 16, key="batch")        # widget + key=
n = pdu.session_state.get("batch", 16)             # read-back (procedural)
pdu.metric("Jobs", lambda: str(len(JOBS)))         # callable = live value
s = pdu.state(messages=[], is_loading=False)       # declarative-style state object
@s.action                                            # handler; mutate s.* freely
def clear(): s.messages = []
```

## Everyday components

| Family | Procedural `pdu.*` | Declarative |
|---|---|---|
| Layout | `columns`, `sidebar`, `tabs`, `expander`, `container` | `Row`, `Col`, `Grid`, `Flex`, `Stack`, `Container`, `Card` |
| Text | `title`, `header`, `subheader`, `write`, `markdown`, `code`, `caption` | `Heading`, `Text`, `Paragraph`, `Link` |
| Feedback | `success`, `warning`, `error`, `info`, `toast`, `progress`, `spinner` | `Badge`, `Stat`, `Progress`, `Spinner` |
| Inputs | `text_input`, `password_input`, `selectbox`, `slider`, `checkbox`, `switch`, `file_uploader`, `chat_input`, `button`, `download_button` | `Button`, `Input`, `Select`, `Slider`, `Form`, `FileUpload` |
| Data | `dataframe`, `table`, `virtual_table` | `DataTable`, `Table` |
| Charts | `line_chart`, `bar_chart`, `area_chart`, `scatter_chart`, `plotly_chart`, `sparkline` | `LineChart`, `BarChart`, `PlotlyChart` |
| Chat/AI | `chat_message`, `chat_input`, `thinking`, `prompt_chips` | `Chat`, `ThinkingBlock`, `PromptChips` |

## Run & share

```bash
python app.py                       # PyDataUI launcher
uvicorn app:api --reload            # procedural FastAPI entry (pdu.get_fastapi())
uvicorn app:app.asgi_app --reload   # declarative entry
pydataui dev app.py --reload        # CLI with reload
pydataui tui app.py --once          # terminal render
```

```python
pdu.run(port=8000, share=True)      # public tunnel link
api = pdu.get_fastapi()             # real FastAPI app: routers, Depends(), middleware
pdu.mount(api, pdu.get_app(), path="/ui")
```

## Auth in 4 lines

```python
from pydataui.auth import AuthManager, require_auth, require_role
auth = AuthManager(secret_key="…32+ chars…", token_expire_hours=24)
app.setup_auth(auth)
@require_role("admin")               # or @require_auth(redirect_to="/login")
def admin_page(): ...
```

## REST (auto-generated)

State actions appear under `/api/{State}` — inspect and try them at `/docs`:

State paths are case-sensitive (`/api/CounterState`, not `/api/counterstate`). Reads are open;
mutations are CSRF-protected — fetch a token (and session cookie) first, then send it back:

```bash
curl localhost:8000/api/CounterState                  # state snapshot: {"count": 0}
curl localhost:8000/api                               # API catalog

# Mutations need the CSRF token bound to your session cookie:
TOKEN=$(curl -sc cookies.txt localhost:8000/_pdu/csrf | python3 -c "import sys,json;print(json.load(sys.stdin)['csrf_token'])")
curl -X POST localhost:8000/api/CounterState/increment \
     -b cookies.txt -H "X-CSRF-Token: $TOKEN"
curl localhost:8000/docs                              # Swagger UI — the source of truth for your app
```
