# QA Report — Cinevault Archive: 35mm Short Film & Print Deck (`cinevault-reels` / `t351`, v1.0.0)

- **Date:** 2026-11-26
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `premium` · **Category:** `entertainment`
- **Source Inspiration:** Brand-new `2026-11-09` live MotionSites prompt `film-discs` (stark studio white `#F4F4F4` + tilted optical Blu-ray discs) — completely transformed to darkroom espresso `#141110` + projector vermilion `#C2391F` + silver halide brass `#E3C278` + original inline SVG twin-spool 35mm cinema projector & live aspect-ratio aperture deck.
- **Package:** `cinevault-reels.zip` · `19,970` bytes · SHA-256 `ba4c8580ace2f74712ebb8a401937d51e74f700e67f649a71a97ddd0747ebe88`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `38.93% < 45%`) · **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `CUSTOMISE.md`, `README.md`, `LICENCE.txt`), `19,970` B `< 20,480` B, byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent targets `>= 44×44px`; screenshots visually inspected (including post-polish gate label alignment). |
| Q03 Interactions | PASS | Mobile `.nav-toggle` open/Escape/link-close/breakpoint reset PASS; 4 film reels with finite RAF twin-spool rotation, `1.37`/`1.85`/`2.39` aspect-ratio matte bars, `[data-next]` reel loader and local cue-sheet JSON export verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile nav skipped, visible `3px` brass focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG `viewBox`/`focusable`/`role`, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All normal/large text, hover states, and focus outlines pass `check-template.mjs` audit (`0` low-contrast pairs). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON `aria-pressed="false"` + mid-motion RAF spool delta + explicit `#motionToggleBtn` pause + immediate `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not tested on this Windows workstation. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `19,970` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` copy-ready prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t351` (`premium`), demo synced, WebP + 15s MP4 preview (`511,671` B, 2 real clicks, contact sheet visually inspected), Drive ZIP uploaded, live post-deploy check PASS (anonymous `/api/download?id=t351` returns `401`, `dpl_Ev7hneLzWnis4ZwhVGgcAUw6Bf3U`). |
| Q13 Design (D01–D08) | PASS | Clear 35mm archival cinema hero, twin-spool projector SVG + aspect-ratio deck, repertory schedule table and fictional programme notes (`Cinevault Archive`, `prints@cinevault.example`). |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware/paid checkout NOT TESTED).
