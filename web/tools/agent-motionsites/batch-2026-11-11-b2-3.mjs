/**
 * Batch 2026-11-11 Batch 2 (Part 3):
 *   - t330: blog-showcase — Behind the Lens — Photography Journal (Premium)
 *   - t331: equilibrium — Equilibrium — Liquid Glass Wellness (Premium)
 */

export function buildBatch20261111B2Part3(slug) {
  if (slug === 'blog-showcase') return buildBlogShowcaseHtml();
  if (slug === 'equilibrium') return buildEquilibriumHtml();
  return null;
}

function buildBlogShowcaseHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-motion="on">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#ffffff" />
<title>Behind the Lens — Photography Journal by August Renner</title>
<meta name="description" content="Thoughts, insights, and stories from August Renner's photography journey: sensor formats, natural light, color grading, and creative business." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg: #ffffff;
    --surface: #fcfcfc;
    --surface-muted: #f4f4f4;
    --border: #f0f0f0;
    --border-strong: #e2e2e2;
    --ink: #111111;
    --muted: #666666;
    --accent: #7d1a4a;
    --accent-text: #631239;
    --on-accent: #ffffff;
    --cat-gear: #7d1a4a;
    --cat-lighting: #2c4c34;
    --cat-editing: #a63e2d;
    --cat-business: #1a2b8c;
    --font-display: "Outfit", -apple-system, BlinkMacSystemFont, sans-serif;
    --font-sans: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
    --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, monospace;
    --ease-lens: cubic-bezier(0.33, 1, 0.68, 1);
    --ease-ui: cubic-bezier(0.22, 1, 0.36, 1);
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background: var(--ink);
    color: var(--bg);
  }

  a, button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
    text-decoration: none;
  }

  button:active, .btl-btn-black:active, .btl-filter-btn:active {
    transform: scale(0.97);
  }

  a:focus-visible, button:focus-visible, input:focus-visible {
    outline: 2px solid var(--ink);
    outline-offset: 3px;
    border-radius: 8px;
  }

  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  .skip-link {
    position: fixed;
    top: -90px;
    left: 20px;
    z-index: 200;
    background: var(--ink);
    color: var(--bg);
    padding: 8px 16px;
    border-radius: 40px;
    font-size: 13px;
    font-weight: 600;
    transition: transform 0.25s var(--ease-ui);
  }
  .skip-link:focus {
    top: 16px;
  }

  /* ---- TOP EDITORIAL HEADER ---- */
  .btl-topbar {
    position: sticky;
    top: 0;
    z-index: 60;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
  }

  .btl-nav {
    max-width: 1200px;
    margin: 0 auto;
    padding: 16px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }

  .btl-brand {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 600;
    font-size: 18px;
    letter-spacing: -0.02em;
  }

  .btl-nav-links {
    display: flex;
    align-items: center;
    gap: 24px;
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
  }

  .btl-nav-links a {
    transition: color 0.25s var(--ease-ui);
  }
  .btl-nav-links a:hover {
    color: var(--ink);
  }

  .btl-motion-btn {
    padding: 7px 14px;
    border-radius: 40px;
    background: var(--surface-muted);
    font-size: 12px;
    font-weight: 600;
    transition: background-color 0.25s var(--ease-ui), color 0.25s var(--ease-ui);
  }
  .btl-motion-btn:hover {
    background: var(--ink);
    color: var(--bg);
  }

  /* ---- CONTAINER & JOURNAL HERO ---- */
  .btl-wrap {
    max-width: 1200px;
    margin: 0 auto;
    padding: 60px 20px;
  }

  .btl-badge-grey {
    display: inline-flex;
    align-items: center;
    padding: 6px 14px;
    background: var(--surface-muted);
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    color: var(--ink);
    margin-bottom: 18px;
  }

  .btl-h1 {
    font-family: var(--font-display);
    font-size: clamp(44px, 5.4vw, 64px);
    font-weight: 500;
    line-height: 1.04;
    letter-spacing: -2.5px;
    color: var(--ink);
    margin-bottom: 20px;
  }

  .btl-header-bottom {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 36px;
  }

  .btl-subtitle {
    max-width: 480px;
    color: var(--muted);
    font-size: 18px;
    font-weight: 500;
    line-height: 1.5;
    opacity: 0.85;
  }

  .btl-header-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
  }

  .btl-btn-black {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 13px 26px;
    background: var(--ink);
    color: var(--bg);
    border-radius: 40px;
    font-size: 14px;
    font-weight: 600;
    transition: transform 0.25s var(--ease-lens), background-color 0.25s var(--ease-ui);
  }
  .btl-btn-black:hover {
    transform: scale(1.02);
  }

  /* Filter strip */
  .btl-filter-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-bottom: 28px;
  }

  .btl-filter-btn {
    padding: 7px 16px;
    border-radius: 20px;
    background: var(--surface-muted);
    color: var(--muted);
    font-size: 13px;
    font-weight: 600;
    transition: background-color 0.25s var(--ease-ui), color 0.25s var(--ease-ui), transform 0.2s var(--ease-ui);
  }
  .btl-filter-btn[aria-pressed="true"],
  .btl-filter-btn:hover {
    background: var(--ink);
    color: var(--bg);
  }

  /* ---- VIDEO FRAME SHARED HOVER SYSTEM ---- */
  .btl-media-box {
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #1b191f 0%, #2d2630 50%, #172026 100%);
    cursor: pointer;
  }

  .btl-media-box video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.5s var(--ease-lens);
  }

  .btl-card-trigger:hover .btl-media-box video,
  .btl-media-box:hover video {
    transform: scale(1.08);
  }

  .btl-media-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.25);
    opacity: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 0.4s var(--ease-lens);
    pointer-events: none;
  }

  .btl-card-trigger:hover .btl-media-overlay,
  .btl-media-box:hover .btl-media-overlay {
    opacity: 1;
  }

  .btl-plus-circle {
    width: 70px;
    height: 70px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.2);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    transform: scale(0.7);
    transition: transform 0.3s var(--ease-lens);
  }

  .btl-card-trigger:hover .btl-plus-circle,
  .btl-media-box:hover .btl-plus-circle {
    transform: scale(1);
  }

  /* 4 white L-shaped corner brackets (12px, 1.5px border, 15px inset) */
  .btl-corner {
    position: absolute;
    width: 12px;
    height: 12px;
    pointer-events: none;
    z-index: 3;
    opacity: 0.92;
    transition: transform 0.35s var(--ease-lens);
  }
  .btl-corner.tl { top: 15px; left: 15px; border-top: 1.5px solid #ffffff; border-left: 1.5px solid #ffffff; }
  .btl-corner.tr { top: 15px; right: 15px; border-top: 1.5px solid #ffffff; border-right: 1.5px solid #ffffff; }
  .btl-corner.bl { bottom: 15px; left: 15px; border-bottom: 1.5px solid #ffffff; border-left: 1.5px solid #ffffff; }
  .btl-corner.br { bottom: 15px; right: 15px; border-bottom: 1.5px solid #ffffff; border-right: 1.5px solid #ffffff; }

  .btl-cat-pill {
    display: inline-flex;
    align-items: center;
    padding: 4px 12px;
    border-radius: 20px;
    color: #ffffff;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.02em;
    text-transform: capitalize;
    flex-shrink: 0;
  }

  /* ---- FEATURED POST (2-COLUMN CARD) ---- */
  .btl-featured {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 520px;
    border-radius: 20px;
    border: 1px solid var(--border);
    background: var(--surface);
    overflow: hidden;
    margin-bottom: 30px;
    cursor: pointer;
  }

  .btl-featured .btl-media-box {
    min-height: 360px;
    height: 100%;
  }

  .btl-featured-body {
    padding: 60px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .btl-must-read {
    display: inline-block;
    background: var(--ink);
    color: var(--bg);
    font-size: 12px;
    font-weight: 600;
    padding: 5px 14px;
    border-radius: 20px;
    margin-bottom: 22px;
  }

  .btl-featured-title {
    font-family: var(--font-display);
    font-size: clamp(32px, 3.6vw, 48px);
    font-weight: 500;
    line-height: 1.1;
    letter-spacing: -1.5px;
    margin-bottom: 18px;
  }

  .btl-featured-desc {
    color: var(--muted);
    font-size: 17px;
    line-height: 1.6;
    margin-bottom: 28px;
  }

  .btl-featured-foot {
    margin-top: auto;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-top: 20px;
    border-top: 1px solid var(--border);
    font-size: 14px;
    font-weight: 500;
    color: var(--muted);
  }

  /* ---- BLOG GRID (3 STANDARD CARDS) ---- */
  .btl-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 25px;
  }

  .btl-card {
    display: flex;
    flex-direction: column;
    gap: 14px;
    cursor: pointer;
  }

  .btl-card[hidden] {
    display: none;
  }

  .btl-card .btl-media-box {
    aspect-ratio: 16 / 10;
    border-radius: 20px;
  }

  .btl-card-meta {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
  }

  .btl-card-title {
    font-family: var(--font-display);
    font-size: 17px;
    font-weight: 600;
    line-height: 1.35;
    color: var(--ink);
  }

  /* ---- SECTION 2: INTERACTIVE SENSOR & DOF OPTICAL LAB ---- */
  .btl-section {
    max-width: 1200px;
    margin: 0 auto;
    padding: 64px 20px;
    border-top: 1px solid var(--border);
  }

  .btl-sec-h2 {
    font-family: var(--font-display);
    font-size: clamp(28px, 3.4vw, 42px);
    font-weight: 500;
    letter-spacing: -1.2px;
    line-height: 1.12;
  }

  .btl-lab-grid {
    margin-top: 32px;
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 28px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px;
  }

  .btl-viewfinder-wrap {
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    background: #121316;
    aspect-ratio: 16 / 10;
  }

  #btlSensorCanvas {
    width: 100%;
    height: 100%;
    display: block;
  }

  .btl-controls {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
  }

  .btl-control-box {
    background: var(--bg);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 16px;
  }

  .btl-control-box input[type="range"] {
    width: 100%;
    margin-top: 8px;
    accent-color: var(--cat-gear);
    cursor: pointer;
  }

  /* ---- SECTION 3: CAMERA BAG & OPTICAL KIT ---- */
  .btl-kit-grid {
    margin-top: 28px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .btl-kit-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 26px;
    transition: transform 0.35s var(--ease-ui), border-color 0.35s var(--ease-ui);
  }
  .btl-kit-card:hover {
    transform: translateY(-4px);
    border-color: var(--border-strong);
  }

  /* ---- MODAL READER ---- */
  .btl-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 120;
    background: rgba(17, 17, 17, 0.55);
    display: none;
    place-items: center;
    padding: 20px;
  }
  .btl-modal-backdrop.is-open {
    display: grid;
  }
  .btl-modal {
    background: var(--bg);
    border-radius: 24px;
    max-width: 680px;
    width: 100%;
    max-height: 86vh;
    overflow-y: auto;
    padding: clamp(24px, 4vw, 44px);
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .btl-footer {
    max-width: 1200px;
    margin: 0 auto;
    padding: 36px 20px 56px;
    border-top: 1px solid var(--border);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    color: var(--muted);
    font-size: 14px;
  }

  @keyframes btlShutterPulse {
    0%, 100% { opacity: 0.75; }
    50% { opacity: 1; }
  }

  .btl-reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.65s var(--ease-ui), transform 0.65s var(--ease-ui);
  }
  .btl-reveal.is-in {
    opacity: 1;
    transform: none;
  }

  html[data-motion="off"] *,
  html[data-motion="off"] *::before,
  html[data-motion="off"] *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }

  @media (max-width: 1024px) {
    .btl-featured {
      grid-template-columns: 1fr;
    }
    .btl-featured-body {
      padding: 40px;
    }
    .btl-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .btl-lab-grid {
      grid-template-columns: 1fr;
    }
    .btl-kit-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 768px) {
    .btl-nav-links {
      display: none;
    }
    .btl-h1 {
      font-size: 48px;
      letter-spacing: -1.8px;
    }
    .btl-header-bottom {
      flex-direction: column;
      align-items: flex-start;
    }
    .btl-featured-body {
      padding: 28px 24px;
    }
    .btl-featured-title {
      font-size: 32px;
    }
    .btl-grid,
    .btl-kit-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>

<header class="btl-topbar">
  <nav class="btl-nav" aria-label="Photography journal navigation">
    <a href="#journal" class="btl-brand">
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect x="3" y="6" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"></rect>
        <circle cx="12" cy="13" r="3.8" fill="none" stroke="currentColor" stroke-width="1.7"></circle>
        <path d="M8.5 6L10 4h4l1.5 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></path>
      </svg>
      <span>August Renner</span>
    </a>

    <div class="btl-nav-links">
      <a href="#journal">Journal</a>
      <a href="#sensor-lab">Optical Simulator</a>
      <a href="#field-kit">Camera Bag</a>
      <a href="#dispatch">Darkroom Notes</a>
    </div>

    <button type="button" id="motionToggleBtn" class="btl-motion-btn" aria-pressed="false" aria-label="Toggle motion">
      Motion: ON
    </button>
  </nav>
</header>

<main id="main">
  <!-- SECTION 1: BEHIND THE LENS FEATURED + 3-COLUMN BLOG SHOWCASE -->
  <section id="journal" class="btl-wrap" aria-labelledby="btlMainHeading">
    <span class="btl-badge-grey">Blog</span>
    <h1 id="btlMainHeading" class="btl-h1">Behind the lens</h1>

    <div class="btl-header-bottom">
      <p class="btl-subtitle">Thoughts, insights, and stories from my photography journey. Take a peek into my creative process and recent projects.</p>
      <div class="btl-header-actions">
        <button type="button" id="btlViewAllBtn" class="btl-btn-black" data-next-preview>
          <span>View all posts</span>
          <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
            <path d="M3.5 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </button>
      </div>
    </div>

    <div class="btl-filter-bar" role="group" aria-label="Filter essays by category">
      <button type="button" class="btl-filter-btn" data-cat="All" aria-pressed="true">All Stories (4)</button>
      <button type="button" class="btl-filter-btn" data-cat="Gear" aria-pressed="false">Gear</button>
      <button type="button" class="btl-filter-btn" data-cat="Lighting" aria-pressed="false">Lighting</button>
      <button type="button" class="btl-filter-btn" data-cat="Editing" aria-pressed="false">Editing</button>
      <button type="button" class="btl-filter-btn" data-cat="Business" aria-pressed="false">Business</button>
    </div>

    <div id="btlFeaturedMount"></div>
    <div id="btlGridMount" class="btl-grid"></div>
  </section>

  <!-- SECTION 2: INTERACTIVE FULL-FRAME VS. APS-C OPTICAL VIEWFINDER LAB -->
  <section id="sensor-lab" class="btl-section btl-reveal" aria-labelledby="btlLabTitle">
    <span class="btl-badge-grey">Interactive Companion to Must Read</span>
    <h2 id="btlLabTitle" class="btl-sec-h2">Full-Frame vs. 1.5× Crop Sensor Viewfinder</h2>
    <p style="color:var(--muted);max-width:580px;margin-top:10px;">Test how sensor geometry changes framing and background separation at identical working distance before investing in glass.</p>

    <div class="btl-lab-grid">
      <div class="btl-viewfinder-wrap">
        <canvas id="btlSensorCanvas" width="760" height="475" aria-label="Optical sensor framing and bokeh preview"></canvas>
      </div>

      <div class="btl-controls">
        <div class="btl-control-box">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;margin-bottom:10px;">
            <span>Active Sensor Format</span>
            <span id="btlFormatReadout" class="tabular-nums" style="color:var(--cat-gear);">36 × 24 mm Full-Frame</span>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btl-filter-btn" id="btlModeFF" aria-pressed="true" style="flex:1;">Full-Frame (1.0×)</button>
            <button type="button" class="btl-filter-btn" id="btlModeCrop" aria-pressed="false" style="flex:1;">APS-C Crop (1.5×)</button>
          </div>
        </div>

        <div class="btl-control-box">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
            <label for="btlFocalRange">Prime Focal Length</label>
            <span id="btlFocalVal" class="tabular-nums">50 mm</span>
          </div>
          <input id="btlFocalRange" type="range" min="24" max="85" step="1" value="50" />
        </div>

        <div class="btl-control-box">
          <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:600;">
            <label for="btlApertureRange">Aperture Stop</label>
            <span id="btlApertureVal" class="tabular-nums">f/1.8</span>
          </div>
          <input id="btlApertureRange" type="range" min="14" max="80" step="2" value="18" />
        </div>

        <div class="btl-control-box" style="background:var(--surface-muted);border-color:transparent;">
          <div style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.04em;">35mm Equivalent Field &amp; DOF</div>
          <div id="btlEquivSummary" class="tabular-nums" style="font-family:var(--font-display);font-size:20px;font-weight:600;margin-top:4px;">50 mm · f/1.8 shallow separation</div>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 3: AUGUST RENNER FIELD KIT -->
  <section id="field-kit" class="btl-section btl-reveal" aria-labelledby="btlKitTitle">
    <span class="btl-badge-grey">In My Bag · 2026</span>
    <h2 id="btlKitTitle" class="btl-sec-h2">Three Tools That Earn Their Weight</h2>

    <div class="btl-kit-grid">
      <article class="btl-kit-card">
        <span class="btl-cat-pill" style="background:var(--cat-gear);">Gear</span>
        <h3 style="font-family:var(--font-display);font-size:21px;font-weight:600;margin-top:14px;">35mm f/1.4 Aspherical Prime</h3>
        <p style="color:var(--muted);font-size:15px;margin-top:8px;">Covers 80% of editorial environmental portraits without stepping back into traffic or tight walls.</p>
      </article>
      <article class="btl-kit-card">
        <span class="btl-cat-pill" style="background:var(--cat-lighting);">Lighting</span>
        <h3 style="font-family:var(--font-display);font-size:21px;font-weight:600;margin-top:14px;">30-Inch Collapsible Scrim</h3>
        <p style="color:var(--muted);font-size:15px;margin-top:8px;">Turns harsh noon doorway spill into directional north-window wrap in fifteen seconds flat.</p>
      </article>
      <article class="btl-kit-card">
        <span class="btl-cat-pill" style="background:var(--cat-editing);">Editing</span>
        <h3 style="font-family:var(--font-display);font-size:21px;font-weight:600;margin-top:14px;"> Kodachrome-Warm Split Curve</h3>
        <p style="color:var(--muted);font-size:15px;margin-top:8px;">A single disciplined tone curve anchored at D65 skin neutrality across 600-frame client deliveries.</p>
      </article>
    </div>
  </section>

  <!-- SECTION 4: DARKROOM DISPATCH NEWSLETTER -->
  <section id="dispatch" class="btl-section btl-reveal" aria-labelledby="btlDispatchTitle">
    <div style="background:var(--surface);border:1px solid var(--border);border-radius:20px;padding:clamp(28px,4vw,48px);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:24px;">
      <div style="max-width:520px;">
        <span class="btl-badge-grey">Monthly Contact Sheet</span>
        <h2 id="btlDispatchTitle" class="btl-sec-h2">One Field Essay Every First Sunday</h2>
        <p style="color:var(--muted);margin-top:8px;">Lighting diagrams, RAW-to-print breakdowns, and real client rate sheets from August Renner.</p>
      </div>
      <form id="btlSubForm" style="display:flex;flex-wrap:wrap;gap:10px;flex:1;min-width:260px;max-width:430px;">
        <label for="btlSubEmail" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">Email address</label>
        <input id="btlSubEmail" type="email" required placeholder="you@studio.com" style="flex:1;min-height:46px;padding:0 18px;border-radius:40px;border:1px solid var(--border-strong);background:var(--bg);" />
        <button type="submit" class="btl-btn-black">Subscribe</button>
        <p id="btlSubMsg" style="width:100%;font-size:13px;font-weight:500;color:var(--cat-lighting);min-height:18px;"></p>
      </form>
    </div>
  </section>
</main>

<!-- ESSAY READER MODAL -->
<div id="btlModalBackdrop" class="btl-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="btlModalTitle" aria-hidden="true">
  <div class="btl-modal">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
      <span id="btlModalBadge" class="btl-cat-pill" style="background:var(--cat-gear);">Gear</span>
      <button type="button" id="btlModalClose" class="btl-motion-btn">Close Essay</button>
    </div>
    <h3 id="btlModalTitle" style="font-family:var(--font-display);font-size:clamp(24px,3vw,34px);font-weight:500;letter-spacing:-1px;line-height:1.15;"></h3>
    <div id="btlModalAuthor" style="font-size:13px;color:var(--muted);font-weight:500;"></div>
    <div id="btlModalBody" style="display:flex;flex-direction:column;gap:14px;color:#333;font-size:16px;line-height:1.7;"></div>
  </div>
</div>

<footer class="btl-footer">
  <span><strong>Behind the Lens</strong> · Photography Journal by August Renner (c)</span>
  <span>All essays &amp; motion studies © 2026 August Renner Studio</span>
</footer>

<script>
(() => {
  // Ordered blog_posts records (display_order ascending)
  const BLOG_POSTS = [
    {
      id: "full-frame-vs-crop",
      type: "featured",
      badge: "Must Read",
      title: "Full-Frame vs. Crop Sensor: Which for Photography?",
      description: "An honest look at the real-world differences between these camera systems to help you choose what's actually right for your photography needs.",
      author: "By August Renner (c)",
      category: "Gear",
      category_color: "#7d1a4a",
      video_url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_155500_808e6fdd-761f-4acd-b3be-cb7e6e700def.mp4",
      display_order: 1,
      paragraphs: [
        "Every spring my inbox fills with the same question from portrait and documentary photographers: should I upgrade to a full-frame body now, or invest that budget into faster prime glass on my APS-C camera?",
        "After shooting 140+ commercial assignments side-by-side on both formats, the honest answer comes down to low-light latitude and wide-angle ergonomics rather than sheer sharpness. A 36×24 mm sensor gathers roughly 2.25× more total light per exposure, giving you one clean stop of shadow recovery at dusk.",
        "Yet when weight matters on mountain trails or street reportage, a 23mm f/1.4 on APS-C delivers classic 35mm storytelling at half the carry mass. Scroll down to the Optical Viewfinder Lab below to test the exact framing shift yourself."
      ]
    },
    {
      id: "finding-natural-light",
      type: "standard",
      badge: null,
      title: "Finding Natural Light in Unexpected Places",
      description: "How parking garages, recessed doorways, and overcast alleyways create studio-grade softboxes anywhere.",
      author: "By August Renner (c)",
      category: "Lighting",
      category_color: "#2c4c34",
      video_url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4",
      display_order: 2,
      paragraphs: [
        "Good natural light is less about golden hour and more about subtracting overhead spill. Whenever noon sun flattens a street, step three paces inside a concrete threshold or covered arcade.",
        "The ceiling blocks top-down racoon shadows while the bright pavement outside bounces a warm 5400K key light straight into the subject's eyes."
      ]
    },
    {
      id: "consistent-editing-style",
      type: "standard",
      badge: null,
      title: "My Approach to Editing: Creating a Consistent Photography Style",
      description: "Building skin-true color profiles and repeatable contrast anchors across mixed lighting conditions.",
      author: "By August Renner (c)",
      category: "Editing",
      category_color: "#a63e2d",
      video_url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_064122_c4750c0e-7476-4b44-94a2-a85a65c63bf2.mp4",
      display_order: 3,
      paragraphs: [
        "Presets fail when photographers pile color shifts onto unbalanced exposures. Consistency starts by neutralizing white balance off mid-grey fabric before touching split-toning.",
        "Once skin sits cleanly on the vectorscope line, a gentle S-curve with lifted matte blacks at 4% unifies indoor tungsten frames and outdoor dusk portraits into one cohesive story."
      ]
    },
    {
      id: "pricing-your-photography",
      type: "standard",
      badge: null,
      title: "Pricing Your Photography: Strategies That Work",
      description: "Separating creative day fees from usage licensing so every quote scales fairly with client value.",
      author: "By August Renner (c)",
      category: "Business",
      category_color: "#1a2b8c",
      video_url: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260507_154232_f8809bd2-a6c3-4a38-908d-2005e5b3cb3e.mp4",
      display_order: 4,
      paragraphs: [
        "Hourly rates punish you for getting faster and more decisive. Instead, structure every commercial estimate into three transparent lines: Creative Production Fee, Post-Processing & Retouching, and Licensing Term.",
        "A local bakery using images on Instagram for twelve months shouldn't pay the same buyout as a national outdoor campaign—itemized licensing protects both budgets."
      ]
    }
  ].sort((a, b) => a.display_order - b.display_order);

  function mediaBoxMarkup(post) {
    return \`
      <div class="btl-media-box">
        <video src="\${post.video_url}" autoplay loop muted playsinline preload="metadata"></video>
        <span class="btl-corner tl" aria-hidden="true"></span>
        <span class="btl-corner tr" aria-hidden="true"></span>
        <span class="btl-corner bl" aria-hidden="true"></span>
        <span class="btl-corner br" aria-hidden="true"></span>
        <div class="btl-media-overlay" aria-hidden="true">
          <div class="btl-plus-circle">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"></path>
            </svg>
          </div>
        </div>
      </div>
    \`;
  }

  const featuredMount = document.getElementById("btlFeaturedMount");
  const gridMount = document.getElementById("btlGridMount");

  function renderBlogPosts(activeCategory = "All") {
    const featured = BLOG_POSTS.find(p => p.type === "featured");
    const standards = BLOG_POSTS.filter(p => p.type === "standard");

    if (featured && (activeCategory === "All" || featured.category === activeCategory)) {
      featuredMount.innerHTML = \`
        <article class="btl-featured btl-card-trigger" data-post-id="\${featured.id}" tabindex="0" role="button" aria-label="Read featured essay: \${featured.title}">
          \${mediaBoxMarkup(featured)}
          <div class="btl-featured-body">
            <span class="btl-must-read">\${featured.badge}</span>
            <h2 class="btl-featured-title">\${featured.title}</h2>
            <p class="btl-featured-desc">\${featured.description}</p>
            <div class="btl-featured-foot">
              <span>\${featured.author}</span>
              <span class="btl-cat-pill" style="background:\${featured.category_color};">\${featured.category}</span>
            </div>
          </div>
        </article>
      \`;
    } else {
      featuredMount.innerHTML = "";
    }

    gridMount.innerHTML = standards
      .filter(p => activeCategory === "All" || p.category === activeCategory)
      .map(p => \`
        <article class="btl-card btl-card-trigger" data-post-id="\${p.id}" tabindex="0" role="button" aria-label="Read essay: \${p.title}">
          \${mediaBoxMarkup(p)}
          <div class="btl-card-meta">
            <h3 class="btl-card-title">\${p.title}</h3>
            <span class="btl-cat-pill" style="background:\${p.category_color};">\${p.category}</span>
          </div>
        </article>
      \`).join("");

    document.querySelectorAll("[data-post-id]").forEach(el => {
      const open = () => openEssayModal(el.getAttribute("data-post-id"));
      el.addEventListener("click", open);
      el.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    if (motionPaused) {
      document.querySelectorAll(".btl-media-box video").forEach(v => v.pause());
    }
  }

  // Category filter buttons + View all posts cycle
  let currentCatIdx = 0;
  const cats = ["All", "Gear", "Lighting", "Editing", "Business"];
  const filterBtns = Array.from(document.querySelectorAll(".btl-filter-btn[data-cat]"));

  function applyCategory(cat) {
    currentCatIdx = Math.max(0, cats.indexOf(cat));
    filterBtns.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
    renderBlogPosts(cat);
  }
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => applyCategory(btn.dataset.cat));
  });
  document.getElementById("btlViewAllBtn").addEventListener("click", () => {
    currentCatIdx = (currentCatIdx + 1) % cats.length;
    applyCategory(cats[currentCatIdx]);
  });

  // Essay Modal
  const modalBackdrop = document.getElementById("btlModalBackdrop");
  function openEssayModal(id) {
    const post = BLOG_POSTS.find(p => p.id === id);
    if (!post) return;
    const badge = document.getElementById("btlModalBadge");
    badge.textContent = post.category;
    badge.style.background = post.category_color;
    document.getElementById("btlModalTitle").textContent = post.title;
    document.getElementById("btlModalAuthor").textContent = post.author + " · 6 min read";
    document.getElementById("btlModalBody").innerHTML = post.paragraphs.map(t => \`<p>\${t}</p>\`).join("");
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }
  function closeEssayModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }
  document.getElementById("btlModalClose").addEventListener("click", closeEssayModal);
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeEssayModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeEssayModal();
  });

  // Motion toggle (Owner Rule 05/10/2026: ON by default)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "Motion: OFF" : "Motion: ON";
    document.querySelectorAll(".btl-media-box video").forEach(v => {
      if (motionPaused) v.pause();
      else v.play().catch(() => {});
    });
  });

  renderBlogPosts("All");

  // Interactive Optical Viewfinder & Bokeh Simulator Canvas
  const canvas = document.getElementById("btlSensorCanvas");
  const ctx = canvas.getContext("2d");
  let isCrop = false;
  let focal = 50;
  let aperture = 1.8;

  const modeFFBtn = document.getElementById("btlModeFF");
  const modeCropBtn = document.getElementById("btlModeCrop");
  const focalRange = document.getElementById("btlFocalRange");
  const apRange = document.getElementById("btlApertureRange");

  function syncOpticsUi() {
    const cropFactor = isCrop ? 1.5 : 1.0;
    const eqFocal = Math.round(focal * cropFactor);
    const eqAp = (aperture * cropFactor).toFixed(1);
    document.getElementById("btlFormatReadout").textContent = isCrop ? "23.5 × 15.6 mm APS-C (1.5×)" : "36 × 24 mm Full-Frame";
    document.getElementById("btlFocalVal").textContent = \`\${focal} mm\`;
    document.getElementById("btlApertureVal").textContent = \`f/\${aperture.toFixed(1)}\`;
    document.getElementById("btlEquivSummary").textContent = \`\${eqFocal} mm equiv · f/\${eqAp} depth profile\`;
    modeFFBtn.setAttribute("aria-pressed", String(!isCrop));
    modeCropBtn.setAttribute("aria-pressed", String(isCrop));
  }

  modeFFBtn.addEventListener("click", () => { isCrop = false; syncOpticsUi(); });
  modeCropBtn.addEventListener("click", () => { isCrop = true; syncOpticsUi(); });
  focalRange.addEventListener("input", () => { focal = Number(focalRange.value); syncOpticsUi(); });
  apRange.addEventListener("input", () => { aperture = Number(apRange.value) / 10; syncOpticsUi(); });
  syncOpticsUi();

  const bokehOrbs = Array.from({ length: 16 }, (_, i) => ({
    x: 0.1 + ((i * 37) % 80) / 100,
    y: 0.16 + ((i * 53) % 68) / 100,
    hue: i % 2 === 0 ? "255, 214, 156" : "188, 212, 255",
    phase: i * 0.7
  }));

  function drawViewfinder(now) {
    const w = canvas.width;
    const h = canvas.height;
    const t = motionPaused ? 0 : now * 0.0008;
    const cropFactor = isCrop ? 1.5 : 1.0;
    const zoom = (focal / 35) * (isCrop ? 1.18 : 1.0);
    const blurRadius = Math.max(4, ((focal / 28) * 18) / (aperture * (isCrop ? 1.35 : 1.0)));

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#1c2230");
    grad.addColorStop(0.62, "#2e2934");
    grad.addColorStop(1, "#17181d");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Background city bokeh discs scaled by focal length & aperture
    bokehOrbs.forEach(orb => {
      const ox = w * 0.5 + (orb.x - 0.5) * w * zoom + Math.sin(t + orb.phase) * 8;
      const oy = h * 0.5 + (orb.y - 0.5) * h * zoom + Math.cos(t * 0.8 + orb.phase) * 5;
      const r = blurRadius * 1.35;
      const rg = ctx.createRadialGradient(ox, oy, r * 0.1, ox, oy, r);
      rg.addColorStop(0, \`rgba(\${orb.hue}, 0.34)\`);
      rg.addColorStop(0.82, \`rgba(\${orb.hue}, 0.18)\`);
      rg.addColorStop(1, \`rgba(\${orb.hue}, 0)\`);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sharp portrait subject silhouette in focal plane
    const subScale = 0.82 + (focal - 24) * 0.007 * cropFactor;
    ctx.save();
    ctx.translate(w * 0.5, h * 0.88);
    ctx.scale(subScale, subScale);
    ctx.fillStyle = "#0e0f13";
    ctx.beginPath();
    ctx.arc(0, -165, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-95, 20);
    ctx.quadraticCurveTo(-86, -112, 0, -116);
    ctx.quadraticCurveTo(86, -112, 95, 20);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // APS-C 1.5x brightline frame guide inside full-frame gate
    const pad = 28;
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

    const cw = (w - pad * 2) / 1.5;
    const ch = (h - pad * 2) / 1.5;
    const cx = (w - cw) / 2;
    const cy = (h - ch) / 2;
    ctx.strokeStyle = isCrop ? "#f59e0b" : "rgba(255,255,255,0.28)";
    ctx.setLineDash(isCrop ? [] : [6, 5]);
    ctx.lineWidth = isCrop ? 2 : 1.2;
    ctx.strokeRect(cx, cy, cw, ch);
    ctx.setLineDash([]);

    // HUD telemetry bottom bar
    ctx.fillStyle = "rgba(255,255,255,0.86)";
    ctx.font = "500 12px 'Geist Mono', monospace";
    ctx.fillText(\`1/500s   f/\${aperture.toFixed(1)}   ISO 160   \${focal}mm (\${isCrop ? "APS-C 1.5x" : "FULL-FRAME"})\`, pad + 10, h - pad - 10);

    requestAnimationFrame(drawViewfinder);
  }
  requestAnimationFrame(drawViewfinder);

  // Newsletter form
  document.getElementById("btlSubForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("btlSubEmail").value = "";
    document.getElementById("btlSubMsg").textContent = "Subscribed — your next Sunday contact sheet is confirmed.";
  });

  // Scroll reveal
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.isIntersecting) ent.target.classList.add("is-in");
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".btl-reveal").forEach(el => io.observe(el));
})();
</script>
</body>
</html>`;
}

function buildEquilibriumHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-motion="on">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#0b1315" />
<title>Equilibrium — Live Better, Feel Whole Every Day</title>
<meta name="description" content="Take charge of how you feel with Equilibrium—build steady circadian routines, guided breathwork, and tailored insights for a vibrant life each day." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Geist:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --bg-deep: #0b1315;
    --bg-elev: #111c1f;
    --bg-card: rgba(255, 255, 255, 0.04);
    --border-subtle: rgba(255, 255, 255, 0.12);
    --text-primary: #ffffff;
    --text-secondary: rgba(255, 255, 255, 0.65);
    --text-muted: rgba(255, 255, 255, 0.46);
    --accent: #8be2c8;
    --accent-text: #a9f0db;
    --on-accent: #081312;
    --font-sans: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --font-display: "Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, monospace;
    --ease-calm: cubic-bezier(0.22, 1, 0.36, 1);
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: var(--font-sans);
  }

  html, body {
    background: var(--bg-deep);
    color: var(--text-primary);
    font-size: 16px;
    line-height: 1.6;
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background: var(--accent);
    color: var(--on-accent);
  }

  a, button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
    text-decoration: none;
  }

  button:active, .eqb-btn-white:active, .eqb-glass-btn:active {
    transform: scale(0.97);
  }

  a:focus-visible, button:focus-visible, input:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
    border-radius: 999px;
  }

  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  .skip-link {
    position: fixed;
    top: -90px;
    left: 24px;
    z-index: 200;
    background: #ffffff;
    color: #000000;
    padding: 8px 18px;
    border-radius: 999px;
    font-size: 13px;
    font-weight: 500;
    transition: transform 0.25s var(--ease-calm);
  }
  .skip-link:focus {
    top: 16px;
  }

  /* ---- LIQUID GLASS SURFACE (EXACT SPEC) ---- */
  .liquid-glass {
    background: rgba(255, 255, 255, 0.01);
    background-blend-mode: luminosity;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    border: none;
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1);
    position: relative;
    overflow: hidden;
  }

  .liquid-glass::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1.4px;
    background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.45) 0%,
      rgba(255, 255, 255, 0.15) 20%,
      rgba(255, 255, 255, 0) 40%,
      rgba(255, 255, 255, 0) 60%,
      rgba(255, 255, 255, 0.15) 80%,
      rgba(255, 255, 255, 0.45) 100%
    );
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  /* ---- FULL-SCREEN HERO STAGE ---- */
  .eqb-hero {
    position: relative;
    width: 100%;
    height: 100svh;
    min-height: 640px;
    overflow: hidden;
    background:
      radial-gradient(ellipse 70% 55% at 68% 36%, rgba(92, 168, 152, 0.32), transparent 68%),
      radial-gradient(ellipse 60% 50% at 24% 78%, rgba(45, 92, 108, 0.38), transparent 70%),
      linear-gradient(180deg, #0d1c1f 0%, #091214 100%);
  }

  .eqb-hero-video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 1;
  }

  .eqb-hero-vignette {
    position: absolute;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    background: linear-gradient(180deg, rgba(6, 12, 14, 0.28) 0%, rgba(6, 12, 14, 0.08) 45%, rgba(6, 12, 14, 0.62) 100%);
  }

  /* ---- NAVBAR ---- */
  .eqb-header {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 30;
  }

  .eqb-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 32px;
    gap: 16px;
  }

  .eqb-logo {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #ffffff;
    font-weight: 500;
    font-size: 16px;
    letter-spacing: -0.01em;
  }

  .eqb-nav-pill {
    display: flex;
    align-items: center;
    gap: 4px;
    border-radius: 12px;
    padding: 8px;
  }

  .eqb-nav-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border-radius: 6px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.72);
    transition: background-color 0.25s var(--ease-calm), color 0.25s var(--ease-calm);
  }
  .eqb-nav-item:hover {
    color: #ffffff;
  }
  .eqb-nav-item.is-active {
    background: rgba(255, 255, 255, 0.15);
    color: #ffffff;
  }

  .eqb-nav-ctas {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .eqb-glass-btn {
    color: #ffffff;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 18px;
    border-radius: 999px;
    transition: background-color 0.25s var(--ease-calm), transform 0.2s var(--ease-calm);
  }
  .eqb-glass-btn:hover {
    background: rgba(255, 255, 255, 0.07);
  }

  .eqb-btn-white {
    background: #ffffff;
    color: #000000;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 20px;
    border-radius: 999px;
    transition: background-color 0.25s var(--ease-calm), transform 0.2s var(--ease-calm);
  }
  .eqb-btn-white:hover {
    background: rgba(255, 255, 255, 0.9);
  }

  .eqb-mobile-toggle {
    display: none;
    padding: 8px;
    border-radius: 8px;
    color: #ffffff;
  }

  /* Wellness dropdown card */
  .eqb-wellness-popover {
    position: absolute;
    top: 74px;
    left: 50%;
    transform: translateX(-50%) translateY(-8px);
    width: 320px;
    border-radius: 16px;
    padding: 12px;
    background: rgba(12, 22, 25, 0.88);
    border: 1px solid var(--border-subtle);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s var(--ease-calm), transform 0.25s var(--ease-calm);
    z-index: 35;
  }
  .eqb-wellness-popover.is-open {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
    pointer-events: auto;
  }
  .eqb-pop-link {
    display: block;
    padding: 10px 12px;
    border-radius: 10px;
    font-size: 13px;
    transition: background-color 0.2s var(--ease-calm);
  }
  .eqb-pop-link:hover {
    background: rgba(255, 255, 255, 0.08);
  }

  /* Mobile menu */
  .eqb-mobile-menu {
    position: absolute;
    top: 72px;
    left: 16px;
    right: 16px;
    z-index: 35;
    border-radius: 16px;
    padding: 16px;
    background: rgba(12, 22, 25, 0.85);
    display: none;
    flex-direction: column;
    gap: 4px;
  }
  .eqb-mobile-menu.is-open {
    display: flex;
  }
  .eqb-mobile-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 12px 16px;
    border-radius: 8px;
    font-size: 14px;
    color: rgba(255, 255, 255, 0.82);
  }
  .eqb-mobile-link.is-active {
    background: rgba(255, 255, 255, 0.14);
    color: #ffffff;
  }
  .eqb-mobile-ctas {
    display: flex;
    gap: 8px;
    margin-top: 8px;
    padding-top: 12px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  /* ---- HERO CONTENT (BOTTOM-LEFT) ---- */
  .eqb-hero-content {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 20;
    padding: 0 48px 64px;
    max-width: 672px;
  }

  .eqb-h1 {
    color: #ffffff;
    font-size: clamp(36px, 5vw, 60px);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.03em;
    margin-bottom: 16px;
  }

  .eqb-hero-lead {
    color: rgba(255, 255, 255, 0.62);
    font-size: 14px;
    line-height: 1.65;
    max-width: 448px;
    margin-bottom: 28px;
  }

  .eqb-hero-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .eqb-cta-lg {
    font-size: 15px;
    padding: 12px 28px;
  }

  /* ---- BELOW-HERO WELLNESS ARCHITECTURE ---- */
  .eqb-section {
    max-width: 1200px;
    margin: 0 auto;
    padding: clamp(64px, 8vw, 108px) 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .eqb-eyebrow {
    display: inline-block;
    font-family: var(--font-mono);
    font-size: 11px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--accent-text);
    margin-bottom: 12px;
  }

  .eqb-h2 {
    font-size: clamp(28px, 3.6vw, 44px);
    font-weight: 500;
    line-height: 1.12;
    letter-spacing: -0.025em;
  }

  .eqb-sub {
    color: var(--text-secondary);
    max-width: 520px;
    margin-top: 10px;
    font-size: 15px;
  }

  /* Interactive Coherent Breathwork Pacer */
  .eqb-breath-grid {
    margin-top: 36px;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 24px;
    align-items: stretch;
  }

  .eqb-canvas-panel {
    border-radius: 24px;
    background: var(--bg-elev);
    border: 1px solid var(--border-subtle);
    overflow: hidden;
    position: relative;
    min-height: 360px;
  }

  #eqbBreathCanvas {
    width: 100%;
    height: 100%;
    display: block;
  }

  .eqb-breath-side {
    border-radius: 24px;
    background: var(--bg-elev);
    border: 1px solid var(--border-subtle);
    padding: 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 20px;
  }

  .eqb-mode-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .eqb-mode-btn {
    text-align: left;
    padding: 14px 16px;
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid rgba(255, 255, 255, 0.08);
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: background-color 0.25s var(--ease-calm), border-color 0.25s var(--ease-calm);
  }
  .eqb-mode-btn[aria-pressed="true"] {
    background: rgba(139, 226, 200, 0.12);
    border-color: var(--accent);
  }

  /* Circadian Routine Builder */
  .eqb-routine-layout {
    margin-top: 36px;
    display: grid;
    grid-template-columns: 1.2fr 0.8fr;
    gap: 24px;
  }

  .eqb-habit-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .eqb-habit-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 20px;
    border-radius: 16px;
    background: var(--bg-elev);
    border: 1px solid var(--border-subtle);
    text-align: left;
    transition: border-color 0.25s var(--ease-calm), transform 0.25s var(--ease-calm);
  }
  .eqb-habit-item[aria-pressed="true"] {
    border-color: var(--accent);
  }

  .eqb-check-ring {
    width: 24px;
    height: 24px;
    border-radius: 999px;
    border: 1.5px solid rgba(255, 255, 255, 0.35);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: background-color 0.25s var(--ease-calm), border-color 0.25s var(--ease-calm);
  }
  .eqb-habit-item[aria-pressed="true"] .eqb-check-ring {
    background: var(--accent);
    border-color: var(--accent);
    color: var(--on-accent);
  }

  .eqb-score-card {
    border-radius: 24px;
    background: linear-gradient(165deg, rgba(139, 226, 200, 0.14), rgba(17, 28, 31, 0.92));
    border: 1px solid var(--border-subtle);
    padding: 32px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 18px;
  }

  /* Advisors / Our Team Grid */
  .eqb-team-grid {
    margin-top: 36px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }

  .eqb-team-card {
    border-radius: 20px;
    background: var(--bg-elev);
    border: 1px solid var(--border-subtle);
    padding: 26px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    transition: transform 0.3s var(--ease-calm), border-color 0.3s var(--ease-calm);
  }
  .eqb-team-card:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 255, 255, 0.26);
  }

  /* Modal */
  .eqb-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 120;
    background: rgba(5, 10, 12, 0.72);
    display: none;
    place-items: center;
    padding: 20px;
  }
  .eqb-modal-backdrop.is-open {
    display: grid;
  }
  .eqb-modal {
    background: #121f22;
    border: 1px solid var(--border-subtle);
    border-radius: 24px;
    max-width: 460px;
    width: 100%;
    padding: 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .eqb-footer {
    max-width: 1200px;
    margin: 0 auto;
    padding: 36px 24px 56px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    font-size: 13px;
    color: var(--text-muted);
  }

  @keyframes eqbCalmGlow {
    0%, 100% { opacity: 0.7; }
    50% { opacity: 1; }
  }

  .eqb-reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.65s var(--ease-calm), transform 0.65s var(--ease-calm);
  }
  .eqb-reveal.is-in {
    opacity: 1;
    transform: none;
  }

  html[data-motion="off"] *,
  html[data-motion="off"] *::before,
  html[data-motion="off"] *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }

  @media (max-width: 960px) {
    .eqb-breath-grid,
    .eqb-routine-layout {
      grid-template-columns: 1fr;
    }
    .eqb-team-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 767px) {
    .eqb-nav {
      padding: 18px 20px;
    }
    .eqb-nav-pill,
    .eqb-desktop-only {
      display: none;
    }
    .eqb-mobile-toggle {
      display: inline-flex;
    }
    .eqb-hero-content {
      padding: 0 24px 40px;
    }
    .eqb-team-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>

<header class="eqb-header">
  <nav class="eqb-nav" aria-label="Equilibrium primary navigation">
    <a href="#home" class="eqb-logo">
      <!-- Lucide Infinity icon (size 22, strokeWidth 1.5) -->
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z"></path>
      </svg>
      <span>Equilibrium</span>
    </a>

    <div class="liquid-glass eqb-nav-pill" role="menubar">
      <a href="#home" class="eqb-nav-item is-active" role="menuitem">Home</a>
      <button type="button" id="eqbWellnessTrigger" class="eqb-nav-item" aria-expanded="false" aria-controls="eqbWellnessPopover">
        <span>Wellness</span>
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-top:1px;">
          <path d="m6 9 6 6 6-6"></path>
        </svg>
      </button>
      <a href="#routine" class="eqb-nav-item" role="menuitem">Routine</a>
      <a href="#our-team" class="eqb-nav-item" role="menuitem">Our Team</a>
    </div>

    <div class="eqb-nav-ctas">
      <button type="button" id="motionToggleBtn" class="liquid-glass eqb-glass-btn" aria-pressed="false" aria-label="Toggle motion" style="padding:8px 14px;font-size:12px;">
        Motion: ON
      </button>
      <button type="button" class="liquid-glass eqb-glass-btn eqb-desktop-only" data-open-auth="Log in to Equilibrium">Log in</button>
      <button type="button" class="eqb-btn-white eqb-desktop-only" data-open-auth="Begin Your Daily Baseline">Begin Now</button>
      <button type="button" id="eqbMobileBtn" class="liquid-glass eqb-mobile-toggle" aria-expanded="false" aria-controls="eqbMobileMenu" aria-label="Toggle navigation menu">
        <svg id="eqbMobileIcon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="4" y1="6" x2="20" y2="6"></line>
          <line x1="4" y1="12" x2="20" y2="12"></line>
          <line x1="4" y1="18" x2="20" y2="18"></line>
        </svg>
      </button>
    </div>
  </nav>

  <div id="eqbWellnessPopover" class="liquid-glass eqb-wellness-popover" role="region" aria-label="Wellness practices">
    <a href="#wellness" class="eqb-pop-link">
      <strong style="display:block;color:#fff;">Coherent Breath Pacer</strong>
      <span style="color:var(--text-secondary);font-size:12px;">5.5 breaths/min autonomic resonance</span>
    </a>
    <a href="#routine" class="eqb-pop-link">
      <strong style="display:block;color:#fff;">Circadian Habit Loops</strong>
      <span style="color:var(--text-secondary);font-size:12px;">Light, movement, and wind-down anchors</span>
    </a>
    <a href="#membership" class="eqb-pop-link">
      <strong style="display:block;color:#fff;">Tailored Recovery Insights</strong>
      <span style="color:var(--text-secondary);font-size:12px;">Daily readiness without alarmist scores</span>
    </a>
  </div>

  <div id="eqbMobileMenu" class="liquid-glass eqb-mobile-menu" aria-hidden="true">
    <a href="#home" class="eqb-mobile-link is-active"><span>Home</span></a>
    <a href="#wellness" class="eqb-mobile-link">
      <span>Wellness</span>
      <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
    </a>
    <a href="#routine" class="eqb-mobile-link"><span>Routine</span></a>
    <a href="#our-team" class="eqb-mobile-link"><span>Our Team</span></a>
    <div class="eqb-mobile-ctas">
      <button type="button" class="liquid-glass eqb-glass-btn" style="flex:1;" data-open-auth="Log in to Equilibrium">Log in</button>
      <button type="button" class="eqb-btn-white" style="flex:1;" data-open-auth="Begin Your Daily Baseline">Begin Now</button>
    </div>
  </div>
</header>

<main id="main">
  <!-- SECTION 1: FULL-BLEED LIQUID GLASS ATMOSPHERIC VIDEO HERO -->
  <section id="home" class="eqb-hero" aria-label="Equilibrium hero">
    <video
      id="eqbBgVideo"
      class="eqb-hero-video"
      src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260511_230229_7c9bc431-46cf-489a-948d-e8144d8eb5d4.mp4"
      autoplay
      muted
      loop
      playsinline
    ></video>
    <div class="eqb-hero-vignette" aria-hidden="true"></div>

    <div class="eqb-hero-content">
      <h1 class="eqb-h1">Live Better, Feel Whole Every Day</h1>
      <p class="eqb-hero-lead">Take charge of how you feel with a companion built for your journey—build routines, follow your growth, and unlock tailored insights for a steadier, more vibrant life each day.</p>
      <div class="eqb-hero-actions">
        <button type="button" class="eqb-btn-white eqb-cta-lg" data-open-auth="Start Your 14-Day Guided Journey">Start Today</button>
        <a href="#wellness" class="liquid-glass eqb-glass-btn eqb-cta-lg" data-next-preview>Discover How</a>
      </div>
    </div>
  </section>

  <!-- SECTION 2: INTERACTIVE COHERENT BREATHWORK & HRV PACER -->
  <section id="wellness" class="eqb-section eqb-reveal" aria-labelledby="eqbWellnessHeading">
    <span class="eqb-eyebrow">01 · Nervous System Regulation</span>
    <h2 id="eqbWellnessHeading" class="eqb-h2">Breathe Into Measurable Calm</h2>
    <p class="eqb-sub">Follow the liquid-glass resonance sphere for sixty seconds to synchronize heart-rate variability and quiet afternoon cognitive drift.</p>

    <div class="eqb-breath-grid">
      <div class="eqb-canvas-panel">
        <canvas id="eqbBreathCanvas" width="680" height="400" aria-label="Interactive breathwork sphere animation"></canvas>
      </div>

      <div class="eqb-breath-side">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
            <span style="font-size:13px;color:var(--text-secondary);">Protocol Cadence</span>
            <span id="eqbPhaseLabel" class="tabular-nums" style="font-family:var(--font-mono);font-size:13px;color:var(--accent-text);">INHALE · 5.0s</span>
          </div>
          <div class="eqb-mode-list" role="group" aria-label="Breathing cadence">
            <button type="button" class="eqb-mode-btn" data-cadence="coherent" aria-pressed="true">
              <span><strong>Coherent Resonance</strong><br /><small style="color:var(--text-secondary);">5s inhale · 5s exhale</small></span>
              <span class="tabular-nums" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-text);">6.0 bpm</span>
            </button>
            <button type="button" class="eqb-mode-btn" data-cadence="calm" aria-pressed="false">
              <span><strong>Evening Downshift</strong><br /><small style="color:var(--text-secondary);">4s inhale · 7s hold · 8s exhale</small></span>
              <span class="tabular-nums" style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">4-7-8</span>
            </button>
            <button type="button" class="eqb-mode-btn" data-cadence="box" aria-pressed="false">
              <span><strong>Box Clarity</strong><br /><small style="color:var(--text-secondary);">4s inhale · 4s hold · 4s exhale · 4s rest</small></span>
              <span class="tabular-nums" style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">4×4</span>
            </button>
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:16px;border-top:1px solid rgba(255,255,255,0.08);">
          <div>
            <div style="font-size:12px;color:var(--text-muted);">Completed Breaths</div>
            <div id="eqbCyclesCount" class="tabular-nums" style="font-size:24px;font-weight:500;">1 cycle</div>
          </div>
          <button type="button" id="eqbResetPacer" class="liquid-glass eqb-glass-btn">Reset Session</button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 3: CIRCADIAN ROUTINE ARCHITECT -->
  <section id="routine" class="eqb-section eqb-reveal" aria-labelledby="eqbRoutineHeading">
    <span class="eqb-eyebrow">02 · Daily Rhythm</span>
    <h2 id="eqbRoutineHeading" class="eqb-h2">Small Anchors, Compounding Steadiness</h2>
    <p class="eqb-sub">Toggle the micro-anchors you want in your day to preview how Equilibrium adapts your evening recovery window.</p>

    <div class="eqb-routine-layout">
      <div id="eqbHabitList" class="eqb-habit-list"></div>

      <div class="eqb-score-card">
        <div>
          <span class="eqb-eyebrow">Projected Steadiness Index</span>
          <div id="eqbScoreNum" class="tabular-nums" style="font-size:56px;font-weight:500;line-height:1;margin-top:8px;">86%</div>
          <p id="eqbScoreCaption" style="color:var(--text-secondary);font-size:14px;margin-top:10px;">3 of 4 circadian anchors active — optimal melatonin onset by 22:30.</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary);">
            <span>Estimated Deep Sleep Gain</span>
            <strong id="eqbSleepGain" class="tabular-nums" style="color:#fff;">+28 min</strong>
          </div>
          <button type="button" class="eqb-btn-white" style="width:100%;padding:12px;" data-open-auth="Save My Circadian Routine">Save This Routine</button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 4: OUR TEAM & CLINICAL STEWARDSHIP -->
  <section id="our-team" class="eqb-section eqb-reveal" aria-labelledby="eqbTeamHeading">
    <span class="eqb-eyebrow">03 · Our Team</span>
    <h2 id="eqbTeamHeading" class="eqb-h2">Shaped By Clinicians &amp; Quiet Technologists</h2>
    <p class="eqb-sub">Built in Zurich and Copenhagen to respect your attention—zero streak shaming, zero noisy red badges.</p>

    <div class="eqb-team-grid">
      <article class="eqb-team-card">
        <span class="eqb-eyebrow" style="margin:0;">Circadian Neuroscience</span>
        <h3 style="font-size:20px;font-weight:500;">Dr. Sorena Lindqvist</h3>
        <p style="color:var(--text-secondary);font-size:14px;">Former sleep architecture researcher translating light-timing protocols into effortless two-minute morning check-ins.</p>
      </article>
      <article class="eqb-team-card">
        <span class="eqb-eyebrow" style="margin:0;">Autonomic Physiology</span>
        <h3 style="font-size:20px;font-weight:500;">Marcus Vell, MSc</h3>
        <p style="color:var(--text-secondary);font-size:14px;">Designs real-time HRV biofeedback models that adapt recovery guidance to travel, training load, and stress.</p>
      </article>
      <article class="eqb-team-card">
        <span class="eqb-eyebrow" style="margin:0;">Calm Interface Craft</span>
        <h3 style="font-size:20px;font-weight:500;">Hana Takahashi</h3>
        <p style="color:var(--text-secondary);font-size:14px;">Leads sensory typography, tactile haptics, and low-luminance night surfaces so your phone never spikes cortisol.</p>
      </article>
    </div>
  </section>

  <!-- SECTION 5: MEMBERSHIP CTA -->
  <section id="membership" class="eqb-section eqb-reveal" aria-labelledby="eqbMemberHeading" style="border-bottom:0;">
    <div style="border-radius:28px;padding:clamp(32px,5vw,56px);background:linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));border:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:24px;">
      <div style="max-width:540px;">
        <span class="eqb-eyebrow">Begin With Clarity</span>
        <h2 id="eqbMemberHeading" class="eqb-h2">Your Steadier Days Start Tonight</h2>
        <p style="color:var(--text-secondary);margin-top:10px;font-size:15px;">14 days complimentary across iOS, Android, and wearable sync. Cancel in one tap anytime.</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:12px;">
        <button type="button" class="eqb-btn-white eqb-cta-lg" data-open-auth="Start Your 14-Day Guided Journey">Begin Now</button>
        <a href="#home" class="liquid-glass eqb-glass-btn eqb-cta-lg">Back to Top</a>
      </div>
    </div>
  </section>
