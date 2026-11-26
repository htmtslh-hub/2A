# Kinetix Gantry — Articulated Workcell Robotics Template

A pure HTML, CSS and vanilla JavaScript industrial engineering template featuring a real articulated two-joint SVG robotic arm, live workcell throughput calculator and JSON spec exporter. Works offline and over `file://` with zero dependencies.

## Features
- **Two-Link Kinematic Arm Blueprint:** Inline SVG robotic arm interpolating shoulder (`J1`) and elbow (`J2`) joint angles via finite `requestAnimationFrame` across 4 factory presets.
- **Workcell Throughput Estimator:** Local browser calculator adjusting cycles/hr and live JSON preview based on payload mass and reach envelope (labelled `Demo only`).
- **Motion Default-ON + Pause Control:** Smooth motion runs by default and pauses cleanly via `#motionToggleBtn`.
- **Local Workcell JSON Export:** Downloads configured engineering parameters directly to your device.

## Quick Start
1. Extract `kinetix-gantry.zip`.
2. Open `index.html` in any modern browser.
3. Follow `CUSTOMISE.md` to update arm specs, presets and contact links.

## Scope & Demo Notice
All payloads, cycle rates and `engineering@kinetixgantry.example` are illustrative placeholders. No PLC or factory telemetry integration is included.
