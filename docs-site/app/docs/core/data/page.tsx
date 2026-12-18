import type { Metadata } from 'next';
import Link from 'next/link';
import { DocsShell } from '@/components/DocsShell';
import { Callout } from '@/components/Callout';
import { CodeBlock } from '@/components/CodeBlock';
import { CodeFile } from '@/components/CodeFile';
import { H2, H3, IC, InfoCards, P, Table } from '@/components/ui';

export const metadata: Metadata = {
  title: 'Data & charts',
  description:
    'DataFrames, tables, charts, caching, SQL/DuckDB and data-science components in PyDataUI — with runnable examples.',
};

const toc = [
  { id: 'complete-example', title: 'Complete example' },
  { id: 'dataframes', title: 'DataFrames & tables' },
  { id: 'charts', title: 'Charts' },
  { id: 'caching', title: 'Caching expensive work' },
  { id: 'sql', title: 'SQL & DuckDB' },
  { id: 'ds-components', title: 'Data-science components' },
  { id: 'export', title: 'Export & downloads' },
];

export default function DataPage() {
  return (
    <DocsShell href="/docs/core/data" toc={toc}>
      <P>
        PyDataUI treats data as a first-class citizen: plain Python lists work out of the box, and the optional{' '}
        <IC>pydataui[data]</IC> extra adds pandas, Polars, Arrow, Plotly and DuckDB-friendly table workflows. Because
        the UI runs in the same process as your Python code, a query or model call is just a function call — no API
        layer in between.
      </P>

      <H2 id="complete-example">Complete example</H2>
      <P>
        A revenue dashboard with a cached data loader, sidebar filter, KPI metrics, chart and table — all from one
        list of dicts:
      </P>
      <CodeFile path="examples/docs/data_cache.py" />
      <CodeBlock lang="bash" filename="terminal" code={'pip install "pydataui[data]"\npython examples/docs/data_cache.py'} />

      <H2 id="dataframes">DataFrames &amp; tables</H2>
      <P>
        <IC>pdu.dataframe(df)</IC> renders a styled, interactive table for pandas, Polars or Arrow objects (up to{' '}
        <IC>max_rows=100</IC> by default). <IC>pdu.table()</IC> handles lists of dicts, lists of lists, component trees
        and callables. For long lists use the virtualized table; for editable grids use <IC>pdu.data_editor</IC>.
      </P>
      <CodeBlock
        filename="tables.py"
        code={`import pandas as pd
import pydataui as pdu

df = pd.DataFrame({"region": ["US-East", "EU-Central", "APAC"], "revenue": [42.1, 31.4, 27.8]})

pdu.dataframe(df)                           # pandas / Polars / Arrow
pdu.dataframe(df, max_rows=25)

pdu.table(df.to_dict("records"))            # list of dicts
pdu.table(lambda: list(reversed(JOBS)))     # callable = live rows

pdu.virtual_table(ROWS, height="480px", page_size=50, searchable=True, sortable=True)

# Editable grid — edits come back in session_state under the same key
pdu.data_editor(df, num_rows="dynamic", key="revenue_table")
edited = pdu.session_state.get("revenue_table")`}
      />
      <Callout kind="tip" title="Client-side filtering">
        <p>
          Embed a dataset once with <IC>pdu.client_dataset(&quot;tips&quot;, df)</IC>, mark a filter widget{' '}
          <IC>client=True</IC>, then pass <IC>dataset=&quot;tips&quot;, filters=&#123;&quot;day&quot;: &quot;day_filter&quot;&#125;</IC>{' '}
          to <IC>pdu.dataframe</IC> and <IC>pdu.metric</IC>. Filtering then happens in the browser in 0 ms with no
          round-trip. See <Link href="/docs/core/state#client-side-state">client-side state</Link>.
        </p>
      </Callout>

      <H2 id="charts">Charts</H2>
      <P>
        Every chart type accepts plain Python lists — no dataframe plumbing required — and follows the active theme
        palette and dark mode:
      </P>
      <CodeBlock
        filename="charts.py"
        code={`WEEK = [42, 55, 48, 61, 58, 74, 69]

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

pdu.plotly_chart(fig)                                         # with pydataui[data]`}
      />
      <Table
        head={['Chart', 'Input']}
        rows={[
          [<IC key="a">pdu.line_chart</IC>, 'List of numbers, or {labels, datasets} for multi-series'],
          [<IC key="b">pdu.bar_chart / pdu.area_chart</IC>, 'List of numbers or category → value mappings'],
          [<IC key="c">pdu.scatter_chart</IC>, 'List of {x, y} dicts with x= and y= selectors'],
          [<IC key="d">pdu.sparkline</IC>, 'Compact inline SVG mini-chart for metrics and tables'],
          [<IC key="e">pdu.plotly_chart</IC>, 'Plotly figure, with dataset=/filters= or data_url= for live refresh'],
        ]}
      />

      <H2 id="caching">Caching expensive work</H2>
      <P>
        Use <IC>@pdu.cache_data</IC> for query results and pure computations (cached per argument set), and{' '}
        <IC>@pdu.cache_resource</IC> for shared singletons such as model objects, DB connections or API clients. Both
        accept <IC>ttl</IC> and <IC>max_entries</IC> and expose <IC>.clear()</IC>:
      </P>
      <CodeBlock
        filename="cache.py"
        code={`@pdu.cache_data(ttl=300, max_entries=128)
def load_revenue(region: str) -> list[dict]:
    """Cached per argument set for 5 minutes — not on every interaction."""
    return db.query("SELECT day, revenue_k FROM revenue WHERE region = ?", [region])

@pdu.cache_resource
def get_model():
    """One shared model instance for every session in this process."""
    return load_embedding_model("bge-small-en")

rows = load_revenue("EU-Central")
load_revenue.clear()          # invalidate when data changes`}
      />
      <Callout kind="warn" title="Cache keys are the arguments">
        <p>
          <IC>@pdu.cache_data</IC> keys on function arguments, so pass primitives (strings, ints, dates) rather than
          unhashable or large objects. Inside the cached function, read fresh state explicitly — don&apos;t rely on
          session state captured from the caller.
        </p>
      </Callout>

      <H2 id="sql">SQL &amp; DuckDB</H2>
      <P>
        In-memory analytics are just Python. Open a DuckDB connection once, query it from a plain function and feed the
        result into charts or tables:
      </P>
      <CodeBlock
        lang="bash"
        filename="terminal"
        code={'pip install duckdb          # or any driver you prefer (psycopg, sqlalchemy, snowflake, …)'}
      />
      <CodeBlock
        filename="revenue_query.py"
        code={`import duckdb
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
pdu.dataframe(con.execute("SELECT * FROM orders WHERE region = ? LIMIT 50", [region]).df())`}
      />
      <P>
        For a live view of the query text and results, pair this with <IC>pdu.code(sql, language=&quot;sql&quot;)</IC>{' '}
        and <IC>pdu.metric</IC>s for KPI rows. Heavy queries are good candidates for <IC>@pdu.cache_data</IC> and{' '}
        <IC>@pdu.background</IC> (see <Link href="/docs/integrations/ai#background-tasks">background tasks</Link>).
      </P>

      <H2 id="ds-components">Data-science components</H2>
      <P>
        For ML and analytics portals, PyDataUI ships declarative components tuned for data teams — schema-sniffing
        tables, model cards, confusion matrices, feature importance charts and SQL editors:
      </P>
      <CodeBlock
        filename="ml_portal.py"
        code={`from pydataui import App
from pydataui.components import Container, Heading, Grid, Card
from pydataui.components.data_display import DataTable
from pydataui.components.data_science import (
    ModelMetrics, ConfusionMatrix, FeatureImportance, PipelineStatus, SQLEditor,
)

app = App(title="ML Portal", theme="linear")

@app.page("/")
def overview():
    return Container(
        Heading("Churn model · v14", level=1),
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
    )`}
      />
      <Callout kind="info" title="Runnable reference app">
        <p>
          A complete multi-view portal built from these components lives in{' '}
          <IC>examples/ml_portal_app.py</IC> in the repository. The same pattern powers the AI copilot dashboard in{' '}
          <IC>examples/docs/ai_copilot.py</IC>.
        </p>
      </Callout>

      <H2 id="export">Export &amp; downloads</H2>
      <P>
        <IC>pdu.download_button</IC> generates a client-side download from a string, bytes, or a JSON-serializable
        object:
      </P>
      <CodeBlock
        filename="export.py"
        code={`csv_bytes = df.to_csv(index=False).encode("utf-8")
pdu.download_button("Export CSV", data=csv_bytes, file_name="revenue.csv", mime="text/csv")

pdu.download_button("Export JSON", data={"region": "EMEA", "rows": rows}, file_name="report.json", mime="application/json")`}
      />

      <InfoCards
        items={[
          { title: 'Caching + live metrics together', body: <Link href="/docs/core/state#live-values">See live values & callables →</Link> },
          { title: 'Long-running queries', body: <Link href="/docs/integrations/ai#background-tasks">Background tasks with progress →</Link> },
          { title: 'DuckDB + Polars + Plotly dashboard', body: <Link href="/docs/core/components#charts">Charts gallery →</Link> },
          { title: 'Data-science ML portal example', body: <span><IC>examples/ml_portal_app.py</IC> in the repository</span> },
        ]}
      />
    </DocsShell>
  );
}
