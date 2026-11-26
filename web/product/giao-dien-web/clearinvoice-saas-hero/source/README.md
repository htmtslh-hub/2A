# ClearInvoice: Quote Studio — v1.0.0

A working local three-line quote draft editor with exact cent arithmetic, two live total displays and a plain text download.

## Open and edit

Read **CUSTOMISE.md** first for the exact edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html`; keep `assets/` beside it. No build step is required.

- `index.html`: readable page content, metadata and section links.
- `assets/css/style.css`: tokens, typography, responsive layout and states.
- `assets/js/main.js`: interactions and demo data.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer documentation.

## Working features

Edit a client name, three descriptions, whole quantities and two-decimal unit prices. Receipt and editor totals update together. Choose USD, EUR or GBP labels without conversion; reset the example or download the current valid draft. Invalid inputs clear stale totals and disable download.

cents() accepts a decimal point and at most two decimal places, at most five integer digits. Quantities are whole0–1000. Prices are0–99999.99. Each multiplication and the total use integer cents within exact JavaScript integer range. There is no tax, discount, exchange-rate, accounting, PDF, payment or email service. Changing currency only relabels the same numeric amounts. Drafts live in page memory and are lost on refresh; save the text file yourself. Fieldwork Studio and the sample amounts are fictional. Replace hello@example.com before publishing.

## Offline and accessibility

The default sample receipt, breakdown, page sections and navigation work offline and via file:// with system fonts. Without JavaScript input fields are visibly disabled, actions hidden, and the sample total remains readable. A finite320ms RAF animates the receipt total, cancelled by new edits, pause, offscreen changes or document hiding. Motion starts ON every new page. Motion starts enabled on each new page. The switch pauses this session; keyboard focus and controls remain available.

## Verification and demo content

Development evidence is stored separately in `reviews/1.0.0/`. State browser compatibility using those actual recorded checks. The example brand and artwork are fictional demo content. Replace the identity and verify your own claims before publication. No backend, email delivery, payment or reservation service is included. The template’s code licence does not grant additional ownership of reference media.
