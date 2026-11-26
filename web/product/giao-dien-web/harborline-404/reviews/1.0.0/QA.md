# QA Report — Harborline 404: Maritime Signal & Route Recovery (`harborline-404` / `t347`, v1.0.0)

- **Date:** 2026-11-25
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `free` · **Category:** `communication`
- **Source Inspiration:** MotionSites prompt `404` (`nexto-404`, light grey `#F5F5F5` + alien spaceship PNG) — completely transformed to observatory navy `#0A1522` + amber brass `#E6A23C` + original inline brass lighthouse & compass SVG.
- **Package:** `harborline-404.zip` · `18,900` bytes · SHA-256 `431d71743b86cf01b43854234b7bea87400f2cfafd246458871f75a941dc82f5`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `33.75% < 45%`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `CUSTOMISE.md`, `README.md`, `LICENCE.txt`), `< 20,480` B, byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent targets `>= 44×44px`; screenshots visually inspected (`reviews/1.0.0/screenshots/`). |
| Q03 Interactions | PASS | Mobile `.nav-toggle` open/Escape/link-close/breakpoint reset PASS; 4 azimuth bearings + local broken-path matcher (`/pricing-v1`, `/docs/api`, `/system-uptime`, `/support/desk`) + Copy log verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile nav skipped, visible `3px` amber focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG `viewBox`/`focusable`/`role`, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All normal/large text, hover states, and focus outlines pass `check-template.mjs` pixel/CSS audit (`0` low-contrast pairs). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON `aria-pressed="false"` + explicit `#motionToggleBtn` pause + immediate `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not available on this Windows machine. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `18,900` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` copy-ready prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t347` (`free`), demo synced, WebP + 15s MP4 preview recorded, Drive ZIP uploaded, live post-deploy check recorded in `_design/motionsites-batch-2026-11-25/HANDOVER.md`. |
| Q13 Design (D01–D08) | PASS | Clear 404 recovery hero, custom brass lighthouse + compass artwork, authentic fictional identity (`Harborline`, `signals@harborline.example`), zero invented testimonials/stats. |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware NOT TESTED).
