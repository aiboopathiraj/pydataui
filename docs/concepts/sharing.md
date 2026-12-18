# Sharing, notebooks & other surfaces

The same app, four ways to reach users. The core is always the FastAPI web UI;
everything here is a bonus surface on top — no rewrites.

## Share a public demo link

```bash
pip install "pydataui[tunnel]"
```

```python
pdu.run(port=8000, share=True)   # prints a public https://*.trycloudflare.com link
```

One line, zero dashboard signup — ideal for stakeholder demos and bug reports ("here's my app, running").

## Notebooks (Jupyter / Colab)

PyDataUI runs inside Jupyter and Google Colab without `nest_asyncio` hacks:

```python
import pydataui as pdu
pdu.set_page_config(title="Notebook dashboard")
pdu.line_chart([65, 72, 80, 85])
# … preview renders inline; use pdu.run(share=True) for a full interactive window
```

## Terminal UI (SSH / headless)

Run the same app as a Rich TUI over SSH or on a GPU box with no free ports:

```python
pdu.run_tui()
```

```bash
pydataui tui app.py --once     # render once and exit (great for CI screenshots)
```

## Desktop & mobile (optional extras)

```python
pdu.run(desktop=True)          # native window via pywebview/Tauri packaging — see pydataui[all]
```

Package as a standalone desktop app or a PWA/Capacitor mobile shell from the same component tree.
These are secondary surfaces: if you only need the web UI, ignore this page entirely.
Packaging details: `MOBILE_AND_DESKTOP` in the repo (`examples/mobile_pwa_app.py`, `examples/desktop_app.py`).
