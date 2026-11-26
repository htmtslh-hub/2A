# Dreamcore: Rooms without an address — v1.0.0

A fictional digital-art exhibition with three original vector rooms and a local SVG postcard composer.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Move directly between the atrium, tide room and far field with Previous/Next, including wrap in either direction. Room index links select a scene and bring it into view. Choose Apricot, Saltwater or Dusk light, add an optional message, and make a self-contained downloadable SVG postcard.

All architecture is original inline SVG. The room list and first scene remain readable without JavaScript. The postcard clones the selected SVG, resolves every palette token into a concrete colour, and adds the message as a safe text node. It never sends data or contacts a server. Demo only: this is an imaginary exhibition with no physical venue, tickets, bookings or email service. System fonts require no downloads. Room names appear in HTML and the rooms array in JavaScript; keep both consistent.

## Offline and accessibility

Offline and file:// operation need only these local files. Without JavaScript the first scene, full room index, visitor notes and navigation stay available; scene switching and postcard controls are hidden. Motion starts enabled on every page load, uses a finite transform/opacity requestAnimationFrame loop and cancels hidden/offscreen/old transitions. Pause applies only to the current session. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
