# QA Report — Kilnform Atelier: Architectural Ceramics & Glaze Bench (`kilnform-atelier` / `t348`, v1.0.0)

- **Date:** 2026-11-25
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `premium` · **Category:** `commerce`
- **Source Inspiration:** MotionSites prompt `liquid-glass-agency` (off-white `#F8F7F4` + sky blue `#38BDF8` + liquid glass blobs) — completely transformed to warm sandstone parchment `#F6F0E4` + kiln terracotta `#9E381B` + pine `#18271F` + 4 proportional ceramic vessel SVG silhouettes.
- **Package:** `kilnform-atelier.zip` · `20,118` bytes · SHA-256 `11a1c99d98974ad5b3a75216043739f8cb9cb87f9e5d58d8008bef3661b7a552`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `25.48% < 45%`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files, `20,118` B (`< 20,480`), byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent touch targets `>= 44×44px`; screenshots visually inspected. |
| Q03 Interactions | PASS | Mobile `.nav-toggle` lifecycle PASS; 4 vessels × 4 mineral glazes × 3 scale editions recalculate live SVG silhouette, glaze stops, ruler, mm/weight ledger, plus local TXT & SVG export verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile menu skipped, visible `3px` deep pine focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG attributes, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All text, buttons, hover states and focus outlines pass `check-template.mjs` audit (`0` failures). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON + `#motionToggleBtn` pause + `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not available on this Windows machine. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `20,118` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t348` (`premium`), demo synced, WebP + 15s MP4 recorded, Drive ZIP uploaded, live post-deploy check recorded in `_design/motionsites-batch-2026-11-25/HANDOVER.md`. |
| Q13 Design (D01–D08) | PASS | Distinct editorial ceramics masthead + proportional SVG vessel workbench, fictional demo studio (`Kilnform Atelier`, `kiln@kilnform.example`), illustrative estimates clearly disclosed. |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware NOT TESTED).
