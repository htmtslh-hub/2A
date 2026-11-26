# QA Report — Veranda Levels: Timber Courtyard Elevation & Sun Picker (`veranda-levels` / `t352`, v1.0.0)

- **Date:** 2026-11-26
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `premium` · **Category:** `commerce`
- **Source Inspiration:** Brand-new `2026-11-08` live MotionSites prompt `floor-picker` (twilight lavender-purple `#6E638D` + pink sky + glass skyscraper render) — completely transformed to architectural limestone ivory `#F4F0E8` + deep cedar forest `#1B4338` + copper terracotta `#A83E1C` + original inline SVG 6-level timber courtyard cross-section & solar arc simulator.
- **Package:** `veranda-levels.zip` · `20,057` bytes · SHA-256 `5b2ccd3b05bce0105ae7c597de71e65b9fc7c622d4b4eef434be09a5a32316ab`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `33.13% < 45%`) · **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `CUSTOMISE.md`, `README.md`, `LICENCE.txt`), `20,057` B `< 20,480` B, byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent targets `>= 44×44px`; screenshots visually inspected (`reviews/1.0.0/screenshots/`). |
| Q03 Interactions | PASS | Mobile `.nav-toggle` open/Escape/link-close/breakpoint reset PASS; 6-level floor picker + range slider + `[data-next]` cycler + 3 solar orientation presets (`08:30`/`12:30`/`16:30`) + Metric/Imperial (`m²`/`sq ft`) switcher + local TXT floor brief download verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile nav skipped, visible `3px` deep cedar focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG `viewBox`/`focusable`/`role`, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All normal/large text, hover states, and focus outlines pass `check-template.mjs` audit (`0` low-contrast pairs). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON `aria-pressed="false"` + mid-motion RAF datum delta + explicit `#motionToggleBtn` pause + immediate `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not tested on this Windows workstation. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `20,057` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` copy-ready prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t352` (`premium`), demo synced, WebP + 15s MP4 preview (`485,312` B, 2 real clicks, contact sheet visually inspected), Drive ZIP uploaded, live post-deploy check PASS (anonymous `/api/download?id=t352` returns `401`, `dpl_Ev7hneLzWnis4ZwhVGgcAUw6Bf3U`). |
| Q13 Design (D01–D08) | PASS | Clear light architectural limestone & cedar residential hero, 6-level SVG cross-section + sun arc simulator, explicit `[YOUR PRICE]` placeholders and fictional contact (`Veranda Levels`, `viewing@verandalevels.example`). |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware/paid checkout NOT TESTED).
