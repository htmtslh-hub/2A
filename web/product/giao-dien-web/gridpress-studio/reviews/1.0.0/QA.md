# QA Report — Gridpress Studio (`t372`, v1.0.0)

- **Date:** 2026-11-26 (Ca H / `2026-11-26h`)
- **Tier / Category:** Premium · `portfolio`
- **ZIP Size / SHA-256:** `18,184 B` (`< 20,480 B`) · `15a563dd547716deafd562b6de98304c22d4f998623a93ee94b7b95679fb998c`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 40.33% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from `social-media-posts-hero` dark grid into Warm Archival Chalk (`#F5F3EE`), Editorial Cobalt (`#183B78`), and Vermilion Proof Red (`#A82E18`) featuring a 6-tile inline SVG proof wall with sliding registration loupe (`#gpFocusFrame`, finite RAF), live `1:1 / 4:5 / 16:9` aspect-ratio switcher synced to the publishing cadence table, 3 `<article>` grid rules, asset handoff `<dl>`, and local `.json` campaign brief export.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-h.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF active mid-flight `translate(30.0, 28.0) -> translate(180.4, 28.0) -> translate(248.0, 28.0)`, manual pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/gridpress-studio-contact.jpg` — clean mobile table container scroll with zero clipping and crisp loupe glide across tiles 01 -> 02 -> 03.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android hardware.
- Live paid checkout flow for Premium entitlement (unauthenticated `/api/download?id=t372` verified blocked with HTTP `401`).
