LOCAL REVIEW BUILD — REDISTRIBUTION RIGHTS PENDING

This archive is a local technical review candidate. The intended Forge Zone commercial grant in LICENCE.txt remains pending confirmation of rights to reference-derived code, images and videos. It does not certify ownership or grant rights that have not been documented. Do not sell or redistribute this archive until those rights are confirmed. Existing third-party licences continue to apply to their respective components.

# Equilibrium — Daily Rhythm — v1.0.1

A static wellness companion demo with a local atmospheric video, a bounded breathing timer and an illustrative daily routine planner.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `assets/img/` and optional `assets/media/`: local reference visuals.
- `assets/vendor/`: retained third-party notices.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Choose a breathing cadence and run, pause or reset a sixty-second session. Select daily activities to see actual selection coverage and planned minutes. Explore desktop/mobile navigation and a local form-validation preview.

CADENCES in assets/js/main.js defines phase durations; HABITS defines the sample activity names, times, minutes and initial selection. Coverage is the selected activity count divided by four; planned minutes are summed from the sample data. These are interface examples, not measurements of health, recovery or sleep. The form validates locally and explicitly reports that no email was sent or account created.

## Offline and accessibility

The hero clip and poster are bundled in assets/media and assets/img. With JavaScript disabled the poster, static breathing illustration, example routine list, section navigation and text remain available. Google Fonts are optional. Video and the timer stop while their sections are offscreen or the tab is hidden. Each timer session is bounded to sixty seconds. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.1/`. State browser compatibility using those actual recorded checks. All example brands, product claims, prices, statistics and locations are fictional and must be replaced or verified before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
