from fastapi import FastAPI, APIRouter, BackgroundTasks
from fastapi.responses import Response, StreamingResponse, JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import io
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


# ============ Status (kept from template) ============
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


@api_router.get("/")
async def root():
    return {"message": "Big School House — Brand Identity Kit API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


# ============ Downloads — ZIP / PDF / PPTX ============
from downloads import build_logo_zip, build_brand_kit_pdf, build_brand_kit_pptx


@api_router.get("/download/logo-zip")
async def download_logo_zip():
    data = await asyncio.to_thread(build_logo_zip)
    return Response(
        content=data,
        media_type="application/zip",
        headers={
            "Content-Disposition": 'attachment; filename="BigSchoolHouse_LogoSystem_v1.zip"'
        },
    )


@api_router.get("/download/brand-kit-pdf")
async def download_brand_kit_pdf():
    data = await asyncio.to_thread(build_brand_kit_pdf)
    return Response(
        content=data,
        media_type="application/pdf",
        headers={
            "Content-Disposition": 'attachment; filename="BigSchoolHouse_BrandIdentityKit_v1.pdf"'
        },
    )


@api_router.get("/download/brand-kit-pptx")
async def download_brand_kit_pptx():
    data = await asyncio.to_thread(build_brand_kit_pptx)
    return Response(
        content=data,
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
        headers={
            "Content-Disposition": 'attachment; filename="BigSchoolHouse_BrandIdentityKit_v1.pptx"'
        },
    )


# ============ Brand reel — MP4 + Lottie ============
from brand_reel import build_brand_reel_mp4, build_brand_reel_lottie

# ============ Instagram pre-launch kit ============
from instagram_kit import build_instagram_kit_zip, get_kit_status


@api_router.get("/download/brand-reel-mp4")
async def download_brand_reel_mp4():
    path = await asyncio.to_thread(build_brand_reel_mp4)
    data = path.read_bytes()
    return Response(
        content=data,
        media_type="video/mp4",
        headers={
            "Content-Disposition": 'attachment; filename="BigSchoolHouse_BrandReel_v1.mp4"'
        },
    )


@api_router.get("/download/brand-reel-lottie")
async def download_brand_reel_lottie():
    data = await asyncio.to_thread(build_brand_reel_lottie)
    return Response(
        content=data,
        media_type="application/json",
        headers={
            "Content-Disposition": 'attachment; filename="BigSchoolHouse_BrandReel_v1.lottie.json"'
        },
    )


@api_router.get("/instagram-kit/status")
async def instagram_kit_status():
    return get_kit_status()


@api_router.get("/download/instagram-kit")
async def download_instagram_kit():
    data = await asyncio.to_thread(build_instagram_kit_zip)
    return Response(
        content=data,
        media_type="application/zip",
        headers={
            "Content-Disposition": 'attachment; filename="BigSchoolHouse_InstagramKit_v1.zip"'
        },
    )


# ============ Photography (Nano Banana) ============
from photography import (
    list_photos as ph_list,
    get_photo_bytes,
    generate_all_missing,
)


@api_router.get("/photography")
async def photography_manifest():
    return {"photos": ph_list()}


@api_router.post("/photography/generate")
async def photography_generate(background_tasks: BackgroundTasks):
    """Kicks off generation of any missing photos in the background."""
    background_tasks.add_task(_run_generation)
    return {"status": "generation_started"}


async def _run_generation():
    try:
        await generate_all_missing()
    except Exception as exc:
        logging.getLogger(__name__).exception("Photo generation failed: %s", exc)


@api_router.get("/photography/{filename}")
async def photography_serve(filename: str):
    # Only allow .png and strip path
    safe = Path(filename).name
    if not safe.endswith(".png"):
        return JSONResponse({"error": "not found"}, status_code=404)
    pid = safe.replace(".png", "")
    data = get_photo_bytes(pid)
    if not data:
        return JSONResponse({"error": "not yet generated"}, status_code=404)
    return Response(content=data, media_type="image/png",
                    headers={"Cache-Control": "public, max-age=86400"})


# ============ App boot ============
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def kickoff_photo_generation():
    # Generate brand photography on first boot in the background — non-blocking
    asyncio.create_task(_run_generation())
    # Pre-build the brand reel MP4 (~20s) so the first download is instant
    asyncio.create_task(asyncio.to_thread(build_brand_reel_mp4))
    # Pre-build the Instagram pre-launch kit (~2 min) so first download is instant
    asyncio.create_task(asyncio.to_thread(build_instagram_kit_zip))


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
