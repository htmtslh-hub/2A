/**
 * Batch 2026-11-11 Batch 2 (Part 2):
 *   - t328: fashion-lookbook — NOWHERE® — 3D Ring & Receipt Lookbook (Premium)
 *   - t329: balloon-drop — olla — Stack-Smart Kitchenware (Free)
 */

export function buildBatch20261111B2Part2(slug) {
  if (slug === 'fashion-lookbook') return buildFashionLookbookHtml();
  if (slug === 'balloon-drop') return buildBalloonDropHtml();
  return null;
}

function buildFashionLookbookHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-motion="on">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#ececec" />
<title>NOWHERE — Stay out of the loop, pal</title>
<meta name="description" content="Vol. 01. Nine looks for going quiet. Spin the ring, pick a fit, tap a dot to shop the item." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Inter+Tight:ital,wght@0,300;0,400;1,300;1,400&display=swap" rel="stylesheet" />
<style>
  :root {
    --studio: #ececec;
    --studio-deep: #e2e2e2;
    --paper: #ffffff;
    --ink: #000000;
    --muted: #6f6f6f;
    --rule: rgba(0, 0, 0, 0.22);
    --accent: #000000;
    --accent-text: #111111;
    --on-accent: #ffffff;
    --accent-hover: #242424;
    --font-sans: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-display: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
    --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, monospace;
    --ease: cubic-bezier(0.16, 1, 0.3, 1);
    --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
    --morph: cubic-bezier(0.7, 0, 0.15, 1);
    --bar-h: 48px;
    --receipt-w: 336px;
    --receipt-room: 384px;
    --model-h: 520px;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    background: var(--studio);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 16px;
    line-height: 24px;
    font-weight: 400;
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background: var(--ink);
    color: var(--paper);
  }

  button, a {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    padding: 0;
    cursor: pointer;
    text-decoration: none;
  }

  button:active, .nwh-pill:active, .nwh-shop-cta:active {
    transform: scale(0.97);
  }

  button:focus-visible, a:focus-visible, [tabindex]:focus-visible {
    outline: 1px solid var(--ink);
    outline-offset: 3px;
    border-radius: 999px;
  }

  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  .skip-link {
    position: fixed;
    top: -100px;
    left: 24px;
    z-index: 200;
    background: var(--ink);
    color: var(--paper);
    padding: 8px 16px;
    border-radius: 999px;
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.02em;
    transition: transform 0.25s var(--ease);
  }
  .skip-link:focus {
    top: 12px;
  }

  .nwh-sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  .nwh-cap {
    font-size: 12px;
    line-height: 16px;
    font-weight: 400;
    letter-spacing: 0.02em;
    word-spacing: 0.12em;
    text-transform: uppercase;
    font-variant-numeric: tabular-nums;
  }

  .nwh-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 36px;
    padding: 0 16px;
    border: 1px dashed var(--ink);
    border-radius: 999px;
    background: var(--paper);
    color: var(--ink);
    font-size: 12px;
    line-height: 16px;
    letter-spacing: 0.02em;
    word-spacing: 0.12em;
    text-transform: uppercase;
    font-variant-numeric: tabular-nums;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease), border-color 0.3s var(--ease), transform 0.2s var(--ease);
  }
  .nwh-pill:hover,
  .nwh-pill[aria-current="page"],
  .nwh-pill[aria-pressed="true"],
  .nwh-pill.is-solid {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
    border-color: var(--ink);
  }

  /* ---- HEADER / STATUS BAR ---- */
  .nwh-header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: var(--bar-h);
    z-index: 60;
    pointer-events: none;
  }
  .nwh-status {
    height: 100%;
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 0 24px;
    background: rgba(236, 236, 236, 0.84);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    pointer-events: auto;
  }
  .nwh-signal {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    margin-right: 6px;
  }
  .nwh-signal span {
    display: block;
    width: 3px;
    background: rgba(0, 0, 0, 0.22);
    border-radius: 1px;
  }
  .nwh-signal span:nth-child(1) { height: 4px; background: var(--ink); }
  .nwh-signal span:nth-child(2) { height: 6px; }
  .nwh-signal span:nth-child(3) { height: 9px; }
  .nwh-signal span:nth-child(4) { height: 12px; }
  .nwh-status-left {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-right: auto;
  }
  .nwh-brand {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    font-size: 24px;
    line-height: 24px;
    font-weight: 300;
    letter-spacing: -0.05em;
    text-transform: uppercase;
  }
  .nwh-reg {
    font-size: 12px;
    vertical-align: top;
    margin-left: 2px;
    letter-spacing: 0;
    font-style: normal;
  }
  .nwh-battery {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .nwh-bat-box {
    position: relative;
    width: 24px;
    height: 12px;
    border: 1px solid var(--ink);
    border-radius: 3px;
    padding: 1px;
    display: flex;
    align-items: stretch;
  }
  .nwh-bat-box::after {
    content: "";
    position: absolute;
    right: -3px;
    top: 3px;
    width: 2px;
    height: 4px;
    background: var(--ink);
    border-radius: 0 1px 1px 0;
  }
  .nwh-bat-fill {
    width: 14%;
    background: var(--ink);
    border-radius: 1px;
  }
  .nwh-bag-btn {
    min-width: 96px;
    min-height: 32px;
  }
  .nwh-bag-count {
    display: inline-block;
    transition: transform 0.5s var(--spring);
  }
  .nwh-bag-count.is-bumping {
    transform: translateY(-4px) scale(1.14);
  }
  .nwh-motion-btn {
    min-height: 32px;
    padding: 0 12px;
  }

  /* ---- DECK (SECTION 1: 100svh 3D RING & LOOKBOOK) ---- */
  .nwh-deck {
    position: relative;
    width: 100%;
    height: 100svh;
    min-height: 640px;
    overflow: clip;
    background: var(--studio);
    border-bottom: 1px dashed rgba(0, 0, 0, 0.18);
  }

  .nwh-codemark {
    position: absolute;
    left: 24px;
    top: calc(var(--bar-h) + 8px);
    width: 48px;
    height: 48px;
    z-index: 20;
    transition: transform 0.35s var(--ease), opacity 0.35s var(--ease);
  }
  .nwh-codemark:hover {
    transform: scale(1.06);
  }
  .nwh-codemark svg {
    width: 100%;
    height: 100%;
    shape-rendering: crispEdges;
  }

  .nwh-looks-trigger {
    position: absolute;
    left: 24px;
    top: 50%;
    transform: translateY(-50%) rotate(180deg);
    width: 36px;
    min-height: 92px;
    padding: 20px 0;
    writing-mode: vertical-rl;
    z-index: 25;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease), opacity 0.35s var(--ease);
  }
  .nwh-looks-trigger:active {
    transform: translateY(-50%) rotate(180deg) scale(0.97);
  }

  .nwh-view-switch {
    position: absolute;
    right: 24px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 25;
    display: flex;
    flex-direction: column;
    border: 1px dashed var(--ink);
    border-radius: 999px;
    background: var(--paper);
    overflow: hidden;
    transition: opacity 0.35s var(--ease);
  }
  .nwh-view-btn {
    width: 36px;
    padding: 16px 0;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease);
  }
  .nwh-view-btn[aria-pressed="true"] {
    background: var(--ink);
    color: var(--paper);
  }

  /* ---- STAGE & MODELS ---- */
  .nwh-stage {
    position: absolute;
    inset: 0;
    cursor: grab;
    touch-action: pan-y;
    user-select: none;
    overflow: hidden;
  }
  .nwh-stage.is-dragging {
    cursor: grabbing;
  }
  @media (hover: hover) and (pointer: fine) {
    .nwh-stage.has-custom-cursor,
    .nwh-stage.has-custom-cursor .nwh-hit {
      cursor: none;
    }
  }

  .nwh-crowd {
    position: absolute;
    inset: 0;
    transition: opacity 0.35s var(--ease);
  }

  .nwh-model {
    position: absolute;
    left: 0;
    bottom: 0;
    transform-origin: 50% 100%;
    opacity: 0;
  }
  .nwh-stage.is-moving .nwh-model {
    will-change: transform, filter, opacity;
  }
  .nwh-stage.is-morphing .nwh-model {
    transition: transform 1.25s var(--morph), opacity 0.8s var(--ease), filter 0.8s var(--ease);
  }
  .nwh-stage.is-grid .nwh-crowd:hover .nwh-model:not(:hover) {
    opacity: 0.35 !important;
  }

  .nwh-figure {
    position: relative;
    height: var(--model-h);
    aspect-ratio: 4 / 7;
  }
  .nwh-floor-shadow {
    position: absolute;
    left: -12%;
    right: -12%;
    bottom: -3%;
    height: 16%;
    filter: blur(3px);
    pointer-events: none;
    background:
      radial-gradient(ellipse 22% 20% at 50% 82%, rgba(0, 0, 0, 0.42), transparent 72%),
      radial-gradient(ellipse 42% 32% at 50% 80%, rgba(0, 0, 0, 0.16), transparent 74%),
      radial-gradient(ellipse 40% 55% at 34% 46%, rgba(0, 0, 0, 0.07), transparent 72%);
  }
  .nwh-fig-media {
    position: absolute;
    inset: 0;
    background-repeat: no-repeat;
    background-position: 50% 100%;
    background-size: contain;
    pointer-events: none;
  }
  .nwh-hit {
    position: absolute;
    inset: 6% 18% 0;
    border-radius: 24px;
    background: transparent;
  }

  .nwh-grid-captions {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .nwh-grid-cap {
    position: absolute;
    transform: translateX(-50%);
    color: var(--muted);
    opacity: 0;
    white-space: nowrap;
    transition: opacity 0.8s var(--ease), color 0.3s var(--ease);
  }
  .nwh-grid-cap.is-active {
    color: var(--ink);
  }
  .nwh-stage.is-grid .nwh-grid-cap {
    opacity: 1;
  }

  /* Light sweep */
  @keyframes nwhSweep {
    0% { transform: translateX(-130%) skewX(-12deg); opacity: 0; }
    18% { opacity: 1; }
    100% { transform: translateX(330%) skewX(-12deg); opacity: 0; }
  }
  .nwh-sweep {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 42%;
    pointer-events: none;
    mix-blend-mode: soft-light;
    opacity: 0;
    z-index: 12;
    background: linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.28) 42%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0.28) 58%, transparent 100%);
  }
  .nwh-sweep.is-sweeping {
    animation: nwhSweep 1.5s cubic-bezier(0.65, 0, 0.35, 1) forwards;
  }

  /* Follow cursor */
  .nwh-cursor {
    position: absolute;
    left: 0;
    top: 0;
    width: 80px;
    height: 80px;
    margin-left: -40px;
    margin-top: -40px;
    border-radius: 999px;
    border: 1px dashed var(--ink);
    background: rgba(255, 255, 255, 0.62);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
    z-index: 30;
    opacity: 0;
    transform: translate3d(-200px, -200px, 0) scale(0.3);
    transition: opacity 0.45s var(--ease), background-color 0.3s var(--ease), color 0.3s var(--ease), border-color 0.3s var(--ease);
  }
  .nwh-cursor-inner {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.4s var(--ease), opacity 0.25s var(--ease);
  }
  .nwh-cursor.is-on { opacity: 1; }
  .nwh-cursor.is-view {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
  }
  .nwh-cursor.is-dot {
    background: var(--ink);
    border-style: solid;
  }
  .nwh-cursor.is-dot .nwh-cursor-inner { opacity: 0; }
  .nwh-cursor.is-drag {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
  }
  @media (hover: none), (pointer: coarse) {
    .nwh-cursor { display: none; }
  }

  /* ---- DOCK ---- */
  @keyframes nwhSwapIn {
    from { opacity: 0; filter: blur(4px); transform: translateY(16px); }
    to { opacity: 1; filter: blur(0); transform: translateY(0); }
  }
  @keyframes nwhPieceRise {
    from { opacity: 0; filter: blur(8px); transform: translateY(24px); }
    to { opacity: 1; filter: blur(0); transform: translateY(0); }
  }
  .nwh-dock {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 0 32px 32px;
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    z-index: 18;
    pointer-events: none;
    transition: opacity 0.35s var(--ease);
  }
  .nwh-dock > * {
    pointer-events: auto;
  }
  .nwh-dock-left {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .nwh-counter-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .nwh-round-mini {
    width: 24px;
    height: 24px;
    border-radius: 999px;
    border: 1px dashed var(--ink);
    background: var(--paper);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.25s var(--ease), color 0.25s var(--ease);
  }
  .nwh-round-mini:hover {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
  }
  .nwh-look-title {
    font-size: 32px;
    line-height: 32px;
    font-weight: 300;
    letter-spacing: -0.05em;
    text-transform: uppercase;
  }
  .nwh-look-title.is-swapping {
    animation: nwhSwapIn 0.8s var(--ease) both;
  }

  .nwh-dock-pieces {
    position: absolute;
    left: 50%;
    bottom: 32px;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    gap: 8px;
    transition: opacity 0.35s var(--ease);
  }
  .nwh-piece-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 4px 16px 4px 4px;
    border: 1px dashed var(--ink);
    border-radius: 999px;
    background: var(--paper);
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease), border-color 0.3s var(--ease), transform 0.2s var(--ease);
  }
  .nwh-piece-pill.is-rising {
    animation: nwhPieceRise 0.9s var(--ease) both;
  }
  .nwh-piece-pill:hover {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
  }
  .nwh-piece-thumb {
    width: 48px;
    height: 48px;
    border-radius: 999px;
    overflow: hidden;
    background: var(--studio);
    flex-shrink: 0;
  }
  .nwh-piece-thumb-img {
    width: 100%;
    height: 100%;
    background-size: 300% 300%;
    background-repeat: no-repeat;
    transform: scale(1.18);
    transition: transform 1s var(--ease);
  }
  .nwh-piece-pill:hover .nwh-piece-thumb-img {
    transform: scale(1.32);
  }
  .nwh-piece-meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  .nwh-piece-name {
    max-width: 136px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .nwh-piece-price {
    font-size: 12px;
    line-height: 16px;
    font-style: italic;
    color: var(--muted);
    transition: color 0.3s var(--ease);
  }
  .nwh-piece-pill:hover .nwh-piece-price {
    color: rgba(255, 255, 255, 0.78);
  }

  .nwh-dock-right {
    display: flex;
    align-items: center;
    gap: 14px;
    transition: opacity 0.35s var(--ease);
  }
  .nwh-shop-cta {
    width: 64px;
    height: 64px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--paper);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.45s var(--spring);
  }
  .nwh-shop-cta svg {
    width: 24px;
    height: 24px;
    transition: transform 0.45s var(--spring);
  }
  .nwh-shop-cta:hover {
    transform: scale(1.08);
  }
  .nwh-shop-cta:hover svg {
    transform: rotate(90deg);
  }

  .nwh-deck.is-grid-mode .nwh-look-title,
  .nwh-deck.is-grid-mode .nwh-dock-pieces,
  .nwh-deck.is-grid-mode .nwh-dock-right {
    opacity: 0;
    pointer-events: none;
  }
  .nwh-deck.is-focus-open .nwh-crowd,
  .nwh-deck.is-focus-open .nwh-dock,
  .nwh-deck.is-focus-open .nwh-codemark,
  .nwh-deck.is-focus-open .nwh-looks-trigger,
  .nwh-deck.is-focus-open .nwh-view-switch {
    opacity: 0;
    pointer-events: none;
  }

  /* ---- LOOK VIEW ("FOCUS") ---- */
  .nwh-focus {
    position: absolute;
    inset: 0;
    z-index: 40;
    background: rgba(236, 236, 236, 0.96);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.45s var(--ease);
  }
  .nwh-focus.is-open {
    opacity: 1;
    pointer-events: auto;
  }
  .nwh-focus-top {
    position: absolute;
    top: calc(var(--bar-h) + 14px);
    left: 48px;
    right: calc(var(--receipt-room) + 8px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    z-index: 5;
    opacity: 0;
    transform: translateY(-10px);
    transition: opacity 0.8s var(--ease) 0.35s, transform 1s var(--ease) 0.35s;
  }
  .nwh-focus.is-open .nwh-focus-top {
    opacity: 1;
    transform: translateY(0);
  }
  .nwh-focus-heading {
    display: flex;
    align-items: baseline;
    gap: 12px;
    font-size: 40px;
    line-height: 40px;
    font-weight: 300;
    letter-spacing: -0.05em;
    text-transform: uppercase;
  }
  .nwh-focus-heading i {
    font-style: italic;
  }
  .nwh-focus-close {
    width: 48px;
    height: 48px;
    border-radius: 999px;
    border: 1px dashed var(--ink);
    background: var(--paper);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  .nwh-focus-close svg {
    width: 18px;
    height: 18px;
    transition: transform 0.35s var(--ease);
  }
  .nwh-focus-close:hover svg {
    transform: rotate(90deg);
  }

  .nwh-focus-stage {
    position: absolute;
    top: calc(var(--bar-h) + 16px);
    bottom: 64px;
    left: 48px;
    right: calc(var(--receipt-room) + 24px);
    display: flex;
    align-items: flex-end;
    justify-content: center;
    cursor: zoom-out;
  }
  .nwh-focus-fig {
    position: relative;
    aspect-ratio: 4 / 7;
    transform-origin: 0 100%;
    transition: transform 0.95s var(--ease);
    cursor: default;
  }
  .nwh-pins-layer {
    position: absolute;
    inset: 0;
  }
  .nwh-pin {
    position: absolute;
    width: 48px;
    height: 48px;
    margin-left: -24px;
    margin-top: -24px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    z-index: 4;
  }
  .nwh-pin-dot {
    width: 32px;
    height: 32px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--paper);
    border: 1px solid var(--ink);
    display: flex;
    align-items: center;
    justify-content: center;
    transform: scale(0);
    transition: transform 0.45s var(--spring), background-color 0.25s var(--ease), color 0.25s var(--ease);
  }
  .nwh-focus.is-open .nwh-pin-dot {
    transform: scale(1);
  }
  .nwh-pin:hover .nwh-pin-dot,
  .nwh-pin.is-hot .nwh-pin-dot {
    background: var(--paper);
    color: var(--ink);
    transform: scale(1.15);
  }
  .nwh-pin-tip {
    position: absolute;
    left: calc(100% - 4px);
    top: 50%;
    transform: translate(-8px, -50%) scale(0.96);
    padding: 8px 16px;
    border: 1px dashed var(--ink);
    border-radius: 999px;
    background: var(--paper);
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.35s var(--ease), transform 0.6s var(--ease);
  }
  .nwh-pin-tip.is-left {
    left: auto;
    right: calc(100% - 4px);
    transform: translate(8px, -50%) scale(0.96);
  }
  .nwh-pin:hover .nwh-pin-tip,
  .nwh-pin.is-hot .nwh-pin-tip {
    opacity: 1;
    transform: translate(0, -50%) scale(1);
  }
  .nwh-focus-hint {
    position: absolute;
    left: 0;
    right: var(--receipt-room);
    bottom: 16px;
    text-align: center;
    color: var(--muted);
    opacity: 0;
    transition: opacity 0.6s var(--ease) 1.1s;
    pointer-events: none;
  }
  .nwh-focus.is-open .nwh-focus-hint {
    opacity: 1;
  }

  /* ---- RECEIPT (18-STEP THERMAL PRINT) ---- */
  .nwh-receipt {
    position: absolute;
    top: 0;
    right: 24px;
    width: var(--receipt-w);
    max-height: calc(100% - 32px);
    background: var(--paper);
    z-index: 48;
    display: flex;
    flex-direction: column;
    padding-bottom: 18px;
    transform: translateY(-104%);
    transition: transform 1.3s steps(18, end);
    -webkit-mask-image: linear-gradient(#000 calc(100% - 12px), transparent calc(100% - 12px)), conic-gradient(from -45deg at bottom, transparent, #000 1deg 89deg, transparent 90deg);
    -webkit-mask-size: 100% 100%, 16px 100%;
    -webkit-mask-repeat: no-repeat, repeat-x;
    mask-image: linear-gradient(#000 calc(100% - 12px), transparent calc(100% - 12px)), conic-gradient(from -45deg at bottom, transparent, #000 1deg 89deg, transparent 90deg);
    mask-size: 100% 100%, 16px 100%;
    mask-repeat: no-repeat, repeat-x;
  }
  .nwh-receipt.is-open {
    transform: translateY(0);
    transition-delay: 0.3s;
  }
  .nwh-rcp-head {
    text-align: center;
    padding: 32px 0 16px;
    margin: 0 24px;
    border-bottom: 1px dashed var(--ink);
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .nwh-rcp-logo {
    font-size: 40px;
    line-height: 40px;
    font-weight: 300;
    letter-spacing: -0.05em;
    text-transform: uppercase;
  }
  .nwh-rcp-lines {
    overflow-y: auto;
    padding: 0 24px;
    flex: 1 1 auto;
  }
  .nwh-rcp-item {
    position: relative;
    padding: 14px 0;
    border-bottom: 1px dashed rgba(0, 0, 0, 0.35);
  }
  .nwh-rcp-item::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 1px;
    background: var(--ink);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.9s var(--ease);
  }
  .nwh-rcp-item.is-hot::after {
    transform: scaleX(1);
  }
  .nwh-rcp-grid {
    display: grid;
    grid-template-columns: 24px 1fr auto;
    row-gap: 4px;
    align-items: center;
  }
  .nwh-rcp-num {
    grid-row: 1 / span 2;
    align-self: start;
    color: var(--muted);
  }
  .nwh-rcp-price {
    font-style: italic;
    text-align: right;
  }
  .nwh-rcp-kind {
    color: var(--muted);
  }
  .nwh-rcp-chip {
    min-height: 24px;
    padding: 0 10px;
    border: 1px dashed var(--ink);
    border-radius: 999px;
    justify-self: end;
    transition: background-color 0.25s var(--ease), color 0.25s var(--ease);
  }
  .nwh-rcp-chip.is-inbag,
  .nwh-rcp-chip:hover {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
  }
  .nwh-size-picker {
    margin-top: 10px;
    display: none;
    flex-direction: column;
    gap: 8px;
  }
  .nwh-size-picker.is-open {
    display: flex;
  }
  .nwh-size-row {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .nwh-size-chip {
    min-width: 40px;
    min-height: 28px;
    padding: 0 8px;
    border: 1px dashed var(--ink);
    border-radius: 999px;
  }
  .nwh-size-chip[aria-pressed="true"] {
    background: var(--ink);
    color: var(--paper);
    border-style: solid;
  }
  .nwh-size-confirm {
    width: 100%;
    min-height: 32px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--paper);
  }

  .nwh-rcp-bundle {
    padding: 16px 24px 12px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .nwh-rcp-msg {
    color: var(--ink);
    min-height: 16px;
  }
  .nwh-rcp-msg:empty {
    display: none;
  }
  .nwh-rcp-row {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .nwh-rcp-total-row {
    padding-top: 10px;
    border-top: 1px dashed var(--ink);
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .nwh-rcp-total-val {
    font-size: 40px;
    line-height: 40px;
    font-weight: 300;
    letter-spacing: -0.05em;
    font-style: italic;
  }
  .nwh-whole-cta {
    width: 100%;
    min-height: 48px;
    border-radius: 999px;
    background: var(--ink);
    color: var(--paper);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 16px;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease);
  }
  .nwh-whole-cta .nwh-arrow {
    transition: transform 0.3s var(--ease);
  }
  .nwh-whole-cta:hover .nwh-arrow {
    transform: translateX(4px);
  }
  .nwh-whole-cta.is-complete {
    background: var(--paper);
    color: var(--ink);
    box-shadow: inset 0 0 0 1px var(--ink);
  }
  .nwh-rcp-foot {
    padding: 8px 24px 10px;
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .nwh-barcode {
    height: 40px;
    background: repeating-linear-gradient(
      90deg,
      #000 0 2px,
      transparent 2px 4px,
      #000 4px 5px,
      transparent 5px 8px,
      #000 8px 11px,
      transparent 11px 12px,
      #000 12px 13px,
      transparent 13px 17px
    );
  }

  /* ---- LOOKS DRAWER ---- */
  .nwh-drawer {
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: min(560px, 100%);
    background: var(--paper);
    border-right: 1px solid var(--ink);
    padding: 24px 32px 32px;
    z-index: 70;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    transform: translateX(-101%);
    transition: transform 0.85s var(--ease), box-shadow 0.85s var(--ease);
  }
  .nwh-drawer.is-open {
    transform: translateX(0);
    box-shadow: 0 0 0 200vmax rgba(0, 0, 0, 0.14);
  }
  .nwh-drawer-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .nwh-drawer-list {
    list-style: none;
    overflow-y: auto;
    flex: 1 1 auto;
  }
  .nwh-drawer-row {
    width: 100%;
    display: grid;
    grid-template-columns: 32px 1fr auto;
    align-items: baseline;
    padding: 10px 0;
    border-top: 1px dashed rgba(0, 0, 0, 0.35);
    text-align: left;
  }
  .nwh-drawer-list li:last-child .nwh-drawer-row {
    border-bottom: 1px dashed rgba(0, 0, 0, 0.35);
  }
  .nwh-drawer-name {
    font-size: 36px;
    line-height: 38px;
    font-weight: 300;
    letter-spacing: -0.05em;
    text-transform: uppercase;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    transition: transform 0.7s var(--ease);
  }
  .nwh-drawer-row.is-current .nwh-drawer-name,
  .nwh-drawer-row:hover .nwh-drawer-name {
    font-style: italic;
  }
  .nwh-drawer-row:hover .nwh-drawer-name {
    transform: translateX(8px);
  }
  .nwh-drawer-meta {
    font-size: 13px;
    font-style: italic;
    color: var(--muted);
  }
  .nwh-drawer-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 18px;
  }

  /* Toast */
  .nwh-toast {
    position: fixed;
    left: 50%;
    bottom: 24px;
    transform: translate(-50%, 20px);
    background: var(--ink);
    color: var(--paper);
    padding: 12px 20px;
    border-radius: 999px;
    z-index: 90;
    opacity: 0;
    pointer-events: none;
    transition: transform 0.5s var(--spring), opacity 0.3s var(--ease);
  }
  .nwh-toast.is-visible {
    opacity: 1;
    transform: translate(-50%, 0);
  }

  /* ---- EDITORIAL ARCHIVE SECTIONS BELOW DECK ---- */
  .nwh-section {
    max-width: 1320px;
    margin: 0 auto;
    padding: clamp(64px, 8vw, 112px) 24px;
    border-bottom: 1px dashed rgba(0, 0, 0, 0.2);
  }
  .nwh-sec-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 20px;
    margin-bottom: 40px;
  }
  .nwh-sec-title {
    font-size: clamp(32px, 4.4vw, 58px);
    line-height: 0.98;
    font-weight: 300;
    letter-spacing: -0.05em;
    text-transform: uppercase;
  }
  .nwh-sec-title i {
    font-style: italic;
  }
  .nwh-sec-sub {
    max-width: 440px;
    color: var(--muted);
  }

  .nwh-ledger-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }
  .nwh-ledger-card {
    background: var(--paper);
    border: 1px dashed rgba(0, 0, 0, 0.35);
    border-radius: 20px;
    padding: 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    transition: transform 0.35s var(--ease), border-color 0.35s var(--ease);
  }
  .nwh-ledger-card:hover {
    transform: translateY(-4px);
    border-color: var(--ink);
  }
  .nwh-ledger-fig {
    height: 220px;
    background: var(--studio);
    border-radius: 14px;
    background-repeat: no-repeat;
    background-position: 50% 100%;
    background-size: contain;
  }
  .nwh-ledger-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .nwh-ledger-name {
    font-size: 24px;
    line-height: 26px;
    font-weight: 300;
    letter-spacing: -0.04em;
    text-transform: uppercase;
  }

  /* Bundle builder section */
  .nwh-builder {
    display: grid;
    grid-template-columns: 1.25fr 0.75fr;
    gap: 24px;
    background: var(--paper);
    border: 1px dashed var(--ink);
    border-radius: 24px;
    padding: clamp(20px, 3.5vw, 36px);
  }
  .nwh-slot-row {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 12px;
  }
  .nwh-provenance-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
  .nwh-prov-card {
    background: var(--paper);
    border-radius: 20px;
    padding: 24px;
    border: 1px dashed rgba(0, 0, 0, 0.3);
  }
  .nwh-prov-num {
    font-size: 40px;
    line-height: 40px;
    font-weight: 300;
    letter-spacing: -0.05em;
    font-style: italic;
    margin-bottom: 12px;
  }

  .nwh-footer {
    max-width: 1320px;
    margin: 0 auto;
    padding: 40px 24px 56px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
  }

  .nwh-reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
  }
  .nwh-reveal.is-in {
    opacity: 1;
    transform: translateY(0);
  }

  /* Motion off state */
  html[data-motion="off"] *,
  html[data-motion="off"] *::before,
  html[data-motion="off"] *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }

  /* Responsive breakpoints */
  @media (max-width: 1199px) {
    .nwh-look-title {
      font-size: 24px;
      line-height: 24px;
    }
    .nwh-piece-meta {
      display: none;
    }
    .nwh-piece-pill {
      padding: 4px;
    }
    .nwh-ledger-grid,
    .nwh-provenance-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .nwh-builder {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 809px) {
    :root {
      --bar-h: 64px;
    }
    .nwh-status {
      padding: 0 16px;
      gap: 8px;
    }
    .nwh-battery,
    .nwh-low-txt,
    .nwh-codemark,
    .nwh-shop-label,
    .nwh-focus-hint {
      display: none;
    }
    .nwh-bag-btn {
      min-width: auto;
      padding: 0 12px;
    }
    .nwh-deck {
      min-height: 560px;
    }
    .nwh-looks-trigger {
      left: 12px;
    }
    .nwh-view-switch {
      right: 12px;
    }
    .nwh-view-btn {
      width: 32px;
      padding: 12px 0;
    }
    .nwh-dock {
      padding: 0 16px 24px;
    }
    .nwh-look-title {
      font-size: 16px;
      line-height: 16px;
      letter-spacing: -0.02em;
    }
    .nwh-dock-pieces {
      bottom: 96px;
    }
    .nwh-piece-thumb {
      width: 40px;
      height: 40px;
    }
    .nwh-shop-cta {
      width: 56px;
      height: 56px;
    }
    .nwh-focus-top {
      left: 16px;
      right: 16px;
    }
    .nwh-focus-heading {
      font-size: 32px;
      line-height: 32px;
    }
    .nwh-focus-stage {
      top: calc(var(--bar-h) + 48px);
      bottom: calc(46svh + 16px);
      left: 16px;
      right: 16px;
    }
    .nwh-receipt {
      top: auto;
      left: 16px;
      right: 16px;
      bottom: 0;
      width: auto;
      max-height: 46svh;
      transform: translateY(104%);
    }
    .nwh-receipt.is-open {
      transform: translateY(0);
    }
    .nwh-rcp-head,
    .nwh-rcp-foot,
    .nwh-rcp-sub-rows {
      display: none;
    }
    .nwh-rcp-total-val {
      font-size: 32px;
      line-height: 32px;
    }
    .nwh-drawer {
      padding: 16px 16px 24px;
    }
    .nwh-drawer-name {
      font-size: 28px;
      line-height: 30px;
    }
    .nwh-ledger-grid,
    .nwh-provenance-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>

<header class="nwh-header">
  <nav class="nwh-status" aria-label="Lookbook status and bag">
    <div class="nwh-status-left">
      <span id="nwhClock" class="nwh-cap tabular-nums">14:08</span>
      <span class="nwh-cap" style="display:inline-flex;align-items:center;">
        <span class="nwh-signal" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
        <span class="nwh-low-txt">LOW SIGNAL</span>
      </span>
    </div>

    <a href="#deck" class="nwh-brand">NOWHERE<span class="nwh-reg">®</span></a>

    <div class="nwh-battery nwh-cap tabular-nums" aria-label="Battery 12 percent">
      <span class="nwh-bat-box" aria-hidden="true"><span class="nwh-bat-fill"></span></span>
      <span>12%</span>
    </div>

    <button type="button" id="motionToggleBtn" class="nwh-pill nwh-motion-btn" aria-pressed="false" aria-label="Toggle motion">
      MOTION: ON
    </button>

    <button type="button" id="nwhBagBtn" class="nwh-pill nwh-bag-btn" aria-label="Open current look receipt">
      BAG (<span id="nwhBagCount" class="nwh-bag-count tabular-nums">0</span>)
    </button>
  </nav>
</header>

<main id="main">
  <!-- SECTION 1: 100svh 3D RING & RECEIPT LOOKBOOK DECK -->
  <section id="deck" class="nwh-deck" aria-label="NOWHERE Vol. 01 Interactive Lookbook">
    <h1 class="nwh-sr-only">Stay out of the loop, <i>pal.</i></h1>
    <p class="nwh-sr-only">Vol. 01. Nine looks for going quiet. Spin the ring, choose a fit, tap a dot to shop the item.</p>

    <div id="nwhCodemark" class="nwh-codemark" aria-hidden="true"></div>

    <button type="button" id="nwhLooksBtn" class="nwh-pill nwh-looks-trigger" aria-expanded="false" aria-controls="nwhDrawer">
      LOOKS
    </button>

    <div class="nwh-view-switch" role="group" aria-label="Display mode">
      <button type="button" id="nwhRingBtn" class="nwh-view-btn nwh-cap" aria-pressed="true">RING</button>
      <button type="button" id="nwhGridBtn" class="nwh-view-btn nwh-cap" aria-pressed="false">GRID</button>
    </div>

    <div id="nwhStage" class="nwh-stage has-custom-cursor" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Looks — arrow keys turn the ring, Enter opens the look">
      <div id="nwhCrowd" class="nwh-crowd"></div>
      <div id="nwhGridCaps" class="nwh-grid-captions" aria-hidden="true"></div>
      <div id="nwhSweep" class="nwh-sweep" aria-hidden="true"></div>
      <div id="nwhCursor" class="nwh-cursor" aria-hidden="true">
        <span id="nwhCursorLabel" class="nwh-cursor-inner nwh-cap">DRAG</span>
      </div>
      <div id="nwhLive" class="nwh-sr-only" aria-live="polite">Look 1: Somewhere Else</div>
    </div>

    <div class="nwh-dock">
      <div class="nwh-dock-left">
        <div class="nwh-counter-row">
          <span id="nwhCounter" class="nwh-cap tabular-nums">01 / 09</span>
          <button type="button" id="nwhAutoBtn" class="nwh-round-mini" aria-pressed="true" aria-label="Pause or play ring rotation">
            <svg id="nwhAutoIcon" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
              <rect x="2.2" y="2" width="2.4" height="8" fill="currentColor"></rect>
              <rect x="7.4" y="2" width="2.4" height="8" fill="currentColor"></rect>
            </svg>
          </button>
          <button type="button" id="nwhNextBtn" class="nwh-round-mini" data-next-preview aria-label="Next look">
            <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
              <path d="M4 2.2L8.2 6L4 9.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </button>
        </div>
        <div id="nwhLookTitle" class="nwh-look-title">SOMEWHERE ELSE</div>
      </div>

      <div id="nwhDockPieces" class="nwh-dock-pieces"></div>

      <div class="nwh-dock-right">
        <span class="nwh-cap nwh-shop-label">SHOP THIS FIT</span>
        <button type="button" id="nwhShopFitBtn" class="nwh-shop-cta" aria-label="Shop this fit">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
          </svg>
        </button>
      </div>
    </div>

    <!-- FOCUS LOOK VIEW -->
    <div id="nwhFocus" class="nwh-focus" aria-hidden="true">
      <div class="nwh-focus-top">
        <div class="nwh-focus-heading">
          <span id="nwhFocusNum" class="tabular-nums">01.</span>
          <i id="nwhFocusName">Somewhere Else</i>
        </div>
        <button type="button" id="nwhFocusClose" class="nwh-focus-close" aria-label="Close look view">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"></path>
          </svg>
        </button>
      </div>

      <div id="nwhFocusStage" class="nwh-focus-stage"></div>
      <div class="nwh-focus-hint nwh-cap">TAP A DOT TO SHOP THIS ITEM</div>

      <!-- RECEIPT -->
      <aside id="nwhReceipt" class="nwh-receipt" aria-label="Look receipt and sizing" aria-hidden="true">
        <div class="nwh-rcp-head">
          <div class="nwh-rcp-logo">NOWHERE<span class="nwh-reg">®</span></div>
          <div class="nwh-cap">VOL. 01 · TILL 0004 · LISBON</div>
          <div id="nwhRcpLook" class="nwh-cap">LOOK 01 — SOMEWHERE ELSE</div>
        </div>
        <div id="nwhRcpLines" class="nwh-rcp-lines"></div>
        <div class="nwh-rcp-bundle">
          <div id="nwhRcpMsg" class="nwh-rcp-msg nwh-cap"></div>
          <div class="nwh-rcp-sub-rows">
            <div class="nwh-rcp-row nwh-cap">
              <span>SUBTOTAL</span>
              <span id="nwhRcpSub" class="tabular-nums">$142</span>
            </div>
            <div class="nwh-rcp-row nwh-cap" style="margin-top:4px;color:var(--muted);">
              <span>WHOLE FIT −10%</span>
              <span id="nwhRcpDisc" class="tabular-nums">−$14.20</span>
            </div>
          </div>
          <div class="nwh-rcp-total-row">
            <span class="nwh-cap">TOTAL</span>
            <span id="nwhRcpTotal" class="nwh-rcp-total-val tabular-nums">$127.80</span>
          </div>
          <button type="button" id="nwhWholeBtn" class="nwh-whole-cta nwh-cap">
            <span id="nwhWholeLabel">ADD WHOLE FIT TO BAG</span>
            <svg class="nwh-arrow" viewBox="0 0 20 12" width="18" height="11" aria-hidden="true">
              <path d="M1 6h16M12.5 1.5L17.5 6l-5 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </button>
        </div>
        <div class="nwh-rcp-foot">
          <div class="nwh-barcode" aria-hidden="true"></div>
          <div class="nwh-cap">THANKS FOR GOING NOWHERE.</div>
        </div>
      </aside>
    </div>
  </section>

  <!-- SECTION 2: VOL. 01 NINE LOOKS ARCHIVE LEDGER -->
  <section id="archive" class="nwh-section nwh-reveal" aria-labelledby="nwhArchiveHeading">
    <div class="nwh-sec-head">
      <div>
        <div class="nwh-cap" style="margin-bottom:8px;">VOL. 01 · COMPLETE INDEX</div>
        <h2 id="nwhArchiveHeading" class="nwh-sec-title">Nine Fits For <i>Going Quiet</i></h2>
      </div>
      <p class="nwh-sec-sub">Shot from an 8.4-metre overhead rig in our Lisbon studio. Select any look below to jump the 3D carousel ring and open its itemized thermal receipt.</p>
    </div>
    <div id="nwhLedgerGrid" class="nwh-ledger-grid"></div>
  </section>

  <!-- SECTION 3: INTERACTIVE WHOLE-FIT BUNDLE CALCULATOR -->
  <section id="bundle-calc" class="nwh-section nwh-reveal" aria-labelledby="nwhCalcHeading">
    <div class="nwh-sec-head">
      <div>
        <div class="nwh-cap" style="margin-bottom:8px;">TILL 0004 · AUTOMATIC PAIRING</div>
        <h2 id="nwhCalcHeading" class="nwh-sec-title">Custom 3-Piece <i>Fit Estimator</i></h2>
      </div>
      <p class="nwh-sec-sub">Mix any top/outerwear, bottom, and footwear or accessory across Vol. 01 to preview the automatic 10% quiet-uniform reduction.</p>
    </div>
    <div class="nwh-builder">
      <div>
        <div class="nwh-cap">01 · TOP OR OUTERWEAR</div>
        <div id="nwhSlotTop" class="nwh-slot-row"></div>
        <div class="nwh-cap" style="margin-top:20px;">02 · TROUSER OR SHORT</div>
        <div id="nwhSlotBot" class="nwh-slot-row"></div>
        <div class="nwh-cap" style="margin-top:20px;">03 · FOOTWEAR OR ACCESSORY</div>
        <div id="nwhSlotAcc" class="nwh-slot-row"></div>
      </div>
      <div style="border-left:1px dashed rgba(0,0,0,0.28);padding-left:24px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;">
        <div>
          <div class="nwh-cap">CUSTOM RECEIPT PREVIEW</div>
          <div id="nwhCustomSummary" style="margin-top:14px;display:flex;flex-direction:column;gap:8px;"></div>
        </div>
        <div>
          <div class="nwh-rcp-row nwh-cap">
            <span>RAW SUBTOTAL</span>
            <span id="nwhCalcSub" class="tabular-nums">$276</span>
          </div>
          <div class="nwh-rcp-row nwh-cap" style="color:var(--muted);margin-top:4px;">
            <span>3-PIECE PAIRING −10%</span>
            <span id="nwhCalcDisc" class="tabular-nums">−$27.60</span>
          </div>
          <div class="nwh-rcp-total-row" style="margin-top:10px;">
            <span class="nwh-cap">BUNDLE TOTAL</span>
            <span id="nwhCalcTotal" class="nwh-rcp-total-val tabular-nums">$248.40</span>
          </div>
          <button type="button" id="nwhCalcAddBtn" class="nwh-whole-cta nwh-cap" style="margin-top:14px;">
            <span>ADD CUSTOM 3-PIECE TO BAG</span>
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 4: FABRICATION & GARMENT PROVENANCE -->
  <section id="places" class="nwh-section nwh-reveal" aria-labelledby="nwhProvHeading">
    <div class="nwh-sec-head">
      <div>
        <div class="nwh-cap" style="margin-bottom:8px;">MATERIAL PROVENANCE · PORTUGAL &amp; ITALY</div>
        <h2 id="nwhProvHeading" class="nwh-sec-title">Built Without <i>Broadcast</i></h2>
      </div>
      <p class="nwh-sec-sub">Zero external chest logos, unbleached internal care labels, and small-lot dye baths milled within 340 km of our Lisbon cutting room.</p>
    </div>
    <div class="nwh-provenance-grid">
      <article class="nwh-prov-card">
        <div class="nwh-prov-num tabular-nums">430 gsm</div>
        <h3 class="nwh-cap" style="margin-bottom:8px;">14-WALE CORDUROY &amp; FLEECE</h3>
        <p style="color:var(--muted);">Pigment-washed in Guimarães for chalky dry handfeel on the Corduroy Trucker, Corduroy Blazer, and Faded Black Hoodie.</p>
      </article>
      <article class="nwh-prov-card">
        <div class="nwh-prov-num tabular-nums">0.0%</div>
        <h3 class="nwh-cap" style="margin-bottom:8px;">EXTERNAL LOGO NOISE</h3>
        <p style="color:var(--muted);">Every Vol. 01 garment carries its edition stamp strictly inside the left pocket bag with woven cotton size tabs.</p>
      </article>
      <article class="nwh-prov-card">
        <div class="nwh-prov-num tabular-nums">48 hrs</div>
        <h3 class="nwh-cap" style="margin-bottom:8px;">TILL 0004 DISPATCH</h3>
        <p style="color:var(--muted);">Packed in recycled grey kraft sleeves with your printed thermal manifest from Rua do Poço dos Negros, Lisbon.</p>
      </article>
    </div>
  </section>

  <!-- SECTION 5: LETTERS & POSTCARDS -->
  <section id="letters" class="nwh-section nwh-reveal" aria-labelledby="nwhLettersHeading">
    <div class="nwh-sec-head">
      <div>
        <div class="nwh-cap" style="margin-bottom:8px;">POSTCARDS · TWICE A YEAR</div>
        <h2 id="nwhLettersHeading" class="nwh-sec-title">Paper Mail, <i>No Push Alerts</i></h2>
      </div>
      <p class="nwh-sec-sub">Leave an address or quiet inbox for Vol. 02 looksheets. Two dispatches a year, never automated drip mail.</p>
    </div>
    <form id="nwhPostcardForm" style="display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
      <label for="nwhEmail" class="nwh-sr-only">Email for Vol. 02 postcard</label>
      <input id="nwhEmail" type="email" required placeholder="NAME@DOMAIN.COM" class="nwh-cap" style="min-height:44px;padding:0 18px;border:1px dashed var(--ink);border-radius:999px;background:var(--paper);min-width:260px;flex:1;max-width:420px;" />
      <button type="submit" class="nwh-pill is-solid" style="min-height:44px;padding:0 24px;">REQUEST VOL. 02 POSTCARD</button>
    </form>
  </section>
</main>

<!-- LEFT LOOKS DRAWER -->
<aside id="nwhDrawer" class="nwh-drawer" aria-hidden="true" aria-label="Looks index drawer">
  <div>
    <div class="nwh-drawer-top">
      <span class="nwh-cap">LOOKS · VOL. 01</span>
      <button type="button" id="nwhDrawerClose" class="nwh-pill">CLOSE</button>
    </div>
    <ol id="nwhDrawerList" class="nwh-drawer-list"></ol>
  </div>
  <nav class="nwh-drawer-nav" aria-label="Editorial chapters">
    <a href="#deck" class="nwh-pill" aria-current="page">Vol. 01</a>
    <a href="#places" class="nwh-pill">Places</a>
    <a href="#letters" class="nwh-pill">Letters</a>
    <a href="#archive" class="nwh-pill">Postcards</a>
  </nav>
</aside>

<div id="nwhToast" class="nwh-toast nwh-cap" role="status" aria-live="polite">ITEM ADDED TO YOUR BAG.</div>

<footer class="nwh-footer nwh-cap">
  <span>NOWHERE® STUDIO · VOL. 01 · TILL 0004 · LISBON</span>
  <span>NINE LOOKS FOR GOING QUIET · ALL RIGHTS RESERVED</span>
</footer>

<script>
(() => {
  const SHEETS = [
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190756_3f427fdd-ba34-433e-bc55-eb9b03d2e1c6.png&w=600&q=85",
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190758_785127d3-ef7d-4831-976b-14540a7188aa.png&w=600&q=85",
    "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190800_4db1daba-ebb1-436f-857a-91dfab40f4b7.png&w=600&q=85"
  ];

  const LOOKS = [
    {
      name: "Somewhere Else",
      foot: 0.0501,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190717_6580d844-f3b0-4240-8b4a-239355685fc9.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190717_6580d844-f3b0-4240-8b4a-239355685fc9.png&w=571&q=85",
      pins: [[52, 44], [80, 40], [44, 57]],
      coat: "#d7d2c8",
      trouser: "#2b303a",
      pieces: [
        { name: "Ribbed Tank Top", kind: "Top", price: 36, sizes: ["S", "M", "L", "XL"] },
        { name: "Striped Open Shirt", kind: "Top", price: 74, sizes: ["S", "M", "L", "XL"] },
        { name: "Braided Belt", kind: "Accessory", price: 32, sizes: ["One size"] }
      ]
    },
    {
      name: "Dial-Up",
      foot: 0.0501,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190715_b129d73c-3854-445e-b7c4-0335a044dc2c.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190715_b129d73c-3854-445e-b7c4-0335a044dc2c.png&w=571&q=85",
      pins: [[76, 45], [54, 68], [45, 87]],
      coat: "#6e4f3a",
      trouser: "#c8bfa8",
      pieces: [
        { name: "Corduroy Trucker", kind: "Outerwear", price: 142, sizes: ["S", "M", "L", "XL"] },
        { name: "Pleated Shorts", kind: "Bottom", price: 64, sizes: ["S", "M", "L", "XL"] },
        { name: "Suede Moccasin", kind: "Shoes", price: 118, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Long Walks",
      foot: 0.0656,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190715_04902164-40f3-4b66-928c-8fc7f606b83c.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190715_04902164-40f3-4b66-928c-8fc7f606b83c.png&w=571&q=85",
      pins: [[66, 47], [51, 64], [48, 87]],
      coat: "#2f4638",
      trouser: "#232528",
      pieces: [
        { name: "Polar Fleece Zip", kind: "Top", price: 92, sizes: ["S", "M", "L", "XL"] },
        { name: "Nylon Hike Shorts", kind: "Bottom", price: 58, sizes: ["S", "M", "L", "XL"] },
        { name: "Mesh Trainers", kind: "Shoes", price: 124, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Low Battery",
      foot: 0.0582,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190716_fe797c9a-091f-4ab1-adb4-c81f8f47495c.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190716_fe797c9a-091f-4ab1-adb4-c81f8f47495c.png&w=571&q=85",
      pins: [[76, 47], [43, 70], [54, 88]],
      coat: "#d7b53c",
      trouser: "#4a4b4f",
      pieces: [
        { name: "Yellow Anorak Shell", kind: "Outerwear", price: 128, sizes: ["S", "M", "L", "XL"] },
        { name: "Fleece Joggers", kind: "Bottom", price: 72, sizes: ["S", "M", "L", "XL"] },
        { name: "Chunky Sandals", kind: "Shoes", price: 84, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "No Reply",
      foot: 0.065,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190718_6392c417-6a7c-40e9-b501-c5bc6b752c2c.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190718_6392c417-6a7c-40e9-b501-c5bc6b752c2c.png&w=571&q=85",
      pins: [[72, 41], [51, 68], [45, 89]],
      coat: "#1f2940",
      trouser: "#3c3d42",
      pieces: [
        { name: "Navy Rollneck Knit", kind: "Top", price: 118, sizes: ["S", "M", "L", "XL"] },
        { name: "Wool Trousers", kind: "Bottom", price: 106, sizes: ["S", "M", "L", "XL"] },
        { name: "Leather Mary Janes", kind: "Shoes", price: 134, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Analog",
      foot: 0.047,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190717_e049b67c-231b-49f8-99b9-23fbd678f46e.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190717_e049b67c-231b-49f8-99b9-23fbd678f46e.png&w=571&q=85",
      pins: [[75, 45], [51, 70], [46, 88]],
      coat: "#584437",
      trouser: "#1b1b1d",
      pieces: [
        { name: "Corduroy Blazer", kind: "Outerwear", price: 156, sizes: ["S", "M", "L", "XL"] },
        { name: "Black Slim Jeans", kind: "Bottom", price: 98, sizes: ["S", "M", "L", "XL"] },
        { name: "Desert Boots", kind: "Shoes", price: 146, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Rewind",
      foot: 0.0377,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190754_449c9910-c1c1-4e4a-a5d1-d9fa6feacfef.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190754_449c9910-c1c1-4e4a-a5d1-d9fa6feacfef.png&w=571&q=85",
      pins: [[69, 43], [51, 72], [56, 92]],
      coat: "#2c2c30",
      trouser: "#8c8273",
      pieces: [
        { name: "Faded Black Hoodie", kind: "Top", price: 86, sizes: ["S", "M", "L", "XL"] },
        { name: "Carpenter Trousers", kind: "Bottom", price: 94, sizes: ["S", "M", "L", "XL"] },
        { name: "Retro Court Sneaker", kind: "Shoes", price: 116, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Out Of Office",
      foot: 0.0891,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190716_635cd62a-6803-4784-9567-c6a93d056066.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190716_635cd62a-6803-4784-9567-c6a93d056066.png&w=571&q=85",
      pins: [[65, 47], [43, 68], [60, 86]],
      coat: "#dfd9cc",
      trouser: "#5b6057",
      pieces: [
        { name: "Linen Camp Shirt", kind: "Top", price: 76, sizes: ["S", "M", "L", "XL"] },
        { name: "Pleated Bermuda", kind: "Bottom", price: 68, sizes: ["S", "M", "L", "XL"] },
        { name: "Leather Slides", kind: "Shoes", price: 62, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    },
    {
      name: "Paper Maps",
      foot: 0.0588,
      full: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190718_b1b78d62-6b2f-4762-ab0d-f751efdae1c7.png&w=914&q=85",
      small: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261108_190718_b1b78d62-6b2f-4762-ab0d-f751efdae1c7.png&w=571&q=85",
      pins: [[66, 41], [48, 72], [56, 88]],
      coat: "#354a3e",
      trouser: "#b9ab92",
      pieces: [
        { name: "Rugby Top", kind: "Top", price: 88, sizes: ["S", "M", "L", "XL"] },
        { name: "Tapered Khakis", kind: "Bottom", price: 84, sizes: ["S", "M", "L", "XL"] },
        { name: "Suede Low-Tops", kind: "Shoes", price: 122, sizes: ["40", "41", "42", "43", "44", "45"] }
      ]
    }
  ];

  // Procedural fallback figure SVG so offline / frame 0 renders crisp editorial silhouettes immediately
  function makeFallbackSilhouette(look) {
    const svg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 385" aria-hidden="true"><ellipse cx="110" cy="48" rx="22" ry="25" fill="#2b2623"/><path d="M62 84 C68 72 152 72 158 84 L172 192 L148 196 L142 126 L138 202 L82 202 L78 126 L72 196 L48 192 Z" fill="\${look.coat}"/><path d="M82 198 L138 198 L146 340 L115 340 L110 245 L105 340 L74 340 Z" fill="\${look.trouser}"/><rect x="72" y="340" width="32" height="16" rx="7" fill="#181818"/><rect x="116" y="340" width="32" height="16" rx="7" fill="#181818"/></svg>\`;
    return "url('data:image/svg+xml;utf8," + encodeURIComponent(svg) + "')";
  }

  // Cart state per look & piece
  const cartState = LOOKS.map(l =>
    l.pieces.map(p => ({
      added: false,
      chosenSize: p.sizes.length > 1 ? p.sizes[1] : p.sizes[0],
      sizePicked: p.sizes.length === 1,
      pickerOpen: false
    }))
  );
  let bagCount = 0;

  // Motion control (Owner Rule 05/10/2026: ON by default regardless of OS setting)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "MOTION: OFF" : "MOTION: ON";
    if (motionPaused) {
      stopAutoplay();
      pos = goal;
      vel = 0;
      renderRing();
    } else {
      scheduleFrame();
    }
  });

  // Live clock
  const clockEl = document.getElementById("nwhClock");
  function updateClock() {
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    } catch {
      clockEl.textContent = "14:08";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  // Seeded 25x25 decorative code mark (seed = 7)
  function buildCodeMark() {
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const inFinder = (r, c) => {
      const check = (r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
      return check(0, 0) || check(0, 18) || check(18, 0);
    };
    const finderBit = (r, c, r0, c0) => {
      const lr = r - r0, lc = c - c0;
      if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
      if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
      return false;
    };
    let d = "";
    for (let r = 0; r < 25; r++) {
      for (let c = 0; c < 25; c++) {
        let on = false;
        if (r < 7 && c < 7) on = finderBit(r, c, 0, 0);
        else if (r < 7 && c >= 18) on = finderBit(r, c, 0, 18);
        else if (r >= 18 && c < 7) on = finderBit(r, c, 18, 0);
        else if (!inFinder(r, c)) on = rand() > 0.52;
        if (on) d += \`M\${c} \${r}h1v1h-1z\`;
      }
    }
    document.getElementById("nwhCodemark").innerHTML = \`<svg viewBox="0 0 25 25" aria-hidden="true"><path d="\${d}" fill="#000"/></svg>\`;
  }
  buildCodeMark();

  // DOM refs
  const deck = document.getElementById("deck");
  const stage = document.getElementById("nwhStage");
  const crowd = document.getElementById("nwhCrowd");
  const gridCaps = document.getElementById("nwhGridCaps");
  const sweep = document.getElementById("nwhSweep");
  const cursor = document.getElementById("nwhCursor");
  const cursorLabel = document.getElementById("nwhCursorLabel");
  const live = document.getElementById("nwhLive");
  const counterEl = document.getElementById("nwhCounter");
  const lookTitleEl = document.getElementById("nwhLookTitle");
  const dockPiecesEl = document.getElementById("nwhDockPieces");
  const autoBtn = document.getElementById("nwhAutoBtn");
  const autoIcon = document.getElementById("nwhAutoIcon");
  const ringBtn = document.getElementById("nwhRingBtn");
  const gridBtn = document.getElementById("nwhGridBtn");
  const focusEl = document.getElementById("nwhFocus");
  const focusStage = document.getElementById("nwhFocusStage");
  const focusNum = document.getElementById("nwhFocusNum");
  const focusName = document.getElementById("nwhFocusName");
  const receiptEl = document.getElementById("nwhReceipt");
  const rcpLook = document.getElementById("nwhRcpLook");
  const rcpLines = document.getElementById("nwhRcpLines");
  const rcpMsg = document.getElementById("nwhRcpMsg");
  const rcpSub = document.getElementById("nwhRcpSub");
  const rcpDisc = document.getElementById("nwhRcpDisc");
  const rcpTotal = document.getElementById("nwhRcpTotal");
  const wholeBtn = document.getElementById("nwhWholeBtn");
  const wholeLabel = document.getElementById("nwhWholeLabel");
  const drawerEl = document.getElementById("nwhDrawer");
  const drawerList = document.getElementById("nwhDrawerList");
  const looksBtn = document.getElementById("nwhLooksBtn");
  const bagCountEl = document.getElementById("nwhBagCount");
  const toastEl = document.getElementById("nwhToast");

  // Build 9 models on stage + grid captions + drawer list + archive cards
  const modelEls = [];
  const figMediaEls = [];
  const hitEls = [];
  const gridCapEls = [];

  LOOKS.forEach((look, i) => {
    const fallbackBg = makeFallbackSilhouette(look);
    const m = document.createElement("div");
    m.className = "nwh-model";
    m.dataset.index = String(i);
    m.innerHTML = \`
      <div class="nwh-figure">
        <span class="nwh-floor-shadow"></span>
        <div class="nwh-fig-media" style="transform:translateY(\${(look.foot * 100).toFixed(2)}%);background-image:\${fallbackBg};"></div>
        <button type="button" class="nwh-hit" aria-label="Look 0\${i + 1}: \${look.name}"></button>
      </div>
    \`;
    crowd.appendChild(m);
    modelEls.push(m);
    const mediaEl = m.querySelector(".nwh-fig-media");
    figMediaEls.push(mediaEl);
    const hit = m.querySelector(".nwh-hit");
    hitEls.push(hit);

    // Preload real Higgs WebP cutout cleanly via JS Image
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      look.loadedUrl = img.src;
      mediaEl.style.backgroundImage = \`url("\${img.src}")\`;
      const ledgerFig = document.querySelector(\`[data-ledger-fig="\${i}"]\`);
      if (ledgerFig) ledgerFig.style.backgroundImage = \`url("\${img.src}")\`;
    };
    img.src = window.innerWidth < 810 ? look.small : look.full;

    const gc = document.createElement("div");
    gc.className = "nwh-grid-cap nwh-cap tabular-nums";
    gc.textContent = \`0\${i + 1}  \${look.name.toUpperCase()}\`;
    gridCaps.appendChild(gc);
    gridCapEls.push(gc);

    hit.addEventListener("click", () => {
      if (performance.now() - lastDragEnd < 60) return;
      stopAutoplay();
      if (mode === "grid") {
        setMode("ring", true);
        goal = i;
        pos = i;
        vel = 0;
        setActiveLook(i, false);
        renderRing();
        openFocus();
        return;
      }
      const diff = shortestIndexDelta(activeIdx, i);
      if (diff === 0) {
        openFocus();
      } else {
        goal = Math.round(goal) + diff;
        setActiveLook(mod9(Math.round(goal)), true);
        scheduleFrame();
      }
    });
  });

  function formatMoney(n) {
    return Number.isInteger(n) ? \`$\${n}\` : \`$\${n.toFixed(2)}\`;
  }
  function mod9(n) {
    return ((n % 9) + 9) % 9;
  }
  function shortestIndexDelta(from, to) {
    let d = mod9(to - from);
    if (d > 4) d -= 9;
    return d;
  }

  // Build Drawer & Archive Ledger
  function buildDrawerAndLedger() {
    drawerList.innerHTML = "";
    const ledgerGrid = document.getElementById("nwhLedgerGrid");
    ledgerGrid.innerHTML = "";

    LOOKS.forEach((look, i) => {
      const total = look.pieces.reduce((s, p) => s + p.price, 0);
      const li = document.createElement("li");
      li.innerHTML = \`
        <button type="button" class="nwh-drawer-row \${i === 0 ? "is-current" : ""}" data-drawer-idx="\${i}">
          <span class="nwh-cap tabular-nums">0\${i + 1}</span>
          <span class="nwh-drawer-name">\${look.name}</span>
          <span class="nwh-drawer-meta">3 pieces · \${formatMoney(total)}</span>
        </button>
      \`;
      li.querySelector("button").addEventListener("click", () => {
        stopAutoplay();
        closeDrawer();
        if (mode === "grid") setMode("ring");
        const diff = shortestIndexDelta(mod9(Math.round(goal)), i);
        goal = Math.round(goal) + diff;
        setActiveLook(i, true);
        scheduleFrame();
      });
      drawerList.appendChild(li);

      const card = document.createElement("article");
      card.className = "nwh-ledger-card";
      const bg = look.loadedUrl ? \`url("\${look.loadedUrl}")\` : makeFallbackSilhouette(look);
      card.innerHTML = \`
        <div class="nwh-ledger-fig" data-ledger-fig="\${i}" style="background-image:\${bg};"></div>
        <div class="nwh-ledger-top">
          <span class="nwh-cap tabular-nums">LOOK 0\${i + 1}</span>
          <span class="nwh-cap tabular-nums" style="color:var(--muted);">FIT \${formatMoney(Math.round(total * 90) / 100)}</span>
        </div>
        <h3 class="nwh-ledger-name">\${look.name}</h3>
        <div class="nwh-cap" style="color:var(--muted);">\${look.pieces.map(p => p.name).join(" · ")}</div>
        <button type="button" class="nwh-pill" data-jump-look="\${i}">INSPECT IN 3D RING</button>
      \`;
      card.querySelector("[data-jump-look]").addEventListener("click", () => {
        deck.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth" });
        stopAutoplay();
        if (mode === "grid") setMode("ring");
        const diff = shortestIndexDelta(mod9(Math.round(goal)), i);
        goal = Math.round(goal) + diff;
        setActiveLook(i, true);
        scheduleFrame();
      });
      ledgerGrid.appendChild(card);
    });
  }
  buildDrawerAndLedger();

  // Ring physics & state
  let W = window.innerWidth;
  let H = window.innerHeight;
  let isMobile = W < 810;
  let modelH = 500;
  let frontScale = 1.165;
  let dragPx = 360;
  let mode = "ring";
  let focusOpen = false;
  let drawerOpen = false;
  let receiptHover = false;
  let stageVisible = true;

  let pos = -1.15;
  let goal = 0;
  let vel = 0;
  let activeIdx = 0;
  let rafId = 0;
  let lastFrameTime = 0;

  function measureStage() {
    const rect = stage.getBoundingClientRect();
    W = rect.width || window.innerWidth;
    H = rect.height || window.innerHeight;
    isMobile = window.innerWidth < 810;
    const bottomPad = isMobile ? 168 : 120;
    const topPad = 136;
    modelH = Math.max(200, Math.round((H - bottomPad - 18 - topPad) / 1.12));
    stage.style.setProperty("--model-h", modelH + "px");
    frontScale = isMobile ? 1.12 : 1.165;
    dragPx = Math.max(isMobile ? 90 : 120, W * 0.3);
    if (mode === "grid") renderGrid();
    else renderRing();
  }

  const ro = new ResizeObserver(() => measureStage());
  ro.observe(stage);

  const STEP = (Math.PI * 2) / 9;
  function wrapAngle(a) {
    while (a <= -Math.PI) a += Math.PI * 2;
    while (a > Math.PI) a -= Math.PI * 2;
    return a;
  }

  function renderRing() {
    const bottomPad = isMobile ? 168 : 120;
    const topPad = 136;
    const R = W * (isMobile ? 0.84 : 0.44);
    const P = W * (isMobile ? 1.1 : 0.8);
    const bodyW = modelH * (4 / 7);
    const yNear = H - bottomPad - 40;
    const yFar = topPad + (H - topPad) * 0.06 - 40;

    for (let i = 0; i < 9; i++) {
      const a = wrapAngle((i - pos) * STEP);
      const k = P / (P + R * (1 - Math.cos(a)));
      const dist = Math.abs(a) / STEP;
      const near = Math.max(0, Math.min(1, 1 - dist));
      const scale = k * (1 + (frontScale - 1) * near);
      const x = W / 2 + R * Math.sin(a) * k;
      const y = yFar + (yNear - yFar) * k + (isMobile ? 0 : H * 0.03 * near);
      const blur = dist <= 1 ? 1.8 * dist : Math.min(1.8 + (dist - 1) * 2, 6.5);
      const halfScaledW = (bodyW * scale) / 2;
      const out = x + halfScaledW < -4 || x - halfScaledW > W + 4;
      const op = out ? 0 : 1;

      const el = modelEls[i];
      el.style.transform = \`translate3d(\${x.toFixed(1)}px, \${(y - H).toFixed(1)}px, 0) translateX(-50%) scale(\${scale.toFixed(4)})\`;
      el.style.zIndex = String(Math.round(scale * 1000));
      const opStr = String(op);
      if (el.dataset.op !== opStr) {
        el.dataset.op = opStr;
        el.style.opacity = opStr;
        el.style.visibility = out ? "hidden" : "visible";
        el.style.pointerEvents = op < 0.5 ? "none" : "auto";
      }
      const filterStr = blur < 0.08 ? "none" : \`blur(\${blur.toFixed(2)}px)\`;
      if (el.dataset.flt !== filterStr) {
        el.dataset.flt = filterStr;
        el.style.filter = filterStr;
      }
      hitEls[i].tabIndex = i === activeIdx ? 0 : -1;
    }
  }

  function renderGrid() {
    const top = isMobile ? 72 : 80;
    const rowH = (H - (isMobile ? 104 : 96) - top) / 3;
    const colW = W / 3;
    const scale = Math.min(rowH - 40, colW * (7 / 4) * 0.92) / modelH;

    for (let i = 0; i < 9; i++) {
      const row = Math.floor(i / 3);
      const col = i % 3;
      const x = colW * (col + 0.5);
      const y = top + rowH * (row + 1) - 32;
      const el = modelEls[i];
      el.style.transform = \`translate3d(\${x.toFixed(1)}px, \${(y - H).toFixed(1)}px, 0) translateX(-50%) scale(\${scale.toFixed(4)})\`;
      el.style.opacity = "1";
      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";
      el.style.filter = "none";
      el.style.zIndex = String(10 + row);
      el.dataset.op = "1";
      el.dataset.flt = "none";
      hitEls[i].tabIndex = 0;

      const cap = gridCapEls[i];
      cap.style.left = \`\${x.toFixed(1)}px\`;
      cap.style.top = \`\${(y + 12).toFixed(1)}px\`;
      cap.classList.toggle("is-active", i === activeIdx);
    }
  }

  const STIFFNESS = 95;
  const DAMPING = 2 * Math.sqrt(STIFFNESS);

  function tick(now) {
    rafId = 0;
    if (mode !== "ring") return;
    if (motionPaused) {
      pos = goal;
      vel = 0;
      renderRing();
      stage.classList.remove("is-moving");
      return;
    }
    const dt = Math.min(0.034, lastFrameTime ? (now - lastFrameTime) / 1000 : 0.016);
    lastFrameTime = now;
    const subDt = dt / 3;
    for (let s = 0; s < 3; s++) {
      const acc = -STIFFNESS * (pos - goal) - DAMPING * vel;
      vel += acc * subDt;
      pos += vel * subDt;
    }
    renderRing();
    if (Math.abs(pos - goal) <= 0.0005 && Math.abs(vel) <= 0.0005 && !isDragging) {
      pos = goal;
      vel = 0;
      renderRing();
      stage.classList.remove("is-moving");
      lastFrameTime = 0;
    } else if (stageVisible) {
      stage.classList.add("is-moving");
      rafId = requestAnimationFrame(tick);
    }
  }

  function scheduleFrame() {
    if (!rafId && mode === "ring" && stageVisible) {
      lastFrameTime = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  // Dock piece thumbnails & active look updates
  function renderDockPieces(idx, animate) {
    const look = LOOKS[idx];
    const sheetIdx = Math.floor(idx / 3);
    const row = idx % 3;
    dockPiecesEl.innerHTML = "";
    look.pieces.forEach((p, c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nwh-piece-pill" + (animate && !motionPaused ? " is-rising" : "");
      if (animate && !motionPaused) btn.style.animationDelay = \`\${c * 70}ms\`;
      const bgPos = \`\${c * 50}% \${row * 50}%\`;
      btn.innerHTML = \`
        <span class="nwh-piece-thumb">
          <span class="nwh-piece-thumb-img" style="background-image:url('\${SHEETS[sheetIdx]}');background-position:\${bgPos};"></span>
        </span>
        <span class="nwh-piece-meta">
          <span class="nwh-piece-name nwh-cap">\${p.name}</span>
          <span class="nwh-piece-price">\${formatMoney(p.price)}</span>
        </span>
      \`;
      btn.addEventListener("click", () => {
        stopAutoplay();
        openFocus(c);
      });
      dockPiecesEl.appendChild(btn);
    });
  }

  function triggerSweep() {
    if (motionPaused) return;
    sweep.classList.remove("is-sweeping");
    void sweep.offsetWidth;
    sweep.classList.add("is-sweeping");
  }

  function setActiveLook(idx, animate = true) {
    const changed = idx !== activeIdx;
    activeIdx = idx;
    const look = LOOKS[idx];
    counterEl.textContent = \`0\${idx + 1} / 09\`;
    lookTitleEl.textContent = look.name.toUpperCase();
    if (animate && changed && !motionPaused) {
      lookTitleEl.classList.remove("is-swapping");
      void lookTitleEl.offsetWidth;
      lookTitleEl.classList.add("is-swapping");
      triggerSweep();
    }
    live.textContent = \`Look \${idx + 1}: \${look.name}\`;
    renderDockPieces(idx, animate && changed);
    renderReceipt(idx);
    drawerList.querySelectorAll(".nwh-drawer-row").forEach((b, j) => b.classList.toggle("is-current", j === idx));
    gridCapEls.forEach((c, j) => c.classList.toggle("is-active", j === idx));
    if (focusOpen && changed) closeFocus();
    resetAutoplayTimer();
  }

  // Autoplay
  let autoplayOn = true;
  let autoTimer = 0;
  function updateAutoUi() {
    autoBtn.setAttribute("aria-pressed", String(autoplayOn));
    autoIcon.innerHTML = autoplayOn
      ? '<rect x="2.2" y="2" width="2.4" height="8" fill="currentColor"></rect><rect x="7.4" y="2" width="2.4" height="8" fill="currentColor"></rect>'
      : '<path d="M3 2l7 4-7 4z" fill="currentColor"></path>';
  }
  function resetAutoplayTimer() {
    clearTimeout(autoTimer);
    if (!autoplayOn || motionPaused) return;
    autoTimer = setTimeout(() => {
      if (!document.hidden && stageVisible && !isDragging && !receiptHover && !focusOpen && mode === "ring" && !drawerOpen) {
        goal = Math.round(goal) + 1;
        setActiveLook(mod9(Math.round(goal)), true);
        scheduleFrame();
      }
      resetAutoplayTimer();
    }, 5000);
  }
  function stopAutoplay() {
    autoplayOn = false;
    clearTimeout(autoTimer);
    updateAutoUi();
  }
  autoBtn.addEventListener("click", () => {
    autoplayOn = !autoplayOn;
    updateAutoUi();
    if (autoplayOn) resetAutoplayTimer();
    else clearTimeout(autoTimer);
  });
  document.getElementById("nwhNextBtn").addEventListener("click", () => {
    stopAutoplay();
    if (mode === "grid") setMode("ring");
    goal = Math.round(goal) + 1;
    setActiveLook(mod9(Math.round(goal)), true);
    scheduleFrame();
  });

  // Mode switch (Ring <-> Grid)
  let morphTimer = 0;
  function setMode(nextMode, instant = false) {
    if (mode === nextMode) return;
    mode = nextMode;
    const toGrid = mode === "grid";
    ringBtn.setAttribute("aria-pressed", String(!toGrid));
    gridBtn.setAttribute("aria-pressed", String(toGrid));
    deck.classList.toggle("is-grid-mode", toGrid);
    stage.classList.toggle("is-grid", toGrid);
    stage.setAttribute("aria-roledescription", toGrid ? "grid of looks" : "carousel");

    clearTimeout(morphTimer);
    if (!instant && !motionPaused) {
      stage.classList.add("is-morphing");
      for (let i = 0; i < 9; i++) {
        const a = wrapAngle((i - pos) * STEP);
        const delay = Math.round((Math.abs(a) / Math.PI) * 4) * (toGrid ? 0.14 : 0.1);
        modelEls[i].style.transitionDelay = \`\${delay.toFixed(2)}s\`;
      }
      morphTimer = setTimeout(() => {
        stage.classList.remove("is-morphing");
        modelEls.forEach(el => { el.style.transitionDelay = "0s"; });
      }, 1700);
    }
    if (toGrid) {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      renderGrid();
    } else {
      pos = activeIdx;
      goal = activeIdx;
      vel = 0;
      renderRing();
    }
  }
  ringBtn.addEventListener("click", () => { stopAutoplay(); setMode("ring"); });
  gridBtn.addEventListener("click", () => { stopAutoplay(); setMode("grid"); });

  // Pointer dragging on stage
  let isDragging = false;
  let ptrDown = false;
  let ptrId = -1;
  let startX = 0, startY = 0, startGoal = 0;
  let trail = [];
  let lastDragEnd = 0;

  stage.addEventListener("pointerdown", e => {
    if (mode !== "ring" || focusOpen || (e.pointerType === "mouse" && e.button !== 0)) return;
    ptrDown = true;
    isDragging = false;
    ptrId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    startGoal = goal;
    trail = [{ x: e.clientX, t: performance.now() }];
  });

  stage.addEventListener("pointermove", e => {
    updateCursorPointer(e);
    if (!ptrDown || e.pointerId !== ptrId) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!isDragging) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        ptrDown = false;
        return;
      }
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        isDragging = true;
        try { stage.setPointerCapture(ptrId); } catch {}
        stage.classList.add("is-dragging");
        stopAutoplay();
      } else {
        return;
      }
    }
    goal = startGoal - dx / dragPx;
    const nextIdx = mod9(Math.round(goal));
    if (nextIdx !== activeIdx) setActiveLook(nextIdx, true);
    trail.push({ x: e.clientX, t: performance.now() });
    if (trail.length > 6) trail.shift();
    scheduleFrame();
  });

  function finishDrag(e) {
    if (!ptrDown || e.pointerId !== ptrId) return;
    ptrDown = false;
    if (!isDragging) return;
    isDragging = false;
    stage.classList.remove("is-dragging");
    lastDragEnd = performance.now();
    const first = trail[0];
    const last = trail[trail.length - 1];
    const dt = Math.max(1, last.t - first.t);
    const v = (last.x - first.x) / dt;
    const dx = last.x - startX;
    const base = Math.round(startGoal);
    let target = base;
    if (isMobile) {
      if (Math.abs(dx) > 30 || Math.abs(v) > 0.3) {
        target = base + ((dx < 0 || v < -0.3) ? 1 : -1);
      }
    } else {
      target = Math.round(goal - (v * 160) / dragPx);
      if (target === base && Math.abs(v) > 0.3) target = base + (v < 0 ? 1 : -1);
      target = Math.max(base - 2, Math.min(base + 2, target));
    }
    goal = target;
    setActiveLook(mod9(target), true);
    scheduleFrame();
  }
  stage.addEventListener("pointerup", finishDrag);
  stage.addEventListener("pointercancel", finishDrag);

  // Horizontal wheel
  let wheelAcc = 0;
  let wheelLocked = false;
  stage.addEventListener("wheel", e => {
    if (mode !== "ring" || focusOpen) return;
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    stopAutoplay();
    if (wheelLocked) return;
    wheelAcc += e.deltaX;
    if (Math.abs(wheelAcc) > 45) {
      goal = Math.round(goal) + (wheelAcc > 0 ? 1 : -1);
      wheelAcc = 0;
      wheelLocked = true;
      setActiveLook(mod9(Math.round(goal)), true);
      scheduleFrame();
      setTimeout(() => { wheelLocked = false; }, 520);
    }
  }, { passive: false });

  // Keyboard navigation
  stage.addEventListener("keydown", e => {
    if (focusOpen) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      stopAutoplay();
      const step = e.key === "ArrowRight" ? 1 : -1;
      if (mode === "grid") {
        const ni = mod9(activeIdx + step);
        goal = ni; pos = ni;
        setActiveLook(ni, false);
        renderGrid();
      } else {
        goal = Math.round(goal) + step;
        setActiveLook(mod9(Math.round(goal)), true);
        scheduleFrame();
      }
    } else if (mode === "grid" && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      const ni = mod9(activeIdx + (e.key === "ArrowDown" ? 3 : -3));
      goal = ni; pos = ni;
      setActiveLook(ni, false);
      renderGrid();
    } else if (e.key === "Enter") {
      e.preventDefault();
      stopAutoplay();
      openFocus();
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (focusOpen) closeFocus();
      else if (drawerOpen) closeDrawer();
    }
  });

  // Follow cursor (fine pointer)
  let curX = -200, curY = -200, goalCurX = -200, goalCurY = -200;
  let curInside = false;
  let curScale = 0.3;
  let curRaf = 0;

  function updateCursorPointer(e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const rect = stage.getBoundingClientRect();
    goalCurX = e.clientX - rect.left;
    goalCurY = e.clientY - rect.top;
    if (!curInside) {
      curInside = true;
      curX = goalCurX;
      curY = goalCurY;
    }
    const hitModel = e.target.closest(".nwh-model");
    cursor.classList.toggle("is-on", !focusOpen);
    cursor.classList.remove("is-view", "is-dot", "is-drag");
    if (isDragging) {
      cursor.classList.add("is-drag");
      cursorLabel.textContent = "DRAG";
      curScale = 0.74;
    } else if (hitModel) {
      const idx = Number(hitModel.dataset.index);
      if (mode === "grid" || idx === activeIdx) {
        cursor.classList.add("is-view");
        cursorLabel.textContent = "VIEW";
        curScale = 1;
      } else {
        cursor.classList.add("is-dot");
        curScale = 0.2;
      }
    } else {
      cursorLabel.textContent = "DRAG";
      curScale = 1;
    }
    if (!curRaf) curRaf = requestAnimationFrame(stepCursor);
  }
  function stepCursor() {
    curRaf = 0;
    if (!curInside) return;
    const factor = motionPaused ? 1 : 0.18;
    curX += (goalCurX - curX) * factor;
    curY += (goalCurY - curY) * factor;
    cursor.style.transform = \`translate3d(\${curX.toFixed(1)}px, \${curY.toFixed(1)}px, 0) scale(\${curScale})\`;
    if (Math.hypot(goalCurX - curX, goalCurY - curY) > 0.4) {
      curRaf = requestAnimationFrame(stepCursor);
    }
  }
  stage.addEventListener("pointerleave", () => {
    curInside = false;
    cursor.classList.remove("is-on");
  });

  // Focus Look View + FLIP zoom + Pins + Receipt
  let activePinEls = [];
  function openFocus(highlightPiece = -1) {
    stopAutoplay();
    focusOpen = true;
    const look = LOOKS[activeIdx];
    focusNum.textContent = \`0\${activeIdx + 1}.\`;
    focusName.textContent = look.name;
    deck.classList.add("is-focus-open");
    focusEl.classList.add("is-open");
    focusEl.setAttribute("aria-hidden", "false");
    receiptEl.classList.add("is-open");
    receiptEl.setAttribute("aria-hidden", "false");
    cursor.classList.remove("is-on");

    focusStage.innerHTML = "";
    const areaRect = focusStage.getBoundingClientRect();
    const h = Math.max(160, Math.min(areaRect.height, areaRect.width / (4 / 7)));
    const fig = document.createElement("div");
    fig.className = "nwh-focus-fig";
    fig.style.height = \`\${h.toFixed(1)}px\`;
    const bg = look.loadedUrl ? \`url("\${look.loadedUrl}")\` : makeFallbackSilhouette(look);
    fig.innerHTML = \`
      <span class="nwh-floor-shadow"></span>
      <div class="nwh-fig-media" style="transform:translateY(\${(look.foot * 100).toFixed(2)}%);background-image:\${bg};"></div>
      <div class="nwh-pins-layer" style="transform:translateY(\${(look.foot * 100).toFixed(2)}%);"></div>
    \`;
    focusStage.appendChild(fig);

    // Build 3 garment pins
    const pinsLayer = fig.querySelector(".nwh-pins-layer");
    activePinEls = [];
    look.pins.forEach(([px, py], pIdx) => {
      const piece = look.pieces[pIdx];
      const pin = document.createElement("button");
      pin.type = "button";
      pin.className = "nwh-pin";
      pin.style.left = px + "%";
      pin.style.top = py + "%";
      const flipLeft = px > 62;
      pin.innerHTML = \`
        <span class="nwh-pin-dot nwh-cap tabular-nums" style="transition-delay:\${(0.45 + pIdx * 0.11).toFixed(2)}s">0\${pIdx + 1}</span>
        <span class="nwh-pin-tip \${flipLeft ? "is-left" : ""}">
          <span class="nwh-cap">\${piece.name}</span>
          <i style="font-size:12px;color:var(--muted);">\${formatMoney(piece.price)}</i>
        </span>
      \`;
      pin.addEventListener("mouseenter", () => setHotPiece(pIdx));
      pin.addEventListener("mouseleave", () => setHotPiece(-1));
      pin.addEventListener("click", ev => {
        ev.stopPropagation();
        setHotPiece(pIdx);
        const lineEl = rcpLines.querySelector(\`[data-rcp-piece="\${pIdx}"]\`);
        if (lineEl) lineEl.scrollIntoView({ behavior: motionPaused ? "auto" : "smooth", block: "nearest" });
      });
      pinsLayer.appendChild(pin);
      activePinEls.push(pin);
    });

    // FLIP from front ring figure
    const ringFig = modelEls[activeIdx].querySelector(".nwh-figure");
    if (ringFig && !motionPaused) {
      const r1 = ringFig.getBoundingClientRect();
      const r2 = fig.getBoundingClientRect();
      if (r2.height > 0) {
        const dx = r1.left - r2.left;
        const dy = r1.bottom - r2.bottom;
        const sc = r1.height / r2.height;
        fig.style.transition = "none";
        fig.style.transform = \`translate(\${dx.toFixed(1)}px, \${dy.toFixed(1)}px) scale(\${sc.toFixed(4)})\`;
        void fig.offsetWidth;
        fig.style.transition = "";
        fig.style.transform = "none";
      }
    }

    renderReceipt(activeIdx);
    if (highlightPiece >= 0) setHotPiece(highlightPiece);
  }

  function closeFocus() {
    if (!focusOpen) return;
    focusOpen = false;
    deck.classList.remove("is-focus-open");
    focusEl.classList.remove("is-open");
    focusEl.setAttribute("aria-hidden", "true");
    receiptEl.classList.remove("is-open");
    receiptEl.setAttribute("aria-hidden", "true");
    setHotPiece(-1);
  }

  focusStage.addEventListener("click", e => {
    if (e.target === focusStage) closeFocus();
  });
  document.getElementById("nwhFocusClose").addEventListener("click", closeFocus);
  document.getElementById("nwhShopFitBtn").addEventListener("click", () => openFocus());
  document.getElementById("nwhBagBtn").addEventListener("click", () => {
    if (focusOpen) closeFocus();
    else openFocus();
  });

  function setHotPiece(pIdx) {
    activePinEls.forEach((p, i) => p.classList.toggle("is-hot", i === pIdx));
    rcpLines.querySelectorAll(".nwh-rcp-item").forEach((el, i) => el.classList.toggle("is-hot", i === pIdx));
  }

  let toastTimer = 0;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2500);
  }

  function bumpBag(delta) {
    bagCount += delta;
    bagCountEl.textContent = String(bagCount);
    bagCountEl.classList.remove("is-bumping");
    void bagCountEl.offsetWidth;
    bagCountEl.classList.add("is-bumping");
    setTimeout(() => bagCountEl.classList.remove("is-bumping"), 520);
  }

  // Receipt renderer & cart actions
  receiptEl.addEventListener("mouseenter", () => { receiptHover = true; });
  receiptEl.addEventListener("mouseleave", () => { receiptHover = false; setHotPiece(-1); });

  function renderReceipt(idx) {
    const look = LOOKS[idx];
    const states = cartState[idx];
    rcpLook.textContent = \`LOOK 0\${idx + 1} — \${look.name.toUpperCase()}\`;
    rcpLines.innerHTML = "";
    rcpMsg.textContent = "";

    const subtotal = look.pieces.reduce((s, p) => s + p.price, 0);
    const discount = Math.round(subtotal * 10) / 100;
    const total = Math.round((subtotal - discount) * 100) / 100;
    rcpSub.textContent = formatMoney(subtotal);
    rcpDisc.textContent = "−" + formatMoney(discount);
    rcpTotal.textContent = formatMoney(total);

    look.pieces.forEach((p, pIdx) => {
      const st = states[pIdx];
      const item = document.createElement("div");
      item.className = "nwh-rcp-item";
      item.dataset.rcpPiece = String(pIdx);
      const chipLabel = st.added ? "IN BAG" : (st.pickerOpen ? "CLOSE" : "ADD");
      item.innerHTML = \`
        <div class="nwh-rcp-grid">
          <span class="nwh-rcp-num nwh-cap tabular-nums">0\${pIdx + 1}</span>
          <span class="nwh-cap">\${p.name}</span>
          <span class="nwh-rcp-price tabular-nums">\${formatMoney(p.price)}</span>
          <span class="nwh-rcp-kind nwh-cap">\${p.kind}\${st.added ? " · " + st.chosenSize : ""}</span>
          <button type="button" class="nwh-rcp-chip nwh-cap \${st.added ? "is-inbag" : ""}">\${chipLabel}</button>
        </div>
        <div class="nwh-size-picker \${st.pickerOpen ? "is-open" : ""}">
          <div class="nwh-size-row">
            \${p.sizes.map(sz => \`<button type="button" class="nwh-size-chip nwh-cap" data-sz="\${sz}" aria-pressed="\${st.chosenSize === sz}">\${sz}</button>\`).join("")}
          </div>
          <button type="button" class="nwh-size-confirm nwh-cap">ADD TO BAG</button>
        </div>
      \`;
      item.addEventListener("mouseenter", () => setHotPiece(pIdx));

      item.querySelector(".nwh-rcp-chip").addEventListener("click", () => {
        stopAutoplay();
        if (st.added) return;
        if (p.sizes.length === 1) {
          st.added = true;
          st.sizePicked = true;
          bumpBag(1);
          showToast("ITEM ADDED TO YOUR BAG.");
          renderReceipt(idx);
          return;
        }
        st.pickerOpen = !st.pickerOpen;
        renderReceipt(idx);
      });

      item.querySelectorAll(".nwh-size-chip").forEach(chip => {
        chip.addEventListener("click", () => {
          st.chosenSize = chip.dataset.sz;
          st.sizePicked = true;
          renderReceipt(idx);
        });
      });

      item.querySelector(".nwh-size-confirm").addEventListener("click", () => {
        st.sizePicked = true;
        st.pickerOpen = false;
        if (!st.added) {
          st.added = true;
          bumpBag(1);
          showToast("ITEM ADDED TO YOUR BAG.");
        }
        renderReceipt(idx);
      });

      rcpLines.appendChild(item);
    });

    const allInBag = states.every(s => s.added);
    wholeBtn.classList.toggle("is-complete", allInBag);
    wholeLabel.textContent = allInBag ? "WHOLE FIT IN YOUR BAG" : "ADD WHOLE FIT TO BAG";
  }

  wholeBtn.addEventListener("click", () => {
    stopAutoplay();
    const look = LOOKS[activeIdx];
    const states = cartState[activeIdx];
    if (states.every(s => s.added)) return;
    let addedNow = 0;
    const missing = [];
    states.forEach((st, i) => {
      if (st.added) return;
      if (st.sizePicked || look.pieces[i].sizes.length === 1) {
        st.added = true;
        st.pickerOpen = false;
        addedNow++;
      } else {
        missing.push({ idx: i, name: look.pieces[i].name });
      }
    });
    if (missing.length > 0) {
      missing.forEach((m, k) => {
        if (!isMobile || k === 0) states[m.idx].pickerOpen = true;
      });
      renderReceipt(activeIdx);
      rcpMsg.textContent = "CHOOSE SIZE FOR: " + missing.map(m => m.name).join(", ");
      if (addedNow > 0) {
        bumpBag(addedNow);
        showToast("ITEM ADDED TO YOUR BAG.");
      }
      return;
    }
    if (addedNow > 0) {
      bumpBag(addedNow);
      showToast(addedNow > 1 ? "FIT ADDED TO YOUR BAG." : "ITEM ADDED TO YOUR BAG.");
    }
    renderReceipt(activeIdx);
  });

  // Left Drawer
  function openDrawer() {
    stopAutoplay();
    drawerOpen = true;
    drawerEl.classList.add("is-open");
    drawerEl.setAttribute("aria-hidden", "false");
    looksBtn.setAttribute("aria-expanded", "true");
    const curRow = drawerList.querySelector(\`[data-drawer-idx="\${activeIdx}"]\`);
    if (curRow) curRow.focus();
  }
  function closeDrawer() {
    drawerOpen = false;
    drawerEl.classList.remove("is-open");
    drawerEl.setAttribute("aria-hidden", "true");
    looksBtn.setAttribute("aria-expanded", "false");
    looksBtn.focus();
  }
  looksBtn.addEventListener("click", () => {
    if (drawerOpen) closeDrawer();
    else openDrawer();
  });
  document.getElementById("nwhDrawerClose").addEventListener("click", closeDrawer);
  drawerEl.querySelectorAll(".nwh-drawer-nav a").forEach(a => {
    a.addEventListener("click", () => { drawerOpen = false; drawerEl.classList.remove("is-open"); drawerEl.setAttribute("aria-hidden", "true"); });
  });

  // Interactive Custom 3-Piece Fit Estimator (Section 3)
  const topsPool = [LOOKS[1].pieces[0], LOOKS[3].pieces[0], LOOKS[5].pieces[0], LOOKS[6].pieces[0]];
  const botsPool = [LOOKS[4].pieces[1], LOOKS[6].pieces[1], LOOKS[7].pieces[1], LOOKS[8].pieces[1]];
  const accPool = [LOOKS[0].pieces[2], LOOKS[1].pieces[2], LOOKS[2].pieces[2], LOOKS[5].pieces[2]];
  let selTop = 0, selBot = 0, selAcc = 1;

  function renderCustomBuilder() {
    const bindSlot = (elId, pool, selected, onPick) => {
      const wrap = document.getElementById(elId);
      wrap.innerHTML = "";
      pool.forEach((p, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "nwh-pill";
        b.setAttribute("aria-pressed", String(idx === selected));
        b.textContent = \`\${p.name} · $\${p.price}\`;
        b.addEventListener("click", () => { onPick(idx); renderCustomBuilder(); });
        wrap.appendChild(b);
      });
    };
    bindSlot("nwhSlotTop", topsPool, selTop, i => { selTop = i; });
    bindSlot("nwhSlotBot", botsPool, selBot, i => { selBot = i; });
    bindSlot("nwhSlotAcc", accPool, selAcc, i => { selAcc = i; });

    const chosen = [topsPool[selTop], botsPool[selBot], accPool[selAcc]];
    const sub = chosen.reduce((s, p) => s + p.price, 0);
    const disc = Math.round(sub * 10) / 100;
    const tot = Math.round((sub - disc) * 100) / 100;
    document.getElementById("nwhCustomSummary").innerHTML = chosen.map((p, i) =>
      \`<div class="nwh-rcp-row nwh-cap"><span>0\${i + 1} · \${p.name}</span><span class="tabular-nums">\${formatMoney(p.price)}</span></div>\`
    ).join("");
    document.getElementById("nwhCalcSub").textContent = formatMoney(sub);
    document.getElementById("nwhCalcDisc").textContent = "−" + formatMoney(disc);
    document.getElementById("nwhCalcTotal").textContent = formatMoney(tot);
  }
  renderCustomBuilder();

  document.getElementById("nwhCalcAddBtn").addEventListener("click", () => {
    bumpBag(3);
    showToast("FIT ADDED TO YOUR BAG.");
  });

  document.getElementById("nwhPostcardForm").addEventListener("submit", e => {
    e.preventDefault();
    document.getElementById("nwhEmail").value = "";
    showToast("VOL. 02 POSTCARD RESERVED.");
  });

  // Viewport visibility observer for stage + below-deck section reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.target === stage) {
        stageVisible = ent.isIntersecting;
        if (stageVisible) scheduleFrame();
      } else if (ent.isIntersecting) {
        ent.target.classList.add("is-in");
      }
    });
  }, { threshold: 0.12 });
  io.observe(stage);
  document.querySelectorAll(".nwh-reveal").forEach(el => io.observe(el));

  // Initial layout & spin-in
  measureStage();
  setActiveLook(0, false);
  scheduleFrame();
  resetAutoplayTimer();
})();
</script>
</body>
</html>`;
}

function buildBalloonDropHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-motion="on">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#e9e7df" />
<title>olla — Stack-smart kitchenware</title>
<meta name="description" content="Say hello to simplicity. olla Stack-smart kitchenware nests cleanly to save up to 50% more cupboard space with EverCoat ceramic non-stick." />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Jost:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    --page: #e9e7df;
    --surface: #ffffff;
    --surface-warm: #f3f1ea;
    --ink: #16193a;
    --navy: #141a4a;
    --muted: #555875;
    --white: #ffffff;
    --card: #f7d23a;
    --royal: #3a49c9;
    --accent: #3a49c9;
    --accent-text: #141a4a;
    --on-accent: #ffffff;
    --gap: 1.19vw;
    --w: 87%;
    --ease: cubic-bezier(0.2, 0.8, 0.2, 1);
    --font-sans: "Jost", "Futura", "Century Gothic", Arial, sans-serif;
    --font-display: "Jost", "Futura", "Century Gothic", Arial, sans-serif;
    --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, monospace;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    background: var(--page);
    color: var(--ink);
    font-family: var(--font-sans);
    overflow-x: clip;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background: var(--navy);
    color: var(--card);
  }

  a, button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    cursor: pointer;
    text-decoration: none;
  }

  button:active, .oll-btn:active, #card a.shop:active {
    transform: scale(0.97);
  }

  a:focus-visible, button:focus-visible, input:focus-visible {
    outline: 2px solid var(--royal);
    outline-offset: 3px;
    border-radius: 8px;
  }

  .tabular-nums {
    font-variant-numeric: tabular-nums;
  }

  .skip-link {
    position: fixed;
    top: -90px;
    left: 20px;
    z-index: 200;
    background: var(--ink);
    color: var(--white);
    padding: 8px 16px;
    border-radius: 30px;
    font-size: 13px;
    font-weight: 500;
    transition: transform 0.25s var(--ease);
  }
  .skip-link:focus {
    top: 14px;
  }

  /* ---- HEADER, NAV (#nav) & MEGA-MENU (#drop) ---- */
  .oll-header {
    position: relative;
    z-index: 50;
  }

  #nav {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    top: 1.9vh;
    width: var(--w);
    height: 5vh;
    min-height: 44px;
    background: var(--white);
    border-radius: 10px;
    display: flex;
    align-items: center;
    padding: 0 3.9vw;
    z-index: 50;
  }

  #nav .logo {
    font-size: clamp(17px, 1.35vw, 24px);
    font-weight: 600;
    letter-spacing: -0.03em;
    color: var(--ink);
  }

  #links {
    position: absolute;
    left: 50%;
    transform: translateX(-52%);
    display: flex;
    align-items: center;
    gap: 2.4vw;
    font-size: clamp(12px, 0.95vw, 16px);
    font-weight: 500;
  }

  #links a {
    position: relative;
    display: flex;
    align-items: center;
    gap: 4px;
    transition: opacity 0.25s var(--ease);
  }

  #links a::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -3px;
    height: 1.5px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.35s var(--ease);
  }

  #links a:hover::after {
    transform: scaleX(1);
  }

  #links a.shop svg {
    width: 9px;
    height: 9px;
    transition: transform 0.3s var(--ease);
  }

  body.menu #links a.shop {
    opacity: 0.55;
  }

  body.menu #links a.shop svg {
    transform: rotate(180deg);
  }

  .oll-nav-actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .oll-motion-pill {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 5px 11px;
    border-radius: 30px;
    background: var(--surface-warm);
    color: var(--ink);
    transition: background-color 0.25s var(--ease), color 0.25s var(--ease);
  }
  .oll-motion-pill:hover {
    background: var(--ink);
    color: var(--white);
  }

  #search {
    width: 18px;
    height: 18px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  #drop {
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    top: calc(1.9vh + 5vh + 0.9vh);
    width: var(--w);
    height: 9.5vh;
    min-height: 74px;
    background: var(--white);
    border-radius: 10px;
    z-index: 49;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6.2vw;
    clip-path: inset(0 0 100% 0 round 10px);
    transition: clip-path 0.45s var(--ease);
  }

  body.menu #drop {
    clip-path: inset(0 0 0 0 round 10px);
  }

  #drop a {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    font-size: clamp(10px, 0.72vw, 13px);
    font-weight: 500;
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity 0.3s ease, transform 0.4s var(--ease), color 0.25s var(--ease);
  }

  body.menu #drop a {
    opacity: 1;
    transform: none;
  }
  body.menu #drop a:nth-child(1) { transition-delay: 0s; }
  body.menu #drop a:nth-child(2) { transition-delay: 0.04s; }
  body.menu #drop a:nth-child(3) { transition-delay: 0.08s; }
  body.menu #drop a:nth-child(4) { transition-delay: 0.12s; }
  body.menu #drop a:nth-child(5) { transition-delay: 0.16s; }

  #drop a svg {
    width: clamp(26px, 2.1vw, 36px);
    height: clamp(26px, 2.1vw, 36px);
    fill: none;
    stroke: var(--ink);
    stroke-width: 1.3;
    stroke-linecap: round;
    stroke-linejoin: round;
    transition: stroke 0.25s var(--ease), transform 0.25s var(--ease);
  }

  #drop a:hover svg {
    stroke: var(--royal);
    transform: translateY(-2px);
  }

  /* ---- HERO ROW (#hero) ---- */
  #hero {
    position: relative;
    width: var(--w);
    margin: 0 auto;
    padding-top: 9.3vh;
    height: 100vh;
    display: flex;
    gap: var(--gap);
  }

  #sky {
    position: relative;
    flex: 0 0 71.1%;
    height: 89.3vh;
    border-radius: 14px;
    overflow: hidden;
    background-color: #0d1650;
    background-image:
      radial-gradient(ellipse 65% 42% at 68% 36%, rgba(164, 142, 210, 0.34), transparent 70%),
      radial-gradient(ellipse 55% 38% at 28% 68%, rgba(122, 118, 192, 0.26), transparent 72%),
      linear-gradient(180deg, #0b1244 0%, #172162 58%, #282c6e 100%);
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
  }

  #sky .tag {
    position: absolute;
    left: 6.45%;
    top: 8.8%;
    color: var(--white);
    font-size: clamp(20px, 2.05vw, 36px);
    font-weight: 500;
    line-height: 1.08;
    letter-spacing: -0.01em;
    z-index: 3;
  }

  #sky .tag sup {
    font-size: 0.42em;
    vertical-align: top;
    position: relative;
    top: 0.2em;
  }

  #sky .word {
    position: absolute;
    left: 6.1%;
    bottom: 5.4%;
    color: var(--white);
    font-size: 27vh;
    font-weight: 500;
    line-height: 0.74;
    letter-spacing: -0.035em;
    z-index: 3;
    pointer-events: none;
  }

  #balloons {
    position: absolute;
    width: 30%;
    aspect-ratio: 1360 / 2048;
    background-position: center;
    background-size: contain;
    background-repeat: no-repeat;
    transform-origin: 49.4% 94.6%;
    z-index: 2;
    will-change: transform;
    pointer-events: none;
  }

  canvas.grill {
    position: absolute;
    left: 0;
    top: 0;
    z-index: 2;
    pointer-events: none;
    will-change: transform;
  }

  #card {
    position: relative;
    flex: 1;
    height: 89.3vh;
    border-radius: 14px;
    overflow: hidden;
    background: var(--card);
    color: var(--navy);
    padding: 2.2vh 1.4vw;
  }

  #card span.new {
    position: relative;
    z-index: 2;
    display: inline-grid;
    place-items: center;
    height: 3vh;
    min-height: 22px;
    padding: 0 1.25vw;
    border-radius: 30px;
    background: var(--white);
    font-size: clamp(9px, 0.66vw, 12px);
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  #card p {
    position: relative;
    z-index: 2;
    margin-top: 2.1vh;
    font-size: clamp(12px, 0.92vw, 16px);
    line-height: 1.55;
    font-weight: 500;
  }

  #card p sup {
    font-size: 0.6em;
    vertical-align: top;
  }

  #pots {
    position: absolute;
    left: 50%;
    top: 52%;
    width: 118%;
    aspect-ratio: 1 / 1;
    transform: translate(-50%, -50%);
    object-fit: cover;
    pointer-events: none;
    -webkit-mask-image: radial-gradient(closest-side, #000 72%, transparent 99%);
    mask-image: radial-gradient(closest-side, #000 72%, transparent 99%);
  }

  #card a.shop {
    position: absolute;
    z-index: 2;
    left: 1.4vw;
    right: 1.4vw;
    bottom: 2.4vh;
    height: 4.3vh;
    min-height: 36px;
    border-radius: 40px;
    background: var(--white);
    color: var(--navy);
    display: grid;
    place-items: center;
    font-size: clamp(11px, 0.84vw, 15px);
    font-weight: 600;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease), transform 0.2s var(--ease);
  }

  #card a.shop:hover {
    background: var(--navy);
    color: var(--white);
  }

  /* ---- KITCHEN PANEL (#kitchen) ---- */
  #kitchen {
    position: relative;
    width: var(--w);
    height: 89.3vh;
    margin: var(--gap) auto 0;
    border-radius: 14px;
    overflow: hidden;
    background-color: #efe9de;
    background-image:
      linear-gradient(180deg, #ece6da 0%, #e4dccd 58%, #cfc3ae 59%, #d8cebc 100%);
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
  }

  #ktext {
    position: absolute;
    left: 50%;
    top: 13%;
    transform: translate(-50%, -50%);
    text-align: center;
    color: #1b1b1b;
    z-index: 4;
    white-space: nowrap;
  }

  #ktext h2 {
    font-size: var(--kh, 24px);
    font-weight: 600;
    letter-spacing: -0.01em;
    line-height: 1.2;
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
  }

  #ktext p {
    margin-top: 0.45em;
    font-size: var(--kp, 16px);
    line-height: 1.38;
    font-weight: 500;
    opacity: 0;
    transform: translateY(14px);
    transition: opacity 0.7s var(--ease) 0.12s, transform 0.7s var(--ease) 0.12s;
  }

  body.landed #ktext h2,
  body.landed #ktext p {
    opacity: 1;
    transform: none;
  }

  #foot {
    height: 9.3vh;
  }

  /* ---- BELOW-KITCHEN STACK-SMART PRODUCT SECTIONS ---- */
  .oll-section {
    width: var(--w);
    margin: 0 auto 3.2vw;
    background: var(--white);
    border-radius: 14px;
    padding: clamp(28px, 4vw, 56px);
  }

  .oll-sec-head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: flex-end;
    gap: 18px;
    margin-bottom: 32px;
  }

  .oll-eyebrow {
    display: inline-block;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--royal);
    margin-bottom: 8px;
  }

  .oll-h2 {
    font-size: clamp(26px, 2.8vw, 42px);
    line-height: 1.1;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  .oll-lead {
    max-width: 440px;
    color: var(--muted);
    line-height: 1.55;
  }

  /* Cupboard space-saving calculator */
  .oll-calc-layout {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 28px;
    align-items: center;
  }

  .oll-range-group {
    background: var(--surface-warm);
    border-radius: 12px;
    padding: 22px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .oll-slider-row {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .oll-slider-row input[type="range"] {
    width: 100%;
    accent-color: var(--royal);
    cursor: pointer;
  }

  .oll-bars-card {
    background: #141a4a;
    color: var(--white);
    border-radius: 14px;
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }

  .oll-bar-track {
    height: 14px;
    background: rgba(255, 255, 255, 0.14);
    border-radius: 30px;
    overflow: hidden;
  }

  .oll-bar-fill {
    height: 100%;
    border-radius: 30px;
    transform-origin: left;
    transition: transform 0.45s var(--ease);
  }

  /* 5-Piece Collection Grid */
  .oll-prod-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 18px;
  }

  .oll-prod-card {
    background: var(--surface-warm);
    border-radius: 14px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    transition: transform 0.35s var(--ease);
  }

  .oll-prod-card:hover {
    transform: translateY(-4px);
  }

  .oll-badge {
    display: inline-block;
    align-self: flex-start;
    padding: 4px 12px;
    border-radius: 30px;
    background: var(--white);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .oll-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 42px;
    padding: 0 22px;
    border-radius: 40px;
    background: var(--navy);
    color: var(--white);
    font-size: 14px;
    font-weight: 600;
    transition: background-color 0.3s var(--ease), color 0.3s var(--ease), transform 0.2s var(--ease);
  }

  .oll-btn:hover {
    background: var(--royal);
  }

  /* EverCoat Spec Grid */
  .oll-spec-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 16px;
  }

  .oll-spec-box {
    background: var(--surface-warm);
    border-radius: 12px;
    padding: 20px;
  }

  .oll-spec-val {
    font-size: clamp(24px, 2.4vw, 34px);
    font-weight: 600;
    color: var(--navy);
    margin-bottom: 6px;
  }

  /* Quick-Shop Modal */
  .oll-modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(20, 26, 74, 0.48);
    z-index: 120;
    display: none;
    place-items: center;
    padding: 20px;
  }
  .oll-modal-backdrop.is-open {
    display: grid;
  }
  .oll-modal {
    background: var(--white);
    border-radius: 16px;
    max-width: 480px;
    width: 100%;
    padding: 28px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .oll-footer {
    width: var(--w);
    margin: 0 auto;
    padding: 18px 0 44px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    font-size: 14px;
    color: var(--muted);
  }

  @keyframes ollFloatPulse {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }

  .oll-reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.65s var(--ease), transform 0.65s var(--ease);
  }
  .oll-reveal.is-in {
    opacity: 1;
    transform: none;
  }

  html[data-motion="off"] *,
  html[data-motion="off"] *::before,
  html[data-motion="off"] *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
  }

  @media (max-width: 1024px) {
    .oll-prod-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .oll-spec-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .oll-calc-layout {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 760px) {
    :root {
      --w: calc(100% - 32px);
      --gap: 12px;
    }
    #links,
    #drop {
      display: none;
    }
    #nav {
      padding: 0 18px;
    }
    #hero {
      flex-direction: column;
      height: auto;
      padding-top: 76px;
    }
    #sky {
      flex: none;
      height: 72vh;
    }
    #sky .word {
      font-size: 34vw;
    }
    #card {
      flex: none;
      height: 78vh;
      padding: 18px;
    }
    #card a.shop {
      left: 18px;
      right: 18px;
    }
    #kitchen {
      height: 70vh;
    }
    #ktext {
      white-space: normal;
      width: 86%;
    }
    .oll-prod-grid,
    .oll-spec-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>

