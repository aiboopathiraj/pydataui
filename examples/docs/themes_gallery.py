"""Themes: a built-in palette, live toggle and picker for users.

Run: python themes_gallery.py
"""
import pydataui as pdu

# 20 shadcn palettes: zinc, slate, stone, neutral, gray, emerald, green, teal, cyan,
# sky, blue, indigo, violet, purple, fuchsia, pink, rose, red, orange, amber.
pdu.set_page_config(title="Theme Studio", layout="wide", theme="emerald", dark_mode=True)

with pdu.sidebar():
    pdu.title("Appearance")
    pdu.theme_toggle()            # light / dark switch, persisted in localStorage
    pdu.theme_picker()            # live palette picker

pdu.title("Theme Studio")
pdu.write("Switch palettes live from the sidebar — every component, chart and overlay follows.")

pdu.success("Theme applied across the whole app. No CSS written.")
c1, c2, c3 = pdu.columns([1, 1, 1])
with c1:
    pdu.metric("MRR", "$48.2k", delta="+6.1%")
with c2:
    pdu.metric("Active teams", "312", delta="+18")
with c3:
    pdu.metric("Churn", "2.1%", delta="-0.4%")

pdu.subheader("Weekly signups")
pdu.bar_chart([12, 19, 14, 24, 21, 29])

if __name__ == "__main__":
    pdu.run(port=8000)
