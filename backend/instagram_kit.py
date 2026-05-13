"""
Big School House — Instagram Pre-Launch Content Kit.

Produces a single downloadable ZIP containing:
  • 20 single-image posts (mixed 1:1, 4:5, 1.91:1 JPEG)
  • 20 carousel series (4 slides each at 1080×1350)
  • 20 short video posts (1080×1080 H.264 MP4, ~5s)
  • 20 stories (1080×1920 JPEG)
  • 20 Reels with cover graphics (1080×1920 H.264 MP4 + 1080×1920 cover JPEG)
  • POSTING_CALENDAR.txt — captions + hashtags for every asset

All artwork is rendered programmatically in the Big School House brand language:
warm navy, cream, terracotta clay, Fraunces serif, DM Sans, and the schoolhouse mark.

The kit is built once on first call and cached on disk to /tmp/bsh_instagram_kit.
"""
from __future__ import annotations
import io
import math
import shutil
import zipfile
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor, as_completed
from typing import Iterable, Tuple, List, Dict

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import imageio.v2 as imageio

from brand_assets import schoolhouse_svg
from downloads import svg_to_png_bytes

# ---------- Brand tokens ----------
NAVY = (15, 28, 63)
NAVY_DEEP = (10, 18, 38)
CREAM = (253, 251, 247)
CREAM_DEEP = (243, 237, 225)
CLAY = (194, 89, 66)
CLAY_DEEP = (160, 70, 50)
SAGE = (131, 151, 136)
INK = (10, 18, 38)

FONT_DIR = Path(__file__).parent / "assets" / "fonts"
FRAUNCES = str(FONT_DIR / "Fraunces-Medium.ttf")
DMSANS = str(FONT_DIR / "DMSans-Medium.ttf")

CACHE = Path("/tmp/bsh_instagram_kit")


def _font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


# ---------- Schoolhouse mark rasterizer (cached) ----------
_MARK_CACHE: Dict[Tuple[str, int], Image.Image] = {}


def _mark(color_hex: str, size: int) -> Image.Image:
    key = (color_hex, size)
    if key not in _MARK_CACHE:
        svg = schoolhouse_svg(color_hex)
        png = svg_to_png_bytes(svg, width=size)
        _MARK_CACHE[key] = Image.open(io.BytesIO(png)).convert("RGBA")
    return _MARK_CACHE[key].copy()


# ---------- Drawing helpers ----------
def _text_w(draw: ImageDraw.ImageDraw, text: str, font) -> int:
    return draw.textbbox((0, 0), text, font=font)[2]