<header class="oll-header">
  <nav id="nav" aria-label="Primary navigation">
    <a href="#hero" class="logo">olla</a>

    <div id="links">
      <a href="#stack-collection" class="shop" id="ollShopLink" aria-expanded="false" aria-controls="drop">
        <span>Shop</span>
        <svg viewBox="0 0 10 10" aria-hidden="true">
          <polyline points="1.5,3.5 5,7 8.5,3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></polyline>
        </svg>
      </a>
      <a href="#kitchen">olla</a>
      <a href="#evercoat-specs">olla PRO</a>
      <a href="#space-calculator">Simply Good</a>
      <a href="#stack-collection">Recipes</a>
      <a href="#evercoat-specs">Journal</a>
    </div>

    <div class="oll-nav-actions">
      <button type="button" id="motionToggleBtn" class="oll-motion-pill" aria-pressed="false" aria-label="Toggle motion">
        Motion: ON
      </button>
      <button type="button" id="search" aria-label="Search" data-next-preview>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
          <circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.7"></circle>
          <line x1="13" y1="13" x2="18" y2="18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"></line>
        </svg>
      </button>
    </div>
  </nav>

  <div id="drop" role="region" aria-label="Shop categories">
    <a href="#stack-collection">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <rect x="5" y="14" width="26" height="17"></rect>
        <path d="M3 14L6 6H30L33 14"></path>
        <path d="M14 31V22H22V31"></path>
        <rect x="9" y="18" width="4" height="3"></rect>
      </svg>
      <span>Shop All</span>
    </a>
    <a href="#space-calculator">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <polygon points="18,4 25,8 25,16 18,20 11,16 11,8"></polygon>
        <path d="M11 8L18 12L25 8M18 12V20"></path>
        <polygon points="11,20 18,24 18,32 11,28"></polygon>
        <polygon points="25,20 18,24 18,32 25,28"></polygon>
      </svg>
      <span>Stack-smart™</span>
    </a>
    <a href="#evercoat-specs">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <path d="M8 28C8 15 18 8 30 7C29 19 21 28 8 28Z"></path>
        <path d="M8 28C13 23 18 18 24 14"></path>
      </svg>
      <span>EverCoat™</span>
    </a>
    <a href="#stack-collection">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="11" cy="11" r="3.5"></circle>
        <circle cx="25" cy="11" r="3.5"></circle>
        <circle cx="18" cy="15" r="3"></circle>
        <path d="M5 28C5 22 17 22 17 28"></path>
        <path d="M19 28C19 22 31 22 31 28"></path>
        <path d="M13 31C13 26 23 26 23 31"></path>
      </svg>
      <span>Family Sized</span>
    </a>
    <a href="#evercoat-specs">
      <svg viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="14"></circle>
        <polygon points="20,7 13,19 19,19 16,29 24,16 18,16"></polygon>
      </svg>
      <span>Pro Performance</span>
    </a>
  </div>
