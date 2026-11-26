# Acreage: Bed Planner — v1.0.0

A measured local layout tool for rectangular garden beds, paths and edge margins, with area totals and a scaled SVG download.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Edit six dimensions in metres, with at most one decimal place. The planner fits complete beds in a fixed orientation, centres the regular grid, counts beds and calculates bed/outside area. Reset the sample or download the current valid SVG, including an empty plot when zero beds fit. Invalid input or more than300 beds clears stale results and disables export.

Internally all dimensions are integer tenths of a metre. Columns=floor((plotWidth-2*margin+gap)/(bedWidth+gap)), clamped at zero; rows use plotLength and bedLength. Each count is computed independently, no bed rotation or packing optimisation. The actual grid is centred, with at least the specified border on every side. Area outside the beds includes paths, margins and leftover strips; it is not all walking area. Bounds: plot width2–30m, length2–40m; bed width0.5–3m, length1–10m; gap0.3–2m, margin0.2–2m. The diagram does not evaluate slopes, utilities, growing conditions, safety, accessibility or yield. SVG export uses the current geometry and concrete root colours, with title/description metadata; it needs no external CSS. Nothing is uploaded or persisted. Replace hello@example.com before publishing.

## Offline and accessibility

System fonts and inline geometry have no network dependencies; offline/file:// work. Without JavaScript the measured default sample (10×8m, ten1.2×2m beds,0.6m gaps, minimum0.5m margins) and explanatory notes remain visible; fields are disabled and JS-only actions hidden. Finite360ms transform/opacity RAF cancels on new edits, pause, offscreen and hiding. Motion defaults ON each new page. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
