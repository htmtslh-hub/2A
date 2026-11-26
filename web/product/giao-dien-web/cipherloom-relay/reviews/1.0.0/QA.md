# QA Report — Cipherloom Relay: Private Protocol & Key Switchboard (`cipherloom-relay` / `t353`, v1.0.0)

- **Date:** 2026-11-26
- **Standard:** `Forge Zone Product Standards v2.0.0` (`WEB-STATIC-1` 6-file package `< 20,480` B + owner default-on motion policy `2026-10-05`)
- **Access Tier:** `free` · **Category:** `communication`
- **Source Inspiration:** MotionSites unused Free prompt `vela-terms-hero` (`2026-10-25`, pastel peach/orange gradient `#F8B682` + 3D orange glossy icons) — completely transformed to deep botanical pine `#0E1A18` + mint emerald `#1B7A5C`/`#7BE3BC` + electric chartreuse `#D8E874` + original inline SVG 3-node encrypted relay switchboard with finite packet pulse motion & local passphrase entropy estimator.
- **Package:** `cipherloom-relay.zip` · `19,023` bytes · SHA-256 `8f727ea3bf44542f49343206159af8174cbb32113ae9b900d48c8b6cab2d49a1`
- **DOM Gate (`qa-verifier.mjs`):** `PASS` (max similarity `42.59% < 45%`) · **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **Environment:** Windows 11, Node v24.18.0, Chromium `153.0.8010.12`, Firefox `155.0`, Microsoft Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102`.

| Check | Status | Evidence / Notes |
|---|---|---|
| Q01 Structure | PASS | Exact 6 files (`index.html`, `assets/css/style.css`, `assets/js/main.js`, `CUSTOMISE.md`, `README.md`, `LICENCE.txt`), `19,023` B `< 20,480` B, byte-verified (`dong-goi.mjs`). |
| Q02 Responsive | PASS | `scrollWidth <= clientWidth` across `1440×900`, `820×1180`, `375×812`, `320×740` on Chromium, Firefox, Edge, Cốc Cốc; all independent targets `>= 44×44px`; screenshots visually inspected. |
| Q03 Interactions | PASS | Mobile `.nav-toggle` open/Escape/link-close/breakpoint reset PASS; 4 relay modes, `[data-next]` cycler, 4 local entropy presets and TXT protocol export verified on Edge & Cốc Cốc. |
| Q04 Keyboard | PASS | Skip link, Tab/Shift+Tab, hidden mobile nav skipped, visible `3px` chartreuse focus outline. |
| Q05 Accessibility | PASS | Single `h1`, landmarks, valid SVG `viewBox`/`focusable`/`role`, `0` axe-core WCAG 2.1 AA violations on Chromium & Firefox. |
| Q06 Contrast | PASS | All normal/large text, hover states, and focus outlines pass `check-template.mjs` audit (`0` low-contrast pairs). |
| Q07 Fallbacks | PASS | Zoom `200%`, OS `reducedMotion: 'reduce'` (owner default-ON `aria-pressed="false"` + mid-motion RAF packet delta + explicit `#motionToggleBtn` pause + immediate `allVisible`), `file://`, no-JS `320px`, offline `320px` all PASS. |
| Q08 Browsers | PASS (Windows) / NOT TESTED (Safari/iOS) | Verified on Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156`. Safari/WebKit and physical mobile hardware not tested on this Windows workstation. |
| Q09 Technical | PASS | `0` console/page/network errors; system fonts only; `19,023` B ZIP. |
| Q10 Docs/Licence | PASS | `10` steps, `12` copy-ready prompts (`0` unfilled markers), `7/7` literal edit-map counts exact, 7-section commercial licence. |
| Q11 Final ZIP | PASS | Unpacked ZIP byte-matches `source/` and passes full HTTP + `file://` run (`checks.json`). |
| Q12 Store Integration | PASS | Registered `t353` (`free`), demo synced, WebP + 15s MP4 preview (`510,254` B, 2 real clicks, contact sheet inspected), Drive ZIP uploaded, live post-deploy check PASS (`dpl_5WT26XX4gJPB6Jh3QLbpUZnNDggf`, `/api/download?id=t353` `200` byte-match). |
| Q13 Design (D01–D08) | PASS | Clear zero-tracking privacy protocol hero, original 3-node SVG switchboard, local entropy lab, transparent static-template boundaries (`Cipherloom Relay`, `security@cipherloom.example`). |

**Status:** PASS (for verified desktop/mobile-emulated Chromium, Firefox, Edge, Cốc Cốc; Safari/physical hardware NOT TESTED).
