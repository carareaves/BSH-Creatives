"""
Build downloadable brand kit artifacts: ZIP (logo system), PDF, PPTX.
"""
from __future__ import annotations
import io
import zipfile
import cairosvg
from PIL import Image
from typing import Iterable
from pathlib import Path

from brand_assets import (
    COLORS,
    logo_manifest,
    build_ase_file,
    palette_txt,
    FONTS_README,
    USAGE_README,
    schoolhouse_svg,
)

# Reportlab (PDF)
from reportlab.lib.pagesizes import LETTER, landscape
from reportlab.lib.units import inch
from reportlab.lib.colors import HexColor
from reportlab.pdfgen import canvas as pdf_canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.graphics import renderPDF
try:
    from svglib.svglib import svg2rlg  # optional; raster fallback used if missing
except Exception:  # pragma: no cover
    svg2rlg = None  # type: ignore

# python-pptx
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN


# ---------- helpers ----------
def svg_to_png_bytes(svg: str, width: int = 2048) -> bytes:
    return cairosvg.svg2png(bytestring=svg.encode("utf-8"), output_width=width)


def svg_to_jpeg_bytes(svg: str, width: int = 1600, bg: str = "#FFFFFF") -> bytes:
    png = svg_to_png_bytes(svg, width=width)
    im = Image.open(io.BytesIO(png)).convert("RGBA")
    canvas = Image.new("RGB", im.size, bg)
    canvas.paste(im, mask=im.split()[3])
    buf = io.BytesIO()
    canvas.save(buf, format="JPEG", quality=92, optimize=True)
    return buf.getvalue()


def svg_to_gif_bytes(svg: str, width: int = 1024) -> bytes:
    png = svg_to_png_bytes(svg, width=width)
    im = Image.open(io.BytesIO(png)).convert("RGBA")
    canvas = Image.new("RGB", im.size, "#FFFFFF")
    canvas.paste(im, mask=im.split()[3])
    buf = io.BytesIO()
    canvas.convert("P", palette=Image.ADAPTIVE).save(buf, format="GIF")
    return buf.getvalue()


# ---------- ZIP ----------
def build_logo_zip() -> bytes:
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("README.txt", USAGE_README)
        z.writestr("FONTS_README.txt", FONTS_README)
        z.writestr("palette.txt", palette_txt())
        z.writestr("big-school-house.ase", build_ase_file())

        for item in logo_manifest():
            name = item["name"]
            svg = item["svg"]
            z.writestr(f"svg/{name}.svg", svg)
            z.writestr(f"png/{name}.png", svg_to_png_bytes(svg, width=2048))
            z.writestr(f"jpeg/{name}.jpg", svg_to_jpeg_bytes(svg, width=1600))
            z.writestr(f"gif/{name}.gif", svg_to_gif_bytes(svg, width=1024))

    return buf.getvalue()


# ---------- PDF ----------
def _draw_text(c, x, y, text, *, font="Helvetica", size=12, color="#0F1C3F"):
    c.setFillColor(HexColor(color))
    c.setFont(font, size)
    c.drawString(x, y, text)


def _draw_centered(c, y, text, *, font="Helvetica", size=12, color="#0F1C3F", page_w=792):
    c.setFillColor(HexColor(color))
    c.setFont(font, size)
    c.drawCentredString(page_w / 2, y, text)


def _draw_eyebrow(c, x, y, text, color="#C25942"):
    c.setFillColor(HexColor(color))
    c.setFont("Helvetica-Bold", 8)
    c.drawString(x, y, text.upper())


def _wrap(text: str, max_chars: int) -> list[str]:
    words = text.split()
    lines, cur = [], ""
    for w in words:
        if len(cur) + len(w) + 1 > max_chars:
            lines.append(cur)
            cur = w
        else:
            cur = f"{cur} {w}".strip()
    if cur:
        lines.append(cur)
    return lines


def _page_bg(c, color="#FDFBF7", w=792, h=612):
    c.setFillColor(HexColor(color))
    c.rect(0, 0, w, h, fill=1, stroke=0)


