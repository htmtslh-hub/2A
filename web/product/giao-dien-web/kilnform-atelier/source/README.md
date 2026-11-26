# Kilnform Atelier: Architectural Ceramics & Glaze Bench — v1.0.0

A warm sandstone parchment and kiln terracotta showcase for architectural ceramic vessels, featuring an interactive four-vessel × four-glaze × three-scale SVG workbench and local TXT/SVG specimen export.

## Open and edit

Read **CUSTOMISE.md** first for the literal edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html` while keeping `assets/` beside it. No build tool or external runtime is required.

- `index.html`: editorial masthead, interactive SVG ceramic specimen chamber, firing stages and studio desk link.
- `assets/css/style.css`: `:root` parchment/terracotta/pine tokens, responsive grids and focus rings.
- `assets/js/main.js`: mobile menu, finite `requestAnimationFrame` vessel transitions, 48 vessel/glaze/scale combinations and local TXT/SVG download.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer guide and commercial licence.

## Working features

- **48 ceramic configurations**: switch four original vector silhouettes (`Amphora Tall`, `Fluted Bowl`, `Tapered Carafe`, `Ash Pitcher`), four mineral glazes (`Oxblood Clay`, `Moss Celadon`, `Ochre Ash`, `Basalt Iron`) and three scale editions (`Studio`, `Table`, `Gallery`).
- **Local specification export**: download a plain-text spec card (`.txt`) or the active vector silhouette (`.svg`) directly from the browser without any server call.
- **Session motion control**: finite `requestAnimationFrame` transitions start enabled by default and pause cleanly via `#motionToggleBtn`.

## Offline and accessibility

System fonts, local assets and inline SVG vessels run offline and over `file://`. With JavaScript disabled, the navigation links, default `Amphora Tall` specimen, measured ledger and studio email remain readable and accessible.

## Verification and demo content

Kilnform Atelier and `kiln@kilnform.example` are fictional demo identities. All clay dimensions, weights and firing figures are illustrative estimates. Replace demo details before publishing. Browser QA evidence is kept in `reviews/1.0.0/`.
