LOCAL REVIEW BUILD — REDISTRIBUTION RIGHTS PENDING

This archive is a local technical review candidate. The intended Forge Zone commercial grant in LICENCE.txt remains pending confirmation of rights to reference-derived code, images and videos. It does not certify ownership or grant rights that have not been documented. Do not sell or redistribute this archive until those rights are confirmed. Existing third-party licences continue to apply to their respective components.

# Behind the Lens — Photography Journal — v1.0.1

A photography-journal template with one featured essay, three video cards, category filtering, a native-link reader and an illustrative optical viewfinder.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `assets/img/` and optional `assets/media/`: local reference visuals.
- `assets/vendor/`: retained third-party notices.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Filter four sample posts across Gear, Lighting, Editing and Business; View all posts restores all four. Native linked cards open a keyboard-accessible essay reader when JavaScript is enabled and scroll to full sample text without it. Four local video loops play only while visible, unpaused and outside the modal. The newsletter form validates locally and explicitly sends nothing.

Static card metadata and fallback essays live in index.html; BLOG_POSTS in assets/js/main.js supplies reader copy. Keep titles/categories/paragraphs aligned in both files when editing; change actual media src/poster paths in HTML. Filtering keeps the same video nodes rather than rebuilding them. The viewfinder uses a stated simplified model: 36×24 mm versus 24×16 mm, crop factor1.5. Equivalent focal length = focal×factor; the approximate matched-framing DOF aperture comparison = aperture×factor, while exposure aperture stays unchanged. Horizontal angle =2×atan(sensorWidth/(2×focal)) in degrees. Default50mm atf1.8 on crop therefore shows75mm equivalent,f2.7 DOF comparison and27.0° horizontal angle. The drawn subject/bokeh are illustrative, not ray tracing, exposure prediction or camera-quality measurement. Canvas RAF runs only for finite2.4-second bokeh bursts and parameter settling, cancelling offscreen/hidden/paused. Original Outfit/Inter/GeistMono roles are retained for editorial display, body and numeric readouts. All author identities and client anecdotes are fictional samples.

## Offline and accessibility

With JavaScript disabled, all four poster cards and full sample essays remain readable through native anchors; the mobile chapter links remain available. The viewfinder shows its locally rendered full-frame50mm,f1.8 still and labelled static values, hiding inactive controls. Filters and the demo form are hidden rather than pretending to run. Local video/poster assets work offline; Google Fonts use the declared system fallbacks when unavailable. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.1/`. State browser compatibility using those actual recorded checks. All example brands, product claims, prices, statistics and locations are fictional and must be replaced or verified before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.


### Newsletter placeholder color

The scoped `#btlSubEmail::placeholder` uses `#4b5f6c` so the input hint stays readable on the updated page background. Edit this rule at the end of `assets/css/style.css`; input behavior, opacity and geometry remain separate.
