# QA Report — Wayfarer Ledger (`t371`, v1.0.0)

- **Date:** 2026-11-26 (Ca H / `2026-11-26h`)
- **Tier / Category:** Free · `entertainment`
- **ZIP Size / SHA-256:** `18,579 B` (`< 20,480 B`) · `c43b78625690a91d62bbe1c3e45a3a53f1425fc3168f591f5c058c19ee9d50a5`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 35.36% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from `ai-trip-planner` reference into Nocturnal Twilight Ultramarine (`#0F1A2B`), Lantern Apricot (`#F2B263`), and Seafoam Mint (`#7DE0C3`) with custom inline SVG topographic rail map (`#wlTrainDot`, finite RAF across 4 scenic corridors), `3/5/7` day switcher, custom prompt scratchpad, transit notes `<dl>`, and local `.txt` ledger export.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-h.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF active mid-flight `translate(110.0, 195.0) -> translate(222.4, 163.9) -> translate(280.0, 175.0)`, manual pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/wayfarer-ledger-contact.jpg` — clean alignment, balanced spacing, and visible route ring movement across KYOTO -> BERGEN -> LISBON.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android devices (tested via viewport emulation at `820px`, `375px`, `320px`).
- Live payment checkout (not applicable to Free tier; download verified directly via `/api/download?id=t371`).
