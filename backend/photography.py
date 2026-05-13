"""
Generate original Big School House brand photography using Gemini Nano Banana.

Photos are generated in the background at startup and cached to disk so
subsequent loads are instant. The frontend pulls the list from /api/photography
and embeds /api/photography/{id} URLs.
"""
from __future__ import annotations
import asyncio
import base64
import hashlib
import os
from pathlib import Path
from typing import Optional
import logging

from emergentintegrations.llm.chat import LlmChat, UserMessage

log = logging.getLogger(__name__)

PHOTOS_DIR = Path(__file__).parent / "generated_photos"
PHOTOS_DIR.mkdir(exist_ok=True)

PHOTO_PROMPTS = [
    {
        "id": "tutor-and-student",
        "caption": "A tutor mid-lesson with a young student",
        "prompt": (
            "Editorial photograph, warm natural window light, a licensed female "
            "teacher (mid-30s, blazer, scholarly) sitting at a wooden table next to a "
            "focused 9-year-old student, both leaning over an open paper workbook. "
            "Indoor setting like a quiet library corner or living room with bookshelf. "
            "Cream, warm-navy, terracotta, sage color palette. Soft shallow depth of "
            "field. Hands and paper are the subject — no screens visible. Shot on 50mm, "
            "warm film tones, magazine-quality editorial photography. Refined and "
            "premium, not staged-stock. Real human connection."
        ),
    },
    {
        "id": "hands-on-workbook",
        "caption": "Hands on a workbook — pencil, paper, focus",
        "prompt": (
            "Close-up editorial photograph of two pairs of hands working on an open "
            "paper workbook with a wooden pencil. Warm natural light. Terracotta, "
            "cream, and warm-navy palette. The page shows math or handwriting "
            "exercises. No screens, no phones. Premium magazine aesthetic, soft "
            "shallow depth of field, slightly warm film tones."
        ),
    },
    {
        "id": "teacher-portrait",
        "caption": "A teacher, captured with quiet authority",
        "prompt": (
            "Editorial portrait of a degreed licensed teacher in their 30s — calm, "
            "confident, warm smile, holding a hardcover textbook. Sitting in a "
            "warm-toned reading nook, soft window light, behind them a wall of "
            "books slightly out of focus. Wearing a tasteful blazer in deep navy "
            "or sage. Magazine cover quality, premium publishing aesthetic, refined "
            "earthy palette of cream, navy, terracotta and sage."
        ),
    },
    {
        "id": "books-and-paper",
        "caption": "The tools of learning — books, paper, ink",
        "prompt": (
            "Editorial still-life photograph of a stack of hardcover textbooks, an "
            "open lined notebook with handwritten notes, a wooden pencil, and a "
            "ceramic mug on a warm wooden desk. Window light from the side. Cream, "
            "warm-navy and terracotta accents. Premium publishing aesthetic, no "
            "modern technology visible, slightly desaturated film tones."
        ),
    },
    {
        "id": "small-group",
        "caption": "A teacher with two students at a table",
        "prompt": (
            "Editorial photograph of a licensed teacher seated at a wooden table "
            "across from two attentive students (ages 9 and 11) working through "
            "paper workbooks together. Warm natural light, soft cream walls. Calm, "
            "focused atmosphere. The teacher is gesturing toward the page, both "
            "students leaning in. Premium magazine quality, palette of warm navy, "
            "cream, terracotta. No screens, real in-person instruction."
        ),
    },
    {
        "id": "schoolhouse-exterior",
        "caption": "A reimagined schoolhouse, in golden light",
        "prompt": (
            "Editorial architectural photograph of a small, chic one-room "
            "schoolhouse with a pitched roof, a single bell on top, an arched "
            "wooden front door, set in a warm golden-hour landscape. Cream walls, "
            "deep navy trim, terracotta-tile roof. Magazine quality, refined, "
            "premium, calm. Soft natural light. Aspirational but understated."
        ),
    },
]


def _path_for(pid: str) -> Path:
    return PHOTOS_DIR / f"{pid}.png"


def list_photos(public_base: str | None = None) -> list[dict]:
    """Return manifest of generated photos. Status indicates if image is on disk."""
    items = []
    for p in PHOTO_PROMPTS:
        path = _path_for(p["id"])
        ready = path.exists() and path.stat().st_size > 1024
        items.append({
            "id": p["id"],
            "caption": p["caption"],
            "ready": ready,
            "url": f"/api/photography/{p['id']}.png" if ready else None,
        })
    return items


async def _generate_one(pid: str, prompt: str) -> bool:
    api_key = os.getenv("EMERGENT_LLM_KEY")
    if not api_key:
        log.warning("EMERGENT_LLM_KEY not set; cannot generate photo %s", pid)
        return False
    try:
        chat = LlmChat(
            api_key=api_key,
            session_id=f"bsh-photo-{pid}",
            system_message="You generate premium editorial brand photography.",
        )
        chat.with_model("gemini", "gemini-3.1-flash-image-preview").with_params(
            modalities=["image", "text"]
        )
        msg = UserMessage(text=prompt)
        _text, images = await chat.send_message_multimodal_response(msg)
        if not images:
            log.warning("No image returned for %s", pid)
            return False
        data = base64.b64decode(images[0]["data"])
        # Nano Banana may return JPEG bytes; re-encode to true PNG so the .png
        # extension and the image/png Content-Type match the actual payload.
        try:
            from io import BytesIO
            from PIL import Image
            im = Image.open(BytesIO(data))
            out = BytesIO()
            im.save(out, format="PNG", optimize=True)
            data = out.getvalue()
        except Exception:  # pragma: no cover - keep raw bytes if PIL fails
            pass
        _path_for(pid).write_bytes(data)
        log.info("Generated photo %s (%d bytes)", pid, len(data))
        return True
    except Exception as exc:
        log.exception("Failed to generate photo %s: %s", pid, exc)
        return False


async def generate_all_missing() -> dict:
    """Generate any photos not already on disk. Returns a status summary."""
    results = {}
    for p in PHOTO_PROMPTS:
        if _path_for(p["id"]).exists() and _path_for(p["id"]).stat().st_size > 1024:
            results[p["id"]] = "cached"
            continue
        ok = await _generate_one(p["id"], p["prompt"])
        results[p["id"]] = "generated" if ok else "failed"
    return results


def get_photo_bytes(pid: str) -> Optional[bytes]:
    path = _path_for(pid)
    if not path.exists():
        return None
    return path.read_bytes()
