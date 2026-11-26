# QA Report — Relayforge Ops (`t379`, v1.0.0)

- **Date:** 2026-11-26 (Ca J / `2026-11-26j`)
- **Tier / Category:** Premium · `commerce`
- **ZIP Size / SHA-256:** `17,250 B` (`< 20,480 B`) · `a364949a60da94ef34942ba4a81f6cc659c37b083d9a192f475baee2f30183be`
- **ForgeScore v2.0:** `100 / 100` (`FORGEFRAME_GOLD`)
- **DOM Gate (`qa-verifier.mjs`):** PASS (`max similarity 32.67% < 45%`, `0` conflicts)

## Design & Technical Checks (D01–D08, Q01–Q13)
- **D01–D08 (Originality, Palette, Focal Object, Typography, Offline Craft):** Transformed from prompt `10` (*AI Automation Hero*: monochrome black fluted glass) into Obsidian Mahogany (`#141218`), Warm Marigold Amber (`#F0B85A`), and Electric Cyan Mint (`#6BE0D4`) with a 4-node deterministic event pipeline SVG (`#rfTokenNode`, finite RAF across `Ingest -> Schema -> Route -> Archive`), live declarative YAML stage viewer (`<pre>`) + `.yaml.txt` export, 3 `<details>` reliability guarantees + SRE `<blockquote>`, and 3-tier pricing with Monthly/Annual (`-20%`) switcher.
- **Q01–Q13 (`check-template.mjs --version 1.0.0 --motion-default-on`):** ALL PASS on Chromium `153.0.8010.12` and Firefox `155.0` (6 files exact match, zero external requests, zero console/page errors, WCAG AA contrast pass, 1440/820/375/320 zero overflow, `file://` and No-JS resilient, `CUSTOMISE.md` 10 steps / 12 prompts / 7 verified Edit Map rows).
- **Extended Browsers (`verify-edge-coccoc-j.mjs`):** PASS on Microsoft Edge `158.0.4370.33` and Cốc Cốc `156.0.8078.102` under OS `prefers-reduced-motion: reduce` (finite RAF mid-flight `translate(96.0, 122) -> translate(199.7, 122) -> translate(245.0, 122)`, pause/resume verified, zero overflow at `375px`, `0` errors).
- **Visual Inspection:** Reviewed `screenshots/chromium-1440.png`, `screenshots/chromium-375.png`, and `reviews/video-previews/screenshots/relayforge-ops-contact.jpg` — high-contrast dark surfaces, clean mobile `<pre>` scroll, and smooth packet token advance across nodes 01 -> 02 -> 03.

## Untested Scope (Reported Truthfully)
- Safari / WebKit engine (Windows host).
- Physical iOS / Android hardware.
- Live paid checkout flow for Premium entitlement (unauthenticated `/api/download?id=t379` verified blocked with HTTP `401`).
