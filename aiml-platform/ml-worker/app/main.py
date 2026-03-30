from fastapi import FastAPI, BackgroundTasks
from pydantic import BaseModel
from typing import List, Any, Dict
import time
import os

app = FastAPI(title="ML Worker API")

class TrainRequest(BaseModel):
    model_id: str
    dataset_id: str
    params: Dict[str, Any] = {}

class InferRequest(BaseModel):
    model_id: str
    inputs: Any

@app.get("/health")
async def health():
    return {"status": "ok"}

@app.post("/train")
async def train(request: TrainRequest, background_tasks: BackgroundTasks):
    # In a real setup, this would trigger a Celery task
    # For simulation, we'll return a job ID and handle it in the background
    background_tasks.add_task(dummy_train, request.model_id)
    return {"status": "queued", "job_id": f"job-{request.model_id}-{int(time.time())}"}

@app.post("/predict")
async def predict(request: InferRequest):
    # Simulated inference
    return {
        "status": "success",
        "prediction": "Class A", # Simulated
        "confidence": 0.98,
        "latency": "12ms"
    }

async def dummy_train(model_id: str):
    print(f"Starting dummy training for model: {model_id}")
    # In practice, this would update progress in DB or send to Redis/Socket.io via Node
    time.sleep(10) 
    print(f"Dummy training finished for model: {model_id}")
