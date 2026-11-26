# Oakhaven Dispatch — v1.0.0

Daylight sandstone and forest signal green regional rail staffing showcase featuring an animated four-zone inline SVG corridor map, crew shift estimator table and local `.txt` callout sheet export.

## Open and edit

Read **CUSTOMISE.md** first for the literal edit map, ten steps and twelve AI prompts. Unzip everything and open `index.html` beside `assets/`. No build step or backend is required.

- `index.html`: corridor dispatch map, crew shift estimator, role table, deployment standards and local callout box.
- `assets/css/style.css`: `:root` sandstone/green tokens, responsive breakpoints, focus rings and print styles.
- `assets/js/main.js`: mobile menu, four corridor zones, finite `requestAnimationFrame` dispatch marker, roster calculator and TXT download.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: buyer guide and commercial licence.

## Offline & demo notice

Finite corridor animation starts enabled by default and pauses via `#motionToggleBtn`. Runs offline and over `file://`; without JavaScript, navigation, default shift roster and `mailto:` contact stay usable. Replace all fictional demo zones and tickets before launch.
