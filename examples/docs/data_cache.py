"""Caching + metrics + charts in one dashboard file.

Run: python data_cache.py
"""
import pydataui as pdu

pdu.set_page_config(title="Revenue Analytics", layout="wide", theme="zinc")

REGIONS = ["US-East", "EU-Central", "APAC"]
DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]


@pdu.cache_data(ttl=300)
def load_revenue(region: str) -> list[dict]:
    """Expensive query / model call — cached per argument set for 5 minutes."""
    base = {"US-East": 42, "EU-Central": 31, "APAC": 27}[region]
    return [{"day": day, "revenue_k": base + (i * 7) % 19} for i, day in enumerate(DAYS)]


with pdu.sidebar():
    pdu.title("Filters")
    pdu.selectbox("Region", REGIONS, key="region")

pdu.title("Revenue Analytics")

region = pdu.session_state.get("region", REGIONS[0])
rows = load_revenue(region)

col1, col2, col3 = pdu.columns([1, 1, 1])
with col1:
    pdu.metric("Revenue this week", f"${sum(r['revenue_k'] for r in rows)}k", delta="+8.2%")
with col2:
    pdu.metric("Best day", max(rows, key=lambda r: r["revenue_k"])["day"])
with col3:
    pdu.metric("Region", region)

pdu.subheader("Revenue per day (k$)")
pdu.bar_chart([r["revenue_k"] for r in rows])
pdu.table(rows)

if __name__ == "__main__":
    pdu.run(port=8000)