</header>

<main id="main">
  <!-- SECTION 1: TWO-PANEL BALLOON-DROP HERO -->
  <section id="hero" aria-label="olla Stack-smart hero">
    <div id="sky">
      <h1 class="tag">Stack-smart<sup>™</sup><br />kitchenware</h1>
      <div id="balloons" aria-hidden="true"></div>
      <canvas class="grill" id="gS" aria-hidden="true"></canvas>
      <div class="word" aria-hidden="true">olla</div>
    </div>

    <aside id="card" aria-label="New Stack-smart cookware">
      <span class="new">NEW</span>
      <p>Say hello to simplicity.<br />Introducing Stack-smart<sup>™</sup><br />kitchenware.</p>
      <video id="pots" muted loop playsinline autoplay crossorigin="anonymous"></video>
      <a href="#stack-collection" class="shop" id="ollCardShopBtn">Shop Stack-smart™</a>
    </aside>
  </section>

  <!-- SECTION 2: PHOTOGRAPHIC KITCHEN LANDING STAGE -->
  <section id="kitchen" aria-label="Kitchen counter landing demonstration">
    <canvas class="grill" id="gK" aria-hidden="true"></canvas>
    <div id="ktext">
      <h2>Cooks for your family. Fits your space.</h2>
      <p>A stack-smart kitchenware system designed<br />to save up to 50% more cupboard space.</p>
    </div>
  </section>

  <div id="foot" aria-hidden="true"></div>

  <!-- SECTION 3: INTERACTIVE CUPBOARD SPACE CALCULATOR -->
  <section id="space-calculator" class="oll-section oll-reveal" aria-labelledby="ollCalcTitle">
    <div class="oll-sec-head">
      <div>
        <span class="oll-eyebrow">Interactive Cupboard Audit</span>
        <h2 id="ollCalcTitle" class="oll-h2">See How Much Shelf Width You Reclaim</h2>
      </div>
      <p class="oll-lead">Adjust your current pan and pot count to compare loose drawer clutter against a nested olla Stack-smart™ tower.</p>
    </div>

    <div class="oll-calc-layout">
      <div class="oll-range-group">
        <div class="oll-slider-row">
          <div style="display:flex;justify-content:space-between;font-weight:500;">
            <label for="ollPansRange">Frying Pans &amp; Folding Grill</label>
            <span id="ollPansVal" class="tabular-nums">4 pieces</span>
          </div>
          <input id="ollPansRange" type="range" min="2" max="7" value="4" />
        </div>
        <div class="oll-slider-row">
          <div style="display:flex;justify-content:space-between;font-weight:500;">
            <label for="ollPotsRange">Saucepans &amp; Dutch Ovens</label>
            <span id="ollPotsVal" class="tabular-nums">3 pieces</span>
          </div>
          <input id="ollPotsRange" type="range" min="1" max="6" value="3" />
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid rgba(22,25,58,0.1);">
          <span style="color:var(--muted);font-size:14px;">Recommended Stack Footprint</span>
          <strong id="ollFootprintTxt" class="tabular-nums" style="font-size:18px;">28 cm single column</strong>
        </div>
      </div>

      <div class="oll-bars-card">
        <div>
          <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;">
            <span>Conventional Cookware Width</span>
            <span id="ollOldWidth" class="tabular-nums">86 cm</span>
          </div>
          <div class="oll-bar-track">
            <div id="ollOldBar" class="oll-bar-fill" style="background:rgba(255,255,255,0.42);transform:scaleX(0.84);"></div>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;font-size:14px;margin-bottom:6px;">
            <span style="color:var(--card);">olla Stack-smart™ Nested Width</span>
            <span id="ollNewWidth" class="tabular-nums" style="color:var(--card);font-weight:600;">41 cm (−52%)</span>
          </div>
          <div class="oll-bar-track">
            <div id="ollNewBar" class="oll-bar-fill" style="background:var(--card);transform:scaleX(0.40);"></div>
          </div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;">
          <span id="ollSavedSummary" class="tabular-nums" style="font-size:15px;">Reclaims 45 cm of prime counter &amp; shelf space</span>
          <button type="button" class="oll-btn" style="background:var(--white);color:var(--navy);" data-open-bundle="Complete 7-Piece Family Stack · $289">Reserve Stack</button>
        </div>
      </div>
    </div>
  </section>

  <!-- SECTION 4: STACK-SMART NESTING COLLECTION -->
  <section id="stack-collection" class="oll-section oll-reveal" aria-labelledby="ollColTitle">
    <div class="oll-sec-head">
      <div>
        <span class="oll-eyebrow">Modular System</span>
        <h2 id="ollColTitle" class="oll-h2">Engineered To Nest Without Scratches</h2>
      </div>
      <p class="oll-lead">Silicone rim bumpers and flush folding hinges let every piece lock into a single rattle-free column.</p>
    </div>

    <div class="oll-prod-grid">
      <article class="oll-prod-card">
        <div>
          <span class="oll-badge">Hero Piece</span>
          <h3 style="font-size:22px;font-weight:600;margin-top:14px;">Folding Cast Grill Pan</h3>
          <p style="color:var(--muted);margin-top:6px;line-height:1.5;">Dual-zone sear ridges fold shut to 14 cm width, parking neatly beside your toaster or air fryer.</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="tabular-nums" style="font-size:20px;">$118</strong>
          <button type="button" class="oll-btn" data-open-bundle="Folding Cast Grill Pan · $118">Quick Add</button>
        </div>
      </article>

      <article class="oll-prod-card">
        <div>
          <span class="oll-badge" style="background:var(--card);">Best Seller</span>
          <h3 style="font-size:22px;font-weight:600;margin-top:14px;">5-Piece Stack-smart™ Set</h3>
          <p style="color:var(--muted);margin-top:6px;line-height:1.5;">20 cm &amp; 24 cm saucepans, 26 cm sauté pan, universal glass-silicone lid, and nested straining collar.</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="tabular-nums" style="font-size:20px;">$245</strong>
          <button type="button" class="oll-btn" data-open-bundle="5-Piece Stack-smart™ Set · $245">Quick Add</button>
        </div>
      </article>

      <article class="oll-prod-card">
        <div>
          <span class="oll-badge">olla PRO</span>
          <h3 style="font-size:22px;font-weight:600;margin-top:14px;">Family Complete 8-Piece</h3>
          <p style="color:var(--muted);margin-top:6px;line-height:1.5;">Includes the Folding Grill Pan, 5-Piece Core Stack, 6.2 L stockpot, and magnetic beechwood trivet.</p>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong class="tabular-nums" style="font-size:20px;">$360</strong>
          <button type="button" class="oll-btn" data-open-bundle="Family Complete 8-Piece · $360">Quick Add</button>
        </div>
      </article>
    </div>
  </section>

  <!-- SECTION 5: EVERCOAT CERAMIC & INDUCTION SPECS -->
  <section id="evercoat-specs" class="oll-section oll-reveal" aria-labelledby="ollSpecTitle">
    <div class="oll-sec-head">
      <div>
        <span class="oll-eyebrow">EverCoat™ Mineral Surface</span>
        <h2 id="ollSpecTitle" class="oll-h2">Clean Heat On Every Hob</h2>
      </div>
      <p class="oll-lead">Sol-gel ceramic cured without PFAS, PTFE, lead, or cadmium — bonded to a 4.2 mm recycled aluminium core.</p>
    </div>

    <div class="oll-spec-grid">
      <article class="oll-spec-box">
        <div class="oll-spec-val tabular-nums">50%</div>
        <h3 style="font-size:16px;font-weight:600;">Less Cupboard Bulk</h3>
        <p style="color:var(--muted);font-size:14px;margin-top:4px;">Patented step-lip geometry suspends each base 4 mm above the pan below.</p>
      </article>
      <article class="oll-spec-box">
        <div class="oll-spec-val tabular-nums">260 °C</div>
        <h3 style="font-size:16px;font-weight:600;">Oven &amp; Broiler Safe</h3>
        <p style="color:var(--muted);font-size:14px;margin-top:4px;">Stainless steel stay-cool hinges go straight from induction hob to oven rack.</p>
      </article>
      <article class="oll-spec-box">
        <div class="oll-spec-val tabular-nums">0% PFAS</div>
        <h3 style="font-size:16px;font-weight:600;">EverCoat™ Ceramic</h3>
        <p style="color:var(--muted);font-size:14px;margin-top:4px;">Silica mineral glaze releases eggs and sear glazes with a single warm wipe.</p>
      </article>
      <article class="oll-spec-box">
        <div class="oll-spec-val tabular-nums">100%</div>
        <h3 style="font-size:16px;font-weight:600;">Induction Ready</h3>
        <p style="color:var(--muted);font-size:14px;margin-top:4px;">Full-disc ferritic base heats 28% faster across induction, gas, and radiant glass.</p>
      </article>
    </div>
  </section>