def _section_divider(c, x, y, w=72, color="#C25942"):
    c.setStrokeColor(HexColor(color))
    c.setLineWidth(1.4)
    c.line(x, y, x + w, y)


def _draw_svg(c, svg: str, x: float, y: float, max_w: float, max_h: float):
    """Render SVG into the PDF at (x, y) bottom-left — uses PNG raster fallback."""
    png = svg_to_png_bytes(svg, width=int(max_w * 4))
    img = Image.open(io.BytesIO(png))
    ratio = min(max_w / img.width, max_h / img.height)
    from reportlab.lib.utils import ImageReader
    c.drawImage(ImageReader(io.BytesIO(png)), x, y,
                width=img.width * ratio, height=img.height * ratio, mask="auto")


def build_brand_kit_pdf() -> bytes:
    """Editorial-style landscape PDF, one section per spread."""
    buf = io.BytesIO()
    PAGE = landscape(LETTER)   # 11 x 8.5 in => 792 x 612 pts
    W, H = PAGE
    c = pdf_canvas.Canvas(buf, pagesize=PAGE)
    NAVY, CREAM, CLAY, SAGE, INK = "#0F1C3F", "#FDFBF7", "#C25942", "#839788", "#0A1226"
    LEFT, RIGHT = 60, W - 60

    # ===== COVER =====
    _page_bg(c, NAVY, W, H)
    # Mark top-left
    _draw_svg(c, schoolhouse_svg("#FDFBF7"), 60, H - 130, 80, 80)
    _draw_text(c, 150, H - 90, "Big School House", font="Helvetica-Bold", size=14, color=CREAM)
    _draw_text(c, 150, H - 105, "Brand Identity Kit — v1.0", size=9, color="#FDFBF7")

    _draw_eyebrow(c, LEFT, 280, "The brand identity kit", color=CLAY)
    c.setFillColor(HexColor(CREAM))
    c.setFont("Helvetica-Bold", 56)
    c.drawString(LEFT, 200, "A schoolhouse,")
    c.setFillColor(HexColor(CLAY))
    c.drawString(LEFT, 145, "reimagined.")
    _section_divider(c, LEFT, 110, w=80, color=CLAY)
    _draw_text(c, LEFT, 88, "The premier in-person tutoring platform — built on", size=11, color=CREAM)
    _draw_text(c, LEFT, 72, "verified, licensed, degreed teachers.", size=11, color=CREAM)
    _draw_text(c, LEFT, 40, "© 2026 · Big School House", size=8, color="#FDFBF7")
    c.showPage()

    # ===== OVERVIEW =====
    _page_bg(c, CREAM, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "01 — Overview", color=CLAY)
    c.setFillColor(HexColor(NAVY))
    c.setFont("Helvetica-Bold", 32)
    c.drawString(LEFT, H - 130, "Mission")
    c.setFont("Helvetica", 14)
    for i, ln in enumerate(_wrap(
        "To empower academic mastery by connecting every student with a verified, "
        "degreed, licensed teacher — for consistent, in-person instruction that builds "
        "deep understanding and lifelong learning.", 75)):
        c.drawString(LEFT, H - 165 - i * 20, ln)

    c.setFont("Helvetica-Bold", 32)
    c.drawString(LEFT, H - 320, "Vision")
    c.setFont("Helvetica", 14)
    for i, ln in enumerate(_wrap(
        "To redefine supplemental education by setting the standard for trusted, "
        "in-person, professional tutoring — creating a generation of confident, "
        "capable, and well-supported students.", 75)):
        c.drawString(LEFT, H - 355 - i * 20, ln)

    pillars = [
        ("Verified, every time.", "Degreed, licensed, background-checked."),
        ("In-person, always.", "Real rooms, real books, real focus."),
        ("Structured, not scripted.", "A curriculum that gives families a clear path."),
        ("Premium, on purpose.", "Teachers paid as the professionals they are."),
    ]
    base_y = 130
    col_w = (W - 120) / 4
    for i, (title, body) in enumerate(pillars):
        x = LEFT + i * col_w
        c.setStrokeColor(HexColor(CLAY)); c.setLineWidth(2)
        c.line(x, base_y + 70, x + 18, base_y + 70)
        c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 11)
        c.drawString(x, base_y + 45, title)
        c.setFont("Helvetica", 9)
        for j, ln in enumerate(_wrap(body, 28)):
            c.drawString(x, base_y + 28 - j * 12, ln)
    c.showPage()

    # ===== LOGO =====
    _page_bg(c, CREAM, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "02 — The Logo System", color=CLAY)
    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 28)
    c.drawString(LEFT, H - 120, "The mark, the wordmark,")
    c.drawString(LEFT, H - 152, "and everything between.")
    # Big primary lockup
    _draw_svg(c, logo_manifest()[0]["svg"], LEFT, 150, 300, 270)
    # Three variants right column
    rx = LEFT + 360
    for i, slot in enumerate([4, 8, 9]):  # mark navy, mark black, app icon
        item = logo_manifest()[slot]
        _draw_svg(c, item["svg"], rx + (i % 3) * 110, 280, 90, 90)
        c.setFont("Helvetica", 7); c.setFillColor(HexColor(INK))
        c.drawString(rx + (i % 3) * 110, 270, item["name"].split("_", 1)[1].replace("_", " "))
    # Horizontal lockup below
    _draw_svg(c, logo_manifest()[2]["svg"], rx, 150, 300, 100)
    c.showPage()

    # ===== COLOR =====
    _page_bg(c, CREAM, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "03 — Color Palette", color=CLAY)
    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 28)
    c.drawString(LEFT, H - 120, "Navy that earns trust.")
    c.drawString(LEFT, H - 152, "Cream that gives breath.")

    swatch_w, swatch_h = 150, 200
    base_y = 150
    for i, col in enumerate(COLORS):
        x = LEFT + i * (swatch_w + 10)
        c.setFillColor(HexColor(col["hex"]))
        c.rect(x, base_y, swatch_w, swatch_h, fill=1, stroke=0)
        text_color = "#FDFBF7" if col["hex"] in ("#0F1C3F", "#C25942", "#839788", "#0A1226") else "#0F1C3F"
        c.setFillColor(HexColor(text_color))
        c.setFont("Helvetica-Bold", 11)
        c.drawString(x + 12, base_y + swatch_h - 25, col["name"])
        c.setFont("Helvetica", 8)
        c.drawString(x + 12, base_y + 18, col["hex"].upper())
        c.setFont("Helvetica", 7)
        c.drawString(x + 12, base_y + 8, col["role"].upper())
    c.showPage()

    # ===== TYPOGRAPHY =====
    _page_bg(c, CREAM, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "04 — Typography", color=CLAY)
    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 28)
    c.drawString(LEFT, H - 120, "A serif that's been to graduate school.")

    c.setFont("Helvetica-Bold", 80); c.drawString(LEFT, H - 230, "Fraunces")
    c.setFont("Helvetica", 10); c.setFillColor(HexColor(INK))
    c.drawString(LEFT, H - 250, "Variable serif · weights 300–700 · for headlines")

    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 80)
    c.drawString(LEFT, H - 360, "DM Sans")
    c.setFont("Helvetica", 10); c.setFillColor(HexColor(INK))
    c.drawString(LEFT, H - 380, "Neo-grotesque · weights 300–700 · for body & UI")

    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica", 11)
    c.drawString(LEFT, 100, "Body sample — DM Sans 11pt:")
    body = (
        "Big School House was founded on a quiet, stubborn conviction: that the most important "
        "thing in a child's education is the consistent presence of a teacher who knows them. "
        "Not an algorithm. Not a screen. A person — licensed, prepared, and paid as the "
        "professional they are."
    )
    for i, ln in enumerate(_wrap(body, 95)):
        c.drawString(LEFT, 80 - i * 14, ln)
    c.showPage()

    # ===== VOICE =====
    _page_bg(c, NAVY, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "05 — Voice & Messaging", color=CLAY)
    c.setFillColor(HexColor(CREAM)); c.setFont("Helvetica-Bold", 28)
    c.drawString(LEFT, H - 120, "Plainspoken. Premium.")
    c.drawString(LEFT, H - 152, "Profoundly respectful.")

    taglines = [
        "Consistency is not an accident — it is the product.",
        "The schoolhouse, reimagined.",
        "Trusted teachers. Tangible learning.",
        "In-person excellence. Screen-free focus.",
        "A classroom, brought home.",
        "Real teachers. Real rooms. Real results.",
    ]
    base_y = H - 220
    for i, t in enumerate(taglines):
        y = base_y - i * 50
        c.setFont("Helvetica", 8); c.setFillColor(HexColor("#FDFBF7"))
        c.drawString(LEFT, y, f"0{i+1}")
        c.setFont("Helvetica-Bold", 18)
        c.setFillColor(HexColor(CLAY) if i == 0 else HexColor(CREAM))
        c.drawString(LEFT + 30, y, t)
    c.showPage()

    # ===== IMAGERY =====
    _page_bg(c, CREAM, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "06 — Imagery", color=CLAY)
    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 28)
    c.drawString(LEFT, H - 120, "Real rooms. Real focus.")
    principles = [
        ("Natural light, every time.", "Window light, indoor warmth. Never harsh flash."),
        ("Hands and paper.", "Show physical work. The screen is never the subject."),
        ("Faces in focus, never staged.", "Engagement is the only acceptable expression."),
        ("Earthy palette.", "Photos fall inside our cream/clay/sage spectrum."),
    ]
    for i, (t, b) in enumerate(principles):
        y = H - 200 - i * 70
        c.setStrokeColor(HexColor(CLAY)); c.setLineWidth(2)
        c.line(LEFT, y - 4, LEFT + 14, y - 4)
        c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 14)
        c.drawString(LEFT + 25, y, t)
        c.setFont("Helvetica", 11); c.setFillColor(HexColor(INK))
        c.drawString(LEFT + 25, y - 16, b)
    c.showPage()

    # ===== KEY MESSAGES =====
    _page_bg(c, CREAM, W, H)
    _draw_eyebrow(c, LEFT, H - 80, "07 — Key Messages", color=CLAY)
    c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 28)
    c.drawString(LEFT, H - 120, "What we always come back to.")
    msgs = [
        ("01", "Verified, every single teacher."),
        ("02", "In-person is the product."),
        ("03", "Structured curriculum, not scripted lessons."),
        ("04", "Teachers, paid as professionals."),
        ("05", "Consistency is the product."),
    ]
    for i, (n, t) in enumerate(msgs):
        y = H - 180 - i * 60
        c.setFillColor(HexColor(CLAY)); c.setFont("Helvetica-Bold", 9)
        c.drawString(LEFT, y, n)
        c.setFillColor(HexColor(NAVY)); c.setFont("Helvetica-Bold", 22)
        c.drawString(LEFT + 40, y, t)
        c.setStrokeColor(HexColor("#0F1C3F")); c.setLineWidth(0.3)
        c.line(LEFT, y - 14, RIGHT, y - 14)
    c.showPage()

    # ===== BACK COVER =====
    _page_bg(c, NAVY, W, H)
    _draw_svg(c, schoolhouse_svg("#FDFBF7"), W / 2 - 50, H / 2 + 20, 100, 100)
    _draw_centered(c, H / 2 - 40, "Big School House", font="Helvetica-Bold", size=22, color=CREAM, page_w=W)
    _draw_centered(c, H / 2 - 60, "Brand Identity Kit · v1.0 · Feb 2026", size=10, color="#FDFBF7", page_w=W)
    _draw_centered(c, 60, "bigschoolhouse.com", size=9, color=CLAY, page_w=W)
    c.showPage()

    c.save()
    return buf.getvalue()


