# Harborline 404: Maritime Signal & Route Recovery — v1.0.0

A static maritime 404 recovery page in deep observatory navy and warm amber brass with an original inline SVG lighthouse beacon, azimuth bearing selector and local broken-path matcher.

## Open and edit

Read **CUSTOMISE.md** first for the literal edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html` while keeping `assets/` beside it. No build step or external runtime is required.

- `index.html`: page structure, original brass lighthouse SVG, recovery directory and signal desk contact.
- `assets/css/style.css`: `:root` colour/font tokens, responsive grid and focus states.
- `assets/js/main.js`: mobile menu, finite `requestAnimationFrame` beacon sweep, bearing selector and local path matcher.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer guide and commercial licence.

## Working features

- **Compass bearing selector**: four azimuth bearings (`000°`, `090°`, `180°`, `270°`) smoothly rotate the SVG lighthouse beam and update the status readout.
- **Local broken-path matcher**: checks keywords in any entered URL path locally against `ROUTE_TABLE` in `assets/js/main.js` and offers a direct section link plus a one-click diagnostic note copy. No server request, analytics or form submission is included.
- **Session motion control**: finite `requestAnimationFrame` beam motion starts enabled by default and can be paused or resumed with `#motionToggleBtn`.

## Offline and accessibility

System fonts, local styles/scripts and inline vector art work offline and over `file://`. With JavaScript turned off, the navigation links, beacon illustration, four active chart cards and signal desk `mailto:` link remain readable and usable.

## Verification and demo content

Harborline and `signals@harborline.example` are fictional demo identities. Replace all demo destinations and contact details before publishing. Automated browser verification evidence is stored in `reviews/1.0.0/`.
