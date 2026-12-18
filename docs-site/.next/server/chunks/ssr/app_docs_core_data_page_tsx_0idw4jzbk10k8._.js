module.exports=[80953,a=>{"use strict";return a.a(async(b,c)=>{try{var d=a.i(7997),e=a.i(95936),f=a.i(94541),g=a.i(60789),h=a.i(6428),i=a.i(46424),j=a.i(42630),k=b([h,i]);[h,i]=k.then?(await k)():k;let l=[{id:"complete-example",title:"Complete example"},{id:"dataframes",title:"DataFrames & tables"},{id:"charts",title:"Charts"},{id:"caching",title:"Caching expensive work"},{id:"sql",title:"SQL & DuckDB"},{id:"ds-components",title:"Data-science components"},{id:"export",title:"Export & downloads"}];a.s(["default",0,function(){return(0,d.jsxs)(f.f,{href:"/docs/core/data",toc:l,children:[(0,d.jsxs)(j.P,{children:["PyDataUI treats data as a first-class citizen: plain Python lists work out of the box, and the optional"," ",(0,d.jsx)(j.e,{children:"pydataui[data]"})," extra adds pandas, Polars, Arrow, Plotly and DuckDB-friendly table workflows. Because the UI runs in the same process as your Python code, a query or model call is just a function call — no API layer in between."]}),(0,d.jsx)(j.Q,{id:"complete-example",children:"Complete example"}),(0,d.jsx)(j.P,{children:"A revenue dashboard with a cached data loader, sidebar filter, KPI metrics, chart and table — all from one list of dicts:"}),(0,d.jsx)(i.f,{path:"examples/docs/data_cache.py"}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:'pip install "pydataui[data]"\npython examples/docs/data_cache.py'}),(0,d.jsx)(j.Q,{id:"dataframes",children:"DataFrames & tables"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"pdu.dataframe(df)"})," renders a styled, interactive table for pandas, Polars or Arrow objects (up to"," ",(0,d.jsx)(j.e,{children:"max_rows=100"})," by default). ",(0,d.jsx)(j.e,{children:"pdu.table()"})," handles lists of dicts, lists of lists, component trees and callables. For long lists use the virtualized table; for editable grids use ",(0,d.jsx)(j.e,{children:"pdu.data_editor"}),"."]}),(0,d.jsx)(h.f,{filename:"tables.py",code:`import pandas as pd
import pydataui as pdu

df = pd.DataFrame({"region": ["US-East", "EU-Central", "APAC"], "revenue": [42.1, 31.4, 27.8]})

pdu.dataframe(df)                           # pandas / Polars / Arrow
pdu.dataframe(df, max_rows=25)

pdu.table(df.to_dict("records"))            # list of dicts
pdu.table(lambda: list(reversed(JOBS)))     # callable = live rows

pdu.virtual_table(ROWS, height="480px", page_size=50, searchable=True, sortable=True)

# Editable grid — edits come back in session_state under the same key
pdu.data_editor(df, num_rows="dynamic", key="revenue_table")
edited = pdu.session_state.get("revenue_table")`}),(0,d.jsx)(g.f,{kind:"tip",title:"Client-side filtering",children:(0,d.jsxs)("p",{children:["Embed a dataset once with ",(0,d.jsx)(j.e,{children:'pdu.client_dataset("tips", df)'}),", mark a filter widget"," ",(0,d.jsx)(j.e,{children:"client=True"}),", then pass ",(0,d.jsx)(j.e,{children:'dataset="tips", filters={"day": "day_filter"}'})," ","to ",(0,d.jsx)(j.e,{children:"pdu.dataframe"})," and ",(0,d.jsx)(j.e,{children:"pdu.metric"}),". Filtering then happens in the browser in 0 ms with no round-trip. See ",(0,d.jsx)(e.default,{href:"/docs/core/state#client-side-state",children:"client-side state"}),"."]})}),(0,d.jsx)(j.Q,{id:"charts",children:"Charts"}),(0,d.jsx)(j.P,{children:"Every chart type accepts plain Python lists — no dataframe plumbing required — and follows the active theme palette and dark mode:"}),(0,d.jsx)(h.f,{filename:"charts.py",code:`WEEK = [42, 55, 48, 61, 58, 74, 69]

pdu.line_chart(WEEK)
pdu.bar_chart(WEEK)
pdu.area_chart(WEEK)
pdu.sparkline(WEEK)                                          # inline SVG, zero dependencies

pdu.scatter_chart([{"x": 1, "y": 42}, {"x": 2, "y": 55}], x="x", y="y")

pdu.line_chart(
    {"labels": ["Mon", "Tue", "Wed", "Thu", "Fri"], "datasets": [
        {"label": "This week", "data": [42, 55, 48, 61, 58]},
        {"label": "Last week", "data": [38, 47, 44, 52, 50]},
    ]},
    color=["#818cf8", "#22d3ee"],
)

pdu.plotly_chart(fig)                                         # with pydataui[data]`}),(0,d.jsx)(j.s,{head:["Chart","Input"],rows:[[(0,d.jsx)(j.e,{children:"pdu.line_chart"},"a"),"List of numbers, or {labels, datasets} for multi-series"],[(0,d.jsx)(j.e,{children:"pdu.bar_chart / pdu.area_chart"},"b"),"List of numbers or category → value mappings"],[(0,d.jsx)(j.e,{children:"pdu.scatter_chart"},"c"),"List of {x, y} dicts with x= and y= selectors"],[(0,d.jsx)(j.e,{children:"pdu.sparkline"},"d"),"Compact inline SVG mini-chart for metrics and tables"],[(0,d.jsx)(j.e,{children:"pdu.plotly_chart"},"e"),"Plotly figure, with dataset=/filters= or data_url= for live refresh"]]}),(0,d.jsx)(j.Q,{id:"caching",children:"Caching expensive work"}),(0,d.jsxs)(j.P,{children:["Use ",(0,d.jsx)(j.e,{children:"@pdu.cache_data"})," for query results and pure computations (cached per argument set), and"," ",(0,d.jsx)(j.e,{children:"@pdu.cache_resource"})," for shared singletons such as model objects, DB connections or API clients. Both accept ",(0,d.jsx)(j.e,{children:"ttl"})," and ",(0,d.jsx)(j.e,{children:"max_entries"})," and expose ",(0,d.jsx)(j.e,{children:".clear()"}),":"]}),(0,d.jsx)(h.f,{filename:"cache.py",code:`@pdu.cache_data(ttl=300, max_entries=128)
def load_revenue(region: str) -> list[dict]:
    """Cached per argument set for 5 minutes — not on every interaction."""
    return db.query("SELECT day, revenue_k FROM revenue WHERE region = ?", [region])

@pdu.cache_resource
def get_model():
    """One shared model instance for every session in this process."""
    return load_embedding_model("bge-small-en")

rows = load_revenue("EU-Central")
load_revenue.clear()          # invalidate when data changes`}),(0,d.jsx)(g.f,{kind:"warn",title:"Cache keys are the arguments",children:(0,d.jsxs)("p",{children:[(0,d.jsx)(j.e,{children:"@pdu.cache_data"})," keys on function arguments, so pass primitives (strings, ints, dates) rather than unhashable or large objects. Inside the cached function, read fresh state explicitly — don't rely on session state captured from the caller."]})}),(0,d.jsx)(j.Q,{id:"sql",children:"SQL & DuckDB"}),(0,d.jsx)(j.P,{children:"In-memory analytics are just Python. Open a DuckDB connection once, query it from a plain function and feed the result into charts or tables:"}),(0,d.jsx)(h.f,{lang:"bash",filename:"terminal",code:"pip install duckdb          # or any driver you prefer (psycopg, sqlalchemy, snowflake, …)"}),(0,d.jsx)(h.f,{filename:"revenue_query.py",code:`import duckdb
import pydataui as pdu

con = duckdb.connect("sales.db")          # app-level connection, shared across sessions

def revenue_by_day(region: str) -> list[float]:
    rows = con.execute(
        "SELECT sum(amount) / 1000.0 FROM orders WHERE region = ? GROUP BY day ORDER BY day",
        [region],
    ).fetchall()
    return [round(r[0], 1) for r in rows]

with pdu.sidebar():
    pdu.selectbox("Region", ["US-East", "EU-Central", "APAC"], key="region")

region = pdu.session_state.get("region", "US-East")
series = revenue_by_day(region)

pdu.title("Revenue by day")
pdu.line_chart(series)
pdu.dataframe(con.execute("SELECT * FROM orders WHERE region = ? LIMIT 50", [region]).df())`}),(0,d.jsxs)(j.P,{children:["For a live view of the query text and results, pair this with ",(0,d.jsx)(j.e,{children:'pdu.code(sql, language="sql")'})," ","and ",(0,d.jsx)(j.e,{children:"pdu.metric"}),"s for KPI rows. Heavy queries are good candidates for ",(0,d.jsx)(j.e,{children:"@pdu.cache_data"})," and"," ",(0,d.jsx)(j.e,{children:"@pdu.background"})," (see ",(0,d.jsx)(e.default,{href:"/docs/integrations/ai#background-tasks",children:"background tasks"}),")."]}),(0,d.jsx)(j.Q,{id:"ds-components",children:"Data-science components"}),(0,d.jsx)(j.P,{children:"For ML and analytics portals, PyDataUI ships declarative components tuned for data teams — schema-sniffing tables, model cards, confusion matrices, feature importance charts and SQL editors:"}),(0,d.jsx)(h.f,{filename:"ml_portal.py",code:`from pydataui import App
from pydataui.components import Container, Heading, Grid, Card
from pydataui.components.data_display import DataTable
from pydataui.components.data_science import (
    ModelMetrics, ConfusionMatrix, FeatureImportance, PipelineStatus, SQLEditor,
)

app = App(title="ML Portal", theme="linear")

@app.page("/")
def overview():
    return Container(
        Heading("Churn model \xb7 v14", level=1),
        ModelMetrics(metrics={"Accuracy": 0.934, "Precision": 0.91, "Recall": 0.89, "ROC-AUC": 0.97}),
        Grid(
            ConfusionMatrix(matrix=[[410, 22], [31, 137]], labels=["Stay", "Churn"]),
            FeatureImportance(
                features={"contract_month": 0.31, "tenure": 0.24, "support_calls": 0.18},
                title="Top predictive features",
            ),
            columns=2, gap="lg",
        ),
        Card(title="Retraining pipeline", children=[
            PipelineStatus(steps=[
                {"name": "Extract", "status": "success", "message": "2.4 GB synced"},
                {"name": "Train", "status": "running", "message": "Epoch 14/20"},
            ]),
        ]),
        SQLEditor(placeholder="SELECT * FROM predictions LIMIT 100", rows=8),
        DataTable(
            data=[{"segment": "SMB", "churn_rate": 0.12}, {"segment": "Enterprise", "churn_rate": 0.04}],
            paginated=True, page_size=10,
        ),
        class_name="max-w-5xl py-8",
    )`}),(0,d.jsx)(g.f,{kind:"info",title:"Runnable reference app",children:(0,d.jsxs)("p",{children:["A complete multi-view portal built from these components lives in"," ",(0,d.jsx)(j.e,{children:"examples/ml_portal_app.py"})," in the repository. The same pattern powers the AI copilot dashboard in"," ",(0,d.jsx)(j.e,{children:"examples/docs/ai_copilot.py"}),"."]})}),(0,d.jsx)(j.Q,{id:"export",children:"Export & downloads"}),(0,d.jsxs)(j.P,{children:[(0,d.jsx)(j.e,{children:"pdu.download_button"})," generates a client-side download from a string, bytes, or a JSON-serializable object:"]}),(0,d.jsx)(h.f,{filename:"export.py",code:`csv_bytes = df.to_csv(index=False).encode("utf-8")
pdu.download_button("Export CSV", data=csv_bytes, file_name="revenue.csv", mime="text/csv")

pdu.download_button("Export JSON", data={"region": "EMEA", "rows": rows}, file_name="report.json", mime="application/json")`}),(0,d.jsx)(j.K,{items:[{title:"Caching + live metrics together",body:(0,d.jsx)(e.default,{href:"/docs/core/state#live-values",children:"See live values & callables →"})},{title:"Long-running queries",body:(0,d.jsx)(e.default,{href:"/docs/integrations/ai#background-tasks",children:"Background tasks with progress →"})},{title:"DuckDB + Polars + Plotly dashboard",body:(0,d.jsx)(e.default,{href:"/docs/core/components#charts",children:"Charts gallery →"})},{title:"Data-science ML portal example",body:(0,d.jsxs)("span",{children:[(0,d.jsx)(j.e,{children:"examples/ml_portal_app.py"})," in the repository"]})}]})]})},"metadata",0,{title:"Data & charts",description:"DataFrames, tables, charts, caching, SQL/DuckDB and data-science components in PyDataUI — with runnable examples."}]),c()}catch(a){c(a)}},!1)},57213,function(a){a.n(a.i(80953))}];

//# sourceMappingURL=app_docs_core_data_page_tsx_0idw4jzbk10k8._.js.map