</main>

<!-- ONBOARDING / AUTH MODAL -->
<div id="eqbModalBackdrop" class="eqb-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="eqbModalTitle" aria-hidden="true">
  <div class="eqb-modal">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span class="eqb-eyebrow" style="margin:0;">Equilibrium Companion</span>
      <button type="button" id="eqbModalClose" style="color:var(--text-secondary);font-size:14px;">Close</button>
    </div>
    <h3 id="eqbModalTitle" style="font-size:24px;font-weight:500;">Begin Your Daily Baseline</h3>
    <p style="color:var(--text-secondary);font-size:14px;">Enter your email to receive your magic sign-in link and personalized 3-anchor circadian starter plan.</p>
    <form id="eqbAuthForm" style="display:flex;flex-direction:column;gap:12px;">
      <label for="eqbAuthEmail" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);">Email</label>
      <input id="eqbAuthEmail" type="email" required placeholder="name@domain.com" style="min-height:46px;padding:0 18px;border-radius:999px;border:1px solid var(--border-subtle);background:rgba(255,255,255,0.05);color:#fff;" />
      <button type="submit" class="eqb-btn-white" style="min-height:46px;">Send Magic Link</button>
      <p id="eqbAuthMsg" style="font-size:13px;color:var(--accent-text);min-height:18px;"></p>
    </form>
  </div>
