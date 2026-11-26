# FlowMate: Local Task Board — v1.0.0

An editable three-stage local task board with real task counts and portable, validated JSON files.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Add, edit, move and remove tasks with native buttons and stage selectors. Removal requires confirmation. Save the current board as JSON. Opening a valid JSON file asks before replacing existing tasks; cancellation preserves the board.

This session starts with three clearly labelled example tasks. Up to 30 tasks are accepted. Titles are required (trimmed, up to 100 UTF-16 characters); optional notes allow 500. No account, storage, automatic save, server or AI exists. Refreshing or closing loses unsaved work. Save a JSON copy first. Imports must be at most 65536 bytes, have exactly version:1 and tasks, and each task must have exactly id,title,notes,status. IDs are unique task- numbers (1–9 digits, nonzero first digit). Stages are todo,doing,done. Unknown fields, malformed JSON and invalid values leave the current board unchanged. Imported text is rendered through textContent, never HTML. New imports supersede pending reads. No task data is uploaded. Replace hello@example.com before publishing.

## Offline and accessibility

System fonts, local files and original vector identity work offline and via file://. Without JavaScript all three example tasks and keeping-work instructions remain readable; editing and file controls are hidden. Motion defaults ON, uses finite 280 ms transform/opacity feedback and cancels on pause, new intent, hiding and offscreen. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
