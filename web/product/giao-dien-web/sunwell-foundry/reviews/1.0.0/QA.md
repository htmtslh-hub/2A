# QA Report — Sunwell Foundry (`t374`, v1.0.0)

- **Date:** 2026-11-26 (Ca I / `2026-11-26i`)
- **Tier / Category:** Free · `portfolio`
- **ZIP Size / SHA-256:** `17,583 B` (`< 20,480 B`) · `92bfd528c675f8be168f59a82f5218321ae27c7d6e6f78bee00dac2017bd293f`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 24.28% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from `immersive-ocean` pitch-black underwater video into Warm Travertine (`#F6F3EC`), Deep Pelagic Teal (`#0E4D5C`), and Burnt Terracotta (`#B84422`) with an editorial 2-column architectural layout, inline skylight atrium SVG (`#swPrismNode`, finite RAF across 4 commissions), local `"Demo only"` Solar Altitude & Glazing calculator (`<input type="range">`, `<select>`, `<output>`, `<meter>`), 3 discipline cards, curatorial quote, and `.txt` study export.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-i.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF active mid-flight `translate(135.0, 195.0) -> translate(211.6, 176.2) -> translate(245.0, 168.0)`, pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/sunwell-foundry-contact.jpg` — balanced sidebar proportion, clean mobile stacking, and visible daylight prism & shaft travel across commissions.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android devices.
- Live payment checkout (not applicable to Free tier; download verified directly via `/api/download?id=t374`).