</main>

<div id="ollModalBackdrop" class="oll-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="ollModalTitle" aria-hidden="true">
  <div class="oll-modal">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span class="oll-eyebrow" style="margin:0;">olla Direct Dispatch</span>
      <button type="button" id="ollModalClose" style="font-weight:600;">Close</button>
    </div>
    <h3 id="ollModalTitle" style="font-size:22px;font-weight:600;">5-Piece Stack-smart™ Set · $245</h3>
    <p style="color:var(--muted);font-size:15px;">Ships in plastic-free moulded pulp trays with a 60-day home kitchen trial and 10-year hinge warranty.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap;">
      <button type="button" class="oll-btn" id="ollConfirmBagBtn" style="flex:1;">Confirm Pre-Order</button>
    </div>
    <p id="ollModalFeedback" style="font-size:14px;font-weight:500;color:var(--royal);min-height:20px;"></p>
  </div>
</div>

<footer class="oll-footer">
  <span><strong>olla</strong> — Stack-smart™ kitchenware · EverCoat™ mineral non-stick</span>
  <span>Designed for real family counters · © 2026 olla Kitchen Ltd.</span>
</footer>

<script>
(() => {
  const SKY = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261109_013341_08629ffd-6ab5-44a8-bec8-f1939ab3a6cd.png&w=2048&q=88";
  const BALLOONS = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261109_013346_9a3e7023-d72b-4572-a9b2-cc7a8f57a248.png&w=1024&q=90";
  const KITCHEN = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261109_015339_b6f97f82-8012-44de-a22b-fe02bd458b20.png&w=2688&q=88";
  const GRILL_CLIP = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261109_014328_9a7b4687-246e-497b-9bb9-42c285db3f47.mp4";
  const POTS_CLIP = "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261109_014333_8f8987d1-2b8c-4309-a5ac-8bbe9b8835d6.mp4";

  const skyEl = document.getElementById("sky");
  const balloonsEl = document.getElementById("balloons");
  const kitchenEl = document.getElementById("kitchen");
  const ktextEl = document.getElementById("ktext");
  const cardEl = document.getElementById("card");
  const potsVid = document.getElementById("pots");
  const gS = document.getElementById("gS");
  const gK = document.getElementById("gK");
  const ctxS = gS.getContext("2d");
  const ctxK = gK.getContext("2d");

  // Procedural 7-yellow-balloon cluster SVG fallback (knot at 49.4%, 94.6%), upgraded to BALLOONS WebP
  const fallbackBalloonsSvg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 272 410" aria-hidden="true"><g stroke="#d8c889" stroke-width="1.6" fill="none"><path d="M88 168 L134.4 387.8"/><path d="M182 162 L134.4 387.8"/><path d="M136 135 L134.4 387.8"/><path d="M64 118 L134.4 387.8"/><path d="M206 116 L134.4 387.8"/><path d="M108 82 L134.4 387.8"/><path d="M166 84 L134.4 387.8"/></g><ellipse cx="106" cy="76" rx="36" ry="44" fill="#f5cf38"/><ellipse cx="166" cy="78" rx="36" ry="44" fill="#ecc229"/><ellipse cx="64" cy="116" rx="35" ry="43" fill="#f7d547"/><ellipse cx="206" cy="114" rx="35" ry="43" fill="#e9bd22"/><ellipse cx="136" cy="118" rx="38" ry="46" fill="#fbe05a"/><ellipse cx="92" cy="158" rx="36" ry="44" fill="#f3cb33"/><ellipse cx="180" cy="156" rx="36" ry="44" fill="#f8d84c"/><circle cx="134.4" cy="387.8" r="3.5" fill="#e2b924"/></svg>\`;
  balloonsEl.style.backgroundImage = \`url("\${BALLOONS}"), url("data:image/svg+xml;utf8,\${encodeURIComponent(fallbackBalloonsSvg)}")\`;
  skyEl.style.backgroundImage = \`url("\${SKY}"), radial-gradient(ellipse 65% 42% at 68% 36%, rgba(164,142,210,0.34), transparent 70%), linear-gradient(180deg, #0b1244 0%, #172162 58%, #282c6e 100%)\`;
  kitchenEl.style.backgroundImage = \`url("\${KITCHEN}"), linear-gradient(180deg, #ece6da 0%, #e4dccd 58%, #cfc3ae 59%, #d8cebc 100%)\`;

  // Pots video + top-left 12% colour sampling (§6.3)
  potsVid.crossOrigin = "anonymous";
  potsVid.src = POTS_CLIP;
  potsVid.addEventListener("loadeddata", () => {
    try {
      const vw = potsVid.videoWidth;
      const vh = potsVid.videoHeight;
      if (vw > 0 && vh > 0) {
        const oc = document.createElement("canvas");
        oc.width = 8;
        oc.height = 8;
        const octx = oc.getContext("2d", { willReadFrequently: true });
        octx.drawImage(potsVid, 0, 0, vw * 0.12, vh * 0.12, 0, 0, 8, 8);
        const data = octx.getImageData(0, 0, 8, 8).data;
        let r = 0, g = 0, b = 0;
        for (let i = 0; i < data.length; i += 4) {
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
        }
        const n = data.length / 4;
        cardEl.style.background = \`rgb(\${(r / n) | 0}, \${(g / n) | 0}, \${(b / n) | 0})\`;
      }
    } catch {}
  }, { once: true });
  potsVid.play().catch(() => {});

  // Motion toggle (Owner Rule 05/10/2026: ON by default)
  let motionPaused = false;
  const motionBtn = document.getElementById("motionToggleBtn");
  motionBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    document.documentElement.dataset.motion = motionPaused ? "off" : "on";
    motionBtn.setAttribute("aria-pressed", String(motionPaused));
    motionBtn.textContent = motionPaused ? "Motion: OFF" : "Motion: ON";
    if (motionPaused) potsVid.pause();
    else potsVid.play().catch(() => {});
  });

  // Shop mega-menu hover/click (§5.4)
  const shopLink = document.getElementById("ollShopLink");
  const dropEl = document.getElementById("drop");
  const searchBtn = document.getElementById("search");
  let menuCloseTimer = 0;

  function openMenu() {
    clearTimeout(menuCloseTimer);
    document.body.classList.add("menu");
    shopLink.setAttribute("aria-expanded", "true");
  }
  function scheduleCloseMenu() {
    clearTimeout(menuCloseTimer);
    menuCloseTimer = setTimeout(() => {
      document.body.classList.remove("menu");
      shopLink.setAttribute("aria-expanded", "false");
    }, 160);
  }
  shopLink.addEventListener("mouseenter", openMenu);
  shopLink.addEventListener("mouseleave", scheduleCloseMenu);
  dropEl.addEventListener("mouseenter", openMenu);
  dropEl.addEventListener("mouseleave", scheduleCloseMenu);
  shopLink.addEventListener("click", e => {
    e.preventDefault();
    const isOpen = document.body.classList.toggle("menu");
    shopLink.setAttribute("aria-expanded", String(isOpen));
  });
  searchBtn.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu");
    shopLink.setAttribute("aria-expanded", String(isOpen));
  });

  // Procedural 48-frame folding grill fallback so frame 0 is ready immediately before video finishes seeking
  const NF = 48;
  const FS = 560;
  const fallbackFrames = [];
  function buildProceduralGrillFrame(idx) {
    const c = document.createElement("canvas");
    c.width = 280;
    c.height = 280;
    const g = c.getContext("2d");
    const u = idx / (NF - 1);
    const openAmt = Math.sin(u * Math.PI); // 0 closed -> 1 open V -> 0 closed
    const angle = openAmt * 0.48;
    g.translate(140, 224);

    const drawHalf = (dir) => {
      g.save();
      g.rotate(dir * angle);
      g.fillStyle = "#252938";
      g.strokeStyle = "#121521";
      g.lineWidth = 3;
      g.beginPath();
      g.roundRect(dir < 0 ? -26 : -6, -168, 32, 168, 9);
      g.fill();
      g.stroke();
      // Sear ridges
      g.strokeStyle = "#484e66";
      g.lineWidth = 2;
      for (let ry = -148; ry <= -28; ry += 14) {
        g.beginPath();
        g.moveTo(dir < 0 ? -20 : 0, ry);
        g.lineTo(dir < 0 ? 0 : 20, ry);
        g.stroke();
      }
      // Top loop handle at 7.5% from top of frame
      g.strokeStyle = "#16193a";
      g.lineWidth = 5;
      g.beginPath();
      g.arc(dir * 6, -182, 14, Math.PI * 0.95, Math.PI * 2.05);
      g.stroke();
      g.restore();
    };
    drawHalf(-1);
    drawHalf(1);
    // Hinge pin
    g.fillStyle = "#f7d23a";
    g.beginPath();
    g.arc(0, -6, 6, 0, Math.PI * 2);
    g.fill();
    return c;
  }
  for (let i = 0; i < NF; i++) fallbackFrames.push(buildProceduralGrillFrame(i));

  // Real 48-frame chroma-keyed GRILL_CLIP cache (§8.2 & §8.3)
  const frames = [];
  let ready = false;
  let lastDrawnFrame = -1;
  let forceRedraw = true;

  async function cacheGrillFrames() {
    try {
      const vid = document.createElement("video");
      vid.crossOrigin = "anonymous";
      vid.muted = true;
      vid.playsInline = true;
      vid.preload = "auto";
      vid.src = GRILL_CLIP;

      await new Promise((res, rej) => {
        vid.addEventListener("loadeddata", res, { once: true });
        vid.addEventListener("error", rej, { once: true });
      });

      const dur = Math.max(0.1, vid.duration - 0.05);
      for (let i = 0; i < NF; i++) {
        vid.currentTime = (dur * i) / (NF - 1);
        await new Promise((res) => {
          const onSeek = () => res();
          vid.addEventListener("seeked", onSeek, { once: true });
        });
        const fc = document.createElement("canvas");
        fc.width = FS;
        fc.height = FS;
        const fctx = fc.getContext("2d", { willReadFrequently: true });
        fctx.drawImage(vid, 0, 0, FS, FS);
        const img = fctx.getImageData(0, 0, FS, FS);
        const d = img.data;
        for (let p = 0; p < d.length; p += 4) {
          const r = d[p], gr = d[p + 1], b = d[p + 2];
          const m = r > b ? r : b;
          const k = gr - m;
          if (k > 18) {
            const a = Math.max(0, 1 - (k - 18) / 52);
            d[p + 3] = (a * 255) | 0;
            if (gr > m + 6) d[p + 1] = m + 6;
          }
        }
        fctx.putImageData(img, 0, 0);
        frames.push(fc);
        if (i === 0) {
          ready = true;
          forceRedraw = true;
        }
      }
      forceRedraw = true;
    } catch {
      // Fallback procedural frames remain active cleanly
    }
  }
  cacheGrillFrames();

  // Geometry measurement (§9 & §10)
  let S = { x: 0, y: 0, w: 800, h: 600 };
  let K = { x: 0, y: 800, w: 800, h: 600 };
  let x0 = 0, y0 = 0, c0 = 240;
  let x1 = 0, y1 = 0, c1 = 160;
  let mSize = 260;
  let scrollEnd = 600;

  function clamp(v, lo = 0, hi = 1) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function measure() {
    const sy = window.scrollY || window.pageYOffset || 0;
    const sr = skyEl.getBoundingClientRect();
    const kr = kitchenEl.getBoundingClientRect();

    S = { x: sr.left, y: sr.top + sy, w: sr.width, h: sr.height };
    K = { x: kr.left, y: kr.top + sy, w: kr.width, h: kr.height };

    x0 = S.x + 0.81 * S.w;
    y0 = S.y + 0.525 * S.h;
    c0 = 0.425 * S.h;

    const bw = 0.30 * S.w;
    const bh = (bw * 2048) / 1360;
    balloonsEl.style.left = \`\${(0.81 * S.w - bw * 0.494).toFixed(1)}px\`;
    balloonsEl.style.top = \`\${(0.525 * S.h - c0 / 2 + c0 * 0.075 - bh * 0.946).toFixed(1)}px\`;

    // Kitchen cover-fit mapping (2688 x 1520)
    const sc = Math.max(K.w / 2688, K.h / 1520);
    const ox = (K.w - 2688 * sc) / 2;
    const oy = (K.h - 1520 * sc) / 2;
    const dispH = 1520 * sc;

    const gx = K.x + ox + 0.489 * 2688 * sc;
    const gy = K.y + oy + 0.641 * 1520 * sc;
    c1 = (dispH * 0.2) / 0.83;
    x1 = gx;
    y1 = gy - c1 * 0.91 + c1 / 2;

    const hx = ox + 0.496 * 2688 * sc;
    const hy = oy + 0.125 * 1520 * sc;
    ktextEl.style.left = \`\${hx.toFixed(1)}px\`;
    ktextEl.style.top = \`\${hy.toFixed(1)}px\`;
    kitchenEl.style.setProperty("--kh", \`\${(dispH * 0.0285).toFixed(1)}px\`);
    kitchenEl.style.setProperty("--kp", \`\${(dispH * 0.0205).toFixed(1)}px\`);

    scrollEnd = Math.max(200, K.y - 0.093 * window.innerHeight);

    mSize = Math.ceil(Math.max(c0, c1) * 1.05);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const backing = Math.max(64, Math.round(mSize * dpr));
    [gS, gK].forEach(cv => {
      cv.style.width = mSize + "px";
      cv.style.height = mSize + "px";
      if (cv.width !== backing || cv.height !== backing) {
        cv.width = backing;
        cv.height = backing;
      }
    });
    forceRedraw = true;
  }

  // Scroll & idle animation loop (§11)
  let sp = 0;
  function loop(nowMs) {
    const sy = window.scrollY || window.pageYOffset || 0;
    const target = sy / scrollEnd;
    if (motionPaused) {
      sp = target;
    } else {
      sp += (target - sp) * 0.18;
      if (Math.abs(target - sp) < 0.0005) sp = target;
    }

    const p = clamp(sp, 0, 1);
    const q = clamp((p - 0.02) / 0.9, 0, 1);
    const fall = Math.pow(q, 1.75);
    const sq = q * q * (3 - 2 * q);

    const t = nowMs / 1000;
    const idle = motionPaused ? 0 : 1 - clamp(p * 12, 0, 1);
    const bob = idle * Math.sin(1.9 * t) * 6;
    const sway = idle * Math.sin(1.3 * t) * 1.4;

    const x = x0 + (x1 - x0) * sq;
    const y = y0 + (y1 - y0) * fall + bob;
    const size = c0 + (c1 - c0) * sq;
    const tilt = Math.sin(q * Math.PI) * -9 + sway;

    const rawF = Math.round(clamp((q - 0.12) / 0.72, 0, 1) * (NF - 1));
    const activeBank = ready && frames.length > 0 ? frames : fallbackFrames;
    const f = Math.max(0, Math.min(rawF, activeBank.length - 1));

    if (f !== lastDrawnFrame || forceRedraw) {
      lastDrawnFrame = f;
      forceRedraw = false;
      const srcCanvas = activeBank[f];
      if (srcCanvas) {
        ctxS.clearRect(0, 0, gS.width, gS.height);
        ctxS.drawImage(srcCanvas, 0, 0, gS.width, gS.height);
        ctxK.clearRect(0, 0, gK.width, gK.height);
        ctxK.drawImage(srcCanvas, 0, 0, gK.width, gK.height);
      }
    }

    const scl = size / mSize;
    gS.style.transform = \`translate(\${(x - S.x - mSize / 2).toFixed(2)}px, \${(y - S.y - mSize / 2).toFixed(2)}px) rotate(\${tilt.toFixed(2)}deg) scale(\${scl.toFixed(4)})\`;
    gK.style.transform = \`translate(\${(x - K.x - mSize / 2).toFixed(2)}px, \${(y - K.y - mSize / 2).toFixed(2)}px) rotate(\${tilt.toFixed(2)}deg) scale(\${scl.toFixed(4)})\`;

    // Balloons release (§11.6)
    const r = clamp(p * 1.25, 0, 1);
    const bx = r * -0.06 * S.w;
    const by = bob - r * 1.25 * S.h;
    const brot = sway * 1.6 - r * 6;
    balloonsEl.style.transform = \`translate(\${bx.toFixed(2)}px, \${by.toFixed(2)}px) rotate(\${brot.toFixed(2)}deg)\`;

    document.body.classList.toggle("landed", p > 0.9);
    requestAnimationFrame(loop);
  }

  window.__olla = {
    get p() { return clamp(sp, 0, 1); },
    get ready() { return frames.length; },
    measure
  };

  window.addEventListener("resize", measure);
  measure();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measure();
      requestAnimationFrame(loop);
    });
  } else {
    requestAnimationFrame(loop);
  }

  // Interactive Cupboard Space-Saving Calculator
  const pansRange = document.getElementById("ollPansRange");
  const potsRange = document.getElementById("ollPotsRange");
  function updateCalculator() {
    const pans = Number(pansRange.value);
    const pots = Number(potsRange.value);
    document.getElementById("ollPansVal").textContent = \`\${pans} pieces\`;
    document.getElementById("ollPotsVal").textContent = \`\${pots} pieces\`;
    const oldCm = pans * 13 + pots * 12;
    const cols = pans + pots > 8 ? 2 : 1;
    const newCm = cols === 1 ? 28 + Math.round((pans + pots) * 1.8) : 54;
    const savedPct = Math.round(((oldCm - newCm) / oldCm) * 100);
    const savedCm = Math.max(12, oldCm - newCm);

    document.getElementById("ollFootprintTxt").textContent = cols === 1 ? "28 cm single column" : "2 × 27 cm twin columns";
    document.getElementById("ollOldWidth").textContent = \`\${oldCm} cm\`;
    document.getElementById("ollNewWidth").textContent = \`\${newCm} cm (−\${savedPct}%)\`;
    document.getElementById("ollSavedSummary").textContent = \`Reclaims \${savedCm} cm of prime counter & shelf space\`;
    document.getElementById("ollOldBar").style.transform = \`scaleX(\${Math.min(1, oldCm / 155).toFixed(2)})\`;
    document.getElementById("ollNewBar").style.transform = \`scaleX(\${Math.min(1, newCm / 155).toFixed(2)})\`;
  }
  pansRange.addEventListener("input", updateCalculator);
  potsRange.addEventListener("input", updateCalculator);
  updateCalculator();

  // Quick-Shop Bundle Modal
  const modalBackdrop = document.getElementById("ollModalBackdrop");
  const modalTitle = document.getElementById("ollModalTitle");
  const modalFeedback = document.getElementById("ollModalFeedback");
  document.querySelectorAll("[data-open-bundle]").forEach(btn => {
    btn.addEventListener("click", () => {
      modalTitle.textContent = btn.getAttribute("data-open-bundle");
      modalFeedback.textContent = "";
      modalBackdrop.classList.add("is-open");
      modalBackdrop.setAttribute("aria-hidden", "false");
    });
  });
  document.getElementById("ollModalClose").addEventListener("click", () => {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  });
  modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove("is-open");
      modalBackdrop.setAttribute("aria-hidden", "true");
    }
  });
  document.getElementById("ollConfirmBagBtn").addEventListener("click", () => {
    modalFeedback.textContent = "Added to your olla dispatch bag — free carbon-neutral delivery unlocked.";
  });

  // Section scroll reveals
  const io = new IntersectionObserver(entries => {
    entries.forEach(ent => {
      if (ent.isIntersecting) ent.target.classList.add("is-in");
    });
  }, { threshold: 0.14 });
  document.querySelectorAll(".oll-reveal").forEach(el => io.observe(el));
})();
</script>
</body>
</html>`;
}
