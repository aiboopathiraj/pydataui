"""PyDataUI quickstart dashboard — the docs' 10-second app. Run: python app.py"""
import pydataui as pdu

pdu.set_page_config(title="Sales Dashboard", layout="wide", theme="zinc")

WEEK = [42, 55, 48, 61, 58, 74, 69]  # thousands of $ per day

with pdu.sidebar():
    pdu.title("Controls")
    # key= stores the widget value in pdu.session_state — read it back below.
    pdu.selectbox("Region", ["All regions", "US-East", "EU-Central"], key="region")
    pdu.slider("Daily goal (k$)", 50, 100, 60, key="goal")

region = pdu.session_state.get("region", "All regions")
goal = pdu.session_state.get("goal", 60)

pdu.title("Sales Dashboard")
pdu.write(f"Showing **{region}** against a daily goal of **{goal}k$**.")

col1, col2, col3 = pdu.columns([1, 1, 1])
with col1:
    pdu.metric("Revenue this week", f"${sum(WEEK)}k", delta="+12.4%")
with col2:
    pdu.metric("Best day", f"${max(WEEK)}k", delta="Friday")
with col3:
    pdu.metric("Days above goal", f"{sum(d >= goal for d in WEEK)} / 7")

pdu.subheader("Revenue per day (k$)")
pdu.line_chart(WEEK)
pdu.bar_chart(WEEK)

if __name__ == "__main__":
    pdu.run(port=8000)
