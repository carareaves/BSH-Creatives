"""
Brand reel exports — MP4 (rasterized) and Lottie JSON (vector).

Both encode the same 12-second sequence as the live CSS reel on /motion:
4 cards crossfade over 12s, ending on the wordmark lockup.
"""
from __future__ import annotations
import io
import json
import math
from pathlib import Path
from typing import Tuple, List

import numpy as np
from PIL import Image, ImageDraw, ImageFont
import imageio.v2 as imageio

ASSETS = Path(__file__).parent / "assets"
FONT_DIR = ASSETS / "fonts"
FRAUNCES = str(FONT_DIR / "Fraunces-Medium.ttf")
DM_SANS = str(FONT_DIR / "DMSans-Medium.ttf")

NAVY = (15, 28, 63)
CREAM = (253, 251, 247)
CLAY = (194, 89, 66)

WIDTH, HEIGHT = 1920, 1080
FPS = 30
DURATION = 12  # seconds
TOTAL_FRAMES = FPS * DURATION  # 360

# Each "card" gets DURATION / 4 = 3s on stage with overlap fades
CARD_DURATION = DURATION / 4
FADE = 0.6  # seconds for fade in / out


def _font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def _ease_in_out(t: float) -> float:
    """cubic-bezier(.2,.7,.2,1) approximation."""
    return 1 - math.cos(t * math.pi) / 2 - 0.5 if False else (
        3 * t * t - 2 * t * t * t
    )


def _card_opacity(card_idx: int, t_seconds: float) -> Tuple[float, float]:
    """Return (opacity 0–1, y_offset px) for a given card at time t."""
    start = card_idx * CARD_DURATION
    end = start + CARD_DURATION
    rel = t_seconds - start
    if rel < -FADE or rel > CARD_DURATION + FADE:
        return 0.0, 20
    if rel < 0:  # fading in
        p = _ease_in_out((rel + FADE) / FADE)
        return p, 20 * (1 - p)
    if rel > CARD_DURATION - FADE:  # fading out
        p = _ease_in_out((CARD_DURATION - rel) / FADE)
        return p, -12 * (1 - p)
    return 1.0, 0.0


def _draw_text_centered(draw: ImageDraw.ImageDraw, text: str, font, fill, y: int,
                         alpha: float):
    """Draw centered text with alpha blending."""
    r, g, b = fill
    color = (r, g, b, int(255 * alpha))
    bbox = draw.textbbox((0, 0), text, font=font)
    w = bbox[2] - bbox[0]
    x = (WIDTH - w) // 2
    draw.text((x, y), text, font=font, fill=color)


def _draw_schoolhouse(canvas: Image.Image, cx: int, cy: int, size: int,
                       color: Tuple[int, int, int], alpha: float = 1.0):
    """Draw the schoolhouse mark via PIL primitives (roof + walls + bell + door)."""
    overlay = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(overlay)
    r, g, b = color
    line_color = (r, g, b, int(255 * alpha))

    s = size / 64  # scale
    sw = max(2, int(2.2 * s))  # stroke width
    x0 = cx - 32 * s
    y0 = cy - 32 * s

    def p(x, y): return (x0 + x * s, y0 + y * s)

    # roof
    d.line([p(6, 30), p(32, 9), p(58, 30)], fill=line_color, width=sw, joint="curve")
    # bell tower
    d.line([p(28, 14), p(28, 7), p(36, 7), p(36, 14)], fill=line_color, width=max(2, int(2 * s)))
    # bell dot
    d.ellipse([p(31, 4)[0], p(31, 4)[1], p(33, 6)[0], p(33, 6)[1]], fill=line_color)
    # walls
    d.line([p(11, 30), p(11, 54), p(53, 54), p(53, 30)], fill=line_color, width=sw, joint="curve")
    # door (rectangle approx)
    d.rectangle([p(27, 44)[0], p(27, 44)[1], p(37, 54)[0], p(37, 54)[1]],
                outline=line_color, width=max(2, int(2 * s)))
    # ground line
    d.line([p(4, 55.5), p(60, 55.5)], fill=line_color, width=max(1, int(1.2 * s)))

    canvas.alpha_composite(overlay)


