"""Streamed AI chat: tokens, tool calls, live components and citations over SSE.

Run: python ai_streaming.py
"""
import asyncio

import pydataui as pdu
from pydataui import App

app = App(title="Streaming Copilot", theme="linear")


@app.ai_stream("/_pdu/ai/chat")
async def copilot(message: str = "", history=None):
    # Swap these yields for real LLM tokens / agent tool calls.
    yield pdu.ai_token("Checking the warehouse... ")
    await asyncio.sleep(0.05)
    yield pdu.ai_tool_call("sql_runner", status="running", input={"sql": "SELECT region, SUM(amount) FROM orders"})
    await asyncio.sleep(0.05)
    yield pdu.ai_tool_call("sql_runner", status="done", output="4 rows")
    yield pdu.ai_token(f"EMEA grew 42% QoQ. (you asked: {message!r}) ")
    yield pdu.ai_component(pdu.Badge("Verified by sql_runner", variant="success"))
    yield pdu.ai_citation("Q4 Revenue Report", url="https://example.com/q4", snippet="EMEA revenue +42% QoQ")


@app.page("/", public=True)
def home():
    return pdu.Container(
        pdu.Heading("Streaming Copilot", level=1),
        pdu.Text("SSE-streamed tokens, tool calls, UI components and citations — no JavaScript."),
        pdu.stream_chat(
            endpoint="/_pdu/ai/chat",
            title="Ask your data",
            suggestions=["Which region grew fastest?", "Show Q4 revenue"],
        ),
        class_name="max-w-3xl py-8",
    )


if __name__ == "__main__":
    app.run(port=8000)
