# Meridian — 1.0.1

Read CUSTOMISE.md first for the editing map,10steps and12AI prompts.

A sage viewport footer with a compass SVG, Fraunces/Inter and an engraved viaduct coach video. Includes H.264 video, multiply blending, responsive footer navigation and the current year. Hash links are not connected to full pages.

## Open
Extract the entire ZIP, then open index.html. Keep all relative files beside it. No build or framework is required. Runtime files: `index.html`, `assets/video/viaduct-h264.mp4`.

The bundled H.264/yuv420p video replaces the original HEVC clip with the owner's explicit approval on18Oct2026. Keep assets/video beside the HTML.

## What is included
A static interface and its documented local interactions. Demo anchors/dialogs do not provide enrolment, AI services, billing, booking, forms or payment. External media, fonts, and the FENNEC model/Three.js require a network connection.

## Verification
Windows headless Chromium153 and Firefox155 were used for layout checks; production verification is recorded separately. Safari, physical phones and every accessibility condition have not been certified. Read the product description before choosing this design.

## Editing
Brand, copy and links are in index.html; inline styles/scripts remain inside it except Mostar's styles.css/script.js. Keep all scene layers, breakpoint rules and SVG paths unless intentionally redesigning. Restore a backup if a change breaks the page.

## Terms
See LICENCE.txt. Remote third-party media and proprietary font rights are not granted by the template code licence.


### Current UI palette

The shared `--paper` backing remains unchanged because it participates in the existing multiply effect. Edit ordinary UI colors separately from the paper/material blend.
