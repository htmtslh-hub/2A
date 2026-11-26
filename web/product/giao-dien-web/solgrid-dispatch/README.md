# Solgrid Dispatch: Microgrid Solar & Storage Planner — v1.0.0

A warm charcoal basalt, solar copper and patinated verdigris microgrid planner featuring an animated solar PV array, hybrid inverter and 6-cell lithium storage SVG schematic, live 4-window dispatch table and local JSON schedule export.

## Open and edit

Read **CUSTOMISE.md** first for the literal edit map, ten steps and twelve complete AI prompts. Extract the entire ZIP and open `index.html` while keeping `assets/` beside it. No build step or external runtime is required.

- `index.html`: command banner, SVG solar-inverter-battery schematic, four-window dispatch table and assumption disclosures.
- `assets/css/style.css`: `:root` charcoal/copper/verdigris tokens, responsive grid, scrollable table wrapper and focus outlines.
- `assets/js/main.js`: mobile menu, finite `requestAnimationFrame` busbar flow pulses, four grid scenarios, array/reserve steppers and JSON export.
- `CUSTOMISE.md`, `README.md`, `LICENCE.txt`: customer guide and commercial licence.

## Working features

- **Four operating scenarios**: switch `Midday Solar Peak`, `Evening Tariff Surge`, `Cloudy Reserve` and `Night Islanding` while adjusting PV array capacity (`4–24 kW`) and battery reserve floor (`15–60%`).
- **Live SVG & tabular dispatch updates**: cell fill indicators, kW/SoC readouts and the four-window kWh balance table recalculate locally, with one-click JSON export and reset.
- **Session motion control**: finite `requestAnimationFrame` energy pulses start enabled by default and pause cleanly via `#motionToggleBtn`.

## Offline and accessibility

System fonts, local CSS/JS and inline SVG schematics run offline and over `file://`. With JavaScript disabled, navigation links, the schematic diagram, default four-window dispatch table and engineering notes remain readable.

## Verification and demo content

Solgrid Dispatch and `dispatch@solgrid.example` are fictional demo identities. All kW and kWh outputs are illustrative local calculations — not commissioning telemetry or utility advice. Browser QA evidence is kept in `reviews/1.0.0/`.
