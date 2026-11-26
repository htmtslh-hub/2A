LOCAL REVIEW BUILD — REDISTRIBUTION RIGHTS PENDING

This archive is a local technical review candidate. The intended Forge Zone commercial grant in LICENCE.txt remains pending confirmation of rights to reference-derived code, images and videos. It does not certify ownership or grant rights that have not been documented. Do not sell or redistribute this archive until those rights are confirmed. Existing third-party licences continue to apply to their respective components.

# NOWHERE — Ring & Receipt Lookbook — v1.0.1

An editorial clothing lookbook with nine local cutout figures in a rotating ring, a grid view and itemised demo receipts.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `assets/img/` and optional `assets/media/`: local reference visuals.
- `assets/vendor/`: retained third-party notices.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Use Next, arrow keys or horizontal drag to choose a look; switch between Ring and Grid; inspect a three-piece receipt, choose sizes and add items to an in-memory demo bag. The Looks drawer links to all nine looks and page chapters.

LOOKS contains nine looks with three priced pieces each; SHEETS contains three local 3×3 garment atlases. Receipts and the custom builder apply a 10% discount to the displayed subtotal. The builder offers four choices for each of its three slots. Bag state lasts only while the page is open; there is no checkout, stock check, shipping, account or order submission. The postcard form validates the email format locally and explicitly reports that nothing was sent or reserved. Ring motion uses finite spring RAF; Grid transitions and focus zoom use WAAPI with a finite transform/opacity RAF fallback.

## Offline and accessibility

Without JavaScript, a local first-look image and the nine-look archive remain readable with native section links; interactive bag, builder and postcard controls are hidden. Local images work offline; Google Fonts fall back to the declared system font stack. Motion starts on regardless of OS preferences and can be paused explicitly in this page. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.1/`. State browser compatibility using those actual recorded checks. All example brands, product claims, prices, statistics and locations are fictional and must be replaced or verified before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.


### Newsletter placeholder contrast

The scoped `#nwhEmail::placeholder` uses `#755166` on the updated light UI surface. Keep its original alpha and input behavior separate from this text RGB rule.
