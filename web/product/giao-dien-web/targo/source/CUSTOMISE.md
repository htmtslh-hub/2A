# Customisation Guide — Targo (Hero + About)

This guide covers customising the **Targo** single-file two-section website (`index.html`), including **10 step-by-step instructions**, **12 copy-paste AI prompts**, and a **literal string reference table**.

---

## 10 Customisation Steps

### Step 1 — Preview Locally
Open `index.html` directly in any modern browser or serve it over a local HTTP server:
```bash
npx serve .
```
No build step, framework, or package installation is required. Keep `assets/` alongside `index.html` so browsers without 10-bit HEVC hardware decoding automatically fall back to the bundled H.264 (`avc1`, `yuv420p`) clips.

### Step 2 — Change the UI Palette (`index.html`)

Edit the named CSS rules instead of replacing every color globally:
- Page background: `#E4EDF4`; About gradient ends at `#F1F6F8`.
- Accent heading text: `#366652` on `.hero-line--accent` and `.about-heading-line--accent`.
- CTA background: `#B8D6C6` (hover `#C9E1D5`), border `#587B69`, label/rule `#243830`.
- Heading ink: `#2A3B48`; nav ink `#3a3a3a`; body copy `#6b6f72`.
- The video hue overlay remains `#15BCDF`; existing drop-shadow filters also remain unchanged. These media/compositing colors are separate from the UI palette.

### Step 3 — Swap the Typography (`index.html`)
Replace the Google Fonts `<link>` for `Quantico` (`weights 400;700`) in `<head>` and update `font-family: 'Quantico', 'Arial Narrow', sans-serif;` on `body`.

### Step 4 — Replace the Hero Background Video (`#heroVideo`)
Locate `<video id="heroVideo">` inside `<section class="hero-section" id="home">` and replace its `src` (and optional `data-fallback-src`) attribute with your MP4 URL. The desktop positioning (`top: 0; right: -20%; width: 99%`) and mobile (`<= 700px`: `top: 0; left: -12%; width: 119%`) automatically keep the video uncropped (`object-fit: contain`).

### Step 5 — Customise the Logo & Navbar Links (`#topNavbar`)
- Adjust `.brand-circle` (`38px` `#111` circle) and `.brand-ellipse` (`20×8px` white ellipse rotated `-25deg`) or replace them with your own SVG mark.
- Change the lowercase brand word `<span class="brand-word">targo</span>`.
- Edit the three navigation links (`HOME`, `ABOUT`, `CONTACT US`) in both `.nav-links` (desktop) and `#mobileNavMenu` (mobile).

### Step 6 — Update the 6-Line Staircase Hero Headline (`#heroHeadline`)
Inside `<h1 class="hero-headline" id="heroHeadline">`, update the six `.hero-line` spans:
- Lines 1–3: `SCALING`, `THE`, `PLATFORM`
- Lines 4–5 (`.hero-line--indented`, indented by `min(238px, 28vw)`): `FOR`, `YOUR`
- Line 6 (`.hero-line--indented.hero-line--accent` in `#366652`): `BUSINESS`

### Step 7 — Customise the Chamfered CTA Buttons (`.targo-cta`)
Both `"GET STARTED"` (`#heroGetStartedBtn`) and `"LEARN MORE"` (`#aboutLearnMoreBtn`) share the `.targo-cta` class with `clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))` and the trailing `22×1px` `.targo-cta-line`. Edit their labels or `href` targets directly.

### Step 8 — Edit Section 2 — About Copy (`#about`)
Inside `<section class="about-section" id="about">`, update:
- `<h2 class="about-heading">`: `"ABOUT"` and indented `#366652` `"BUSINESS"`.
- `<p class="about-copy">`: `"Targo builds the testing infrastructure modern teams rely on..."`.

### Step 9 — Replace the About Video & Hue Overlay (`#aboutVideo`)
Update the `src` of `<video id="aboutVideo">` in `.about-right`. The `.about-video-tint` overlay (`background: #15BCDF; mix-blend-mode: hue;`) tints the video cyan independently of the refreshed UI accent.

