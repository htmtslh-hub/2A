# QA Report — Quartz Treasury: Sovereign Maturity Ladder & Yield Ledger (`quartz-treasury` / `t355`, v1.0.0)

- **Date:** 2026-11-26
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `premium` · **Category:** `commerce`
- **Source Inspiration:** Brand-new `2026-11-09` live MotionSites prompt `crystal-scroll` (pitch charcoal black `#0B0B0C` + dark monochrome crystal + pale lavender button) — completely transformed to warm ivory paper ledger `#F6F3EC` + sovereign plum `#52234F` + burnished ochre `#7A4F0A` + original inline SVG 4-bucket maturity ladder & faceted prism with live recalculating allocation table.
- **Package:** `quartz-treasury.zip` · `19,494` bytes · SHA-256 `f3ddec8b95f51e19074247ec696e0a8e9c0a8c36e590091c910caef67dbc6a20`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `35.37% < 45%` after Financial Ledger Sheet architecture) · **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `CUSTOMISE.md`, `README.md`, `LICENCE.txt`), `19,494` B `< 20,480` B, byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent targets `>= 44×44px`; screenshots visually inspected. |
| Q03 Interactions | PASS | Mobile `.nav-toggle` open/Escape/link-close/breakpoint reset PASS; 4 reserve sleeves, 4 capital tiers (`$250k`–`$2.5M`), `[data-next]` cycler, live recalculating 4-bucket `<table>`, finite RAF ladder/prism interpolation and JSON memo download verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile nav skipped, visible `3px` espresso focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG `viewBox`/`focusable`/`role`, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All normal/large text, hover states, and focus outlines pass `check-template.mjs` audit (`0` low-contrast pairs). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON `aria-pressed="false"` + mid-motion RAF bar delta + explicit `#motionToggleBtn` pause + immediate `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not tested on this Windows workstation. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `19,494` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` copy-ready prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t355` (`premium`), demo synced, WebP + 15s MP4 preview (`609,972` B, 2 real clicks, contact sheet inspected), Drive ZIP uploaded, live post-deploy check PASS (`dpl_5WT26XX4gJPB6Jh3QLbpUZnNDggf`, anonymous `/api/download?id=t355` returns `401`). |
| Q13 Design (D01–D08) | PASS | Clear institutional ledger hero, custom 4-bucket maturity ladder & prism SVG, explicit non-advisory disclosures (`Quartz Treasury`, `desk@quartztreasury.example`). |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware/paid checkout NOT TESTED).
