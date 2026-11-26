# Plinth — Shared Interiors — Website Template (`v1.0.0`)

Welcome to the **Plinth — Shared Interiors** commercial website template, engineered to the **Forge Zone Web UI Standard v2.0 (ForgeScore 100/100)**.

## Quick Start
1. Open `index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari, Cốc Cốc) or serve the folder with any static server (`npx serve .`).
2. Zero build step or external Node.js dependencies required.
3. Read `CUSTOMISE.md` for the verified Literal Edit Map, 10-step walkthrough, and 12 copy-ready AI customisation prompts.

## Architecture Highlights
- **3-Layer CSS Design Tokens**: Edit `:root` variables in `index.html` to rebrand colors, surfaces, and fluid `clamp()` typography.
- **Hardware-Accelerated Motion**: Smooth `cubic-bezier(0.22, 1, 0.36, 1)` transitions, `IntersectionObserver` scroll reveals, and an in-session `Motion: ON/PAUSED` toggle.
- **Accessibility & Craft Floor**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `.skip-link`, `tabular-nums`, and responsive breakpoints from `320px` to `1440px+`.


### Scoped home UI palette

Home logo and heading use `#c2dbaa` in Noir and `#286242` in Paper. The search action uses `#49d88a`, dark text `#0e1813`, and hover `#78e2a8`. These selectors are guarded by `body:not(.pln-reading)`. Edit the ordinary home chrome block at the end of the style element; shared root ink, book covers, plate backdrops and reader material colors remain independent.
