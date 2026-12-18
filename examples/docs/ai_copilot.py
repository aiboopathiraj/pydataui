"""AI copilot chat — docs guide example. Run: python ai_copilot.py"""
import pydataui as pdu

app = pdu.App(title="Enterprise AI Copilot", theme="slate")

s = pdu.state(
    messages=[
        {"role": "assistant", "content": "Hello! I am your PyDataUI Copilot. Ask me about pipelines or models."}
    ],
    is_loading=False,
    model_name="qwen2.5:7b-instruct",
    total_tokens=1420,
)


@s.action
def handle_chat(message: str = "", **kwargs):
    if not message.strip():
        return
    s.messages.append({"role": "user", "content": message.strip()})
    s.is_loading = True

    # Live LLM (Ollama example) — uncomment and this becomes a real agent:
    # import httpx
    # reply = httpx.post(
    #     "http://localhost:11434/api/generate",
    #     json={"model": s.model_name, "prompt": message, "stream": False},
    #     timeout=30.0,
    # ).json()["response"]

    if "pipeline" in message.lower():
        reply = "### Pipeline Analysis\nStatus: healthy. Throughput 14,200 events/sec, lag < 12ms."
    elif "model" in message.lower():
        reply = f"### Model Telemetry\nActive model: `{s.model_name}` (FP16, 4.2 GB VRAM)."
    else:
        reply = f"Acknowledged: '{message}'. All background workers are operational."

    s.messages.append({"role": "assistant", "content": reply})
    s.total_tokens += len(message.split()) * 2 + 50
    s.is_loading = False


@s.action
def clear_chat():
    s.messages = [{"role": "assistant", "content": "Conversation reset. What would you like to explore?"}]


@app.page("/")
def chat_page():
    suggestions = [
        "Check ETL pipeline health",
        "Inspect active model telemetry",
        "Run DuckDB benchmark query",
    ]
    return pdu.Container(
        pdu.Row(
            pdu.Col(pdu.Heading("Enterprise AI Copilot", level=1),
                    pdu.Text("Autonomous AI operations dashboard for data platforms")),
            pdu.Row(
                pdu.Badge(s.model_name, variant="outline"),
                pdu.Badge(f"Tokens: {s.total_tokens}", variant="secondary"),
                pdu.Button("Clear Chat", on_click=clear_chat, variant="outline", size="sm"),
            ),
            class_name="justify-between items-center pb-6 border-b border-border mb-6",
        ),
        pdu.Card(
            pdu.Chat(
                messages=s.messages,
                on_send=handle_chat,
                on_clear=clear_chat,
                title="PyDataUI Copilot",
                placeholder="Ask about your infrastructure, SQL queries, or models...",
                suggestions=suggestions,
                loading=s.is_loading,
            ),
        ),
        class_name="max-w-4xl py-8",
    )


if __name__ == "__main__":
    app.run(port=8000)
