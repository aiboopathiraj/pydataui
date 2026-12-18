# Build an AI agent chat

A production-shaped copilot UI: declarative state, an `@s.action` agent step, and a `Chat`
component with suggestion chips. Swap the mock responder for Ollama/OpenAI/any HTTP LLM.

```bash
pip install pydataui httpx
```

```python
--8<-- "examples/docs/ai_copilot.py"
```

Run it:

```bash
python ai_copilot.py        # or: pydataui run ai_copilot.py --port 8000 --reload
```

Open <http://127.0.0.1:8000> and ask about "pipeline" or "model" — those branches are the
placeholder agent. To go live, uncomment the Ollama call in `handle_chat` (or point `httpx.post`
at your provider) — the state/UI code doesn't change. Because UI and model client share one process,
you can also import your model directly instead of another HTTP hop.

## How it fits together

- `pdu.state(messages=..., is_loading=False)` — reactive session state; mutate it inside actions.
- `@s.action def handle_chat(message)` — PyDataUI routes the `Chat(on_send=...)` event here;
  sync or async both work, and sessions are isolated per user.
- `pdu.Chat(messages=s.messages, on_send=handle_chat, suggestions=[...], loading=s.is_loading)` —
  bubbles, auto-scroll, loading state and suggestion chips included.
- Same app in a terminal, unchanged: `pdu.run_tui()` (see [Sharing & surfaces](../concepts/sharing.md)).

Full tutorial this is condensed from: `BUILDING_AI_AGENT_CHAT` in the repo's examples/docs history —
start from the file above and grow it.
