# Overlap: Team Hours — v1.0.0

A real local three-person same-day availability planner with integer-minute intersection, meeting-fit checks, a full-day timeline and TXT export.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Edit each name and HH:MM availability window, choose a meeting length, inspect the shared interval, duration, first possible meeting and consecutive slot count. The same result is repeated next to the editor controls. Download the current valid plan, including an honest no-overlap result, or reset the example. Invalid inputs clear stale calculation/bar outputs and block download.

Times must already share the same day and time zone. Starts accept00:00–23:59; ends also accept24:00; each end must be later than its start. There is no overnight/date/DST/timezone conversion or calendar connection. The shared interval starts at the latest start and ends at the earliest end. If end<=start its duration is zero. Consecutive slots=floor(sharedMinutes/meetingMinutes), not every sliding start position. Supported meeting lengths15/30/45/60/90/120. All arithmetic uses integer minutes, no dates or floating point time. Bars and textual outputs use the same parsed data. Names use textContent and plain text export. Fictional Ari/Bea/Chen defaults are editable in HTML. No data is uploaded or persisted; download before refresh. Replace hello@example.com before publishing.

## Offline and accessibility

No external script/font/media dependencies. Offline/file:// work. Without JavaScript the default10:00–16:00 sample, person windows, timeline, instructions and navigation remain readable; edits are disabled and download/reset hidden. The timeline has a fixed24-hour axis and scrolls horizontally on narrow screens without page overflow. Finite320ms RAF only animates transform/opacity on the shared bar, cancels on new edits, pause, offscreen and hiding, and defaults ON each new load. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.


### Brand and interval data colors

The ordinary UI uses the cool page palette. The interval-intersection data mark `#shared-bar` retains its original accent color; keep this data paint separate from brand actions and input edges.
