# Open Form: Art Landing — v1.0.0

A fictional graphic print studio featuring three original vector studies and a working frame-footprint configurator.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.


## UI palette and artwork materials

Use `--ui-paper` and `--ui-ink` in `assets/css/style.css` to recolor the page, controls, focus and UI borders. The original `--color-paper`, `--color-ink`, red/yellow artwork colors, mat and natural frame colors remain material values used by the SVG artwork and frame configurator. Keep those material tokens unchanged when changing only the interface palette.

## Working features

Choose Tension, Interval or Counterform, A3/A2/Square paper, a 0–80 mm mat, and an ink-black or natural-wood-colour frame. The preview changes the actual artwork and geometry. Outer dimensions are calculated from paper + twice the mat + twice the 12 mm profile. Prepare an enquiry to generate local text, a .txt download and an encoded email draft.

FORMATS in assets/js/main.js is named formats and stores paper width/height in millimetres. titles maps the three artwork keys to their names. Artwork is defined in the three data-art SVGs in index.html; the configurator clones the selected art into framed-art. The drawing fits the artwork inside the selected paper without stretching. Static sizes in the formats table use the default 30 mm mat and 12 mm profile; update them if changing defaults. The frame is illustrative and does not account for moulding rebates, glazing or fitting allowance. No inventory, pricing, order, payment or email delivery is included. Demo only: replace hello@example.com in both HTML and JavaScript. Any configuration change hides the previous plan to avoid an outdated enquiry.

## Offline and accessibility

All code and original artwork work offline and through file://. System fonts require no network. Without JavaScript the collection, format table, studio notes and default A3 framing diagram remain readable; native email links work. The live configurator and pause control are hidden. Motion starts ON each page load; finite transform/opacity requestAnimationFrame is cancelled for old input and when hidden/offscreen. Pause affects this session only. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
