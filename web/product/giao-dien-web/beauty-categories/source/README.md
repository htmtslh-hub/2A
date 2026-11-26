# Morrow: Beauty Categories — v1.0.0

A fictional care collection with six original packaging illustrations, category filtering and a real local gift-list download.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Browse All, Face, Tools or Body. Select one of each object with its native checkbox; selections persist when filters change. The local list reports the selected objects and actual count, downloads a plain text list, or clears every selection. No order, checkout, stock or payment service is implied.

products in assets/js/main.js is the canonical gift-list name/category/size model. Keep its IDs in sync with data-product checkboxes and data-category collection items in index.html. Six SVGs are original fictional packaging; three are repeated in the hero shelf. Replace artwork, names, sizes and metadata together when customising. Product names are examples, not cosmetic ingredient, efficacy or suitability claims. Replace hello@example.com before publication. The list is page-memory only and clears on refresh; text download is the durable copy.

## Offline and accessibility

No external network, font or media dependencies. Offline/file:// work. Without JavaScript the complete collection, original SVGs, navigation and scope notes remain visible; checkboxes are disabled and filter/download controls hidden. A finite380ms transform/opacity RAF reveals the filtered subset and cancels on a new filter, pause, offscreen changes and document hiding. Motion defaults ON each page. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
