# Big School House — Brand Identity Kit Microsite

## Problem Statement
Build a comprehensive brand identity kit for "Big School House" — a premium, subscription-based in-person tutoring platform that exclusively employs verified, degreed, licensed K-12 teachers. The kit must feel extremely trustworthy, premium, and chic — so that teachers immediately want to sign up and parents/students feel this is the solution they've been waiting for.

## User Choices (verbatim)
- **Deliverable format:** Interactive multi-page brand microsite + one-page brand sheet + live UI component demos
- **Visual direction:** Classic & Scholarly (warm navy + cream + serif, NO harsh brass) + Warm Optimism (approachable family-friendly)
- **Logo concept:** Clean, chic, effortless — a nod to a one-room schoolhouse, incredibly chic
- **Website mockup:** Home page only (visual mockup)
- **Logo generation:** Use all tools (mix of SVG-coded + AI-rendered concepts)

## Architecture
- **Frontend only:** React (CRA) + React Router v7 + Tailwind + shadcn/ui base
- **Backend:** Unchanged FastAPI template (no API needed for static brand kit)
- **Fonts:** Fraunces (variable serif, weights 300–700) + DM Sans + JetBrains Mono via Google Fonts
- **Color system:** Navy `#0F1C3F` · Cream `#FDFBF7` · Terracotta `#C25942` · Sage `#839788` (with warm neutral scale)

## What's Been Implemented (Feb 2026)

### v1.0 — Initial brand kit microsite
(see history below)

### v1.1 — Downloads + AI photography + new mockups + motion (this iteration)

**Backend additions (FastAPI):**
- `GET /api/download/logo-zip` — streams ZIP with 10 logo variants × 4 formats (SVG, PNG, JPEG, GIF) + `.ase` Adobe Swatch Exchange + palette.txt + FONTS_README.txt + README.txt (~1 MB, 44 files)
- `GET /api/download/brand-kit-pdf` — 9-spread landscape PDF (Cover, Mission/Vision, Logo, Color, Typography, Voice, Imagery, Key Messages, Back) via reportlab
- `GET /api/download/brand-kit-pptx` — editable 16:9 PowerPoint (9 slides) via python-pptx, with all logos embedded as PNG
- `GET /api/photography` — manifest of 6 AI-generated brand photos (id, caption, ready, url)
- `GET /api/photography/{filename}.png` — serves cached PNG (correctly re-encoded from Nano Banana output)
- `POST /api/photography/generate` — background-task regeneration

**Brand asset toolkit (`/app/backend/brand_assets.py`):**
- Programmatic SVG generators (schoolhouse, horizontal wordmark, vertical wordmark, monogram, app icon)
- Adobe Swatch Exchange (.ase) binary writer
- Logo manifest with 10 master variants

**Photography (`/app/backend/photography.py`):**
- Gemini Nano Banana integration via emergentintegrations
- 6 photo prompts (tutor-and-student, hands-on-workbook, teacher-portrait, books-and-paper, small-group, schoolhouse-exterior)
- Disk cache at `/app/backend/generated_photos/` — generated once at boot, served instantly afterward
- PIL re-encode ensures `.png` extension matches true PNG bytes

**Frontend new pages:**
- `/downloads` — 3 download cards (ZIP / PDF / PPTX) with click-to-download blob handling and visual download state
- `/for-parents` — Full landing-page mockup tuned for parent audience (reassuring tone, 4-feature grid, how-it-works, testimonial + 4-stat grid, soft CTAs)
- `/for-teachers` — Full landing-page mockup tuned for teacher audience (dark navy hero, earnings calculator at 4/8/12 hrs/wk, professional value props, requirements list, clay CTA)
- `/motion` — Brand-in-motion with 12-second animated brand reel (4 sequenced cards in CSS), 4 motion principles, 3 live motion presets (fade-up, letter-rise, rule-draw), motion-token code snippet

**Sidebar nav expanded** from 9 → 13 items (added For Parents, For Teachers, Brand in Motion, Downloads).

**Overview page**: Added "Download the kit" primary CTA in clay alongside Explore + One-page sheet.

### v1.2 — Brand reel exports + favicons + sheet in sidebar (this iteration)

**Backend additions:**
- `GET /api/download/brand-reel-mp4` — 12-second 1920×1080 H.264 MP4 (~1.6 MB) rendered via PIL + imageio-ffmpeg; pre-built on startup and cached on disk
- `GET /api/download/brand-reel-lottie` — Bodymovin / Lottie JSON (~30 KB, 13 vector layers, 30fps, 360 frames)
- `/app/backend/brand_reel.py` — frame-by-frame renderer using bundled Fraunces & DM Sans TTFs
- `/app/backend/favicons.py` — generates favicons from the schoolhouse SVG at every required size

**Frontend additions:**
- `/sheet` is now in the sidebar as nav item #11 — "One-Page Sheet"
- `/downloads` page now shows **6 download cards** (added: Brand Reel MP4, Brand Reel Lottie JSON, One-Page Sheet)
- The One-Page Sheet card uses "Open in new tab" affordance instead of download
- `public/index.html` now references favicon.ico, favicon-16x16, favicon-32x32, apple-touch-icon-180, manifest.json
- `public/manifest.json` — PWA manifest with theme-color `#0F1C3F`, background `#FDFBF7`, all icon sizes
- `public/favicon.ico` (multi-resolution 16/32/48) plus PNG variants up to 512×512 (including maskable)
- All favicons sourced from the schoolhouse-on-navy app-icon SVG — consistent across browser tabs, iOS home screen, and Android PWAs