def _render_card(card_idx: int, t_seconds: float) -> Image.Image:
    """Render a single frame at time t_seconds composing all 4 cards."""
    bg = Image.new("RGBA", (WIDTH, HEIGHT), NAVY + (255,))

    # Card 1 — "A schoolhouse, reimagined."
    a1, dy1 = _card_opacity(0, t_seconds)
    if a1 > 0.01:
        layer = Image.new("RGBA", bg.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        # eyebrow
        _draw_text_centered(d, "BIG SCHOOL HOUSE",
                            _font(DM_SANS, 28), CLAY, int(380 + dy1), a1)
        # heading lines
        _draw_text_centered(d, "A schoolhouse,",
                            _font(FRAUNCES, 200), CREAM, int(440 + dy1), a1)
        _draw_text_centered(d, "reimagined.",
                            _font(FRAUNCES, 200), CLAY, int(660 + dy1), a1)
        bg.alpha_composite(layer)

    # Card 2 — Schoolhouse mark + "Verified. Licensed. In-person."
    a2, dy2 = _card_opacity(1, t_seconds)
    if a2 > 0.01:
        layer = Image.new("RGBA", bg.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        _draw_schoolhouse(layer, WIDTH // 2, int(360 + dy2), 240, CREAM, a2)
        _draw_text_centered(d, "Verified.", _font(FRAUNCES, 130), CREAM,
                            int(560 + dy2), a2)
        _draw_text_centered(d, "Licensed.", _font(FRAUNCES, 130), CREAM,
                            int(710 + dy2), a2)
        _draw_text_centered(d, "In-person.", _font(FRAUNCES, 130), CLAY,
                            int(860 + dy2), a2)
        bg.alpha_composite(layer)

    # Card 3 — "Consistency is not an accident. It is the product."
    a3, dy3 = _card_opacity(2, t_seconds)
    if a3 > 0.01:
        layer = Image.new("RGBA", bg.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        _draw_text_centered(d, "THE PRODUCT", _font(DM_SANS, 28), CLAY,
                            int(360 + dy3), a3)
        _draw_text_centered(d, "Consistency is not", _font(FRAUNCES, 130),
                            CREAM, int(440 + dy3), a3)
        _draw_text_centered(d, "an accident.", _font(FRAUNCES, 130),
                            CREAM, int(580 + dy3), a3)
        _draw_text_centered(d, "It is the product.", _font(FRAUNCES, 130),
                            CLAY, int(750 + dy3), a3)
        bg.alpha_composite(layer)

    # Card 4 — Full vertical wordmark
    a4, dy4 = _card_opacity(3, t_seconds)
    if a4 > 0.01:
        layer = Image.new("RGBA", bg.size, (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        _draw_schoolhouse(layer, WIDTH // 2, int(380 + dy4), 280, CREAM, a4)
        _draw_text_centered(d, "Big School House", _font(FRAUNCES, 130),
                            CREAM, int(620 + dy4), a4)
        _draw_text_centered(d, "IN-PERSON · LICENSED · TRUSTED",
                            _font(DM_SANS, 28), CLAY, int(800 + dy4), a4)
        bg.alpha_composite(layer)

    return bg.convert("RGB")


# ---------- MP4 builder ----------
_MP4_CACHE = Path(__file__).parent / "generated_photos" / "brand_reel.mp4"


def build_brand_reel_mp4(force: bool = False) -> Path:
    """Render the 12s reel to MP4 (H.264). Cached on disk after first build."""
    _MP4_CACHE.parent.mkdir(exist_ok=True)
    if _MP4_CACHE.exists() and not force:
        return _MP4_CACHE

    writer = imageio.get_writer(
        str(_MP4_CACHE),
        fps=FPS,
        codec="libx264",
        quality=8,
        pixelformat="yuv420p",
        macro_block_size=8,
    )
    try:
        for f in range(TOTAL_FRAMES):
            t = f / FPS
            frame = _render_card(0, t)
            writer.append_data(np.asarray(frame))
    finally:
        writer.close()
    return _MP4_CACHE


# ---------- Lottie JSON builder ----------
def _text_layer(text: str, font_family: str, font_size: int, color_rgb_01: list,
                start: float, end: float, y: float,
                fade: float = FADE) -> dict:
    """Lottie text layer with opacity keyframes (fade in, hold, fade out)."""
    in_point = max(0, (start - fade) * FPS)
    full_in = start * FPS
    full_out = end * FPS
    out_point = (end + fade) * FPS

    return {
        "ddd": 0,
        "ind": 0,
        "ty": 5,  # text layer
        "nm": text[:24],
        "sr": 1,
        "ks": {
            "o": {  # opacity keyframes (0–100)
                "a": 1,
                "k": [
                    {"t": in_point, "s": [0]},
                    {"t": full_in, "s": [100]},
                    {"t": full_out, "s": [100]},
                    {"t": out_point, "s": [0]},
                ],
            },
            "r": {"a": 0, "k": 0},
            "p": {  # position with subtle rise
                "a": 1,
                "k": [
                    {"t": in_point, "s": [WIDTH / 2, y + 20]},
                    {"t": full_in, "s": [WIDTH / 2, y]},
                    {"t": full_out, "s": [WIDTH / 2, y]},
                    {"t": out_point, "s": [WIDTH / 2, y - 12]},
                ],
            },
            "a": {"a": 0, "k": [0, 0, 0]},
            "s": {"a": 0, "k": [100, 100, 100]},
        },
        "ao": 0,
        "t": {
            "d": {
                "k": [{
                    "s": {
                        "s": font_size,
                        "f": font_family,
                        "t": text,
                        "ca": 0,
                        "j": 2,  # center justify
                        "tr": 0,
                        "lh": font_size * 1.05,
                        "ls": 0,
                        "fc": color_rgb_01,
                    },
                    "t": 0,
                }]
            },
            "p": {},
            "m": {"g": 1, "a": {"a": 0, "k": [0, 0]}},
            "a": [],
        },
        "ip": in_point,
        "op": out_point,
        "st": 0,
        "bm": 0,
    }


def build_brand_reel_lottie() -> bytes:
    """Vector Lottie JSON of the same 12s reel."""
    cream01 = [253 / 255, 251 / 255, 247 / 255]
    clay01 = [194 / 255, 89 / 255, 66 / 255]

    layers: List[dict] = []
    # Card 1 — eyebrow + 2 headline lines
    layers.append(_text_layer("BIG SCHOOL HOUSE", "DMSans-Medium", 36, clay01, 0, CARD_DURATION, 380))
    layers.append(_text_layer("A schoolhouse,", "Fraunces-Medium", 200, cream01, 0, CARD_DURATION, 540))
    layers.append(_text_layer("reimagined.", "Fraunces-Medium", 200, clay01, 0, CARD_DURATION, 760))
    # Card 2
    layers.append(_text_layer("Verified.", "Fraunces-Medium", 150, cream01, CARD_DURATION, CARD_DURATION * 2, 460))
    layers.append(_text_layer("Licensed.", "Fraunces-Medium", 150, cream01, CARD_DURATION, CARD_DURATION * 2, 620))
    layers.append(_text_layer("In-person.", "Fraunces-Medium", 150, clay01, CARD_DURATION, CARD_DURATION * 2, 780))
    # Card 3
    layers.append(_text_layer("THE PRODUCT", "DMSans-Medium", 36, clay01, CARD_DURATION * 2, CARD_DURATION * 3, 380))
    layers.append(_text_layer("Consistency is not", "Fraunces-Medium", 130, cream01, CARD_DURATION * 2, CARD_DURATION * 3, 510))
    layers.append(_text_layer("an accident.", "Fraunces-Medium", 130, cream01, CARD_DURATION * 2, CARD_DURATION * 3, 660))
    layers.append(_text_layer("It is the product.", "Fraunces-Medium", 130, clay01, CARD_DURATION * 2, CARD_DURATION * 3, 820))
    # Card 4
    layers.append(_text_layer("Big School House", "Fraunces-Medium", 150, cream01, CARD_DURATION * 3, CARD_DURATION * 4, 540))
    layers.append(_text_layer("IN-PERSON · LICENSED · TRUSTED", "DMSans-Medium", 36, clay01, CARD_DURATION * 3, CARD_DURATION * 4, 700))

    # Assign indices and add background solid layer (navy fill)
    bg_layer = {
        "ddd": 0, "ind": 0, "ty": 1, "nm": "bg-navy", "sr": 1,
        "ks": {
            "o": {"a": 0, "k": 100},
            "r": {"a": 0, "k": 0},
            "p": {"a": 0, "k": [WIDTH / 2, HEIGHT / 2]},
            "a": {"a": 0, "k": [WIDTH / 2, HEIGHT / 2]},
            "s": {"a": 0, "k": [100, 100, 100]},
        },
        "sw": WIDTH, "sh": HEIGHT,
        "sc": "#0F1C3F",
        "ip": 0, "op": TOTAL_FRAMES, "st": 0, "bm": 0,
    }
    all_layers = [bg_layer]
    for i, l in enumerate(layers, start=1):
        l["ind"] = i
        all_layers.append(l)

    doc = {
        "v": "5.7.6",
        "fr": FPS,
        "ip": 0,
        "op": TOTAL_FRAMES,
        "w": WIDTH,
        "h": HEIGHT,
        "nm": "Big School House — Brand Reel",
        "ddd": 0,
        "assets": [],
        "fonts": {
            "list": [
                {"fName": "Fraunces-Medium", "fFamily": "Fraunces",
                 "fStyle": "Medium", "ascent": 75, "origin": 1},
                {"fName": "DMSans-Medium", "fFamily": "DM Sans",
                 "fStyle": "Medium", "ascent": 75, "origin": 1},
            ]
        },
        "layers": all_layers,
        "meta": {
            "g": "Big School House Brand Identity Kit v1.2",
            "a": "Big School House",
            "d": "12s vector brand reel — 4 sequenced cards with crossfades",
            "tc": "#0F1C3F",
        },
    }
    return json.dumps(doc, indent=2).encode("utf-8")
