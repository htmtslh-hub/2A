# QA Report — Verbena Apothecary (`t376`, v1.0.0)

- **Date:** 2026-11-26 (Ca I / `2026-11-26i`)
- **Tier / Category:** Premium · `commerce`
- **ZIP Size / SHA-256:** `18,331 B` (`< 20,480 B`) · `e01733cf27f06ce052a887487808489c9ef536e15f5a48426f6d9a83dc4c9531`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 34.12% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from `luxury-editorial-ecommerce-design` blush photo layout into Warm Alabaster Clay (`#F3EFE7`), Botanical Olive (`#243B2E`), Pressed Amber (`#7D450D`), and Plum Fig (`#61243E`) featuring an inline 4-flacon botanical shelf SVG (`#vaDropperGauge`, finite RAF across 4 numbered batches), live `50 ml Glass / 100 ml Refill` vessel pricing switcher, browser-local Sample Tray counter, provenance `<dl>` & formulator quote, 3-step evening ritual, and offline `.txt` sample list export.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-i.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF active mid-flight `translate(88.0, 56) -> translate(185.8, 56) -> translate(228.0, 56)`, pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/verbena-apothecary-contact.jpg` — clean mobile cards, generous touch targets (`>= 44px`), and smooth selector frame travel across apothecary flacons.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android hardware.
- Live paid checkout flow for Premium entitlement (unauthenticated `/api/download?id=t376` verified blocked with HTTP `401`).
