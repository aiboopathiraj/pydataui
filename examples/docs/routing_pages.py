"""Multi-page app with shareable, typed URL query state.

Run: python routing_pages.py
"""
import pydataui as pdu

pdu.set_page_config(title="Sales Portal", layout="wide", theme="linear")


@pdu.page("/", public=True)
def home():
    pdu.title("Sales Portal")
    pdu.write("Every page is a plain Python function. Link between them with `pdu.page_link`.")
    pdu.page_link("/reports", label="Open revenue reports →", icon="📊")


@pdu.page("/reports", public=True)
def reports():
    # Reads ?region=EMEA&year=2025, coerces types, and syncs pdu.session_state.
    filters = pdu.query_state({"region": "Global", "year": 2026})

    with pdu.sidebar():
        pdu.title("Report filters")
        pdu.selectbox("Region", ["Global", "US-East", "EU-Central", "APAC"], key="region")
        pdu.slider("Year", 2022, 2026, 2026, key="year")

    pdu.title("Revenue report")
    pdu.write(f"Showing **{filters['region']}** for **{filters['year']}** — copy the URL to share this view.")
    pdu.metric("Filtered revenue", f"${(filters['year'] - 2015) * 42}k", delta="+12.4% YoY")


if __name__ == "__main__":
    pdu.run(port=8000)
