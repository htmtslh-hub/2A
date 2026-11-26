# QA Report — Trackline Dossier: Distance Runner Splits & Chronometer (`trackline-dossier` / `t354`, v1.0.0)

- **Date:** 2026-11-26
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `premium` · **Category:** `portfolio`
- **Source Inspiration:** Brand-new `2026-11-09` live MotionSites prompt `athlete-profile` (blush pink `#E8BFC3` + burgundy `#7A1424` + football portrait + trading card) — completely transformed to stadium concrete off-white `#F2F3F0` + cobalt track blue `#1543A8` + signal green `#1E5C35` + original inline SVG 400m track oval & split chronometer dial.
- **Package:** `trackline-dossier.zip` · `18,728` bytes · SHA-256 `332f68221a52358fbc052ee0a0a007fa7c7f23de1d34995679459794250d986e`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `43.60% < 45%`) · **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `CUSTOMISE.md`, `README.md`, `LICENCE.txt`), `18,728` B `< 20,480` B, byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent targets `>= 44×44px`; screenshots visually inspected. |
| Q03 Interactions | PASS | Mobile `.nav-toggle` open/Escape/link-close/breakpoint reset PASS; 4 race profiles (`400m`–`5000m`), `[data-next]` cycler, finite RAF oval pace marker & chronometer hand, and local press-card JSON download verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile nav skipped, visible `3px` carbon focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG `viewBox`/`focusable`/`role`, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All normal/large text, hover states, and focus outlines pass `check-template.mjs` audit (`0` low-contrast pairs). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON `aria-pressed="false"` + mid-motion RAF chronometer delta + explicit `#motionToggleBtn` pause + immediate `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not tested on this Windows workstation. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `18,728` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` copy-ready prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t354` (`premium`), demo synced, WebP + 15s MP4 preview (`461,440` B, 2 real clicks, contact sheet inspected), Drive ZIP uploaded, live post-deploy check PASS (`dpl_5WT26XX4gJPB6Jh3QLbpUZnNDggf`, anonymous `/api/download?id=t354` returns `401`). |
| Q13 Design (D01–D08) | PASS | Clear track athlete dossier masthead, custom 400m stadium oval & split dial SVG, tabular season marks and fictional identity (`Sora Takahashi`, `press@trackline.example`). |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware/paid checkout NOT TESTED).
