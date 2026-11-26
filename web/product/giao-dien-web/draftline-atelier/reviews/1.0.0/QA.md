# QA Report — Draftline Atelier (`t378`, v1.0.0)

- **Date:** 2026-11-26 (Ca J / `2026-11-26j`)
- **Tier / Category:** Premium · `portfolio`
- **ZIP Size / SHA-256:** `17,442 B` (`< 20,480 B`) · `0105b92ba43fbb7d127ad08437ed53ced5d698519a408f9a6f17cc752c7fff1c`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 34.90% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from prompt `5` (*Glassmorphism Agency Hero*: pitch black & neon lavender ribbon) into Daylight Drafting Vellum (`#F2F4F0`), Deep Spruce Pine (`#12453B`), and Signal Vermilion (`#B03318`) with a pivoting architectural protractor SVG (`#dlCompassArm`, finite RAF across `-60° / -20° / +20° / +60°`), 2×2 sprint matrix (`<article>`), local `"Demo only"` Sprint Scope Estimator (`<form>` with cadence radios, module checkboxes, `<output>` duration/fee & `<meter>`), client engagement `<dl>`, and `.json` brief export.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-j.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF mid-flight `rotate(-60.0) -> rotate(-32.4) -> rotate(-20.0)`, pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/draftline-atelier-contact.jpg` — balanced vellum grid, clean mobile cards, and crisp compass arm sweep across sprints 01 -> 02 -> 03.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android hardware.
- Live paid checkout flow for Premium entitlement (unauthenticated `/api/download?id=t378` verified blocked with HTTP `401`).