# ---------- PPTX ----------
def _rgb(h: str) -> RGBColor:
    h = h.lstrip("#")
    return RGBColor(int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16))


def _add_text(slide, text, left, top, width, height, *, font="Calibri",
              size=18, bold=False, color="#0F1C3F", align=PP_ALIGN.LEFT):
    tb = slide.shapes.add_textbox(left, top, width, height)
    tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.alignment = align
    r = p.add_run(); r.text = text
    r.font.name = font; r.font.size = Pt(size)
    r.font.bold = bold; r.font.color.rgb = _rgb(color)
    return tb


def _bg(slide, color: str, w: Emu, h: Emu):
    rect = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, w, h)
    rect.fill.solid(); rect.fill.fore_color.rgb = _rgb(color)
    rect.line.fill.background()
    return rect


def _swatch(slide, hex_color: str, name: str, left, top, w, h):
    sw = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, w, h)
    sw.fill.solid(); sw.fill.fore_color.rgb = _rgb(hex_color); sw.line.fill.background()
    text_color = "#FDFBF7" if hex_color in ("#0F1C3F", "#C25942", "#839788", "#0A1226") else "#0F1C3F"
    _add_text(slide, name, left + Inches(0.2), top + Inches(0.2), w - Inches(0.4),
              Inches(0.4), font="Georgia", size=14, bold=True, color=text_color)
    _add_text(slide, hex_color.upper(), left + Inches(0.2), top + h - Inches(0.45),
              w - Inches(0.4), Inches(0.3), font="Consolas", size=9, color=text_color)


