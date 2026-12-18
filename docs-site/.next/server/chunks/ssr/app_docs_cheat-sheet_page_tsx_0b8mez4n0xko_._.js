module.exports=[50786,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(71927),j=a.i(42630),k=b([h]);[h]=k.then?(await k)():k;let l=[{id:"minimal-apps",title:"Minimal apps"},{id:"state",title:"State rules"},{id:"components",title:"Everyday components"},{id:"themes",title:"Themes"},{id:"data",title:"Data & forms"},{id:"run-share",title:"Run, share & deploy"},{id:"auth",title:"Auth in 6 lines"},{id:"rest",title:"Automatic REST (CSRF)"},{id:"cli",title:"CLI essentials"},{id:"next",title:"Keep learning"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/cheat-sheet",toc:l,children:[(0,d.jsx)(j.P,{children:"The one-page version of everything. Print it, pin it, or keep it open in a second tab. Every section links to a deeper page with complete runnable files."}),(0,d.jsx)(j.Q,{id:"minimal-apps",children:"Minimal apps"}),(0,d.jsx)(i.Tabs,{items:[{label:"Procedural (recommended start)",content:(0,d.jsx)(h.f,{filename:"app.py",code:`import pydataui as pdu

pdu.set_page_config(title="App", layout="wide", theme="zinc")   # 20 shadcn palettes
with pdu.sidebar():
    pdu.selectbox("Region", ["All", "EMEA", "APAC"], key="region")

region = pdu.session_state.get("region", "All")
pdu.title("Hello")
pdu.metric("Revenue", "$318k", delta="+12.4%")
pdu.line_chart([42, 55, 48, 61, 58, 74, 69])

if __name__ == "__main__":
    pdu.run(port=8000)                          # UI + Swagger at /docs`})},{label:"Declarative",content:(0,d.jsx)(h.f,{filename:"app.py",code:`from pydataui import App, State
from pydataui.components import Container, Heading, Button

class S(State):
    count: int = 0
    def inc(self):
        self.count += 1

app = App(title="Counter")

@app.page("/")
def home():
    return Container(Heading(S.count, level=2), Button("+", on_click=S.inc))

if __name__ == "__main__":
    app.run()`})}]}),(0,d.jsx)(j.Q,{id:"state",children:"State rules"}),(0,d.jsx)(h.f,{filename:"state_rules.py",code:`pdu.slider("Batch", 1, 64, 16, key="batch")        # widget + key=
n = pdu.session_state.get("batch", 16)             # read-back (procedural)
pdu.metric("Jobs", lambda: str(len(JOBS)))         # callable = live value

s = pdu.state(messages=[], is_loading=False)       # reactive state object
@s.action                                          # handler; mutate s.* freely
def clear():
    s.messages = []

# Poll an isolated fragment every 3 seconds:
@pdu.fragment(run_every="3s")
def live():
    pdu.metric("Queue depth", str(queue.qsize()))

# Typed shareable URL filters (syncs session_state + coerces types):
filters = pdu.query_state({"region": "Global", "year": 2026})`}),(0,d.jsx)(g.f,{kind:"warn",title:"The two cardinal rules",children:(0,d.jsxs)("p",{children:["1) Procedural widgets return ",(0,d.jsx)("strong",{children:"components"}),", not values — use ",(0,d.jsx)(j.e,{children:"key="})," +"," ",(0,d.jsx)(j.e,{children:"pdu.session_state.get()"}),". 2) Declarative handlers are passed unbound:"," ",(0,d.jsx)(j.e,{children:"on_click=CounterState.increment"}),", not ",(0,d.jsx)(j.e,{children:"CounterState().increment"}),"."]})}),(0,d.jsx)(j.Q,{id:"components",children:"Everyday components"}),(0,d.jsx)(j.s,{head:["Family","Procedural pdu.*","Declarative"],rows:[["Layout",(0,d.jsx)(j.e,{children:"columns, sidebar, tabs, expander, container, popover"},"1"),(0,d.jsx)(j.e,{children:"Row, Col, Grid, Flex, Stack, Container, Card, BentoGrid"},"2")],["Text",(0,d.jsx)(j.e,{children:"title, header, subheader, write, markdown, caption, code, divider"},"3"),(0,d.jsx)(j.e,{children:"Heading, Text, Paragraph, Code, Divider, Link"},"4")],["Feedback",(0,d.jsx)(j.e,{children:"success, info, warning, error, toast, progress, spinner, status, json"},"5"),(0,d.jsx)(j.e,{children:"Badge, Stat, Progress, Spinner"},"6")],["Inputs",(0,d.jsx)(j.e,{children:"text_input, text_area, password_input, selectbox, multiselect, radio, slider, number_input, checkbox, switch, date_input, file_uploader, chat_input, button, download_button"},"7"),(0,d.jsx)(j.e,{children:"Button, Input, Select, Slider, Form, FileUpload"},"8")],["Overlays",(0,d.jsx)(j.e,{children:"dialog, popover, toast"},"9"),(0,d.jsx)(j.e,{children:"Modal, Drawer"},"10")],["Data",(0,d.jsx)(j.e,{children:"dataframe, table, virtual_table, data_editor, metric, badge, json"},"11"),(0,d.jsx)(j.e,{children:"DataTable, Table, Stat, Badge"},"12")],["Charts",(0,d.jsx)(j.e,{children:"line_chart, bar_chart, area_chart, scatter_chart, plotly_chart, sparkline"},"13"),(0,d.jsx)(j.e,{children:"LineChart, BarChart, PlotlyChart"},"14")],["Chat / AI",(0,d.jsx)(j.e,{children:"chat_message, chat_input, stream_chat, thinking, prompt_chips"},"15"),(0,d.jsx)(j.e,{children:"Chat, ThinkingBlock, PromptChips"},"16")]]}),(0,d.jsxs)(j.P,{children:["Full gallery with snippets: ",(0,d.jsx)(e.default,{href:"/docs/core/components",children:"Components"}),"."]}),(0,d.jsx)(j.Q,{id:"themes",children:"Themes"}),(0,d.jsx)(h.f,{filename:"themes.py",code:`pdu.set_page_config(theme="zinc", dark_mode=True)       # 20 shadcn palettes
# zinc, slate, stone, neutral, gray, emerald, green, teal, cyan, blue,
# indigo, violet, purple, fuchsia, pink, rose, red, orange, amber, yellow

App(title="Hub", theme="linear")                        # 32 curated themes
# arc, aurora_glass, bauhaus, catppuccin, claude, claude_retro, cursor, cyber_neo,
# dracula, espresso, figma, gitdiagram, lavender, linear, matcha, midnight_ink,
# mintlify, monokai, neo_amber, neo_lime, neo_sky, nordic, notion, openai,
# paperback, perplexity, raycast, stripe, sunset_retro, supabase, tokyo_night, vercel

pdu.set_page_config(theme={"primary": "#7c3aed", "dark_bg": "#0b0714"})   # custom palette

with pdu.sidebar():
    pdu.theme_toggle()                                  # light / dark switch
    pdu.theme_picker()                                  # live palette picker`}),(0,d.jsxs)(j.P,{children:["Theme gallery with copyable names: ",(0,d.jsx)(e.default,{href:"/docs/customize/themes",children:"Themes"}),"."]}),(0,d.jsx)(j.Q,{id:"data",children:"Data & forms"}),(0,d.jsx)(h.f,{filename:"data_forms.py",code:`# Data — plain lists work; pip install "pydataui[data]" for pandas/Polars/Arrow/Plotly
pdu.dataframe(df)                                  # pandas / Polars / Arrow
pdu.table(lambda: list(reversed(JOBS)))            # live callable rows
pdu.virtual_table(ROWS, height="480px")             # virtualized long lists
pdu.data_editor(df, key="edits")                   # editable grid → session_state["edits"]
pdu.line_chart(WEEK); pdu.bar_chart(WEEK); pdu.sparkline(WEEK)
pdu.plotly_chart(fig)                              # with pydataui[data]
pdu.download_button("Export CSV", data=csv_bytes, file_name="export.csv", mime="text/csv")

@pdu.cache_data(ttl=300, max_entries=128)
def load_revenue(region: str): ...
load_revenue.clear()

# Forms — batched widgets + Pydantic schema validation
class Signup(BaseModel):
    username: str = Field(min_length=4, max_length=16, pattern=r"^[a-z0-9_]+$")
    email: str = Field(min_length=5)
    team_size: int = Field(ge=1, le=500)

def on_signup(username: str = "", email: str = "", team_size: int = 1):
    pdu.session_state["saved"] = username

with pdu.form("signup", schema=Signup, clear_on_submit=False, redirect_to=None):
    pdu.text_input("Username", key="username")
    pdu.text_input("Work email", key="email")
    pdu.number_input("Team size", min_value=1, max_value=500, value=5, key="team_size")
    pdu.form_submit_button("Create", on_click=on_signup)`}),(0,d.jsxs)(j.P,{children:["Deeper: ",(0,d.jsx)(e.default,{href:"/docs/core/data",children:"Data & charts"})," ·"," ",(0,d.jsx)(e.default,{href:"/docs/core/forms",children:"Forms & validation"}),"."]}),(0,d.jsx)(j.Q,{id:"run-share",children:"Run, share & deploy"}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:`python app.py                          # PyDataUI launcher
pydataui dev app.py --reload           # dev server with auto-reload
pydataui check app.py                  # validate syntax and routes
uvicorn app:api --workers 4            # procedural: api = pdu.get_fastapi()
uvicorn app:app.asgi_app --workers 4   # declarative App entry point
pydataui run app.py --share            # public HTTPS tunnel link (pydataui[tunnel])
pydataui tui app.py --once             # terminal render
pydataui bench app.py -n 200 -c 25     # concurrency / latency check`}),(0,d.jsx)(h.f,{filename:"fastapi_and_mount.py",code:`api = pdu.get_fastapi()                          # real FastAPI app: routers, Depends(), middleware
pdu.mount(existing_api, pdu.get_app(), path="/ui")   # UI under /ui of an existing FastAPI service`}),(0,d.jsxs)(j.P,{children:["Deploy: ",(0,d.jsx)(e.default,{href:"/docs/deployment",children:"Uvicorn, Granian, Docker, storage and security defaults"})," · CLI:"," ",(0,d.jsx)(e.default,{href:"/docs/cli",children:"CLI reference"}),"."]}),(0,d.jsx)(j.Q,{id:"auth",children:"Auth in 6 lines"}),(0,d.jsx)(h.f,{filename:"auth.py",code:`import secrets
from pydataui import App, Container, Heading
from pydataui.auth import (
    AuthManager, Role, LoginPage, APIKeyManager,
    require_role, require_auth, require_api_key,
)

app = App(title="Portal")
auth = AuthManager(secret_key=secrets.token_urlsafe(48), token_expire_hours=24)
app.setup_auth(auth)                                  # mounts /api/auth/* and guards pages by default
auth.get_or_create_user("admin", "SuperSecurePassword123!", roles=[Role.ADMIN])

@app.page("/login", public=True)
def login():
    return LoginPage(title="Sign in", redirect_to="/")

@app.page("/admin")
@require_role("admin", redirect_to="/login")
def admin_page():
    return Container(Heading("Admin", level=1))

# Or restrict on the route itself: @app.page("/reports", roles=("admin", "data_analyst"))`}),(0,d.jsx)(g.f,{kind:"info",title:"Auth essentials",children:(0,d.jsxs)("p",{children:["Pages are protected by default once auth is configured — use ",(0,d.jsx)(j.e,{children:"public=True"})," for intentionally public pages. API keys (",(0,d.jsx)(j.e,{children:"pdu_live_…"}),") use ",(0,d.jsx)(j.e,{children:"Authorization: Bearer pdu_live_…"})," and scopes"," ",(0,d.jsx)(j.e,{children:"read"})," / ",(0,d.jsx)(j.e,{children:"write"}),". Full guide: ",(0,d.jsx)(e.default,{href:"/docs/integrations/auth",children:"Auth & security"}),"."]})}),(0,d.jsx)(j.Q,{id:"rest",children:"Automatic REST (CSRF)"}),(0,d.jsxs)(j.P,{children:["State actions appear under ",(0,d.jsx)(j.e,{children:"/api/{State}"})," — inspect and try them at ",(0,d.jsx)(j.e,{children:"/docs"}),". State paths are case-sensitive. Reads are open; mutations are CSRF-protected:"]}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:`curl localhost:8000/api/CounterState                  # state snapshot: {"count": 0}
curl localhost:8000/api                               # API catalog
curl localhost:8000/docs                              # Swagger UI

# Mutations need the CSRF token bound to your session cookie:
TOKEN=$(curl -sc cookies.txt localhost:8000/_pdu/csrf \\
  | python3 -c "import sys,json;print(json.load(sys.stdin)['csrf_token'])")
curl -X POST localhost:8000/api/CounterState/increment \\
  -b cookies.txt -H "X-CSRF-Token: $TOKEN"
# → {"count": 1}      (missing/wrong token → 403 {"error":"CSRF validation failed"})`}),(0,d.jsx)(j.Q,{id:"cli",children:"CLI essentials"}),(0,d.jsx)(j.s,{head:["Command","Use"],rows:[[(0,d.jsx)(j.e,{children:"pydataui new <name> --template dashboard"},"a"),"Scaffold a new project (basic, dashboard, crud, ml-dashboard, data-pipeline, auth)"],[(0,d.jsx)(j.e,{children:"pydataui dev app.py --reload"},"b"),"Dev server with reload"],[(0,d.jsx)(j.e,{children:"pydataui run app.py --workers 4"},"c"),"Production server (also --share, --tui, --desktop)"],[(0,d.jsx)(j.e,{children:"pydataui tui app.py --once"},"d"),"Rich terminal render (great for CI screenshots)"],[(0,d.jsx)(j.e,{children:"pydataui build app.py --export"},"e"),"Static export of @static_page routes + sitemap/robots"],[(0,d.jsx)(j.e,{children:"pydataui db migrate app.py"},"f"),"Create tables and apply additive migrations"],[(0,d.jsx)(j.e,{children:"pydataui generate key"},"g"),"Generate a production API key"],[(0,d.jsx)(j.e,{children:"pydataui desktop init / mobile preview"},"h"),"Optional native shells"]]}),(0,d.jsx)(j.Q,{id:"next",children:"Keep learning"}),(0,d.jsx)(j.s,{head:["Topic","Page"],rows:[["Install & first app",(0,d.jsx)(e.default,{href:"/docs/getting-started",children:"Quickstart"},"1")],["Reactivity, state & channels",(0,d.jsx)(e.default,{href:"/docs/core/state",children:"State & reactivity"},"2")],["Component gallery",(0,d.jsx)(e.default,{href:"/docs/core/components",children:"Components"},"3")],["Batched forms + Pydantic",(0,d.jsx)(e.default,{href:"/docs/core/forms",children:"Forms & validation"},"4")],["DataFrames, charts, caching, SQL",(0,d.jsx)(e.default,{href:"/docs/core/data",children:"Data & charts"},"5")],["Multi-page apps + URL state",(0,d.jsx)(e.default,{href:"/docs/core/routing",children:"Routing & pages"},"6")],["FastAPI in the same process",(0,d.jsx)(e.default,{href:"/docs/integrations/fastapi",children:"FastAPI embedding"},"7")],["AI copilots + SSE streaming",(0,d.jsx)(e.default,{href:"/docs/integrations/ai",children:"AI & streaming"},"8")],["Full theme gallery",(0,d.jsx)(e.default,{href:"/docs/customize/themes",children:"Themes"},"9")],["Ship to production",(0,d.jsx)(e.default,{href:"/docs/deployment",children:"Deployment"},"10")]]}),(0,d.jsx)(g.f,{kind:"tip",title:"Found something missing?",children:(0,d.jsxs)("p",{children:["Open an issue or PR at"," ",(0,d.jsx)("a",{href:"https://github.com/aiboopathiraj/pydataui",target:"_blank",rel:"noreferrer",children:"github.com/aiboopathiraj/pydataui"})," ","— and if the library saves you time, a star helps other Python developers find it."]})})]})},"metadata",0,{title:"Cheat sheet",description:"The one-page PyDataUI cheat sheet: minimal apps, state rules, component families, run & share commands, auth, auto REST and CLI."}]),c()}catch(a){c(a)}},!1)},40487,function(a){a.n(a.i(50786))}];

//# sourceMappingURL=app_docs_cheat-sheet_page_tsx_0b8mez4n0xko_._.js.map