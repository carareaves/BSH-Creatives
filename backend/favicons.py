"""
Generate favicons + app icons from the schoolhouse SVG mark.
"""
from __future__ import annotations
import io
from pathlib import Path
import cairosvg
from PIL import Image
from brand_assets import schoolhouse_svg, app_icon_svg

FRONTEND_PUBLIC = Path(__file__).parent.parent / "frontend" / "public"


def _rasterize(svg: str, size: int, bg: str | None = None) -> Image.Image:
    """Render SVG at exact pixel size."""
    png = cairosvg.svg2png(bytestring=svg.encode("utf-8"),
                            output_width=size, output_height=size)
    return Image.open(io.BytesIO(png)).convert("RGBA")


def build_all_favicons() -> dict:
    """Generate every favicon/icon size and place into frontend/public."""
    # The "tile" icon used for everything that wants a colored background
    tile_svg = app_icon_svg()  # cream schoolhouse on navy with rounded corners

    sizes = {
        "favicon-16x16.png": 16,
        "favicon-32x32.png": 32,
        "favicon-48x48.png": 48,
        "apple-touch-icon.png": 180,
        "android-chrome-192x192.png": 192,
        "android-chrome-512x512.png": 512,
        "icon-maskable-512.png": 512,
    }
    out = {}
    for name, sz in sizes.items():
        im = _rasterize(tile_svg, sz)
        path = FRONTEND_PUBLIC / name
        im.save(path, format="PNG", optimize=True)
        out[name] = path

    # favicon.ico — multi-resolution
    ico_sizes = [(16, 16), (32, 32), (48, 48)]
    base = _rasterize(tile_svg, 48)
    ico_path = FRONTEND_PUBLIC / "favicon.ico"
    base.save(ico_path, format="ICO", sizes=ico_sizes)
    out["favicon.ico"] = ico_path

    # manifest.json
    manifest = {
        "short_name": "BSH",
        "name": "Big School House — Brand Kit",
        "icons": [
            {"src": "favicon.ico", "sizes": "16x16 32x32 48x48", "type": "image/x-icon"},
            {"src": "android-chrome-192x192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "android-chrome-512x512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
        "start_url": ".",
        "display": "standalone",
        "theme_color": "#0F1C3F",
        "background_color": "#FDFBF7",
    }
    import json
    (FRONTEND_PUBLIC / "manifest.json").write_text(json.dumps(manifest, indent=2))
    out["manifest.json"] = FRONTEND_PUBLIC / "manifest.json"
    return out


if __name__ == "__main__":
    for name, path in build_all_favicons().items():
        size = path.stat().st_size
        print(f"  {name:32}  {size:>7} bytes")