def build_brand_kit_pptx() -> bytes:
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    SW, SH = prs.slide_width, prs.slide_height
    NAVY, CREAM, CLAY = "#0F1C3F", "#FDFBF7", "#C25942"
    blank = prs.slide_layouts[6]

    # --- Slide 1: Cover ---
    s = prs.slides.add_slide(blank)
    _bg(s, NAVY, SW, SH)
    # Mark on cover (PNG)
    png_mark = svg_to_png_bytes(schoolhouse_svg("#FDFBF7"), width=512)
    s.shapes.add_picture(io.BytesIO(png_mark), Inches(0.6), Inches(0.5),
                          width=Inches(1.0), height=Inches(1.0))
    _add_text(s, "BIG SCHOOL HOUSE", Inches(1.8), Inches(0.7),
              Inches(5), Inches(0.4), font="Calibri", size=12, bold=True, color="#FDFBF7")
    _add_text(s, "Brand Identity Kit · v1.0", Inches(1.8), Inches(1.1),
              Inches(5), Inches(0.4), font="Calibri", size=10, color="#F3EDE1")

    _add_text(s, "THE BRAND IDENTITY KIT", Inches(0.7), Inches(3.0),
              Inches(6), Inches(0.4), font="Calibri", size=11, bold=True, color=CLAY)
    _add_text(s, "A schoolhouse,", Inches(0.7), Inches(3.4),
              Inches(11), Inches(1.6), font="Georgia", size=72, bold=True, color="#FDFBF7")
    _add_text(s, "reimagined.", Inches(0.7), Inches(4.7),
              Inches(11), Inches(1.6), font="Georgia", size=72, bold=True, color=CLAY)
    _add_text(s,
              "The premier in-person tutoring platform — built on verified, licensed,\ndegreed teachers.",
              Inches(0.7), Inches(6.1), Inches(11), Inches(1.2),
              font="Calibri", size=14, color="#FDFBF7")

    # --- Slide 2: Mission & Vision ---
    s = prs.slides.add_slide(blank); _bg(s, CREAM, SW, SH)
    _add_text(s, "01 / 09  ·  OVERVIEW", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "Mission", Inches(0.7), Inches(0.9),
              Inches(10), Inches(0.8), font="Georgia", size=36, bold=True, color=NAVY)
    _add_text(s,
              "To empower academic mastery by connecting every student with a verified, degreed, "
              "licensed teacher — for consistent, in-person instruction that builds deep "
              "understanding and lifelong learning.",
              Inches(0.7), Inches(1.8), Inches(11), Inches(1.5),
              font="Calibri", size=18, color=NAVY)
    _add_text(s, "Vision", Inches(0.7), Inches(3.5),
              Inches(10), Inches(0.8), font="Georgia", size=36, bold=True, color=NAVY)
    _add_text(s,
              "To redefine supplemental education by setting the standard for trusted, "
              "in-person, professional tutoring — creating a generation of confident, capable, "
              "and well-supported students.",
              Inches(0.7), Inches(4.4), Inches(11), Inches(1.5),
              font="Calibri", size=18, color=NAVY)

    # --- Slide 3: Logo system ---
    s = prs.slides.add_slide(blank); _bg(s, CREAM, SW, SH)
    _add_text(s, "02 / 09  ·  LOGO SYSTEM", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "The mark, the wordmark.", Inches(0.7), Inches(0.9),
              Inches(11), Inches(0.9), font="Georgia", size=36, bold=True, color=NAVY)
    # Primary lockup (vertical, navy on cream)
    primary_png = svg_to_png_bytes(logo_manifest()[0]["svg"], width=1200)
    s.shapes.add_picture(io.BytesIO(primary_png), Inches(0.7), Inches(2.0),
                          width=Inches(5), height=Inches(4.5))
    # Right grid of variants
    right_logos = [4, 8, 9, 5, 6, 2]
    rx, ry = Inches(6.2), Inches(2.0)
    cellw, cellh, gap = Inches(2.1), Inches(1.9), Inches(0.15)
    for i, idx in enumerate(right_logos):
        item = logo_manifest()[idx]
        col, row = i % 3, i // 3
        png = svg_to_png_bytes(item["svg"], width=600)
        s.shapes.add_picture(io.BytesIO(png),
                              rx + col * (cellw + gap),
                              ry + row * (cellh + gap + Inches(0.4)),
                              width=cellw, height=cellh)
        _add_text(s, item["name"].split("_", 1)[1].replace("_", " ")[:24],
                  rx + col * (cellw + gap),
                  ry + row * (cellh + gap + Inches(0.4)) + cellh,
                  cellw, Inches(0.35),
                  font="Calibri", size=8, color=NAVY)

    # --- Slide 4: Color palette ---
    s = prs.slides.add_slide(blank); _bg(s, CREAM, SW, SH)
    _add_text(s, "03 / 09  ·  COLOR PALETTE", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "Navy that earns trust. Cream that gives breath.",
              Inches(0.7), Inches(0.9), Inches(12), Inches(0.8),
              font="Georgia", size=32, bold=True, color=NAVY)
    swatch_w, swatch_h = Inches(1.9), Inches(3.5)
    for i, col in enumerate(COLORS):
        _swatch(s, col["hex"], col["name"], Inches(0.7) + i * (swatch_w + Inches(0.1)),
                Inches(2.4), swatch_w, swatch_h)

    # --- Slide 5: Typography ---
    s = prs.slides.add_slide(blank); _bg(s, CREAM, SW, SH)
    _add_text(s, "04 / 09  ·  TYPOGRAPHY", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "Fraunces", Inches(0.7), Inches(1.0),
              Inches(11), Inches(1.6), font="Georgia", size=110, bold=True, color=NAVY)
    _add_text(s, "Headlines · variable serif · weights 300–700",
              Inches(0.7), Inches(2.7), Inches(11), Inches(0.5),
              font="Calibri", size=12, color="#0A1226")
    _add_text(s, "DM Sans", Inches(0.7), Inches(3.4),
              Inches(11), Inches(1.6), font="Calibri", size=110, bold=True, color=NAVY)
    _add_text(s, "Body & UI · neo-grotesque · weights 300–700",
              Inches(0.7), Inches(5.1), Inches(11), Inches(0.5),
              font="Calibri", size=12, color="#0A1226")

    # --- Slide 6: Voice & Messaging ---
    s = prs.slides.add_slide(blank); _bg(s, NAVY, SW, SH)
    _add_text(s, "05 / 09  ·  VOICE & MESSAGING", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "Plainspoken. Premium.\nProfoundly respectful.",
              Inches(0.7), Inches(0.9), Inches(11), Inches(2),
              font="Georgia", size=36, bold=True, color=CREAM)
    taglines = [
        "Consistency is not an accident — it is the product.",
        "The schoolhouse, reimagined.",
        "Trusted teachers. Tangible learning.",
        "In-person excellence. Screen-free focus.",
        "A classroom, brought home.",
        "Real teachers. Real rooms. Real results.",
    ]
    for i, t in enumerate(taglines):
        _add_text(s, f"0{i+1}   {t}", Inches(0.7), Inches(3.0) + i * Inches(0.55),
                  Inches(11.5), Inches(0.55),
                  font="Georgia", size=18, bold=(i == 0),
                  color=CLAY if i == 0 else CREAM)

    # --- Slide 7: Key Messages ---
    s = prs.slides.add_slide(blank); _bg(s, CREAM, SW, SH)
    _add_text(s, "06 / 09  ·  KEY MESSAGES", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "What we always come back to.",
              Inches(0.7), Inches(0.9), Inches(11), Inches(0.8),
              font="Georgia", size=32, bold=True, color=NAVY)
    msgs = [
        ("01", "Verified, every single teacher."),
        ("02", "In-person is the product."),
        ("03", "Structured curriculum, not scripted lessons."),
        ("04", "Teachers, paid as professionals."),
        ("05", "Consistency is the product."),
    ]
    for i, (n, t) in enumerate(msgs):
        _add_text(s, n, Inches(0.7), Inches(2.3) + i * Inches(0.85),
                  Inches(0.8), Inches(0.6),
                  font="Consolas", size=11, color=CLAY)
        _add_text(s, t, Inches(1.4), Inches(2.2) + i * Inches(0.85),
                  Inches(11), Inches(0.7),
                  font="Georgia", size=22, bold=True, color=NAVY)

    # --- Slide 8: Brand Rules ---
    s = prs.slides.add_slide(blank); _bg(s, CREAM, SW, SH)
    _add_text(s, "09 / 09  ·  BRAND RULES", Inches(0.7), Inches(0.5),
              Inches(6), Inches(0.4), font="Calibri", size=10, bold=True, color=CLAY)
    _add_text(s, "The quiet rules.",
              Inches(0.7), Inches(0.9), Inches(11), Inches(0.8),
              font="Georgia", size=32, bold=True, color=NAVY)
    rules = [
        "Never use the word 'app.' We are a service.",
        "Never use the word 'gig.' We are a profession.",
        "Never decorate. Restraint is the system.",
        "Never crop the mark inside another shape.",
        "Never animate the logo beyond a 250ms fade or 4px lift.",
        "Never use emoji in headlines or hero copy.",
        "Never sell with discounts or urgency — sell with proof.",
    ]
    for i, r in enumerate(rules):
        _add_text(s, f"{i+1:02d}   {r}", Inches(0.7), Inches(2.3) + i * Inches(0.55),
                  Inches(12), Inches(0.5),
                  font="Georgia", size=16, color=NAVY)

    # --- Slide 9: Back cover ---
    s = prs.slides.add_slide(blank); _bg(s, NAVY, SW, SH)
    png_mark = svg_to_png_bytes(schoolhouse_svg("#FDFBF7"), width=512)
    s.shapes.add_picture(io.BytesIO(png_mark),
                          (SW - Inches(1.5)) / 2, Inches(2.7),
                          width=Inches(1.5), height=Inches(1.5))
    _add_text(s, "Big School House", Inches(0), Inches(4.4),
              SW, Inches(0.7), font="Georgia", size=28, bold=True,
              color=CREAM, align=PP_ALIGN.CENTER)
    _add_text(s, "Brand Identity Kit · v1.0 · Feb 2026",
              Inches(0), Inches(5.0), SW, Inches(0.5),
              font="Calibri", size=12, color="#F3EDE1", align=PP_ALIGN.CENTER)
    _add_text(s, "bigschoolhouse.com",
              Inches(0), Inches(6.6), SW, Inches(0.4),
              font="Calibri", size=11, bold=True, color=CLAY, align=PP_ALIGN.CENTER)

    buf = io.BytesIO()
    prs.save(buf)
    return buf.getvalue()
