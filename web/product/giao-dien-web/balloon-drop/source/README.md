LOCAL REVIEW BUILD — REDISTRIBUTION RIGHTS PENDING

This archive is a local technical review candidate. The intended Forge Zone commercial grant in LICENCE.txt remains pending confirmation of rights to reference-derived code, images and videos. It does not certify ownership or grant rights that have not been documented. Do not sell or redistribute this archive until those rights are confirmed. Existing third-party licences continue to apply to their respective components.

# olla — Stack-smart Kitchenware — v1.0.1

A two-panel kitchenware hero with a balloon-lifted folding grill that lands on a photographed kitchen counter as the page scrolls.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `assets/img/` and optional `assets/media/`: local reference visuals.
- `assets/vendor/`: retained third-party notices.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Scroll in either direction to move and fold the grill through 48 local frames; use the category menu, shelf-space planner and local product-preview dialog. Motion starts on, with an explicit session pause.

The grill uses three local 4×4 atlases with 480px tiles: 48 frames sampled from the existing five-second reference clip, pre-keyed before packaging. It avoids runtime video seeking and green-screen pixel processing. RAF runs only for a finite 2.4-second introductory/pointer-entry sway or until scroll interpolation settles; native cookware video pauses when hidden or offscreen. Planner assumptions are explicit: loose width = 13 cm per pan plus 12 cm per pot; up to eight pieces use 28 cm plus rounded 1.8 cm per piece, otherwise 54 cm. Four pans and three pots therefore show 88 cm versus 41 cm, saving 47 cm (53% rounded). This is an illustrative model, not measured product performance. The three product cards and planner CTA use fictional example prices. The product dialog only selects a local demo preview; no bag, payment, reservation, dispatch or warranty service is connected.

## Offline and accessibility

Local backgrounds and a still grill image remain visible without JavaScript; section links work. The planner displays a labelled static four-pan/three-pot example and hides its inactive sliders, while demo product buttons are hidden. Local images, atlas frames and the cookware video work offline. Google Fonts use the declared system fallback when unavailable. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.1/`. State browser compatibility using those actual recorded checks. All example brands, product claims, prices, statistics and locations are fictional and must be replaced or verified before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
