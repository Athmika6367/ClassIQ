import uuid
import asyncio
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Optional
from dotenv import load_dotenv
from translator_logic import run_full_translation_pipeline

app = FastAPI()

load_dotenv()

origins = ["http://localhost:3000"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

db: Dict[str, Dict] = {}

class TranslationRequest(BaseModel):
    youtube_url: str
    target_lang: str

@app.get("/")
async def root():
    return {"message": "YouTube Translator API running"}

@app.post("/api/translate-youtube")
async def start_translation(request: TranslationRequest):
    job_id = str(uuid.uuid4())
    db[job_id] = {
        "status": "in_progress",
        "translated_text": None,
        "original_text": None,
        "audio_path": None,
        "youtube_url": request.youtube_url,
        "target_lang": request.target_lang
    }

    async def translation_task():
        try:
            result = await run_full_translation_pipeline(request.youtube_url, request.target_lang, job_id)
            if result and result.get("status") == "success":
                db[job_id]["status"] = "completed"
                db[job_id]["translated_text"] = result.get("translated_text")
                db[job_id]["original_text"] = result.get("original_text")
                db[job_id]["audio_path"] = result.get("audio_path")
            else:
                db[job_id]["status"] = "failed"
        except Exception as e:
            db[job_id]["status"] = "failed"
            print(f"Translation task error: {e}")

    asyncio.create_task(translation_task())
    return {"job_id": job_id}

@app.get("/api/status/{job_id}")
async def get_job_status(job_id: str):
    if job_id not in db:
        raise HTTPException(status_code=404, detail="Job not found")

    job = db[job_id]
    return {
        "status": job["status"],
        "translated_text": job.get("translated_text"),
        "original_text": job.get("original_text"),
        "error": job.get("error")
    }

@app.get("/api/audio/{job_id}")
async def get_audio(job_id: str):
    if job_id not in db:
        raise HTTPException(status_code=404, detail="Job not found")

    job = db[job_id]
    if job["status"] != "completed" or not job.get("audio_path"):
        raise HTTPException(status_code=404, detail="Audio not ready")

    return FileResponse(
        path=job["audio_path"],
        media_type="audio/mpeg",
        filename=f"translated_audio_{job_id}.mp3"
    )