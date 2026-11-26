# Clear Desk: Help Index — v1.0.0

A real local help index with eight native expandable answers, accent-insensitive AND-word search, topic filters, answer links and matching-answer TXT export.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Search the actual question and answer text, combine it with Setup/Files/Privacy topics, inspect the real match count or reset an empty result. Download all matching answers whether open or closed. Known answer fragments clear filters and open the selected question; unknown/malformed fragments are ignored safely. Native details retain the complete reading experience without JavaScript.

Question, topic and answer data live in the eight details[data-topic] entries in index.html. JavaScript indexes only summary and .answer-copy, excluding permalink text. NFKD normalization removes combining marks and lowercases English; every whitespace-separated word must occur as a literal substring. Search terms are not regular expressions, HTML or AI prompts. No queries, choices or data are uploaded or persisted. TXT contains matching source questions/answers and their fragment IDs, not the raw query. Link IDs, data-topic values and filter button values must stay aligned when customising. The example answers describe this static template; replace them for your own product/policies. Replace hello@example.com before publication. Known fragment links are handled on click even when the hash is already active; modified/new-tab clicks remain native. Visibility is reset before opening, focusing and scrolling the target. Browser history keeps answer navigation.

## Offline and accessibility

System fonts, local scripts/styles and inline brand artwork need no network. Offline/file:// work. Without JavaScript all eight questions remain available as native details, the first open; search/download/reset are hidden. Fragment navigation remains native; JavaScript adds filter-reset/open/focus behaviour. Finite320ms transform/opacity feedback cancels on new query/topic, pause, offscreen and hiding. Motion defaults ON each new page. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
