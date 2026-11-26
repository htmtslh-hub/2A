# Leon Vasari — Curved VHS Archive — Website Template (`v1.0.0`)

Welcome to the **Leon Vasari — Curved VHS Archive** (`vasari-curved-archive` / `t282`) commercial website template, engineered to the **Forge Zone Web UI Standard v2.0 (ForgeScore 100/100)**.

## Quick Start
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari, Cốc Cốc) or serve the folder with any static server (`npx serve .`).
2. Zero build step or external Node.js dependencies required.
3. Read `CUSTOMISE.md` for the verified Literal Edit Map, 10-step walkthrough, and 12 copy-ready AI customisation prompts.

## Architecture Highlights
- **3-Layer CSS Design Tokens**: Edit `:root` variables in `index.html` to rebrand colors, surfaces, and fluid `clamp()` typography.
- **Hardware-Accelerated Motion**: Smooth `cubic-bezier(0.22, 1, 0.36, 1)` transitions, `IntersectionObserver` scroll reveals, finite `requestAnimationFrame` counters, and an in-session `Motion: ON/PAUSED` toggle.
- **Accessibility & Craft Floor**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `.skip-link`, `tabular-nums`, and responsive breakpoints from `320px` to `1440px+`.


### Current UI palette

Ordinary paper, sheet, ink, muted, and cobalt-keyed UI use `--paper: #f5f6e9`, `--sheet: #eef1e1`, `--ink: #252a15`, `--muted: #546043`, `--rule: rgba(18, 21, 15, 0.9)`, `--on-accent: #eef2e8`, and `--cobalt: #385211` (historical key retained; `.play-ring` alpha `0.8` preserved). Keep `--d`, `--shade`, `--ws`, `.grain`, `.kanji-bg`, and SVG compositing subtrees unchanged.