**Testing:** iteration_3.json — 17/17 backend pytest tests pass; frontend 100%.

### Pages (10 routes)
1. **`/` Overview** — Hero with split layout, mission/vision statements, four-pillar trust grid, quick-nav cards
2. **`/logo` Logo System** — Primary vertical lockup, horizontal variants (cream + navy), mark / app-icon / monogram, monochrome variants, AI concept renders, construction/clearspace guide
3. **`/color` Color Palette** — Click-to-copy swatches (hex/RGB/CMYK), primary + secondary + warm neutral scale, usage-ratio bar (60/25/10/5)
4. **`/typography` Typography** — Live Fraunces specimens (D1, H1–H4), DM Sans body samples, JetBrains Mono captions, pairing system cards
5. **`/voice` Voice & Messaging** — 7 taglines, 4 audience tone do/avoid cards, 5 numbered key messages
6. **`/imagery` Imagery** — Editorial photography moodboard (5 images), 4 style principles, line-art illustration grid
7. **`/social` Social Templates** — Cover image with frosted overlay, 6 profile avatar sizes, 6 post templates (1080×1080), 4 story templates (1080×1920)
8. **`/mockup` Website Mockup** — Full interactive home page mockup (browser chrome, nav, hero, trust strip, 5-tier pricing, testimonial, footer) + UI components showcase
9. **`/guidelines` Guidelines** — 9 logo do/don't visual cards, 4 voice do/don't examples, 7 brand "quiet rules"
10. **`/sheet` One-Page Brand Sheet** — Standalone printable summary (positioning, tagline, palette, type, key messages, print button)

### Components
- `BrandLogo.jsx` — SVG schoolhouse (pitched roof + bell + arched door) + LogoHorizontal / LogoVertical / Monogram / AppIcon
- `Layout.jsx` — Sticky navy sidebar (desktop) / collapsing top bar (mobile) with NavLink active state in clay
- `SectionHeader.jsx`, `CopyableSwatch.jsx`

### Testing
- All 10 routes pass at 100% success rate
- Zero console/page errors
- All `data-testid` attributes in place
- Visual quality validated (navy/cream/clay palette, Fraunces serif rendering, no layout overlap)

## User Personas
- **Parents** (primary) — anxious about quality of their child's supplemental education; want a credentialed, trusted teacher
- **Teachers** (secondary) — licensed K–12 educators seeking respected, well-paid supplemental work
- **Students** (tertiary) — K–12 learners needing consistent in-person support

## Core Requirements (Static)
- Logo system (primary/secondary/icon/monogram/monochrome)
- Full color palette with codes
- Typography specimens
- Brand guidelines (do's & don'ts)
- Photography & illustration style
- Social media templates
- Home page mockup
- Voice & messaging (taglines, tones, key messages)

## Prioritized Backlog
- **P1** — Downloadable asset package (.zip with SVG logos, color .ase, font files)
- **P1** — Live "tagline generator" tool to remix the primary tagline
- **P2** — For Parents / For Teachers landing-page mockups (in addition to Home)
- **P2** — Animated brand reel / hero motion preset
- **P2** — Dark-mode variant of the kit
- **P3** — AI-rendered photography pack (custom Big School House on-brand imagery)

### v1.3 — Wix-ready marketing website (Feb 2026)

**New deliverable:** Four-page marketing site built from the brand kit, designed for GitHub → Wix publishing.

**Files added (`/app/wix_site/`):**
- `index.html` — Home (hero, premise, how-it-works, 5-tier preview, FAQ × 6)
- `about.html` — Story, mission, values, launch plan, FAQ × 6
- `parents.html` — Full pricing tiers + add-ons, safety/verification, session flow, FAQ × 8
- `teachers.html` — Pay breakdown, full income example table, autonomy, verification, FAQ × 8
- `styles.css` — Shared stylesheet (brand colors, Fraunces + DM Sans, full component library)
- `script.js` — Mobile nav toggle + scroll reveal
- `README.md` — Wix push instructions (3 options: Studio Custom Code, Velo, Headless)
- Files mirrored to `/app/frontend/public/wix-site/` for live preview

**Brand kit integration:**
- New route `/live-website` in React app (`LiveWebsitePage.jsx`)
- Tabbed iframe preview of all 4 pages
- "Open full-screen" + "Copy path" + "View site directly" actions
- Push-to-Wix 3-step guide card
- Sidebar nav updated with "12 · Live Website" entry

**Verified:**
- All 4 HTML pages serve 200 OK at `/wix-site/*.html`
- Hero, pricing tiers, income table, FAQ accordions render correctly
- Brand colors, typography, and imagery all consistent with `design_guidelines.json`

## Next Tasks
- Optional: replace `mailto:` CTAs with Wix Forms or a simple backend lead-capture endpoint
- Optional: add a "Privacy" and "Terms" page for Wix-ready completeness
- Optional: SEO meta refinement + sitemap.xml + robots.txt for the marketing site
- Push to GitHub via the "Save to GitHub" feature in the Emergent chat
