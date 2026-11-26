# CoderCrest: Local JSON workbench — v1.0.0

A working local JSON syntax checker, formatter and minifier with safe text output and four loadable preservation examples.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Paste JSON, format with two or four spaces, minify, use Ctrl/Cmd+Enter, copy or download .json. Input edits clear the previous output, disable Copy and invalidate downloads. Actual UTF-8 byte counters update from the text. Four clickable cases exercise numeric spelling, duplicate-key order, Unicode and string delimiters/HTML.

JSON.parse checks syntax, then tokenPattern and the lexical formatter change only whitespace. Number literals, key order, duplicate keys and escape spellings are retained; this is not schema, duplicate-key or numeric-range validation. Limits:12,000 UTF-16 input code units,24 nesting levels,200,000 UTF-16 output units. Byte counts use TextEncoder UTF-8. Duplicate keys or large numbers can be interpreted differently by a receiving application. Error messages come from the browser or the explicit limit checks. Output uses textContent, never eval or innerHTML. A .json object URL is generated synchronously on an actual download click, not while idle. The clipboard fallback reports blocked/unavailable access without claiming a copy. Demo only: no account, backend, upload, API, analytics or persistence. Example contact is hello@example.com.

## Offline and accessibility

Without JavaScript the read-only sample, formatted sample, case data, limits and navigation remain readable. Processing controls are hidden and case-load buttons disabled. Local file/offline use only the included files and system fonts. Finite transform/opacity output RAF cancels older work and stops offscreen/hidden. Motion starts ON each fresh page; Pause affects the current session. Initial enhancement slots reserve space before initialization to prevent layout shift. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
