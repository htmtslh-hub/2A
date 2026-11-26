LOCAL REVIEW BUILD — REDISTRIBUTION RIGHTS PENDING

This archive is a local technical review candidate. The intended Forge Zone commercial grant in LICENCE.txt remains pending confirmation of rights to reference-derived code, images and videos. It does not certify ownership or grant rights that have not been documented. Do not sell or redistribute this archive until those rights are confirmed. Existing third-party licences continue to apply to their respective components.

# Little Lantern — v1.0.1

A static bedtime-book showcase for a fictional children’s publisher.

## Open and edit

Read **CUSTOMISE.md** first: it contains the exact edit map, ten setup steps and twelve complete prompts for an AI assistant. Extract the whole ZIP and open `index.html`; keep `assets/` beside it. No build step or installation is needed for the template.

- `index.html`: readable story archive, navigation, editions and enquiry links.
- `assets/css/style.css`: colours, typography, layout and responsive rules.
- `assets/js/main.js`: page turns, lantern inspector, clipboard and dialog controls.
- `assets/img/`, `assets/media/`: local art and sky loops.
- `assets/vendor/`: Three.js r160 and retained open-source/font licences.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## What works

Open the book; select four spreads with dots, arrows or keyboard; inspect lantern warmth and depth; open an edition enquiry; copy the page URL. The motion switch pauses the current page. Media pauses while the book is offscreen or the tab is hidden; the render scheduler settles when idle.

This is a demo publisher, with example prices and `hello@example.com`. Enquiries open an email draft. No order, payment or reservation is sent by this template.

WebGL page bending uses bundled Three.js on HTTP/HTTPS. `file://` uses the canvas fallback because local-file texture security differs by browser. With JavaScript disabled, the local cover, story text, editions and email links remain visible. Google Fonts are optional; fallback fonts work offline.

## Customise

Edit `:root` in `assets/css/style.css` for colours and fonts. Replace local images with the same aspect ratio; update paths and verse in `var ASSETS` in `assets/js/main.js` and the matching HTML story text. Preserve image dimensions, accessible labels and the four-spread order.

## Verification and licences

Development evidence is kept separately in the product’s `reviews/1.0.1/` folder. Use the recorded browser versions and checks there when stating compatibility; a static score alone is not an accessibility or fidelity certification. Keep the MIT and font notices supplied with this template. Reference media ownership is not granted by the template’s code licence.


### Current UI palette

Ordinary nocturnal shell surfaces and emerald accents use `--bg: #141F27`, `--surface: #1D2D36`, `--surface-2: #233844`, `--ink: #F8F3EC`, `--muted: #ccdcd4`, `--accent: #53db93`, `--accent-text: #82e4b0`, and `--on-accent: #07120c`. Keep physical tabletop `--bg-wood` (`#110c08`), `#wood` texture, and book illustration spreads unchanged.
