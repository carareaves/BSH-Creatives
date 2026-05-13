# Big School House — Marketing Website

A 4-page, fully self-contained marketing website for **Big School House**, built to live alongside the brand kit and designed for easy **GitHub → Wix** publishing.

## What's inside

```
wix_site/
├── index.html        # Home — hero, premise, how-it-works, tiers preview, FAQ
├── about.html        # Our story, values, launch plan, FAQ
├── parents.html      # Pricing tiers, add-ons, safety/verification, parent FAQ
├── teachers.html     # Pay, income table, verification, autonomy, teacher FAQ
├── styles.css        # Shared stylesheet (brand colors, fonts, components)
├── script.js         # Mobile nav toggle + scroll reveal
└── README.md         # This file
```

Every page is **a single HTML file** that loads `styles.css`, `script.js`, and Google Fonts (Fraunces + DM Sans) from a CDN. No build step. No framework. No dependencies. Drop it anywhere.

## Live preview (inside the brand kit)

While the brand kit dev server is running, visit:
- `/wix-site/index.html`
- `/wix-site/about.html`
- `/wix-site/parents.html`
- `/wix-site/teachers.html`

You can also access **"Live Website" → preview** from the brand kit's left sidebar.

---

## Push to Wix — three options

### Option 1 — Wix Studio Custom Code (recommended)

Best for: Most flexibility, full HTML preserved.

1. In Wix Studio, create a blank site.
2. For each page (`index`, `about`, `parents`, `teachers`):
   - Add a new page in Wix Studio with a matching slug (`/`, `/about`, `/parents`, `/teachers`).
   - In the page editor, **Add → Embed → Custom Embeds → Embed a Widget (HTML iframe)**.
   - Open the corresponding `.html` file in your code editor.
   - Replace `<link rel="stylesheet" href="styles.css" />` with a `<style>` block containing the contents of `styles.css`.
   - Replace `<script src="script.js"></script>` with a `<script>` block containing the contents of `script.js`.
   - Paste the entire single-file HTML into the embed widget.
   - Resize the embed to **100% width × full page height**.
3. Publish.

> Tip: Once you've inlined `styles.css` and `script.js` into each HTML file, you have 4 fully self-contained files ready to paste anywhere.

### Option 2 — Wix Velo (developer mode)

Best for: When you want server-side functionality, dynamic content, or want to keep React-like patterns.

1. Open your Wix site → **Settings → Dev Mode → Enable Velo**.
2. In the Velo file tree, create `public/styles.css` and `public/script.js`. Paste in the contents.
3. For each Wix page, switch to "Custom Code" view and paste the matching HTML body content into the page.
4. Reference your CSS/JS in the page `<head>` block:
   ```html
   <link rel="stylesheet" href="/public/styles.css" />
   <script src="/public/script.js" defer></script>
   ```
5. Publish.

### Option 3 — Wix Headless + GitHub (most pro)

Best for: You want the GitHub repo to be the source of truth and have CI/CD push to Wix.

1. Push this repo to GitHub (use the **"Save to GitHub"** button in the Emergent chat).
2. In Wix → Headless dashboard, connect a deployment target (Vercel / Netlify) and point it at the `/wix_site` folder.
3. Set the deployment build command to `none` and publish directory to `wix_site/`.
4. Wix will serve the static site from your headless deployment.

---

## Customizing for Wix later

### Replace the form/CTA action

All "Apply by email" CTAs use `mailto:` links. To swap in a Wix-native form:

1. In Wix, build a form using **Wix Forms** (or Velo's `wix-data`).
2. In each page's HTML, find the CTA buttons (search for `mailto:`) and replace the `href` with your Wix form URL or anchor.

### Update images

Brand photography is loaded from CDN URLs in the brand kit. To self-host:

1. Open each HTML file, search for `<img src="https://`.
2. Replace each URL with your own hosted image (Wix Media Manager, or your CDN).

### Update brand colors

All brand colors are CSS variables at the top of `styles.css`:

```css
:root {
  --bsh-navy: #0F1C3F;
  --bsh-cream: #FDFBF7;
  --bsh-clay: #C25942;
  --bsh-sage: #839788;
  ...
}
```

Change once → every page updates.

---

## Brand source of truth

This site is built directly from the brand kit at `/app/design_guidelines.json` and the executive summary in `/app/memory/PRD.md`. Voice, color, typography, pricing, and copy all draw from those documents.

## Data-testid coverage

Every interactive element has a `data-testid` for automated testing. Examples:
- `data-testid="nav-home"`, `data-testid="nav-about"`, `data-testid="nav-parents"`, `data-testid="nav-teachers"`
- `data-testid="hero-cta-parents"`, `data-testid="hero-apply-cta"`
- `data-testid="faq-parent-1"` through `data-testid="faq-parent-8"`
- `data-testid="income-table"`
