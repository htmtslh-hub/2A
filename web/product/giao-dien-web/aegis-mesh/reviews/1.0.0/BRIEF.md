# Design Brief — Aegis Mesh (`t373`, v1.0.0)

## 1. Transformation Mandate
- **Reference inspiration:** `imperial-vpn` (cream classical marble canvas, Greco-Roman legion helmet, iridescent rainbow glass card).
- **Complete visual & structural reinvention (`>= 20%` structural delta):**
  - **Palette shift:** Replaced warm ivory/marble and iridescent pastels with Obsidian Graphite Slate (`#10151C`), Elevated Slate (`#171F2A`), Burnished Champagne Brass (`#E3C179`), Verify Emerald (`#5CE0A8`), and Ice Ivory (`#F2F4F7`).
  - **Focal SVG shift:** Replaced the classical helmet/glass emblem with an original inline geometric SVG (`viewBox="0 0 540 420"`) portraying a hexagonal cryptographic shield, dual-hop beam path (`#amHopPath`), 4 regional relay nodes (`Zurich`, `Reykjavik`, `Tokyo`, `Toronto`), and an orbiting selector ring (`#amRelayRing`) driven by finite `requestAnimationFrame`.
  - **Interactive workbench upgrades:** Added a local-only Cipher Workbench `<form>` (explicitly labelled `"Demo only"`) with jurisdiction selector, authenticated cipher selector (`ChaCha20-Poly1305`, `AES-256-GCM`, `XChaCha20-Poly1305 + PQ PSK`), dual-hop & kill-switch toggles, live `<output>` RTT/overhead readouts, semantic `<meter>` posture bar, 3 `<article>` audit control cards, independent audit `<blockquote>`, and live WireGuard-style `.conf.txt` local file generator.

## 2. Technical Constraints
- `WEB-STATIC-1`: 6 pure static files, zero external dependencies/CDNs, works over `file://`, ZIP `< 20,480 B`.
- Owner motion rule (05/10/2026): All motion enabled by default with finite `requestAnimationFrame` glide and manual `#motionToggleBtn` (`data-motion-toggle`) pause toggle.
- Accessibility: Skip link, top-level `<header>`/`<main>`/`<footer>` landmarks, WCAG AA contrast (`> 7:1` across body and brass buttons), keyboard-accessible controls, `focusable="false"` on all SVGs.
