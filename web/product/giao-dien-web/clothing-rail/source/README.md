LOCAL REVIEW BUILD — REDISTRIBUTION RIGHTS PENDING

This archive is a local technical review candidate. The intended Forge Zone commercial grant in LICENCE.txt remains pending confirmation of rights to reference-derived code, images and videos. It does not certify ownership or grant rights that have not been documented. Do not sell or redistribute this archive until those rights are confirmed. Existing third-party licences continue to apply to their respective components.

# Offcut — Capsule 04 — v1.0.1

A static streetwear showroom with a CSS 3D garment rail and a readable ten-piece collection ledger.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `assets/img/` and optional `assets/media/`: local reference visuals.
- `assets/vendor/`: retained third-party notices.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Face and lift ten garments from the rail, move through the selected garment with wrap-around arrows, inspect a sample height/fit chart, open a demo enquiry dialog, and pause motion for this page.

The 2048×1360 garment atlas is assets/img/garment-sheet.webp. PRODUCTS and POLYGONS in assets/js/main.js map its ten cells to the garment names, prices, specifications and outlines. Keep their order aligned with the ten HTML ledger entries. Edit both the HTML ledger and PRODUCTS when renaming a garment or changing a price. The fit chart is an illustrative size table, not a guarantee of fit. No stock check, order or appointment is submitted. Enquiry links only draft an email to hello@example.com.

## Offline and accessibility

Without JavaScript, the local collection image, all ten product names/prices/specifications, section links and page text remain readable. With JavaScript the local atlas drives the same CSS 3D scene offline; Google Fonts are optional. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.1/`. State browser compatibility using those actual recorded checks. All example brands, product claims, prices, statistics and locations are fictional and must be replaced or verified before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
