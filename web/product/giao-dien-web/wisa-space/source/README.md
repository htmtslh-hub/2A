# WISA: Form & Space — v1.0.0

A proportional three-bay shelf study with real dimension and finish controls and a self-contained SVG download.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Choose each clear bay width (600 or 900 mm), overall height (1200 or 1800 mm) and one of three finishes. Read the computed overall dimensions, download the current illustrated study, or reset the sample.

Overall width equals the three clear widths plus four 30 mm posts. Overall height includes 100 mm feet. Low shelves have two rows; tall shelves have three. Depth is fixed at 350 mm and is labelled, not drawn in the front projection. Export uses concrete colours and visible dimension labels. This fictional furniture study is not a cutting list, construction drawing, load rating, order or quotation. Invalid modified option values clear stale artwork and disable export. No selections are uploaded or stored. Replace hello@example.com before publication.

## Offline and accessibility

System fonts and original inline vectors work offline and through file://. Without JavaScript the default 1920 × 1200 × 350 mm study remains visible; configuration fields are disabled and export/reset hidden. Motion is a finite 320 ms transform/opacity response, cancelled on pause, new input, hiding or leaving the viewport. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.


### Current UI palette

Ordinary shell UI uses `--bg: #382A34`, `--surface: #4A3845`, `--ink: #F8F3EC`, `--ink-soft: #ded7d0`, and `--line: #c9a3cb`. Keep physical shelf finishes (`--finish-ash`, `--finish-clay`, `--finish-charcoal`) and SVG export tokens (`--art-ground`, `--frame-outline`) unchanged.
