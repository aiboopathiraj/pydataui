"""UI inside FastAPI: one process, one memory. Run: uvicorn fastapi_mount:api --reload
Full example in the repo: examples/fastapi_track1_unified.py"""
from fastapi import APIRouter
from pydantic import BaseModel

import pydataui as pdu

pdu.set_page_config(title="Gateway UI", layout="wide", theme="zinc")

api = pdu.get_fastapi()  # the real FastAPI app underneath — routers, Depends(), middleware all work
JOBS: list[dict] = [{"id": "job-101", "model": "llama-3.3-70b", "latency_ms": 14.2}]


class InferRequest(BaseModel):
    prompt: str
    model: str = "llama-3.3-70b"


router = APIRouter(prefix="/api/v1", tags=["gateway"])


@router.get("/health")
async def health():
    return {"status": "healthy", "jobs": len(JOBS)}


@router.post("/infer")
async def infer(payload: InferRequest):
    job = {"id": f"job-{len(JOBS) + 101}", "model": payload.model, "latency_ms": 12.0}
    JOBS.append(job)  # same list the UI below reads — zero serialization hops
    return job


api.include_router(router)

pdu.title("Gateway")
pdu.write(f"Jobs so far: **{len(JOBS)}** — served by the same process as `/api/v1/health` and `/docs`.")
