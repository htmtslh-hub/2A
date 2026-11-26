# QA Report — Aeris Plenum (`t375`, v1.0.0)

- **Date:** 2026-11-26 (Ca I / `2026-11-26i`)
- **Tier / Category:** Premium · `commerce`
- **ZIP Size / SHA-256:** `17,424 B` (`< 20,480 B`) · `446c16ba7698659514a69716d917941c2c012585472c66b1d9bb86b97073710f`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 28.31% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from `reveal-hero` clinical white portrait into Deep Alpine Slate (`#0F171A`), Glacial Mint (`#6FE3C1`), and Warm Copper (`#E5A25D`) featuring a 2-pane acoustic dossier, cross-section laminar chamber SVG (`#apFlowCartridge`, finite RAF across `18/24/31/42 dBA`), 3-stage media stack, live Room ACH & clear-time `<table>` recalculated automatically per airflow stage, hardware guarantee cards, `<details>`, and local `.json` specification export.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-i.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF active mid-flight `translate(348.0, 141) -> translate(412.8, 141) -> translate(436.0, 141)`, pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/aeris-plenum-contact.jpg` — clean mobile table container scroll without clipping and crisp airflow shuttle progression.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android hardware.
- Live paid checkout flow for Premium entitlement (unauthenticated `/api/download?id=t375` verified blocked with HTTP `401`).
