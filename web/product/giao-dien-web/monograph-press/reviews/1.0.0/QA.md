# QA Report — Monograph Press (`t377`, v1.0.0)

- **Date:** 2026-11-26 (Ca J / `2026-11-26j`)
- **Tier / Category:** Free · `communication`
- **ZIP Size / SHA-256:** `17,058 B` (`< 20,480 B`) · `02169e520dd9132e9811bd28fd0145a15931639b683c3820114e1cffadc4d32b`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 27.70% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from `tech-noir-about` solid `#FF0000` portrait manifesto into Warm Newsprint Linen (`#F5F2EB`), Deep Prussian Cobalt (`#16335B`), and Rust Ochre (`#9B3D12`) with a broadsheet sidebar layout, inline brass letterpress proof rail SVG (`#mpTypeCarriage`, finite RAF across 4 clauses), live `<progress>` bar, operational comparison `<table>`, signed colophon `<blockquote>`, and local `.txt` charter download.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-j.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF mid-flight `translate(140.0, 126) -> translate(226.6, 126) -> translate(264.0, 126)`, pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/monograph-press-contact.jpg` — clean mobile table container scroll and visible brass carriage glide across clauses I -> II -> III.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android hardware.
- Live payment checkout (not applicable to Free tier; download verified directly via `/api/download?id=t377`).
