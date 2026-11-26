# Frame Department: Composition Studio — v1.0.0

A fictional graphic motion studio with three original responsive composition studies and a real static SVG contact-sheet export.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Choose Landscape16:9, Square1:1 or Portrait9:16; all three graphic studies recompose from the chosen dimensions. Name the study, inspect the three final frames and download one self-contained SVG sheet with the title and labels. Empty or XML-invalid control-character names disable export. The export uses the final composition, not a transient animation frame.

ratios in assets/js/main.js defines320×180,320×320 and180×320 SVG units. paint() constructs Signal, Shift and Resolve from those dimensions; all artwork stays inside the viewBox. Original default landscape SVGs in index.html must be kept aligned with paint() if you customise shapes. Download lays out three nested SVGs horizontally with20unit gutters, a wrapped study title and labels. The title wraps by Unicode codepoints; markup is XML-escaped through textContent/XMLSerializer. Root colours are resolved to concrete fill values and transient root animation styles removed, so the download needs no page CSS. Names are limited to60UTF16code units by the input. No video rendering, encoding, footage editing, client commissions or backend service is included. Replace hello@example.com before publication.

## Offline and accessibility

No external fonts, images, scripts or reference media. Offline and file:// work. Without JavaScript all three default landscape studies, comparison table, native studio notes, navigation and contact are visible; ratio/name/export controls are disabled. A finite400ms transform/opacity RAF cancels on new choices, pause, offscreen changes and document hiding; motion starts ON each page. Data is current-page only; refreshing restores Field Notes and landscape. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
