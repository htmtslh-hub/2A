# Urban Jungle: Room studies — v1.0.0

A fictional plant studio with original top-view illustrations and a working local room-arrangement planner.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Select or drag one of three planters. Arrow keys move five percentage points; Shift+Arrow moves one. Named direction buttons provide the same controls. Live positions, centre/sofa overlap feedback, reset, session motion pause and self-contained SVG export work locally.

Positions are percentages of the diagram, not centimetres. defaults in assets/js/main.js stores the three initial x/y centres. Keep the .planter-0/1/2 left/top defaults in CSS and the initial HTML position list aligned with those values. Movement bounds are x15–85/y20–80 percent. Sofa overlap means only that the planter centre lies in the drawn sofa rectangle x100–400/y330–450 in a900×600 viewBox. It is not a measurement of leaves, furniture clearance or real room dimensions. Export includes the current target centres, current display-scale illustrations and concrete colours. Editing any position hides/revokes an older export. These are generic illustrative plant forms, not species or horticultural recommendations. No checkout, booking, care or data-upload service. Replace hello@example.com before publication.

## Offline and accessibility

No external font, script, image or network dependency. file:// and offline work. Without JavaScript the default room, illustrations, position list, notes and links remain readable; planter buttons are disabled and JS-only controls hidden. Finite transform-only RAF converges to the latest intent and stops offscreen/hidden. Motion defaults ON each new load; Pause is session-local. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.


### Current UI palette

Ordinary paper, ink, accent, and muted UI tokens use `--color-paper: #f2f5da`, `--color-ink: #213c35`, `--color-accent: #844f25`, `--color-accent-ink: #faf8e8`, and `--color-muted: #3a5f36`. Keep physical botanical/room artwork tokens (`--color-leaf`, `--color-stem`, `--color-pot`, `--color-floor`, `--color-rug`, `--color-sofa`) unchanged.
