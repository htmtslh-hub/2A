# QA Report — Solgrid Dispatch: Microgrid Solar & Storage Planner (`solgrid-dispatch` / `t349`, v1.0.0)

- **Date:** 2026-11-25
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `premium` · **Category:** `commerce`
- **Source Inspiration:** MotionSites prompt `9` (`web3-eos-hero`, pitch black `#090A0F` + neon emerald `#10B981` + Web3 crypto nodes) — completely transformed to charcoal basalt `#14110F` + solar copper `#E4912F` + verdigris `#6AD4CD` + animated solar PV, inverter and 6-cell LFP rack SVG schematic.
- **Package:** `solgrid-dispatch.zip` · `19,949` bytes · SHA-256 `5dc339f4dce8b5bfef09f79f7c131e271f034c08fc0d662b4bca96bf68a7955c`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `33.75% < 45%`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files, `19,949` B (`< 20,480`), byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc (scrollable `.table-scroll` keeps 4-window ledger clean at `320px`); all independent targets `>= 44×44px`; screenshots visually inspected. |
| Q03 Interactions | PASS | Mobile `.nav-toggle` lifecycle PASS; 4 operating scenarios + PV kW (`4–24 kW`) & reserve (`15–60%`) steppers + live SVG cell/busbar updates + 4-window ledger + JSON export + reset verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile menu skipped, visible `3px` ivory focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG attributes, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All text, table cells, controls, hover states and focus outlines pass `check-template.mjs` audit (`0` failures). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON + `#motionToggleBtn` pause + `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not available on this Windows machine. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `19,949` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t349` (`premium`), demo synced, WebP + 15s MP4 recorded, Drive ZIP uploaded, live post-deploy check recorded in `_design/motionsites-batch-2026-11-25/HANDOVER.md`. |
| Q13 Design (D01–D08) | PASS | Distinct industrial microgrid telemetry aesthetic + original solar/inverter/LFP schematic, fictional demo identity (`Solgrid Dispatch`, `dispatch@solgrid.example`), illustrative boundaries clearly disclosed. |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware NOT TESTED).