def _wrap_text(text: str, font, draw: ImageDraw.ImageDraw, max_w: int) -> List[str]:
    words = text.split()
    lines, cur = [], ""
    for w in words:
        trial = f"{cur} {w}".strip()
        if _text_w(draw, trial, font) <= max_w:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def _draw_centered(draw: ImageDraw.ImageDraw, text: str, font, fill, y: int,
                   canvas_w: int):
    w = _text_w(draw, text, font)
    draw.text(((canvas_w - w) // 2, y), text, font=font, fill=fill)


def _draw_centered_block(draw, lines: List[str], font, fill, top: int,
                         canvas_w: int, line_height: int) -> int:
    y = top
    for ln in lines:
        _draw_centered(draw, ln, font, fill, y, canvas_w)
        y += line_height
    return y


def _draw_left_block(draw, lines: List[str], font, fill, left: int, top: int,
                     line_height: int) -> int:
    y = top
    for ln in lines:
        draw.text((left, y), ln, font=font, fill=fill)
        y += line_height
    return y


def _paper_texture(im: Image.Image, intensity: float = 0.04) -> Image.Image:
    """Subtle film grain to break up the flat fills."""
    w, h = im.size
    noise = np.random.normal(loc=0, scale=255 * intensity, size=(h, w, 1)).astype(np.int16)
    arr = np.asarray(im.convert("RGB"), dtype=np.int16)
    arr = np.clip(arr + noise, 0, 255).astype(np.uint8)
    return Image.fromarray(arr)


def _hairline(draw: ImageDraw.ImageDraw, x0, y0, x1, y1, color, width=1):
    draw.line([(x0, y0), (x1, y1)], fill=color, width=width)


# ---------- Base templates ----------
def _base_canvas(w: int, h: int, bg=CREAM) -> Image.Image:
    return Image.new("RGB", (w, h), bg)


def _frame_border(draw: ImageDraw.ImageDraw, w: int, h: int, color, margin: int = 36):
    draw.rectangle([(margin, margin), (w - margin, h - margin)],
                   outline=color, width=2)


def _eyebrow(draw, text, x, y, color=CLAY, size=22):
    draw.text((x, y), text.upper(), font=_font(DMSANS, size), fill=color)


def _footer(canvas: Image.Image, color=NAVY, label="bigschoolhouse.com",
            mark_color="navy", margin: int = 50):
    w, h = canvas.size
    draw = ImageDraw.Draw(canvas)
    # mark
    mark_hex = "#0F1C3F" if mark_color == "navy" else "#FDFBF7"
    mark_img = _mark(mark_hex, 96)
    canvas.paste(mark_img, (margin, h - margin - 96), mark_img)
    # label right
    f = _font(DMSANS, 22)
    tw = _text_w(draw, label.upper(), f)
    draw.text((w - margin - tw, h - margin - 60), label.upper(),
              font=f, fill=color)
    # small underline rule
    _hairline(draw, w - margin - tw, h - margin - 32, w - margin,
              h - margin - 32, color, 1)
    # eyebrow on the right
    sub = "EST. 2026 · MIAMI"
    f2 = _font(DMSANS, 14)
    tw2 = _text_w(draw, sub, f2)
    draw.text((w - margin - tw2, h - margin - 18), sub, font=f2, fill=color)


# ---------- 1) Single-Image Post templates ----------
def _post_quote(w: int, h: int, eyebrow: str, line1: str, line2: str,
                accent: str, bg, fg) -> Image.Image:
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    margin = max(48, w // 22)
    _frame_border(d, w, h, accent, margin=margin)
    _eyebrow(d, eyebrow, margin + 18, margin + 16, color=accent,
             size=max(18, w // 56))
    # Serif headline (two lines, second in accent)
    head_size = max(54, int(w / 11))
    f = _font(FRAUNCES, head_size)
    # Wrap if needed (single block)
    available = w - 2 * (margin + 24)
    wrapped1 = _wrap_text(line1, f, d, available)
    wrapped2 = _wrap_text(line2, f, d, available) if line2 else []
    total_lines = wrapped1 + wrapped2
    total_h = len(total_lines) * int(head_size * 1.1)
    y = (h - total_h) // 2 - 30
    for ln in wrapped1:
        d.text((margin + 24, y), ln, font=f, fill=fg)
        y += int(head_size * 1.1)
    for ln in wrapped2:
        d.text((margin + 24, y), ln, font=f, fill=accent)
        y += int(head_size * 1.1)
    _footer(im, color=fg, mark_color=("navy" if fg == NAVY else "cream"),
            margin=margin)
    return _paper_texture(im, 0.03)


def _post_tier_card(w: int, h: int, tier_num: str, tier_name: str,
                    price: str, freq: str, audience: str,
                    accent: str = CLAY) -> Image.Image:
    im = _base_canvas(w, h, CREAM)
    d = ImageDraw.Draw(im)
    margin = max(48, w // 22)
    # Top strip with tier num + name
    d.rectangle([(margin, margin), (w - margin, margin + 90)], fill=NAVY)
    f1 = _font(DMSANS, 22)
    f2 = _font(FRAUNCES, 38)
    d.text((margin + 20, margin + 16), tier_num.upper(), font=f1, fill=accent)
    d.text((margin + 20, margin + 42), tier_name, font=f2, fill=CREAM)
    # Big price center
    fbig = _font(FRAUNCES, max(140, int(w / 6)))
    pw = _text_w(d, price, fbig)
    d.text(((w - pw) // 2, h // 2 - 200), price, font=fbig, fill=NAVY)
    fsmall = _font(DMSANS, 22)
    sub = "PER MONTH"
    sw = _text_w(d, sub, fsmall)
    d.text(((w - sw) // 2, h // 2 + 30), sub, font=fsmall, fill=accent)
    # Frequency + audience
    f3 = _font(FRAUNCES, 38)
    _draw_centered(d, freq, f3, NAVY, h // 2 + 90, w)
    # Wrap audience
    f4 = _font(DMSANS, 24)
    lines = _wrap_text(audience, f4, d, w - 2 * margin - 80)
    yy = h // 2 + 170
    for ln in lines:
        _draw_centered(d, ln, f4, INK, yy, w)
        yy += 32
    _footer(im, color=NAVY, mark_color="navy", margin=margin)
    return _paper_texture(im, 0.03)


def _post_announcement(w: int, h: int, eyebrow: str, headline: str,
                       subhead: str) -> Image.Image:
    """Used for landscape banners."""
    im = _base_canvas(w, h, NAVY)
    d = ImageDraw.Draw(im)
    margin = max(36, w // 30)
    _eyebrow(d, eyebrow, margin + 12, margin + 12, color=CLAY,
             size=max(16, w // 70))
    head_size = max(64, int(w / 18))
    f = _font(FRAUNCES, head_size)
    available = w - 2 * margin - 80
    lines = _wrap_text(headline, f, d, available)
    y = h // 2 - (len(lines) * int(head_size * 1.05)) // 2 - 20
    for i, ln in enumerate(lines):
        d.text((margin + 40, y), ln, font=f,
               fill=CLAY if i == len(lines) - 1 else CREAM)
        y += int(head_size * 1.05)
    f2 = _font(DMSANS, max(18, w // 64))
    d.text((margin + 40, h - margin - 70), subhead.upper(), font=f2, fill=CREAM)
    # Mark right
    mk = _mark("#FDFBF7", 84)
    im.paste(mk, (w - margin - 100, margin + 8), mk)
    return _paper_texture(im, 0.03)


def _post_data(w: int, h: int, eyebrow: str, big_num: str, label1: str,
               label2: str) -> Image.Image:
    """Portrait stat post."""
    im = _base_canvas(w, h, CREAM)
    d = ImageDraw.Draw(im)
    margin = max(56, w // 18)
    _eyebrow(d, eyebrow, margin, margin + 12, color=CLAY,
             size=max(20, w // 50))
    fnum = _font(FRAUNCES, max(220, int(w / 4)))
    nw = _text_w(d, big_num, fnum)
    d.text(((w - nw) // 2, h // 3 - 100), big_num, font=fnum, fill=NAVY)
    # rule
    _hairline(d, margin + 30, int(h * 0.62), w - margin - 30,
              int(h * 0.62), CLAY, 2)
    f2 = _font(FRAUNCES, max(36, w // 28))
    f3 = _font(DMSANS, max(22, w // 48))
    _draw_centered(d, label1, f2, NAVY, int(h * 0.66), w)
    _draw_centered(d, label2, f3, INK, int(h * 0.74), w)
    _footer(im, color=NAVY, mark_color="navy", margin=margin)
    return _paper_texture(im, 0.03)


# ---------- IMAGE POST DEFINITIONS (20) ----------
IMAGE_POSTS = [
    # 8 Square (1080x1080)
    dict(kind="quote", aspect="square",
         eyebrow="The Premise",
         line1="A schoolhouse,", line2="reimagined.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="A new kind of tutoring is coming to Miami. Real teachers. Real tables. Real focus.",
         tags="#BigSchoolHouse #InPersonLearning #MiamiEducation #LicensedTeachers"),
    dict(kind="quote", aspect="square",
         eyebrow="The Product",
         line1="Consistency is", line2="the product.",
         bg=NAVY, fg=CREAM, accent=CLAY,
         caption="Not an algorithm. Not a screen. A person — every single week.",
         tags="#Consistency #TutoringDoneRight #BigSchoolHouse"),
    dict(kind="quote", aspect="square",
         eyebrow="Verification",
         line1="Verified. Licensed.", line2="In-person.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="Every Big School House teacher is degreed, licensed, and background-checked.",
         tags="#TrustedTeachers #VerifiedEducators #BigSchoolHouse"),
    dict(kind="quote", aspect="square",
         eyebrow="The Promise",
         line1="Real teachers.", line2="Real tables.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="No screens between your child and their teacher. Just learning.",
         tags="#RealLearning #InPersonTutoring #BigSchoolHouse"),
    dict(kind="quote", aspect="square",
         eyebrow="What We're Not",
         line1="Not an app.", line2="A service.",
         bg=NAVY, fg=CREAM, accent=CLAY,
         caption="We don't gamify learning. We professionalize it.",
         tags="#NotAnApp #ProfessionalEducation #BigSchoolHouse"),
    dict(kind="quote", aspect="square",
         eyebrow="The Bell Rings",
         line1="Coming", line2="September 2026.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="Soft launch. Miami-Dade & Broward. Founding 50 teachers. 100 families. Join the waitlist.",
         tags="#ComingSoon #MiamiDade #Broward #BigSchoolHouse"),
    dict(kind="tier", aspect="square",
         tier_num="Tier 03", tier_name="The Builder",
         price="$280",
         freq="4× per month · 60 min sessions",
         audience="The most-recommended tier. Weekly cadence, consistent teacher, real routines.",
         caption="Most families start here. 4 weekly sessions, the same Pro teacher, a real academic relationship.",
         tags="#SubscriptionTier #WeeklyTutoring #BigSchoolHouse"),
    dict(kind="quote", aspect="square",
         eyebrow="Two Audiences",
         line1="For students.", line2="For teachers.",
         bg=NAVY, fg=CREAM, accent=CLAY,
         caption="Big School House is two sides of one promise: dignified pay for teachers, real learning for kids.",
         tags="#ForTeachers #ForFamilies #BigSchoolHouse"),

    # 8 Portrait (1080x1350)
    dict(kind="quote", aspect="portrait",
         eyebrow="A Quiet Conviction",
         line1="The most important", line2="thing is a teacher who knows them.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="We built Big School House on a single belief.",
         tags="#TeacherStudentRelationship #BigSchoolHouse"),
    dict(kind="data", aspect="portrait",
         eyebrow="For Educators",
         big_num="$13.5K",
         label1="Annual supplemental income",
         label2="Just 4 hours a week. Same paycheck, no second job.",
         caption="A meaningful raise for licensed teachers — without the chaos of a side hustle.",
         tags="#TeacherIncome #SupplementalIncome #LicensedTeachers"),
    dict(kind="data", aspect="portrait",
         eyebrow="The Match",
         big_num="2–3",
         label1="Verified teachers, your radius",
         label2="Photo. Credentials. Years of experience. You choose.",
         caption="The platform matches you with teachers near you. You pick the one who fits.",
         tags="#TeacherMatching #BigSchoolHouse"),
    dict(kind="quote", aspect="portrait",
         eyebrow="The Curriculum",
         line1="Pencils. Workbooks.", line2="Presence.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="Every student gets a physical workbook and textbook. Real paper. Real progress.",
         tags="#Workbook #Curriculum #BigSchoolHouse"),
    dict(kind="quote", aspect="portrait",
         eyebrow="Your Pro.",
         line1="Same teacher.", line2="Every week.",
         bg=NAVY, fg=CREAM, accent=CLAY,
         caption="After 3 sessions, identify your teacher as your Pro. They stay yours.",
         tags="#YourPro #ConsistentTutoring #BigSchoolHouse"),
    dict(kind="data", aspect="portrait",
         eyebrow="The Soft Launch",
         big_num="50",
         label1="Founding teachers",
         label2="Recruited and verified before a single parent signs up.",
         caption="Supply-first. Quality-first. We're building the network before opening the doors.",
         tags="#Founding50 #SoftLaunch #BigSchoolHouse"),
    dict(kind="quote", aspect="portrait",
         eyebrow="Three Add-Ons",
         line1="Homework Help.", line2="Writing. Test Prep.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="When your student needs a little more, our teachers are right there. Platform takes zero.",
         tags="#AddOns #HomeworkHelp #TestPrep #BigSchoolHouse"),
    dict(kind="quote", aspect="portrait",
         eyebrow="The Hire",
         line1="Degree.", line2="License. Five years.",
         bg=CREAM, fg=NAVY, accent=CLAY,
         caption="Our teacher floor is a degree, an active license, and recent classroom experience. No exceptions.",
         tags="#VerifiedTeachers #ProfessionalEducators #BigSchoolHouse"),

    # 4 Landscape (1080x566)
    dict(kind="announce", aspect="landscape",
         eyebrow="Sept 2026",
         headline="Big School House. Miami-Dade. Broward.",
         subhead="In-person tutoring · Verified teachers · Coming this fall",
         caption="The waitlist opens this spring. Founding families get founding pricing.",
         tags="#MiamiDade #Broward #ComingSoon #BigSchoolHouse"),
    dict(kind="announce", aspect="landscape",
         eyebrow="Teachers",
         headline="If you teach, we want you on the platform.",
         subhead="$65–$70/hr · Set your radius · Keep your weekends · Apply now",
         caption="We're hiring our founding 50 teachers. Apply at bigschoolhouse.com/teachers.",
         tags="#TeachersWanted #LicensedEducators #BigSchoolHouse"),
    dict(kind="announce", aspect="landscape",
         eyebrow="What We Believe",
         headline="In-person, every session. Always.",
         subhead="Not because virtual is impossible — because in-person is better.",
         caption="We're betting against screens. Because the research, and our hearts, are clear.",
         tags="#InPersonLearning #ScreenFree #BigSchoolHouse"),
    dict(kind="announce", aspect="landscape",
         eyebrow="The Difference",
         headline="A classroom, brought home.",
         subhead="Real teachers · Real curriculum · Real consistency",
         caption="This is what supplemental education was always supposed to be.",
         tags="#ClassroomAtHome #BigSchoolHouse"),
]


def _render_image_post(post: dict, w: int, h: int) -> Image.Image:
    k = post["kind"]
    if k == "quote":
        return _post_quote(w, h, post["eyebrow"], post["line1"],
                           post.get("line2", ""), post["accent"],
                           post["bg"], post["fg"])
    if k == "tier":
        return _post_tier_card(w, h, post["tier_num"], post["tier_name"],
                               post["price"], post["freq"], post["audience"])
    if k == "announce":
        return _post_announcement(w, h, post["eyebrow"], post["headline"],
                                  post["subhead"])
    if k == "data":
        return _post_data(w, h, post["eyebrow"], post["big_num"],
                          post["label1"], post["label2"])
    raise ValueError(f"unknown post kind {k}")


# ---------- 2) Carousel templates ----------
def _carousel_cover(w: int, h: int, num: str, title: str, subtitle: str,
                    bg=NAVY, fg=CREAM, accent=CLAY) -> Image.Image:
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    margin = 70
    _frame_border(d, w, h, accent, margin=margin)
    _eyebrow(d, num, margin + 22, margin + 18, color=accent, size=22)
    # Big title centered
    f = _font(FRAUNCES, 84)
    available = w - 2 * margin - 80
    lines = _wrap_text(title, f, d, available)
    y = int(h * 0.36) - len(lines) * 50
    for i, ln in enumerate(lines):
        _draw_centered(d, ln, f, accent if i == len(lines) - 1 else fg, y, w)
        y += 96
    # Subtitle
    f2 = _font(DMSANS, 26)
    sub_lines = _wrap_text(subtitle, f2, d, available - 80)
    yy = int(h * 0.7)
    for ln in sub_lines:
        _draw_centered(d, ln, f2, fg, yy, w)
        yy += 36
    # Mark
    mk = _mark("#FDFBF7" if fg == CREAM else "#0F1C3F", 70)
    im.paste(mk, ((w - 70) // 2, h - margin - 90), mk)
    # Swipe arrow
    f3 = _font(DMSANS, 18)
    txt = "SWIPE →"
    tw = _text_w(d, txt, f3)
    d.text((w - margin - 22 - tw, h - margin - 38), txt, font=f3, fill=accent)
    return _paper_texture(im, 0.03)


def _carousel_content(w: int, h: int, num: str, headline: str, body: str,
                      bg=CREAM, fg=NAVY, accent=CLAY) -> Image.Image:
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    margin = 70
    _eyebrow(d, num, margin, margin + 12, color=accent, size=22)
    # Hairline
    _hairline(d, margin, margin + 60, margin + 70, margin + 60, accent, 2)
    # Headline
    f = _font(FRAUNCES, 64)
    available = w - 2 * margin
    head_lines = _wrap_text(headline, f, d, available)
    y = margin + 110
    for ln in head_lines:
        d.text((margin, y), ln, font=f, fill=fg)
        y += 72
    # Body
    f2 = _font(DMSANS, 28)
    y += 30
    body_lines = _wrap_text(body, f2, d, available - 20)
    for ln in body_lines:
        d.text((margin, y), ln, font=f2, fill=INK)
        y += 42
    _footer(im, color=fg, mark_color=("navy" if fg == NAVY else "cream"),
            margin=margin)
    f3 = _font(DMSANS, 18)
    txt = "SWIPE →"
    tw = _text_w(d, txt, f3)
    d.text((w - margin - tw, margin + 22), txt, font=f3, fill=accent)
    return _paper_texture(im, 0.03)


def _carousel_end(w: int, h: int, headline: str, cta: str,
                  bg=NAVY, fg=CREAM, accent=CLAY) -> Image.Image:
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    margin = 70
    mk = _mark("#FDFBF7" if fg == CREAM else "#0F1C3F", 110)
    im.paste(mk, ((w - 110) // 2, int(h * 0.18)), mk)
    f = _font(FRAUNCES, 72)
    lines = _wrap_text(headline, f, d, w - 2 * margin)
    y = int(h * 0.45)
    for i, ln in enumerate(lines):
        _draw_centered(d, ln, f, accent if i == len(lines) - 1 else fg, y, w)
        y += 84
    # CTA box
    box_w, box_h = int(w * 0.7), 130
    bx = (w - box_w) // 2
    by = h - margin - 200
    d.rectangle([(bx, by), (bx + box_w, by + box_h)], outline=accent, width=2)
    f2 = _font(DMSANS, 26)
    _draw_centered(d, cta.upper(), f2, accent, by + 50, w)
    # Tag
    f3 = _font(DMSANS, 18)
    _draw_centered(d, "BIGSCHOOLHOUSE.COM", f3, fg, h - margin - 30, w)
    return _paper_texture(im, 0.03)


# CAROUSEL DEFINITIONS (20 × 4 slides)
CAROUSELS = [
    {"num": "01", "title": "How It Works", "subtitle": "Four steps from sign-up to your first session.",
     "slides": [
         ("01.", "You sign up.", "Choose a tier, enter your zip code, pick your child's grade level. Order their workbook and textbook through the platform."),
         ("02.", "We match you.", "The app finds 2–3 verified teachers in your travel radius. You see their photo, credentials, and years in the classroom."),
         ("03.", "You meet in person.", "First session is a parent-teacher-student orientation. Curriculum walkthrough, expectations, real conversation."),
     ], "cta": "Join the waitlist",
     "caption": "How Big School House works — in four screens.",
     "tags": "#HowItWorks #ParentResource #BigSchoolHouse"},

    {"num": "02", "title": "The Five Tiers", "subtitle": "From light supplemental support to full immersion.",
     "slides": [
         ("01.", "Foundation · $145/mo", "2 sessions a month, 60 min each. For families who want steady, consistent support without intensity."),
         ("02.", "Builder · $280/mo", "4 sessions a month. The most-recommended tier. Weekly cadence, consistent teacher, real routines."),
         ("03.", "Full Immersion · $580/mo", "8 sessions a month. Twice-weekly. The closest thing to a personal academic coach."),
     ], "cta": "See all five tiers",
     "caption": "Five subscription tiers — built for every family's reality.",
     "tags": "#SubscriptionTiers #FamilyPlanning #BigSchoolHouse"},

    {"num": "03", "title": "Why In-Person", "subtitle": "Three reasons screens fall short.",
     "slides": [
         ("01.", "Body language.", "A teacher who can see a child's body language catches the moment of confusion before the child can articulate it."),
         ("02.", "Accountability.", "A child who knows their teacher is coming tomorrow completes their homework differently. Period."),
         ("03.", "Trust.", "An hour at the same table builds a real academic relationship. A screen builds a session."),
     ], "cta": "Read our manifesto",
     "caption": "Three reasons we'll never go virtual.",
     "tags": "#InPersonLearning #WhyItMatters #BigSchoolHouse"},

    {"num": "04", "title": "Meet a Verified Teacher", "subtitle": "What it takes to join our network.",
     "slides": [
         ("01.", "Active state license.", "We cross-reference your state license number against the official state database in real time."),
         ("02.", "Recent classroom experience.", "Public, charter, or accredited private school within the last five years — institutionally verified."),
         ("03.", "Background check.", "Processed through our contracted partner. Every teacher. No exceptions."),
     ], "cta": "Apply to teach",
     "caption": "The teacher verification process at Big School House.",
     "tags": "#VerifiedTeachers #LicensedEducators #BigSchoolHouse"},

    {"num": "05", "title": "A Session, End to End", "subtitle": "What the hour at the table actually looks like.",
     "slides": [
         ("01.", "First half: review.", "Teacher reviews last week's workbook pages. Real conversation about where the student is solid and where the gaps are."),
         ("02.", "Second half: new ground.", "Teacher introduces the next chapter using the textbook the student has already read. Deeper, not just further."),
         ("03.", "After: the report.", "Within hours, teacher submits a structured report: what was covered, mastered, and assigned next."),
     ], "cta": "See sample report",
     "caption": "What a single Big School House session looks like, top to bottom.",
     "tags": "#TutoringSession #StructuredLearning #BigSchoolHouse"},

    {"num": "06", "title": "The Curriculum", "subtitle": "Why we built the platform around physical books.",
     "slides": [
         ("01.", "One workbook, one textbook.", "Grades K–7 get a grade-level pair. High school students get books by subject — Algebra I, Biology, US History."),
         ("02.", "Pre-exposure.", "Students read the textbook chapter independently. They arrive at the session prepared, not blank."),
         ("03.", "Teacher autonomy.", "The curriculum is a tool, not a script. Teachers teach. The book frees them from lesson-planning burnout."),
     ], "cta": "See the curriculum",
     "caption": "Why Big School House is built on paper, not on cloud.",
     "tags": "#Curriculum #PhysicalBooks #BigSchoolHouse"},

    {"num": "07", "title": "For Parents", "subtitle": "What you can expect, plainly.",
     "slides": [
         ("01.", "A verified teacher.", "Degreed, licensed, background-checked. Not a college student. Not a gig worker."),
         ("02.", "Real curriculum.", "Physical workbook and textbook for your child, ordered through the platform. Mailed to your door."),
         ("03.", "Honest reporting.", "After every session, you see what was covered, what was mastered, and what's assigned next."),
     ], "cta": "Join the parent waitlist",
     "caption": "What every Big School House family gets, every week.",
     "tags": "#ForParents #ParentResource #BigSchoolHouse"},

    {"num": "08", "title": "For Teachers", "subtitle": "What we offer the educators who join us.",
     "slides": [
         ("01.", "$65–$70 / hour.", "Set by the platform — not negotiated, not bid on, not racing to the bottom. The professional rate."),
         ("02.", "Your radius. Your schedule.", "You set your max travel radius (5, 10, 15, or 20 mi) and your available days and times."),
         ("03.", "~$13.5K/yr supplement.", "4 hours a week is a meaningful raise. No second job. No chaos. Just teaching."),
     ], "cta": "Apply to teach",
     "caption": "Teachers — here's what's in it for you.",
     "tags": "#TeachersWanted #SupplementalIncome #BigSchoolHouse"},

    {"num": "09", "title": "The Matching System", "subtitle": "How we connect the right teacher with the right family.",
     "slides": [
         ("01.", "Two factors.", "Your zip code and the teacher's max travel radius. Then their available days and times overlapping with yours."),
         ("02.", "You see profiles.", "Photo. Credentials. Years of experience. Subjects. No contact info. No phone numbers. Just credentials."),
         ("03.", "You choose.", "Pick the teacher who feels right. The match is made. The first session is on the calendar."),
     ], "cta": "Learn more",
     "caption": "How the Big School House matching engine actually works.",
     "tags": "#MatchingSystem #HowItWorks #BigSchoolHouse"},

    {"num": "10", "title": "Consistency Is The Product", "subtitle": "The single most important word in our brand.",
     "slides": [
         ("01.", "Same teacher.", "After 3 sessions with a teacher you like, you can identify them as your Pro. They stay yours."),
         ("02.", "Same curriculum.", "One workbook. One textbook. The student moves through it linearly. No starting over each week."),
         ("03.", "Same time slot.", "The bell rings. The teacher arrives. The student is ready. That's the whole pitch."),
     ], "cta": "Read our manifesto",
     "caption": "Why we say consistency isn't a feature — it's the product.",
     "tags": "#Consistency #SameTeacher #BigSchoolHouse"},

    {"num": "11", "title": "Add-Ons", "subtitle": "Extra help, without restructuring your plan.",
     "slides": [
         ("01.", "Homework Help · $35", "40 minutes. Booked 24 hours in advance. Often delivered as a same-day extension when your teacher is already there."),
         ("02.", "Writing Intensive · $50", "40 minutes. Premium-rate, opt-in for teachers with literacy specialty. Categorized at onboarding."),
         ("03.", "Test Prep · $65", "60 minutes. The full hour. Targeted, focused, and folded into your existing cadence."),
     ], "cta": "Browse add-ons",
     "caption": "Three add-ons. Zero platform fee. The teacher keeps the full amount.",
     "tags": "#AddOns #HomeworkHelp #TestPrep #BigSchoolHouse"},

    {"num": "12", "title": "Big School House vs. Virtual", "subtitle": "Why we made the harder choice.",
     "slides": [
         ("01.", "Virtual is cheaper.", "Lower overhead. Easier to scale. Easier to gamify. We know — and we still chose in-person."),
         ("02.", "In-person is better.", "Better attention. Better retention. Better relationships. Better outcomes. Read the studies."),
         ("03.", "Families deserve better.", "Your child's education isn't a screen. It's the most important relationship money can buy."),
     ], "cta": "Read why",
     "caption": "Why we don't do virtual — and never will.",
     "tags": "#InPersonLearning #ScreenFree #BigSchoolHouse"},

    {"num": "13", "title": "Founding 50", "subtitle": "How we're building the network supply-first.",
     "slides": [
         ("01.", "50 teachers, vetted.", "Before a single parent signs up. We're filling the supply before opening demand."),
         ("02.", "100–200 families.", "Founding families. Invite-only. Founding pricing. Founding feedback loop. Founding gratitude."),
         ("03.", "60-day check-in.", "We're personally engaged with every family for the first 60 days. We don't have customers yet — we have collaborators."),
     ], "cta": "Apply to be founding",
     "caption": "How we're launching: 50 teachers, 100 families, one bell.",
     "tags": "#Founding50 #SoftLaunch #BigSchoolHouse"},

    {"num": "14", "title": "Behind The Brand", "subtitle": "Why the logo is a schoolhouse, and the colors are warm.",
     "slides": [
         ("01.", "A schoolhouse.", "The one-room schoolhouse stood for something. One teacher. One room. Every kid known. We carry it forward."),
         ("02.", "Navy and cream.", "The colors of a serious book. Trust without coldness. Warmth without softness."),
         ("03.", "A serif typeface.", "Fraunces. Classical, but contemporary. The brand wears a blazer, but doesn't button the top button."),
     ], "cta": "See the brand kit",
     "caption": "A look at the visual identity behind Big School House.",
     "tags": "#BrandIdentity #DesignSystem #BigSchoolHouse"},

    {"num": "15", "title": "Your Pro.", "subtitle": "The same teacher, every week.",
     "slides": [
         ("01.", "First four sessions.", "After each of your first 4 sessions, the dashboard asks: keep this teacher, or try a new one?"),
         ("02.", "Identify your Pro.", "After 3 sessions with a teacher you click with, you can name them your Pro. They stay yours from here."),
         ("03.", "Always optional.", "If anything shifts, you can re-match. Your dashboard always offers 2–3 new options. No questions asked."),
     ], "cta": "Read the manifesto",
     "caption": "The 'Pro' relationship: how Big School House builds continuity.",
     "tags": "#YourPro #ConsistentTutoring #BigSchoolHouse"},

    {"num": "16", "title": "September 2026", "subtitle": "Soft launch in Miami-Dade & Broward.",
     "slides": [
         ("01.", "Spring 2026.", "Teacher recruitment opens. We're hiring our founding 50 — public, charter, and accredited private school veterans."),
         ("02.", "Summer 2026.", "Parent waitlist opens. Founding families get founding pricing. First-come, first-matched."),
         ("03.", "September 2026.", "The doors open. The first bell rings. The first lessons begin. Real teachers. Real tables. Real focus."),
     ], "cta": "Join the waitlist",
     "caption": "Mark your calendar. Big School House launches September 2026.",
     "tags": "#ComingSoon #September2026 #BigSchoolHouse"},

    {"num": "17", "title": "Day One", "subtitle": "What the first orientation actually looks like.",
     "slides": [
         ("01.", "Three at the table.", "Parent, teacher, student. The teacher walks everyone through the curriculum structure and the platform basics."),
         ("02.", "Set the rhythm.", "How to use the textbook as a reference for the workbook. What homework looks like. How to message in-app."),
         ("03.", "Build the rapport.", "The most important thing that happens on day one isn't academic. It's human. The relationship begins."),
     ], "cta": "Learn more",
     "caption": "Inside the first session: the orientation that sets the year.",
     "tags": "#FirstSession #Onboarding #BigSchoolHouse"},

    {"num": "18", "title": "What We Are Not", "subtitle": "A few hills we'll die on.",
     "slides": [
         ("01.", "Not a virtual tool.", "Not a video chat. Not an AI homework helper. Not a webinar. Every session, in person. Always."),
         ("02.", "Not a gig economy.", "Teachers are not contractors racing to the bottom on price. They are licensed professionals, paid as such."),
         ("03.", "Not a substitute.", "We don't replace school. We don't replace teachers. We support them. We supplement them. We honor them."),
     ], "cta": "Read our manifesto",
     "caption": "What Big School House refuses to become.",
     "tags": "#OurValues #InPersonLearning #BigSchoolHouse"},

    {"num": "19", "title": "Milestone Assessments", "subtitle": "Progress measured the old-fashioned way.",
     "slides": [
         ("01.", "Every 3 months.", "Your teacher administers a 20-minute handwritten progress exam. By hand. On paper."),
         ("02.", "No additional charge.", "Built into your subscription. No add-on. No surprise fee. Just real, periodic measurement of mastery."),
         ("03.", "What it shows.", "Where your student is strong. Where they need reinforcement. What's coming next. Honest, written, kept."),
     ], "cta": "See sample exam",
     "caption": "How we measure progress — quarterly, handwritten, honest.",
     "tags": "#MilestoneAssessments #ProgressMeasurement #BigSchoolHouse"},

    {"num": "20", "title": "Our Promise", "subtitle": "What every Big School House family gets, every week.",
     "slides": [
         ("01.", "A verified teacher.", "Degreed. Licensed. Background-checked. Recently in the classroom. No exceptions."),
         ("02.", "A real curriculum.", "Physical workbook. Physical textbook. Real homework. Real progress reports."),
         ("03.", "A consistent rhythm.", "Same teacher. Same time. Same place. For as long as it's working — and it usually is."),
     ], "cta": "Join the waitlist",
     "caption": "Our promise to every family who signs up.",
     "tags": "#OurPromise #BrandValues #BigSchoolHouse"},
]


def _render_carousel(carousel: dict, w: int, h: int) -> List[Image.Image]:
    """Returns 4 slides: cover + 3 content (or end on last)."""
    cover = _carousel_cover(w, h, carousel["num"], carousel["title"],
                            carousel["subtitle"])
    slides = [cover]
    content_slides = carousel["slides"]
    for sl in content_slides:
        sl_num, headline, body = sl
        slides.append(_carousel_content(w, h, sl_num, headline, body))
    end = _carousel_end(w, h, carousel["title"] + ".", carousel["cta"])
    slides.append(end)
    return slides


# ---------- 3) Story templates ----------
def _story_layout(eyebrow: str, line1: str, line2: str, body: str,
                  bg=NAVY, fg=CREAM, accent=CLAY) -> Image.Image:
    w, h = 1080, 1920
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    # Top mark
    mk = _mark("#FDFBF7" if fg == CREAM else "#0F1C3F", 100)
    im.paste(mk, ((w - 100) // 2, 180), mk)
    # Eyebrow
    f = _font(DMSANS, 28)
    _draw_centered(d, eyebrow.upper(), f, accent, 320, w)
    # Headline
    f1 = _font(FRAUNCES, 116)
    line1_lines = _wrap_text(line1, f1, d, w - 120)
    y = 480
    for ln in line1_lines:
        _draw_centered(d, ln, f1, fg, y, w)
        y += 130
    if line2:
        line2_lines = _wrap_text(line2, f1, d, w - 120)
        for ln in line2_lines:
            _draw_centered(d, ln, f1, accent, y, w)
            y += 130
    # Hairline
    _hairline(d, (w - 200) // 2, y + 40, (w + 200) // 2, y + 40, accent, 2)
    # Body
    f2 = _font(DMSANS, 30)
    body_lines = _wrap_text(body, f2, d, w - 240)
    yy = y + 100
    for ln in body_lines:
        _draw_centered(d, ln, f2, fg, yy, w)
        yy += 42
    # CTA at bottom
    f3 = _font(DMSANS, 24)
    _draw_centered(d, "SWIPE UP · BIGSCHOOLHOUSE.COM", f3, accent, h - 220, w)
    return _paper_texture(im, 0.035)


STORIES = [
    ("Coming Soon", "A schoolhouse,", "reimagined.", "Big School House launches in Miami-Dade & Broward this September. Real teachers. Real tables. Real focus."),
    ("Our Promise", "Verified.", "Always.", "Every Big School House teacher is degreed, licensed, and background-checked. No exceptions. No shortcuts."),
    ("The Product", "Consistency,", "every week.", "The same teacher. The same time. The same curriculum. The same rhythm. For as long as it's working."),
    ("For Parents", "Real teachers,", "at your table.", "No screens between your child and their teacher. Just learning. Just presence. Just progress."),
    ("For Teachers", "Earn", "$13.5K extra.", "Four hours a week. A meaningful raise. Without a second job, a side hustle, or selling your soul."),
    ("The Match", "We bring you", "2–3 teachers.", "Verified, in your radius, available when you are. You pick the one who fits. The match is made."),
    ("Your Pro.", "Same teacher.", "Every week.", "After 3 sessions you click with, you name your teacher as your Pro. They stay yours from there."),
    ("The Soft Launch", "50 teachers.", "100 families.", "We're building the network supply-first. Founding teachers, founding families, founding pricing."),
    ("Add-Ons", "Help, when", "you need it.", "Homework Help · Writing Intensive · Test Prep. Three add-ons. Zero platform fee. Your teacher keeps it all."),
    ("Day One", "Three at", "the table.", "First session is parent, teacher, and student. Curriculum walkthrough. Real expectations. Real rapport."),
    ("Not An App", "We are", "a service.", "Big School House is not a gig platform. It's a professional network for licensed teachers and the families who want them."),
    ("The Curriculum", "Workbook.", "Textbook.", "Every student. Every grade. Physical books, mailed to your door. The platform is built around paper."),
    ("Five Tiers", "$145 —", "$580 / month.", "Five subscription tiers, designed for every family's reality. From light support to full immersion."),
    ("Our Manifesto", "In-person,", "always.", "Not because virtual is impossible. Because in-person is better. And families deserve better."),
    ("September 2026", "Mark", "the date.", "The first bell at Big School House rings September 2026. Join the waitlist. Be a founding family."),
    ("Miami First", "Miami-Dade.", "Broward.", "We're launching where we live. Two counties. Fifty teachers. One hundred families. Then the rest of Florida."),
    ("The Process", "Verified,", "in real time.", "We cross-reference every teacher's state license against the state database. Plus a background check. Every time."),
    ("The Vision", "Mastery,", "restored.", "We're bringing back hands-on, relationship-driven instruction. Because pencils still work. So do teachers."),
    ("Pricing", "No discounts.", "Just proof.", "We don't sell with urgency or coupon codes. We sell with verified teachers, structured curriculum, and consistent rhythm."),
    ("Join Us", "Apply to", "teach with us.", "Are you a licensed teacher? We want you. $65–$70/hr. Set your radius. Apply at bigschoolhouse.com/teachers."),
]


def _render_story(idx: int) -> Image.Image:
    eyebrow, line1, line2, body = STORIES[idx]
    # alternate dark / light treatments
    if idx % 2 == 0:
        return _story_layout(eyebrow, line1, line2, body, bg=NAVY, fg=CREAM, accent=CLAY)
    return _story_layout(eyebrow, line1, line2, body, bg=CREAM, fg=NAVY, accent=CLAY)


# ---------- 4) Reel cover graphics + Reels MP4 ----------
def _reel_cover(idx: int, hook: str, label: str) -> Image.Image:
    """1080x1920 still that serves as the reel's cover thumbnail."""
    w, h = 1080, 1920
    is_dark = idx % 2 == 0
    bg = NAVY if is_dark else CREAM
    fg = CREAM if is_dark else NAVY
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    # Top tag bar
    d.rectangle([(0, 0), (w, 100)], fill=CLAY)
    f0 = _font(DMSANS, 32)
    _draw_centered(d, "BIG SCHOOL HOUSE · REEL", f0, CREAM, 36, w)
    # Mark
    mk = _mark("#FDFBF7" if is_dark else "#0F1C3F", 130)
    im.paste(mk, ((w - 130) // 2, 220), mk)
    # Hook
    f1 = _font(FRAUNCES, 132)
    hook_lines = _wrap_text(hook, f1, d, w - 120)
    y = 600
    for i, ln in enumerate(hook_lines):
        _draw_centered(d, ln, f1, fg if i < len(hook_lines) - 1 else CLAY, y, w)
        y += 144
    # Hairline divider
    _hairline(d, (w - 300) // 2, y + 60, (w + 300) // 2, y + 60, CLAY, 2)
    # Label
    f2 = _font(DMSANS, 30)
    label_lines = _wrap_text(label, f2, d, w - 240)
    yy = y + 130
    for ln in label_lines:
        _draw_centered(d, ln, f2, fg, yy, w)
        yy += 40
    # Bottom CTA
    f3 = _font(DMSANS, 26)
    _draw_centered(d, "WATCH →   BIGSCHOOLHOUSE.COM", f3, CLAY, h - 160, w)
    return _paper_texture(im, 0.035)


def _build_reel_video(idx: int, hook: str, label: str, out_path: Path,
                      duration: float = 5.0, fps: int = 24):
    """Render a short reel: subtle ken-burns zoom of the cover image."""
    cover = _reel_cover(idx, hook, label).convert("RGB")
    w, h = cover.size
    total = int(fps * duration)
    writer = imageio.get_writer(str(out_path), fps=fps, codec="libx264",
                                quality=6, pixelformat="yuv420p",
                                macro_block_size=8)
    try:
        for f in range(total):
            t = f / max(1, total - 1)
            # ease in-out (cubic)
            e = 3 * t * t - 2 * t * t * t
            # zoom from 1.00 -> 1.05
            scale = 1.0 + 0.05 * e
            nw, nh = int(w * scale), int(h * scale)
            big = cover.resize((nw, nh), Image.LANCZOS)
            # small vertical drift
            cx = (nw - w) // 2
            cy = (nh - h) // 2 + int((nh - h) * 0.1 * (0.5 - e))
            cy = max(0, min(nh - h, cy))
            crop = big.crop((cx, cy, cx + w, cy + h))
            # Apply subtle fade-in for the first 0.5s
            if t < 0.1:
                fade = t / 0.1
                arr = (np.asarray(crop).astype(np.float32) * fade).astype(np.uint8)
                crop = Image.fromarray(arr)
            elif t > 0.92:
                fade = (1 - t) / 0.08
                arr = (np.asarray(crop).astype(np.float32) * fade).astype(np.uint8)
                crop = Image.fromarray(arr)
            writer.append_data(np.asarray(crop))
    finally:
        writer.close()


REELS = [
    ("A schoolhouse, reimagined.", "Introducing Big School House. Coming September 2026."),
    ("Real teachers. Real tables.", "Every Big School House session happens in person. Always."),
    ("Verified, every time.", "Degreed. Licensed. Background-checked. No exceptions."),
    ("Consistency is the product.", "Same teacher. Same time. Same place. Every week."),
    ("Your Pro.", "After 3 sessions, identify your Pro. They stay yours."),
    ("Built for teachers.", "$65–$70 per hour. ~$13.5K supplemental income."),
    ("Built for families.", "Five tiers, from $145 to $580 a month. Pick yours."),
    ("Pencils. Workbooks.", "Every Big School House student works from physical books."),
    ("The matching engine.", "We bring you 2–3 verified teachers in your radius."),
    ("Day one matters.", "First session is a parent-teacher-student orientation."),
    ("Founding 50.", "We're hiring 50 founding teachers. Apply this spring."),
    ("Soft launch.", "Miami-Dade & Broward. September 2026. 100 founding families."),
    ("Not virtual.", "Not a video chat. Not an app. A real teacher at your table."),
    ("Not a gig.", "Teachers are licensed professionals — and paid like it."),
    ("Add-ons.", "Homework Help · Writing · Test Prep. Zero platform fee."),
    ("Progress, measured.", "Milestone exams every 3 months. Handwritten. No extra charge."),
    ("Pre-session check-in.", "Students certify homework before each session. Honest, simple."),
    ("Post-session report.", "Every teacher submits a structured report after every session."),
    ("Our manifesto.", "We bet against screens. Because in-person is just better."),
    ("Join the waitlist.", "Be a founding family. Founding pricing. Founding gratitude."),
]


# ---------- 5) Video posts (1080x1080) ----------
def _video_cover(idx: int, hook: str, sub: str) -> Image.Image:
    w, h = 1080, 1080
    is_dark = idx % 2 == 1
    bg = NAVY if is_dark else CREAM
    fg = CREAM if is_dark else NAVY
    im = _base_canvas(w, h, bg)
    d = ImageDraw.Draw(im)
    margin = 70
    _frame_border(d, w, h, CLAY, margin=margin)
    _eyebrow(d, "BIG SCHOOL HOUSE", margin + 18, margin + 16, color=CLAY)
    # mark
    mk = _mark("#FDFBF7" if is_dark else "#0F1C3F", 88)
    im.paste(mk, (w - margin - 100, margin + 16), mk)
    f1 = _font(FRAUNCES, 100)
    lines = _wrap_text(hook, f1, d, w - 2 * margin - 60)
    y = (h // 2) - (len(lines) * 110) // 2 - 20
    for i, ln in enumerate(lines):
        _draw_centered(d, ln, f1, CLAY if i == len(lines) - 1 else fg, y, w)
        y += 110
    f2 = _font(DMSANS, 28)
    sub_lines = _wrap_text(sub, f2, d, w - 2 * margin - 60)
    yy = y + 30
    for ln in sub_lines:
        _draw_centered(d, ln, f2, fg, yy, w)
        yy += 40
    return _paper_texture(im, 0.03)


def _build_video_post(idx: int, hook: str, sub: str, out_path: Path,
                      duration: float = 4.0, fps: int = 24):
    cover = _video_cover(idx, hook, sub).convert("RGB")
    w, h = cover.size
    total = int(fps * duration)
    writer = imageio.get_writer(str(out_path), fps=fps, codec="libx264",
                                quality=6, pixelformat="yuv420p",
                                macro_block_size=8)
    try:
        for f in range(total):
            t = f / max(1, total - 1)
            e = 3 * t * t - 2 * t * t * t
            scale = 1.0 + 0.04 * e
            nw, nh = int(w * scale), int(h * scale)
            big = cover.resize((nw, nh), Image.LANCZOS)
            cx = (nw - w) // 2
            cy = (nh - h) // 2
            frame = big.crop((cx, cy, cx + w, cy + h))
            if t < 0.12:
                fade = t / 0.12
                arr = (np.asarray(frame).astype(np.float32) * fade).astype(np.uint8)
                frame = Image.fromarray(arr)
            elif t > 0.9:
                fade = (1 - t) / 0.1
                arr = (np.asarray(frame).astype(np.float32) * fade).astype(np.uint8)
                frame = Image.fromarray(arr)
            writer.append_data(np.asarray(frame))
    finally:
        writer.close()


VIDEO_POSTS = [
    ("A schoolhouse, reimagined.", "Big School House — coming September 2026 to Miami-Dade & Broward."),
    ("In-person. Always.", "Every session at a real table. Because presence is the product."),
    ("Verified teachers.", "Degreed. Licensed. Background-checked. Every single one."),
    ("Real curriculum.", "Workbooks and textbooks, mailed to your door. The platform is built around paper."),
    ("Your Pro.", "Same teacher every week. Same time. Same place. That's the promise."),
    ("For licensed educators.", "$65–$70 / hour. Set your radius. Earn meaningful supplemental income."),
    ("Five subscription tiers.", "From $145 to $580 per month. Pick the rhythm that fits your family."),
    ("Consistency is the product.", "Not an algorithm. Not a screen. A person who knows your child."),
    ("Founding 50.", "We're hiring 50 founding teachers this spring. Apply at bigschoolhouse.com."),
    ("Soft launch.", "100 founding families. Miami-Dade & Broward. September 2026."),
    ("The matching engine.", "We bring you 2–3 verified teachers in your radius. You pick."),
    ("Day-one orientation.", "First session is a parent-teacher-student walkthrough. Real rapport from minute one."),
    ("Post-session reports.", "Within hours after each session, your teacher tells you exactly what happened."),
    ("Add-ons, fee-free.", "Homework Help · Writing · Test Prep. Zero platform cut. Teachers keep it all."),
    ("Quarterly assessments.", "Handwritten progress exams every 3 months. No extra charge."),
    ("Not a virtual tool.", "Not a video chat. Not a webinar. A real teacher, in your home, every week."),
    ("Not a gig economy.", "Teachers are licensed professionals — and paid like the experts they are."),
    ("A classroom, brought home.", "Real teaching. Real curriculum. Real consistency. Real results."),
    ("Mark your calendar.", "September 2026. Big School House. The first bell rings."),
    ("Join the waitlist.", "Be a founding family. Be the first to know. bigschoolhouse.com."),
]


# ---------- Posting calendar (captions + hashtags) ----------
def _posting_calendar() -> str:
    lines = []
    lines.append("BIG SCHOOL HOUSE — INSTAGRAM PRE-LAUNCH KIT")
    lines.append("=" * 51)
    lines.append("")
    lines.append("This kit contains 100 production-ready Instagram assets,")
    lines.append("designed in the Big School House brand language. Use the")
    lines.append("captions and hashtags below as starting points.")
    lines.append("")
    lines.append("Suggested cadence:")
    lines.append("  • 2 single-image posts / week")
    lines.append("  • 1 carousel / week")
    lines.append("  • 1 video post / week")
    lines.append("  • 4–5 stories / week")
    lines.append("  • 1–2 Reels / week")
    lines.append("")
    lines.append("=" * 51)
    lines.append("01 · SINGLE-IMAGE POSTS (20)")
    lines.append("=" * 51)
    for i, p in enumerate(IMAGE_POSTS, 1):
        lines.append(f"\nIMG-{i:02d}  /image-posts/{i:02d}_{p['aspect']}.jpg  ({p['aspect']})")
        lines.append(f"   Caption: {p['caption']}")
        lines.append(f"   Tags: {p['tags']}")

    lines.append("\n" + "=" * 51)
    lines.append("02 · CAROUSELS (20 series × 5 slides = 100 images)")
    lines.append("=" * 51)
    for i, c in enumerate(CAROUSELS, 1):
        lines.append(f"\nCAR-{i:02d}  /carousels/{i:02d}_{c['title'].replace(' ', '_').lower()}/")
        lines.append("   Slides: cover.jpg + slide_1.jpg + slide_2.jpg + slide_3.jpg + end.jpg")
        lines.append(f"   Caption: {c['caption']}")
        lines.append(f"   Tags: {c['tags']}")

    lines.append("\n" + "=" * 51)
    lines.append("03 · VIDEO POSTS (20)")
    lines.append("=" * 51)
    for i, v in enumerate(VIDEO_POSTS, 1):
        lines.append(f"\nVID-{i:02d}  /videos/{i:02d}.mp4  (1080×1080 · ~4s · H.264)")
        lines.append(f"   Caption: {v[0]} {v[1]}")
        lines.append("   Tags: #BigSchoolHouse #InPersonLearning #LicensedTeachers")

    lines.append("\n" + "=" * 51)
    lines.append("04 · STORIES (20)")
    lines.append("=" * 51)
    for i, s in enumerate(STORIES, 1):
        lines.append(f"\nSTO-{i:02d}  /stories/{i:02d}.jpg  (1080×1920)")
        lines.append(f"   Caption hook: {s[1]} {s[2]}")
        lines.append(f"   Body: {s[3]}")

    lines.append("\n" + "=" * 51)
    lines.append("05 · REELS (20 videos + 20 cover graphics)")
    lines.append("=" * 51)
    for i, r in enumerate(REELS, 1):
        lines.append(f"\nREEL-{i:02d}")
        lines.append(f"   Video: /reels/{i:02d}.mp4  (1080×1920 · ~5s · H.264)")
        lines.append(f"   Cover: /reels/{i:02d}_cover.jpg  (1080×1920)")
        lines.append(f"   Caption: {r[0]}  {r[1]}")
        lines.append("   Tags: #BigSchoolHouseReel #InPersonLearning #LicensedTeachers")

    lines.append("\n" + "=" * 51)
    lines.append("BRAND VOICE NOTES")
    lines.append("=" * 51)
    lines.append("• Never use the word 'app.' We are a service.")
    lines.append("• Never use 'gig.' Teachers are licensed professionals.")
    lines.append("• Never sell with discounts or urgency — sell with proof.")
    lines.append("• Lead with credentials. Trail with warmth.")
    lines.append("• Em-dashes welcome. Exclamation points used sparingly.")
    lines.append("")
    lines.append("— Big School House · v1.0 · Feb 2026")
    return "\n".join(lines)


# ---------- Aspect-ratio helper ----------
ASPECT_DIMS = {
    "square": (1080, 1080),
    "portrait": (1080, 1350),
    "landscape": (1080, 566),
}


# ---------- Kit builder (cached on disk) ----------
def _save_jpeg(im: Image.Image, path: Path, quality: int = 88):
    path.parent.mkdir(parents=True, exist_ok=True)
    im.convert("RGB").save(path, format="JPEG", quality=quality, optimize=True)


def _generate_kit_to_dir(target: Path):
    """Render every asset into the target dir tree."""
    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True, exist_ok=True)

    # 01 Image posts (sequential, fast)
    for i, post in enumerate(IMAGE_POSTS, 1):
        w, h = ASPECT_DIMS[post["aspect"]]
        im = _render_image_post(post, w, h)
        _save_jpeg(im, target / "01_image_posts" / f"{i:02d}_{post['aspect']}.jpg")

    # 02 Carousels (4 slides each)
    for i, c in enumerate(CAROUSELS, 1):
        slug = c['title'].replace(' ', '_').lower()
        folder = target / "02_carousels" / f"{i:02d}_{slug}"
        slides = _render_carousel(c, 1080, 1350)
        # cover, slide_1, slide_2, slide_3, end
        names = ["01_cover", "02_slide", "03_slide", "04_slide", "05_end"]
        for name, im in zip(names, slides):
            _save_jpeg(im, folder / f"{name}.jpg")

    # 03 Stories
    for i in range(len(STORIES)):
        im = _render_story(i)
        _save_jpeg(im, target / "03_stories" / f"{i+1:02d}.jpg")

    # 04 Reel covers (parallel-safe later w/ videos)
    for i, r in enumerate(REELS, 1):
        im = _reel_cover(i - 1, r[0], r[1])
        _save_jpeg(im, target / "04_reels" / f"{i:02d}_cover.jpg")

    # 05 Video covers also saved as JPEG for previews
    for i, v in enumerate(VIDEO_POSTS, 1):
        im = _video_cover(i - 1, v[0], v[1])
        _save_jpeg(im, target / "05_videos" / f"{i:02d}_cover.jpg")

    # --- Videos (these are the slow part — parallelize) ---
    def _make_reel(i):
        out = target / "04_reels" / f"{i+1:02d}.mp4"
        out.parent.mkdir(parents=True, exist_ok=True)
        _build_reel_video(i, REELS[i][0], REELS[i][1], out)

    def _make_video(i):
        out = target / "05_videos" / f"{i+1:02d}.mp4"
        out.parent.mkdir(parents=True, exist_ok=True)
        _build_video_post(i, VIDEO_POSTS[i][0], VIDEO_POSTS[i][1], out)

    with ThreadPoolExecutor(max_workers=4) as pool:
        futures = []
        for i in range(len(REELS)):
            futures.append(pool.submit(_make_reel, i))
        for i in range(len(VIDEO_POSTS)):
            futures.append(pool.submit(_make_video, i))
        for f in as_completed(futures):
            f.result()  # raise on error

    # Calendar / README
    (target / "POSTING_CALENDAR.txt").write_text(_posting_calendar())

    # Top-level README
    readme = """BIG SCHOOL HOUSE — INSTAGRAM PRE-LAUNCH KIT
===============================================

100 production-ready Instagram assets, in your brand voice.

Folder structure
----------------
  01_image_posts/   20 single-image posts (1:1, 4:5, 1.91:1)
  02_carousels/     20 × 5-slide carousel series (1080 × 1350)
  03_stories/       20 story graphics (1080 × 1920)
  04_reels/         20 Reels — MP4 video + matching JPG cover
  05_videos/        20 standard video posts (1080 × 1080 MP4 + cover)

  POSTING_CALENDAR.txt
                    Captions + hashtags + suggested cadence
                    for every asset in the kit.

Specs
-----
  • Images: JPEG, q=88, optimized
  • Videos / Reels: MP4 · H.264 · 24 fps · yuv420p · web-safe
  • All artwork generated programmatically from the live brand kit —
    same fonts (Fraunces, DM Sans), same palette, same schoolhouse mark.

Notes
-----
  • All copy is editable before posting — captions are starting points,
    not commandments.
  • Do not use the word 'app' or 'gig' when posting. We are a service;
    our teachers are professionals.
  • Lead every caption with credentials. Trail with warmth.
"""
    (target / "README.txt").write_text(readme)


def _build_kit_if_needed() -> Path:
    sentinel = CACHE / ".built"
    if sentinel.exists():
        return CACHE
    _generate_kit_to_dir(CACHE)
    sentinel.write_text("ok")
    return CACHE


def build_instagram_kit_zip() -> bytes:
    """Returns the kit ZIP bytes, building once and caching."""
    root = _build_kit_if_needed()
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as z:
        for path in sorted(root.rglob("*")):
            if path.is_file() and path.name != ".built":
                arcname = str(path.relative_to(root))
                z.write(path, arcname=f"BigSchoolHouse_InstagramKit_v1/{arcname}")
    return buf.getvalue()


def get_kit_status() -> Dict:
    """For UI: is the kit built yet?"""
    sentinel = CACHE / ".built"
    if sentinel.exists():
        total = sum(1 for _ in CACHE.rglob("*") if _.is_file())
        return {"ready": True, "file_count": total - 1}  # minus sentinel
    return {"ready": False, "file_count": 0}
