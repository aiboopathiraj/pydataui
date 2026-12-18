# Build a dashboard

A complete analytics dashboard: sidebar filters, KPI metrics, charts — with widget values driving the UI.
Start from the [quickstart app](../getting-started.md) and add data.

## Step 1 — install the data extras

```bash
pip install "pydataui[data]"   # pandas, plotly, pyarrow
```

## Step 2 — the app

```python
--8<-- "examples/docs/quickstart_dashboard.py"
```

What to copy from this pattern into your own dashboards:

- **Sidebar filters with `key=`** — `pdu.slider(..., key="goal")`, then
  `goal = pdu.session_state.get("goal", 60)`. Every widget that should affect the page needs a key.
- **Metrics first** — `pdu.columns([1,1,1])` + `pdu.metric(label, value, delta=...)` reads as a KPI row instantly.
- **Charts accept plain lists** (`pdu.line_chart(WEEK)`, `pdu.bar_chart(WEEK)`) — no dataframe plumbing
  needed for simple series. With `[data]` installed, `pdu.dataframe(df)` / `pdu.plotly_chart(fig)`
  accept pandas/Polars/Arrow objects directly.

## Step 3 — swap the constants for your data

Replace `WEEK` with a query. Because the UI shares the process with your code, an in-memory
DuckDB/Polars query or a model call is a plain Python function call — no API layer in between:

```python
import duckdb
con = duckdb.connect(database="sales.db")

def revenue_by_day(region: str) -> list[float]:
    rows = con.execute(
        "SELECT sum(amount)/1000 FROM orders WHERE region = ? GROUP BY day ORDER BY day",
        [region],
    ).fetchall()
    return [round(r[0], 1) for r in rows]
```

Then `WEEK = revenue_by_day(region)` where `region` comes from `pdu.session_state` as above.
The full DuckDB + Polars + Plotly version of this dashboard (in-memory SQL, Arrow tables into
`DataTable`/`PlotlyChart`) is the worked tutorial this guide is condensed from:
[`examples/` in the repo](https://github.com/rajboopathiking/pydataui/tree/main/examples) and the
[analytics dashboard example](https://github.com/rajboopathiking/pydataui/blob/main/examples/dashboard.py).

## Step 4 — publish it

```python
pdu.run(port=8000, share=True)   # prints a public HTTPS demo link
```

## Next steps

- Live-updating numbers → [State & live channels](../concepts/state.md)
- Restrict the dashboard → [Auth guide](auth.md)
- Ship it → [Production](../production.md)
