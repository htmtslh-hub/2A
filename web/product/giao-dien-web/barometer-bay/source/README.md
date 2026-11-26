# Barometer Bay — Coastal Weather Observatory Template

A pure HTML, CSS and vanilla JavaScript weather dashboard template styled as a daylight maritime synoptic chart. Runs offline and over `file://` with zero external frameworks, APIs or CDN fonts.

## Features
- **Animated Barometric Spline Chart:** Inline SVG pressure & temperature curve with a finite `requestAnimationFrame` probe gliding across 4 coastal stations (`Reykjavik`, `Bergen`, `Halifax`, `Ushuaia`).
- **Live °C / °F Unit Switcher:** Converts every temperature reading across the station cards, hero display, forecast ledger and exported bulletin simultaneously.
- **Motion Default-ON + Pause Control:** Smooth motion runs by default with manual toggle via `#motionToggleBtn`.
- **Local Station Bulletin Export:** Downloads a `.txt` meteorological log directly from the browser.

## Quick Start
1. Extract `barometer-bay.zip`.
2. Open `index.html` in any modern browser.
3. Follow `CUSTOMISE.md` to adapt station names, readings and colour tokens.

## Scope & Demo Notice
All forecasts, barometric readings and `desk@barometerbay.example` are fictional demo values. Not intended for real maritime navigation.
