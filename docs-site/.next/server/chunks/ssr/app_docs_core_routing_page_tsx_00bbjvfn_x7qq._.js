module.exports=[4614,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(46424),j=a.i(42630),k=b([h,i]);[h,i]=k.then?(await k)():k;let l=[{id:"complete-example",title:"Complete example"},{id:"pages",title:"Registering pages"},{id:"navigation",title:"Navigation between pages"},{id:"url-state",title:"URL state & deep links"},{id:"layouts",title:"Layouts & titles"},{id:"not-found",title:"Redirects & 404s"},{id:"declarative",title:"Declarative pages"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/core/routing",toc:l,children:[(0,d.jsxs)(j.P,{children:["Every page is a plain Python function registered with ",(0,d.jsx)(j.e,{children:'@pdu.page("/path")'})," or"," ",(0,d.jsx)(j.e,{children:'@app.page("/path")'}),". Routes are real server-rendered URLs — bookmarkable, shareable, and enhanced with layout-preserving navigation links. Query-string filters bind directly to typed Python values with"," ",(0,d.jsx)(j.e,{children:"pdu.query_state"}),"."]}),(0,d.jsx)(j.Q,{id:"complete-example",children:"Complete example"}),(0,d.jsxs)(j.P,{children:["A two-page sales portal: a home page linking to a reports page whose region and year filters live in the URL, so"," ",(0,d.jsx)(j.e,{children:"/reports?region=EMEA&year=2025"})," restores the exact view for anyone you share it with."]}),(0,d.jsx)(i.f,{path:"examples/docs/routing_pages.py"}),(0,d.jsxs)(j.P,{children:["Run it with ",(0,d.jsx)(j.e,{children:"python examples/docs/routing_pages.py"}),". Open"," ",(0,d.jsx)(j.e,{children:"http://127.0.0.1:8000/reports?region=EMEA&year=2025"})," and the page renders"," ",(0,d.jsx)(j.e,{children:"Showing EMEA for 2025"})," with the sidebar controls prefilled to match."]}),(0,d.jsx)(j.Q,{id:"pages",children:"Registering pages"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"@pdu.page(path, title=..., layout=..., public=False, roles=())"})," registers a GET route that renders the function. Inside, use the procedural API as usual. Pages are evaluated per request for that session, so state reads and sidebar filters work exactly as on a single-page app."]}),(0,d.jsx)(h.f,{filename:"pages.py",code:`import pydataui as pdu

pdu.set_page_config(title="Operations Portal", layout="wide", theme="zinc")

@pdu.page("/")
def home():
    pdu.title("Operations Portal")
    pdu.write("Pick a workspace to continue.")
    pdu.page_link("/jobs", label="Training jobs →", icon="🧪")
    pdu.page_link("/reports", label="Revenue reports →", icon="📊")

@pdu.page("/jobs", title="Training jobs", layout="wide")
def jobs():
    pdu.title("Training jobs")
    pdu.write("Queue and run model training jobs.")

@pdu.page("/reports", title="Revenue reports", layout="wide")
def reports():
    pdu.title("Revenue reports")
    pdu.write("Filterable, shareable report view.")`}),(0,d.jsx)(g.f,{kind:"info",title:"Auth changes the default",children:(0,d.jsxs)("p",{children:["Once authentication is configured with ",(0,d.jsx)(j.e,{children:"app.setup_auth(auth)"}),", pages are protected by default and anonymous browsers are redirected to ",(0,d.jsx)(j.e,{children:"/login"}),". Mark genuinely public pages with"," ",(0,d.jsx)(j.e,{children:"public=True"}),", or the login page itself. See ",(0,d.jsx)(e.default,{href:"/docs/integrations/auth",children:"Auth & security"}),"."]})}),(0,d.jsx)(j.Q,{id:"navigation",children:"Navigation between pages"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"pdu.page_link(page, label=..., icon=...)"})," renders a styled link that keeps the app shell in place, and"," ",(0,d.jsx)(j.e,{children:"pdu.navigation()"})," renders a modern sidebar navigation menu. For programmatic navigation inside a handler, return ",(0,d.jsx)(j.e,{children:"pdu.switch_page(path)"})," or ",(0,d.jsx)(j.e,{children:"pdu.redirect(url)"}),":"]}),(0,d.jsx)(h.f,{filename:"navigation.py",code:`# Inline links — exact= controls active matching; prefetch and transitions are on by default
pdu.page_link("/reports", label="Reports", icon="📊", exact=True)
pdu.page_link("/settings/keys", label="API keys", icon="🔑")

# Auto sidebar navigation from every registered page:
pdu.navigation()

# Inside a handler — navigate after saving:
def open_report():
    return pdu.switch_page("/reports")

def go_home():
    return pdu.redirect("/", status_code=303)`}),(0,d.jsx)(j.s,{head:["Call","What it does"],rows:[[(0,d.jsx)(j.e,{children:"pdu.page_link(page, label=..., icon=...)"},"a"),"Layout-preserving link to another registered page"],[(0,d.jsx)(j.e,{children:"pdu.navigation()"},"b"),"Styled sidebar navigation menu for registered pages"],[(0,d.jsx)(j.e,{children:"pdu.switch_page(path)"},"c"),"Programmatic in-app navigation (returns a Response)"],[(0,d.jsx)(j.e,{children:"pdu.redirect(url, status_code=307)"},"d"),"HTTP redirect that also works for HTMX partial requests"]]}),(0,d.jsx)(j.Q,{id:"url-state",children:"URL state & deep links"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"pdu.query_state(schema_or_defaults, push_url=True)"})," is the bridge between the URL and Python. Pass a dict of defaults — or a Pydantic model — and it:"]}),(0,d.jsxs)("ul",{children:[(0,d.jsx)("li",{children:"reads matching query parameters from the request URL,"}),(0,d.jsx)("li",{children:"coerces values to the types of your defaults (ints, floats, booleans, lists),"}),(0,d.jsxs)("li",{children:["syncs them into ",(0,d.jsx)(j.e,{children:"pdu.session_state"})," so matching widgets pick them up,"]}),(0,d.jsx)("li",{children:"keeps the URL in sync when filters change, giving every view a shareable link."})]}),(0,d.jsx)(h.f,{filename:"url_state.py",code:`@pdu.page("/reports")
def reports():
    # Defaults define both the schema and the types.
    filters = pdu.query_state({"region": "Global", "year": 2026, "tags": ["all"], "active": True})

    with pdu.sidebar():
        pdu.selectbox("Region", ["Global", "US-East", "EU-Central", "APAC"], key="region")
        pdu.slider("Year", 2022, 2026, 2026, key="year")

    pdu.title("Revenue report")
    pdu.write(f"Showing **{filters['region']}** for **{filters['year']}**.")
    pdu.metric("Filtered revenue", f"$\{(filters['year'] - 2015) * 42}k", delta="+12.4% YoY")`}),(0,d.jsx)(g.f,{kind:"tip",title:"Why this matters for dashboards",children:(0,d.jsxs)("p",{children:["Analysts paste report URLs into tickets and chat. With ",(0,d.jsx)(j.e,{children:"query_state"})," they get the same filtered view — not the default page — and you write zero query-string parsing code."]})}),(0,d.jsx)(j.Q,{id:"layouts",children:"Layouts & titles"}),(0,d.jsxs)(j.P,{children:["Set app-wide defaults once with ",(0,d.jsx)(j.e,{children:"pdu.set_page_config(title=..., layout=..., theme=...)"})," and override per page via the decorator:"]}),(0,d.jsx)(h.f,{filename:"layouts.py",code:`pdu.set_page_config(title="Sales Portal", layout="wide", theme="linear")

@pdu.page("/reports", title="Revenue reports", layout="wide")
def reports():
    ...

@pdu.page("/login", title="Sign in", layout="centered", public=True)
def login():
    ...`}),(0,d.jsx)(j.s,{head:["Option","Values","Effect"],rows:[[(0,d.jsx)(j.e,{children:"title"},"a"),"string","Browser tab title and header brand"],[(0,d.jsx)(j.e,{children:"layout"},"b"),(0,d.jsx)(j.e,{children:'"wide" | "centered"'},"c"),"Content width for the page"],[(0,d.jsx)(j.e,{children:"theme"},"d"),"palette or curated theme name","Palette for the whole app (see Themes)"],[(0,d.jsx)(j.e,{children:"public"},"e"),"bool (default False)","Bypass auth gating when auth is configured"],[(0,d.jsx)(j.e,{children:"roles"},"f"),"tuple of role names","Restrict a page to specific roles"]]}),(0,d.jsx)(j.Q,{id:"not-found",children:"Redirects & custom 404s"}),(0,d.jsxs)(j.P,{children:["Register a custom 404 boundary with ",(0,d.jsx)(j.e,{children:"@app.not_found"}),", abort rendering mid-handler with"," ",(0,d.jsx)(j.e,{children:"pdu.abort_not_found()"}),", and redirect old URLs with ",(0,d.jsx)(j.e,{children:"pdu.redirect"}),":"]}),(0,d.jsx)(h.f,{filename:"not_found.py",code:`from pydataui import App
import pydataui as pdu

app = App(title="Portal")

@app.not_found
def custom_404(request=None):
    return pdu.Container(
        pdu.Heading("404 — report not found", level=1),
        pdu.Text("The report you asked for was moved or deleted."),
        pdu.page_link("/", label="Back to dashboard"),
    )

@app.page("/reports/{slug}", public=True)
def report_detail(slug: str):
    record = find_report(slug)
    if record is None:
        pdu.abort_not_found()          # renders the custom 404 boundary
    return pdu.Container(pdu.Heading(record["title"], level=1), pdu.Text(record["summary"]))

@app.page("/old-reports", public=True)
def legacy_reports():
    return pdu.redirect("/reports", status_code=307)`}),(0,d.jsx)(g.f,{kind:"info",title:"Dynamic path parameters",children:(0,d.jsxs)("p",{children:["Route parameters like ",(0,d.jsx)(j.e,{children:"/reports/{slug}"})," arrive as function arguments on declarative"," ",(0,d.jsx)(j.e,{children:"@app.page"})," handlers. Use ",(0,d.jsx)(j.e,{children:"abort_not_found()"})," rather than returning a string when a lookup misses, so the status code is a real 404."]})}),(0,d.jsx)(j.Q,{id:"declarative",children:"Declarative pages"}),(0,d.jsxs)(j.P,{children:["With ",(0,d.jsx)(j.e,{children:"App"}),", pages return component trees and can pass per-page metadata as a callable — useful for dynamic titles:"]}),(0,d.jsx)(h.f,{filename:"declarative_pages.py",code:`from pydataui import App
import pydataui as pdu
from pydataui.components import Container, Heading, Text

app = App(title="Portal", theme="linear")

@app.page("/")
def home():
    return Container(
        Heading("Portal", level=1),
        Text("Choose a destination below."),
        pdu.page_link("/reports", label="Revenue reports →"),
    )

@app.page("/reports/{report_id}", metadata=lambda report_id: {"title": f"Report {report_id}"})
def report(report_id: str):
    data = load_report(int(report_id))
    if not data:
        pdu.abort_not_found()
    return Container(Heading(data["title"], level=1), Text(data["summary"]))`}),(0,d.jsx)(j.K,{items:[{title:"URL state in depth",body:(0,d.jsx)(e.default,{href:"/docs/core/state#url-state",children:"query_state, client state and channels →"})},{title:"Protecting pages",body:(0,d.jsx)(e.default,{href:"/docs/integrations/auth",children:"Auth, roles and public pages →"})},{title:"Full runnable portal",body:(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:"examples/client_side_simple.py"})," and ",(0,d.jsx)(j.e,{children:"examples/todo_app.py"})," in the repo"]})},{title:"Deploying",body:(0,d.jsx)(e.default,{href:"/docs/deployment",children:"Uvicorn, Granian, Docker and storage →"})}]})]})},"metadata",0,{title:"Routing & pages",description:"Multi-page PyDataUI apps: @pdu.page routes, page links, shareable typed URL query state, layouts, redirects and custom 404 pages."}]),c()}catch(a){c(a)}},!1)},87547,function(a){a.n(a.i(4614))}];

//# sourceMappingURL=app_docs_core_routing_page_tsx_00bbjvfn_x7qq._.js.map