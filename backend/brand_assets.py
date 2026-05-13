"""
Big School House — Brand asset generation.

Single source of truth for the schoolhouse SVG marks, color palette, and the
Adobe Swatch Exchange (.ase) file. Used by the ZIP/PDF/PPTX builders so the
downloaded assets match the live microsite pixel-for-pixel.
"""
from __future__ import annotations
import struct
from io import BytesIO
from typing import Iterable

# ----- Brand color tokens -----
COLORS = [
    {"name": "Scholarly Navy", "hex": "#0F1C3F", "role": "Primary"},
    {"name": "Warm Cream", "hex": "#FDFBF7", "role": "Primary"},
    {"name": "Terracotta Clay", "hex": "#C25942", "role": "Accent"},
    {"name": "Sage Green", "hex": "#839788", "role": "Accent"},
    {"name": "Cream Deep", "hex": "#F3EDE1", "role": "Surface"},
    {"name": "Schoolboard Ink", "hex": "#0A1226", "role": "Text"},
]

# ----- SVG mark (matches BrandLogo.jsx exactly) -----
_SCHOOLHOUSE_PATHS = """
  <path d="M6 30 L32 9 L58 30" fill="none" stroke="{c}" stroke-width="2.2"
        stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M28 14 V7 H36 V14" fill="none" stroke="{c}" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="32" cy="5.2" r="1.2" fill="{c}"/>
  <path d="M11 30 V54 H53 V30" fill="none" stroke="{c}" stroke-width="2.2"
        stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M27 54 V41 a5 5 0 0 1 10 0 V54" fill="none" stroke="{c}"
        stroke-width="2" stroke-linejoin="round"/>
  <circle cx="34.4" cy="47" r="0.9" fill="{c}"/>
  <line x1="4" y1="55.5" x2="60" y2="55.5" stroke="{c}" stroke-width="1.2"
        stroke-linecap="round"/>
"""


def schoolhouse_svg(stroke: str = "#0F1C3F", bg: str | None = None) -> str:
    bg_rect = f'<rect width="64" height="64" fill="{bg}"/>' if bg else ""
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" '
        'width="512" height="512">'
        f"{bg_rect}{_SCHOOLHOUSE_PATHS.format(c=stroke)}"
        "</svg>"
    )


def wordmark_horizontal_svg(stroke: str = "#0F1C3F", accent: str = "#C25942",
                            bg: str | None = None) -> str:
    bg_rect = f'<rect width="900" height="240" fill="{bg}"/>' if bg else ""
    mark = _SCHOOLHOUSE_PATHS.format(c=stroke)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 240" width="900" height="240">
  {bg_rect}
  <g transform="translate(50,60) scale(1.9)">{mark}</g>
  <g font-family="Fraunces, Georgia, serif" fill="{stroke}">
    <text x="220" y="120" font-size="62" font-weight="500" letter-spacing="-2">Big School House</text>
  </g>
  <g font-family="DM Sans, sans-serif" fill="{accent}">
    <text x="222" y="160" font-size="16" letter-spacing="3.5" font-weight="500">EST. — VERIFIED TEACHERS</text>
  </g>
</svg>"""


def wordmark_vertical_svg(stroke: str = "#0F1C3F", accent: str = "#C25942",
                          bg: str | None = None) -> str:
    bg_rect = f'<rect width="600" height="540" fill="{bg}"/>' if bg else ""
    mark = _SCHOOLHOUSE_PATHS.format(c=stroke)
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 540" width="600" height="540">
  {bg_rect}
  <g transform="translate(238,40) scale(1.95)">{mark}</g>
  <g font-family="Fraunces, Georgia, serif" fill="{stroke}" text-anchor="middle">
    <text x="300" y="380" font-size="56" font-weight="500" letter-spacing="-2">Big School House</text>
  </g>
  <g font-family="DM Sans, sans-serif" fill="{accent}" text-anchor="middle">
    <text x="300" y="420" font-size="14" letter-spacing="3.5" font-weight="500">IN-PERSON · LICENSED · TRUSTED</text>
  </g>
</svg>"""


def monogram_svg(stroke: str = "#0F1C3F", bg: str = "#FDFBF7") -> str:
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" fill="{bg}"/>
  <rect x="40" y="40" width="432" height="432" fill="none" stroke="{stroke}" stroke-width="3"/>
  <text x="256" y="320" text-anchor="middle" font-family="Fraunces, Georgia, serif"
        font-weight="500" font-size="220" fill="{stroke}" letter-spacing="-10">BSH</text>
</svg>"""


def app_icon_svg(stroke: str = "#FDFBF7", bg: str = "#0F1C3F") -> str:
    return f"""<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="112" ry="112" fill="{bg}"/>
  <g transform="translate(96,96) scale(5)">{_SCHOOLHOUSE_PATHS.format(c=stroke)}</g>
