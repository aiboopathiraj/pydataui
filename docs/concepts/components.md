# Components

Two ways to use the same component library — pick per screen, mix freely:

- **Procedural:** `pdu.title(...)`, `pdu.metric(...)`, `pdu.dataframe(df)` … (Streamlit-shaped)
- **Declarative:** `Heading(...)`, `Card(...)`, `Button(...)` returned from an `@app.page` function.

Full signatures for all 407 public exports: [Component reference](../reference/components.md).
This page is the *gallery* — one runnable snippet per family. Copy, tweak, ship.

## Layout

```python
import pydataui as pdu

pdu.set_page_config(layout="wide")
col1, col2, col3 = pdu.columns([1, 1, 1])
with col1:
    pdu.metric("Sessions", "2,840", delta="+12.4%")
with pdu.sidebar():
    pdu.title("Filters")
    pdu.selectbox("Environment", ["Production", "Staging"], key="env")
with pdu.expander("Raw data"):
    pdu.write("Anything rendered inside an expander collapses by default.")
pdu.tabs(["Overview", "Copilot"])          # returns tab contexts, like columns
```

Declarative equivalents: `Row`, `Col`, `Grid`, `Flex`, `Stack`, `Container`, `BentoGrid`.

## Text & feedback

```python
pdu.title("GPU Cluster Telemetry")     # h1
pdu.header("Section")                  # h2
pdu.subheader("24-hour trend")         # h3
pdu.markdown("Supports **markdown**, `code` and links.")
pdu.success("All nodes operational.")
pdu.warning("VRAM above 90% on node-3.")
pdu.error("Job failed: OOM")
pdu.toast("Saved")                     # transient notification
pdu.progress(0.6)                      # 0.0–1.0
```

## Inputs

```python
pdu.text_input("Dataset name", key="dataset")
pdu.password_input("API token", key="token")
pdu.selectbox("Model", ["qwen2.5:7b", "llama-3.3-70b"], key="model")
pdu.slider("Temperature", 0.0, 1.5, 0.7, key="temperature")
pdu.checkbox("Stream tokens", value=True, key="stream")
pdu.switch("Share publicly", key="share")
pdu.file_uploader("Evaluation dataset", accept=[".jsonl", ".parquet"])
pdu.chat_input("Ask the assistant…")
pdu.button("Run evaluation", on_click=run_eval)
pdu.download_button("Export CSV", data=csv_bytes)
```

Remember the rule from [State](state.md): **widgets take `key=`; read values from `pdu.session_state`.**

## Data & charts

```python
pdu.dataframe(df)                       # pandas / Polars / Arrow
pdu.table(lambda: list(reversed(JOBS))) # live callable rows
pdu.line_chart([65, 72, 80, 85])        # plain lists work — no dataframe needed
pdu.bar_chart([42, 55, 48, 61])
pdu.plotly_chart(fig)                   # with pydataui[data]
```

Declarative data-science components (`DataTable` with schema sniffing, `ModelMetrics`,
`ConfusionMatrix`, `FeatureImportance`, `PipelineStatus`, `SQLEditor`, …) are in the
[reference](../reference/components.md).

## Chat & AI blocks

```python
with pdu.chat_message("user"):
    pdu.write("Any memory anomalies on worker nodes?")
with pdu.chat_message("assistant"):
    pdu.write("All nodes are within normal thermal and VRAM limits.")
pdu.chat_input("Ask the operations assistant…")
```

For a complete copilot with state + actions: [AI agent chat guide](../guides/ai-chat.md).

## Theming a component tree

`App(title=..., theme="zinc")` or `pdu.set_page_config(theme="zinc")` — 32 curated themes,
live-switchable with `pdu.theme_toggle()` / `pdu.theme_picker()`. Details: [Themes](themes.md).
