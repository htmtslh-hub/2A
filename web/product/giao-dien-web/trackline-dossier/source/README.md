# Trackline Dossier: Distance Runner Splits & Chronometer — v1.0.0

Stadium concrete off-white and cobalt blue track athlete portfolio featuring an inline SVG 400m oval and split chronometer dial, four race distance profiles (`400m` / `800m` / `1500m` / `5000m`), season competition ledger and local press-card JSON export.

## Open and edit

Read **CUSTOMISE.md** first for the edit map, ten steps and twelve AI prompts. Extract the entire ZIP and open `index.html` beside `assets/`. No build step or external library is needed.

- `index.html`: athlete masthead, inline 400m oval SVG, race profile tabs, competition table, training phases and press desk.
- `assets/css/style.css`: `:root` stadium tokens, responsive breakpoints, focus rings and print styles.
- `assets/js/main.js`: mobile menu, four-event splitter, finite `requestAnimationFrame` oval & dial motion and JSON card download.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: buyer guide and commercial licence.

## Features & offline support

Finite track and chronometer motion starts enabled by default and pauses via `#motionToggleBtn`. System fonts and inline SVG run offline and via `file://`; without JavaScript, navigation, default 1500m marks, competition table and `mailto:` contact stay readable. Replace fictional marks and `press@trackline.example` before launch.
