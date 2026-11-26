# Cinevault Archive: 35mm Short Film & Print Deck — v1.0.0

Darkroom espresso and projector vermilion cinema showcase with an inline SVG twin-spool 35mm projector, live aspect-ratio gate matte toggles (`1.37` / `1.85` / `2.39`), four-reel programme deck, screening table and local JSON cue-sheet export.

## Open and edit

Read **CUSTOMISE.md** first for the edit map, ten steps and twelve AI prompts. Unzip everything and open `index.html` beside `assets/`. No build step or external runtime is needed.

- `index.html`: dossier, 35mm projector SVG, reel selector, screening table, notes and print desk.
- `assets/css/style.css`: `:root` palette/font tokens, responsive layout, focus outlines and print styles.
- `assets/js/main.js`: mobile menu, four-reel loader, finite `requestAnimationFrame` spool spin, matte switcher and JSON export.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: buyer guide and commercial licence.

## Features & offline support

Finite spool animation starts enabled by default and pauses via `#motionToggleBtn`. System fonts and inline SVG work offline and via `file://`; without JavaScript, all links, reel table and `mailto:` contact remain usable. Replace fictional titles, dates and `prints@cinevault.example` before launch.
