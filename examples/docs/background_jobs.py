"""Long-running jobs off the request thread, with live progress.

Run: python background_jobs.py
"""
import time

import pydataui as pdu

pdu.set_page_config(title="Training Jobs", theme="zinc")


@pdu.background
def train_model(epochs: int = 8) -> str:
    """Runs on a worker thread; pdu.task_progress() streams updates to task_status()."""
    for step in range(epochs):
        time.sleep(0.4)  # replace with real work: training loop, ETL, model calls
        pdu.task_progress((step + 1) / epochs * 100, f"epoch {step + 1}/{epochs}")
    return f"Trained {epochs} epochs — accuracy 0.964"


@pdu.page("/")
def jobs_page():
    pdu.title("Model training")
    pdu.write("Start a long job; the HTTP request returns immediately with a task id.")

    if pdu.button("Start training"):
        pdu.session_state["task_id"] = train_model(8)

    task_id = pdu.session_state.get("task_id")
    if task_id:
        pdu.task_status(task_id, label="Training run")


if __name__ == "__main__":
    pdu.run(port=8000)