### Step 10 — Customise Mobile Breakpoint & Menu Behaviour (`700px`)
In `index.html`, `@media (max-width: 700px)` and `syncViewportMode()` (`window.innerWidth <= 700`) control the transition between the desktop navbar + left scrim and the mobile 3-bar hamburger button (`#mobileBurgerBtn`) + stacked `#mobileNavMenu`.

---

## 12 Copy-Paste AI Prompts

1. **Rebrand for a Cloud Observability Platform (`VECTRA`):**
   > "In `index.html`, rebrand `targo` to `vectra`, change the 6-line hero headline to `OBSERVING / EVERY / WORKLOAD / ACROSS / YOUR / CLUSTERS`, and update the About paragraph to describe real-time OpenTelemetry tracing and zero-latency alerting."
2. **Switch the Sage UI Accent to Electric Lime:**
   > "In `index.html`, update the heading accent rules and the CTA normal/hover/background/border/text roles to a readable lime palette. Preserve `.about-video-tint`, the `.targo-cta-glow` filters, clip geometry and alpha unless I explicitly request a media effect change."

3. **Add Poster Images to Both Videos:**
   > "In `index.html`, add `poster='assets/hero-poster.webp'` to `#heroVideo` and `poster='assets/about-poster.webp'` to `#aboutVideo`."
4. **Connect the Contact Button to a `mailto:` or Calendly URL:**
   > "In `index.html`, update `#desktopContactBtn` and the `CONTACT US` links in `.nav-links` and `#mobileNavMenu` to point to `mailto:hello@targo.dev`."
5. **Adjust the Mobile Breakpoint from `700px` to `768px`:**
   > "In `index.html`, change `@media (max-width: 700px)` to `@media (max-width: 768px)` and update `window.innerWidth <= 700` in `syncViewportMode()` to `window.innerWidth <= 768`."
6. **Add `prefers-reduced-motion` Support for Autoplay Videos:**
   > "In `index.html`, check `window.matchMedia('(prefers-reduced-motion: reduce)').matches` inside `tryPlayAll()` and pause `#heroVideo` and `#aboutVideo` when reduced motion is enabled."
7. **Increase the Chamfer Angle on CTA Buttons:**
   > "In `index.html`, update `.targo-cta` `clip-path` from `16px` chamfers to `22px` chamfers (`polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px))`)."
8. **Add a 4th Navigation Link (`DOCS`):**
   > "In `index.html`, add a `DOCS` link to `.nav-links` and `#mobileNavMenu`."
9. **Add a Subtle Grid Overlay Behind the Hero Headline:**
   > "In `index.html`, add a `background-image: radial-gradient(rgba(43,48,51,0.08) 1px, transparent 1px); background-size: 24px 24px;` pattern inside `.hero-scrim`."
10. **Convert to Dark Mode Studio Theme:**
    > "In `index.html`, invert the `#F2F1F0` / `#F7F6F8` backgrounds to `#0e1113` / `#14181b`, change `.hero-scrim` to `#0e1113` stops, and update `#2b3033` headings to `#f3f5f7`."
11. **Add Scroll-Triggered Entrance Transitions on Section 2:**
    > "In `index.html`, use an `IntersectionObserver` on `#about` to fade and slide `.about-left` and `.about-right` into view when scrolled past 20% visibility."
12. **Adjust the Staircase Indent Widths:**
    > "In `index.html`, update `.hero-line--indented` and `.hero-cta-wrap` from `min(238px, 28vw)` to `min(200px, 24vw)`."

---

## Literal String Reference Table (`index.html`)

| Literal String | Occurrences | Location / Role |
| :--- | :---: | :--- |
| `targo` | 2 | Navbar `.brand-word` and `aria-label` |
| `SCALING` | 1 | Hero `h1` line 1 |
| `PLATFORM` | 1 | Hero `h1` line 3 |
| `BUSINESS` | 2 | Hero `h1` line 6 (`#366652`) & About `h2` line 2 (`#366652`) |
| `GET STARTED` | 1 | Hero `.targo-cta` button |
| `LEARN MORE` | 1 | About `.targo-cta` button |
| `Targo builds the testing infrastructure modern teams rely on.` | 1 | About section verbatim paragraph |