</svg>"""


# ----- Logo manifest used by the ZIP builder -----
def logo_manifest() -> list[dict]:
    """Every logo variant the customer can download from the ZIP."""
    return [
        {"name": "01_primary_vertical_navy_on_cream", "svg": wordmark_vertical_svg(bg="#FDFBF7")},
        {"name": "02_primary_vertical_cream_on_navy", "svg": wordmark_vertical_svg(stroke="#FDFBF7", accent="#C25942", bg="#0F1C3F")},
        {"name": "03_horizontal_navy_on_cream", "svg": wordmark_horizontal_svg(bg="#FDFBF7")},
        {"name": "04_horizontal_cream_on_navy", "svg": wordmark_horizontal_svg(stroke="#FDFBF7", accent="#FDFBF7", bg="#0F1C3F")},
        {"name": "05_mark_only_navy", "svg": schoolhouse_svg(stroke="#0F1C3F", bg="#FDFBF7")},
        {"name": "06_mark_only_clay", "svg": schoolhouse_svg(stroke="#C25942", bg="#FDFBF7")},
        {"name": "07_mark_only_cream_reverse", "svg": schoolhouse_svg(stroke="#FDFBF7", bg="#0F1C3F")},
        {"name": "08_mark_black", "svg": schoolhouse_svg(stroke="#0A1226", bg="#FFFFFF")},
        {"name": "09_app_icon", "svg": app_icon_svg()},
        {"name": "10_monogram", "svg": monogram_svg()},
    ]


# ----- Adobe Swatch Exchange (.ase) writer -----
def _hex_to_rgb_floats(h: str) -> tuple[float, float, float]:
    h = h.lstrip("#")
    return (int(h[0:2], 16) / 255, int(h[2:4], 16) / 255, int(h[4:6], 16) / 255)


def _ase_color_block(name: str, hex_value: str) -> bytes:
    """One swatch entry in the ASE binary format."""
    r, g, b = _hex_to_rgb_floats(hex_value)
    name_utf16 = name.encode("utf-16-be") + b"\x00\x00"  # null-terminated
    name_len = (len(name_utf16) // 2)
    body = (
        struct.pack(">H", name_len)
        + name_utf16
        + b"RGB "
        + struct.pack(">fff", r, g, b)
        + struct.pack(">H", 0)  # color type: 0 = Global
    )
    return struct.pack(">H", 0x0001) + struct.pack(">I", len(body)) + body


def build_ase_file(colors: Iterable[dict] = COLORS) -> bytes:
    """Adobe Swatch Exchange v1.0 binary."""
    colors = list(colors)
    out = BytesIO()
    out.write(b"ASEF")
    out.write(struct.pack(">HH", 1, 0))  # version 1.0
    out.write(struct.pack(">I", len(colors)))  # number of blocks
    for c in colors:
        out.write(_ase_color_block(c["name"], c["hex"]))
    return out.getvalue()


# ----- Font links README -----
FONTS_README = """Big School House — Brand Identity Kit
======================================
Typography sources
------------------

Primary headline / display
  Fraunces (variable, optical-size aware)
  https://fonts.google.com/specimen/Fraunces
  Weights used: 300, 400, 500, 600, 700
  License: SIL Open Font License (free, commercial use OK)

Body & UI
  DM Sans
  https://fonts.google.com/specimen/DM+Sans
  Weights used: 300, 400, 500, 700
  License: SIL Open Font License

Captions / code
  JetBrains Mono
  https://fonts.google.com/specimen/JetBrains+Mono
  License: SIL Open Font License

Embed in web (Google Fonts CDN)
-------------------------------
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600;9..144,700&family=DM+Sans:wght@300;400;500;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

CSS stack
---------
font-family: "Fraunces", "Cormorant Garamond", Georgia, serif;   /* headlines */
font-family: "DM Sans", ui-sans-serif, system-ui, sans-serif;     /* body */
font-family: "JetBrains Mono", ui-monospace, monospace;            /* captions */
"""

USAGE_README = """Big School House — Logo System
=============================

This bundle contains every variant of the primary logo system in:
  • SVG (vector, infinite scale, edit in any vector tool)
  • PNG (transparent or background-baked, 2048px)
  • JPEG (1600px, white background where appropriate)
  • GIF (1024px, for legacy email signatures)

Folder structure
----------------
  /svg/        Master vector files (preferred for everything modern)
  /png/        2048×2048 (or proportional) PNG with transparency where applicable
  /jpeg/       1600×1600 (or proportional) JPEG — flattened, baked background
  /gif/        1024×1024 GIF for email & legacy

Color palette
-------------
  big-school-house.ase     Adobe Swatch Exchange — drop into Adobe CC apps
  palette.txt              Plain-text fallback with hex/RGB/CMYK values

Fonts
-----
  FONTS_README.txt         Font names, license info, Google Fonts CDN line

Variant naming
--------------
  01_primary_vertical_navy_on_cream  ← Primary lockup, use first
  02_primary_vertical_cream_on_navy  ← For dark backgrounds
  03_horizontal_navy_on_cream        ← For wide formats / navigation
  04_horizontal_cream_on_navy
  05_mark_only_navy                  ← Standalone schoolhouse mark
  06_mark_only_clay
  07_mark_only_cream_reverse
  08_mark_black                      ← Monochrome black-on-white for legal docs
  09_app_icon                        ← Square tile for iOS/Android/favicons
  10_monogram                        ← BSH monogram, for small / formal usage

Quick start
-----------
For most digital uses, reach for /svg/01_primary_vertical_navy_on_cream.svg
For social avatars, reach for /png/09_app_icon.png
For document headers, reach for /svg/03_horizontal_navy_on_cream.svg

— Crafted with reverence for the classroom.
"""


def palette_txt() -> str:
    rows = ["Big School House — Color Palette", "=" * 33, ""]
    for c in COLORS:
        h = c["hex"].lstrip("#")
        r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
        rows.append(f"{c['name']}  ({c['role']})")
        rows.append(f"  HEX  {c['hex']}")
        rows.append(f"  RGB  {r}, {g}, {b}")
        rows.append("")
    return "\n".join(rows)