</div>

<footer class="eqb-footer">
  <span><strong>Equilibrium</strong> — Mindful routines &amp; circadian recovery companion</span>
  <span>Privacy-first biometric encryption · © 2026 Equilibrium Labs</span>
</footer>

<script>
(() => {
  const bgVideo = document.getElementById("eqbBgVideo");
  bgVideo.play().catch(() => {});

  // Motion toggle (Owner Rule 05/10/2026: ON by default)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "Motion: OFF" : "Motion: ON";
    if (motionPaused) bgVideo.pause();
    else bgVideo.play().catch(() => {});
  });

  // Wellness dropdown & Mobile menu
  const wellTrigger = document.getElementById("eqbWellnessTrigger");
  const wellPop = document.getElementById("eqbWellnessPopover");
  wellTrigger.addEventListener("click", e => {
    e.stopPropagation();
    const next = !wellPop.classList.contains("is-open");
    wellPop.classList.toggle("is-open", next);
    wellTrigger.setAttribute("aria-expanded", String(next));
  });
  document.addEventListener("click", e => {
    if (!wellPop.contains(e.target) && e.target !== wellTrigger) {
      wellPop.classList.remove("is-open");
      wellTrigger.setAttribute("aria-expanded", "false");
    }
  });

  const mobileBtn = document.getElementById("eqbMobileBtn");
  const mobileMenu = document.getElementById("eqbMobileMenu");
  const mobileIcon = document.getElementById("eqbMobileIcon");
  let menuOpen = false;
  function setMobileMenu(open) {
    menuOpen = open;
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    mobileBtn.setAttribute("aria-expanded", String(open));
    mobileIcon.innerHTML = open
      ? '<path d="M18 6 6 18M6 6l12 12"></path>'
      : '<line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line>';
  }
  mobileBtn.addEventListener("click", () => setMobileMenu(!menuOpen));
  mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMobileMenu(false)));

  // Interactive Coherent Breathwork Canvas
  const canvas = document.getElementById("eqbBreathCanvas");
  const ctx = canvas.getContext("2d");
  const phaseLabel = document.getElementById("eqbPhaseLabel");
  const cyclesCount = document.getElementById("eqbCyclesCount");

  const CADENCES = {
    coherent: [
      { name: "INHALE", dur: 5, from: 0.35, to: 1.0 },
      { name: "EXHALE", dur: 5, from: 1.0, to: 0.35 }
    ],
    calm: [
      { name: "INHALE", dur: 4, from: 0.35, to: 1.0 },
      { name: "HOLD", dur: 7, from: 1.0, to: 1.0 },
      { name: "EXHALE", dur: 8, from: 1.0, to: 0.35 }
    ],
    box: [
      { name: "INHALE", dur: 4, from: 0.35, to: 1.0 },
      { name: "HOLD", dur: 4, from: 1.0, to: 1.0 },
      { name: "EXHALE", dur: 4, from: 1.0, to: 0.35 },
      { name: "REST", dur: 4, from: 0.35, to: 0.35 }
    ]
  };

  let activeCadence = "coherent";
  let sessionStart = performance.now();

  document.querySelectorAll("[data-cadence]").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCadence = btn.dataset.cadence;
      sessionStart = performance.now();
      document.querySelectorAll("[data-cadence]").forEach(b =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
    });
  });
  document.getElementById("eqbResetPacer").addEventListener("click", () => {
    sessionStart = performance.now();
  });

  function renderBreath(now) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const steps = CADENCES[activeCadence];
    const totalCycle = steps.reduce((s, st) => s + st.dur, 0);
    const elapsed = motionPaused ? 2.5 : (now - sessionStart) / 1000;
    const cycles = Math.max(1, Math.floor(elapsed / totalCycle) + 1);
    let rem = elapsed % totalCycle;
    let curStep = steps[0];
    for (const st of steps) {
      if (rem <= st.dur) { curStep = st; break; }
      rem -= st.dur;
    }
    const u = curStep.dur > 0 ? rem / curStep.dur : 0;
    const eased = 0.5 - 0.5 * Math.cos(u * Math.PI);
    const amp = curStep.from + (curStep.to - curStep.from) * eased;

    phaseLabel.textContent = \`\${curStep.name} · \${(curStep.dur - rem).toFixed(1)}s\`;
    cyclesCount.textContent = \`\${cycles} \${cycles === 1 ? "cycle" : "cycles"}\`;

    // Ambient resonance rings
    const cx = w * 0.5;
    const cy = h * 0.5;
    const baseR = Math.min(w, h) * 0.28 * amp;

    for (let ring = 3; ring >= 1; ring--) {
      const rr = baseR + ring * 24;
      ctx.strokeStyle = \`rgba(139, 226, 200, \${(0.08 / ring).toFixed(3)})\`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.stroke();
    }

    const orbGrad = ctx.createRadialGradient(cx - baseR * 0.28, cy - baseR * 0.28, baseR * 0.1, cx, cy, baseR);
    orbGrad.addColorStop(0, "rgba(235, 255, 249, 0.92)");
    orbGrad.addColorStop(0.55, "rgba(139, 226, 200, 0.45)");
    orbGrad.addColorStop(1, "rgba(42, 98, 92, 0.08)");
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle HRV coherence sine wave at bottom
    ctx.strokeStyle = "rgba(169, 240, 219, 0.42)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 40; x <= w - 40; x += 6) {
      const y = h - 38 + Math.sin((x / 54) + elapsed * 1.4) * (10 * amp);
      if (x === 40) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    requestAnimationFrame(renderBreath);
  }
  requestAnimationFrame(renderBreath);

  // Interactive Circadian Routine Builder
  const HABITS = [
    { time: "07:30", title: "10-Minute Outdoor Daylight Anchor", boost: 12, sleep: 11, active: true },
    { time: "13:15", title: "Post-Meal 8-Minute Walk & Nasal Pace", boost: 9, sleep: 7, active: true },
    { time: "17:45", title: "Workday Shutdown Breath Reset", boost: 10, sleep: 8, active: false },
    { time: "21:30", title: "Warm Amber Screen Downshift", boost: 13, sleep: 10, active: true }
  ];

  const habitListEl = document.getElementById("eqbHabitList");
  function renderHabits() {
    habitListEl.innerHTML = "";
    HABITS.forEach((h, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "eqb-habit-item";
      btn.setAttribute("aria-pressed", String(h.active));
      btn.innerHTML = \`
        <div>
          <span class="tabular-nums" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-text);">\${h.time}</span>
          <div style="font-size:16px;font-weight:500;margin-top:2px;">\${h.title}</div>
        </div>
        <span class="eqb-check-ring" aria-hidden="true">
          \${h.active ? '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3.5 8.5 6.5 11.5 12.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>' : ''}
        </span>
      \`;
      btn.addEventListener("click", () => {
        HABITS[i].active = !HABITS[i].active;
        renderHabits();
      });
      habitListEl.appendChild(btn);
    });

    const activeItems = HABITS.filter(h => h.active);
    const score = Math.min(98, 52 + activeItems.reduce((s, h) => s + h.boost, 0));
    const sleepMin = activeItems.reduce((s, h) => s + h.sleep, 0);
    document.getElementById("eqbScoreNum").textContent = \`\${score}%\`;
    document.getElementById("eqbScoreCaption").textContent = \`\${activeItems.length} of \${HABITS.length} circadian anchors active — steady autonomic recovery curve.\`;
    document.getElementById("eqbSleepGain").textContent = \`+\${sleepMin} min\`;
  }
  renderHabits();

  // Auth / Onboarding Modal
  const modalBackdrop = document.getElementById("eqbModalBackdrop");
  const modalTitle = document.getElementById("eqbModalTitle");
  const authMsg = document.getElementById("eqbAuthMsg");

  document.querySelectorAll("[data-open-auth]").forEach(btn => {
    btn.addEventListener("click", () => {
      setMobileMenu(false);
      modalTitle.textContent = btn.getAttribute("data-open-auth");
      authMsg.textContent = "";
      modalBackdrop.classList.add("is-open");
      modalBackdrop.setAttribute("aria-hidden", "false");
    });
  });
  document.getElementById("eqbModalClose").addEventListener("click", () => {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  });
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove("is-open");
      modalBackdrop.setAttribute("aria-hidden", "true");
    }
  });
  document.getElementById("eqbAuthForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("eqbAuthEmail").value = "";
    authMsg.textContent = "Magic sign-in link dispatched — check your inbox.";
  });

  // Scroll reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.isIntersecting) ent.target.classList.add("is-in");
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".eqb-reveal").forEach(el => io.observe(el));
})();
</script>
</body>
</html>`;
}
