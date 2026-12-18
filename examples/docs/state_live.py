"""State & reactivity: pdu.state, @s.action, live metrics, fragments and a WebSocket channel.

Run: python state_live.py
"""
import asyncio

import pydataui as pdu

pdu.set_page_config(title="Live Ops", layout="wide", theme="zinc")

JOBS = [{"id": "job-101", "model": "llama-3.3-70b", "status": "done"}]

# pdu.state() gives you a reactive state object without defining a class.
s = pdu.state(runs=0, last_result="No runs yet")


@s.action
def run_query():
    """Mutating s.* re-renders only the affected fragment — the script never re-runs."""
    s.runs += 1
    s.last_result = f"Returned 25 rows in {s.runs * 12} ms"
    JOBS.append({"id": f"job-{100 + len(JOBS)}", "model": "qwen2.5:7b", "status": "done"})


@pdu.channel("job_counter")
async def job_counter():
    """Server-pushed WebSocket channel. Rendered inside pdu.live_channel('job_counter')."""
    while True:
        yield pdu.metric("Jobs processed", str(len(JOBS)), delta="live")
        await asyncio.sleep(2)


with pdu.sidebar():
    pdu.title("Controls")
    pdu.button("Run query", on_click=run_query)

pdu.title("Live Ops")
pdu.write(f"Query runs: **{s.runs}** — {s.last_result}")

pdu.subheader("Live jobs")
with pdu.live_channel("job_counter"):
    pdu.metric("Jobs processed", str(len(JOBS)), delta="live")

pdu.table(lambda: list(reversed(JOBS)))


if __name__ == "__main__":
    pdu.run(port=8000)
