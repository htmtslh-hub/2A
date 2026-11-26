/**
 * Batch 2026-11-11 Batch 2 (Part 1 of 3):
 *   1. storybook     (t326, free)    — Little Lantern — 3D Interactive Storybook
 *   2. clothing-rail (t327, premium) — Offcut — 3D Streetwear Drop Rail
 */

export function buildBatch20261111B2Part1(slug) {
  if (slug === 'storybook') {
    return buildStorybookHtml();
  }
  if (slug === 'clothing-rail') {
    return buildClothingRailHtml();
  }
  return '';
}

function buildStorybookHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-motion="on">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Little Lantern — 3D Interactive Board Book</title>
  <meta name="description" content="Little Lantern: a real-time 3D illustrated children's board book by Paper Moon with four night-sky spreads about big talks for small hearts.">
  <meta name="theme-color" content="#050505">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Geist+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400..500;1,6..72,400&family=Patrick+Hand&display=swap" rel="stylesheet">
  <script type="importmap">
    {
      "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
      }
    }
  </script>
  <style>
    :root {
      --bg: #050505;
      --bg-wood: #110c08;
      --surface: #13100d;
      --surface-2: #1b1612;
      --ink: #f4efe6;
      --muted: #9e968b;
      --dim: #6f685f;
      --accent: #f4b860;
      --accent-text: #f7ca82;
      --accent-strong: #d89232;
      --on-accent: #140f08;
      --board-navy: #131a31;
      --board-cream: #d8cbb3;
      --line: rgba(244, 239, 230, 0.13);
      --line-strong: rgba(244, 239, 230, 0.26);
      --font-serif: "Newsreader", Georgia, "Times New Roman", serif;
      --font-hand: "Patrick Hand", cursive, sans-serif;
      --font-script: "Caveat", cursive, serif;
      --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1);
      --ease-turn: cubic-bezier(0.3, 0.7, 0.2, 1);
      --s: 1;
      --fx: 0px;
      --fy: 0px;
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    ::selection { background: rgba(244, 184, 96, 0.3); color: #ffffff; }
    :focus-visible { outline: 2px solid var(--accent-text); outline-offset: 3px; border-radius: 6px; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    html, body {
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-serif);
      -webkit-font-smoothing: antialiased;
      overflow-x: clip;
    }
    a { color: inherit; text-decoration: none; }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
      transition: transform 0.2s var(--ease-out), opacity 0.25s var(--ease-out), background-color 0.25s var(--ease-out), border-color 0.25s var(--ease-out), color 0.25s var(--ease-out);
    }
    button:active { transform: scale(0.97); }
    .skip-link {
      position: fixed;
      top: -100px;
      left: 16px;
      z-index: 300;
      padding: 10px 18px;
      border-radius: 999px;
      background: var(--accent);
      color: var(--on-accent);
      font-size: 13px;
      font-weight: 500;
      transition: transform 0.25s var(--ease-out);
    }
    .skip-link:focus-visible { transform: translateY(116px); }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
    }

    /* Header & Hand-drawn Brand */
    .lln-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 60;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px clamp(16px, 3vw, 36px);
      background: linear-gradient(180deg, rgba(5, 5, 5, 0.86) 0%, rgba(5, 5, 5, 0.36) 72%, rgba(5, 5, 5, 0) 100%);
      pointer-events: none;
    }
    .lln-header > * { pointer-events: auto; }
    .lln-brand {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      color: var(--ink);
    }
    .lln-brand-top {
      font-family: var(--font-hand);
      font-size: clamp(18px, 1.55vw, 22px);
      letter-spacing: 0.125em;
      line-height: 1;
      text-transform: uppercase;
    }
    .lln-brand-sub {
      font-family: var(--font-script);
      font-size: clamp(19px, 1.6vw, 23px);
      line-height: 1;
      color: var(--accent-text);
      margin-top: 2px;
    }
    .lln-brand-rule {
      width: 146px;
      height: 6px;
      margin-top: 3px;
    }
    .lln-nav {
      display: flex;
      align-items: center;
      gap: clamp(12px, 1.8vw, 24px);
    }
    .lln-nav-links {
      display: flex;
      align-items: center;
      gap: 20px;
      list-style: none;
      font-size: 14px;
      color: var(--muted);
    }
    .lln-nav-links a {
      transition: color 0.2s var(--ease-out);
    }
    .lln-nav-links a:hover { color: var(--ink); }
    .lln-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 15px;
      border-radius: 999px;
      border: 1px solid var(--line-strong);
      background: rgba(19, 16, 13, 0.76);
      backdrop-filter: blur(10px);
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--ink);
    }
    .lln-pill:hover {
      border-color: var(--accent);
      color: var(--accent-text);
    }
    .lln-pill-gold {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
      font-weight: 500;
    }
    .lln-pill-gold:hover {
      background: var(--accent-text);
      color: var(--on-accent);
    }

    /* Sticky 3D Board Book Hero Stage */
    .lln-stage-track {
      position: relative;
      height: 195vh;
    }
    .lln-stage-sticky {
      position: sticky;
      top: 0;
      width: 100%;
      height: 100svh;
      min-height: 640px;
      overflow: hidden;
      background: var(--bg-wood);
      isolation: isolate;
    }
    #wood {
      position: absolute;
      inset: 0;
      z-index: 0;
      background-color: #150e09;
      background-image:
        radial-gradient(ellipse 75% 65% at 50% 46%, rgba(244, 184, 96, 0.13) 0%, rgba(18, 12, 8, 0.55) 62%, rgba(5, 5, 5, 0.92) 100%),
        repeating-linear-gradient(92deg, rgba(64, 41, 24, 0.22) 0px, rgba(36, 22, 13, 0.24) 18px, rgba(52, 33, 19, 0.2) 39px);
      background-position: center;
      background-size: cover;
      opacity: 0.92;
      transition: opacity 0.8s var(--ease-out);
    }
    #stage {
      position: absolute;
      inset: 0;
      z-index: 2;
      touch-action: pan-y;
      cursor: grab;
    }
    #stage.is-dragging { cursor: grabbing; }
    #stage canvas {
      display: block;
      width: 100%;
      height: 100%;
    }

    /* Intro Pretext & Open Book Oval CTA */
    .lln-pretext {
      position: absolute;
      left: 0;
      right: 0;
      bottom: clamp(28px, 5.5vh, 56px);
      z-index: 8;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 0 16px;
      pointer-events: none;
      transition: opacity 0.45s var(--ease-out), transform 0.45s var(--ease-out);
    }
    body.lln-book-open .lln-pretext {
      opacity: 0;
      transform: translateY(28px);
    }
    .lln-pretext > * { pointer-events: auto; }
    .lln-h1 {
      font-family: var(--font-serif);
      font-weight: 400;
      font-size: clamp(24px, 2.7vw, 38px);
      line-height: 1.12;
      letter-spacing: -0.015em;
      color: var(--ink);
      margin-bottom: 12px;
      text-shadow: 0 6px 24px rgba(0, 0, 0, 0.72);
    }
    .lln-open-btn {
      position: relative;
      height: 50px;
      padding: 0 34px;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 15px;
      color: #ffffff;
    }
    .lln-open-ring {
      position: absolute;
      inset: -4px -8px;
      width: calc(100% + 16px);
      height: calc(100% + 8px);
      pointer-events: none;
    }
    .lln-open-ring path {
      stroke-dasharray: 560;
      stroke-dashoffset: 0;
      transition: stroke-dashoffset 0.85s var(--ease-out), stroke 0.3s var(--ease-out);
    }
    .lln-open-btn:hover .lln-open-ring path {
      stroke-dashoffset: -60;
      stroke: var(--accent-text);
    }
    .lln-dedic {
      margin-top: 14px;
      line-height: 1.35;
      letter-spacing: 0.015em;
      text-shadow: 0 2px 14px rgba(0, 0, 0, 0.85);
    }
    .lln-dedic-for { font-style: italic; font-size: 13px; color: var(--muted); }
    .lln-dedic-who { font-size: 19px; color: #ffffff; margin: 2px 0 4px; }
    .lln-dedic-wish { font-size: 15px; color: rgba(244, 239, 230, 0.88); }
    .lln-status {
      margin-top: 8px;
      font-style: italic;
      font-size: 13px;
      color: var(--accent-text);
    }

    /* Hand-drawn Spread Turn Arrows & Glowing Lantern Dots */
    .lln-arrow {
      position: absolute;
      top: 50%;
      z-index: 10;
      width: 78px;
      height: 44px;
      display: grid;
      place-items: center;
      transform: translateY(-50%);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.35s var(--ease-out), transform 0.25s var(--ease-turn);
    }
    .lln-arrow.prev { left: clamp(10px, 3.6vw, 54px); }
    .lln-arrow.next { right: clamp(10px, 3.6vw, 54px); }
    body.lln-book-open .lln-arrow {
      opacity: 1;
      pointer-events: auto;
    }
    body.lln-book-open .lln-arrow:disabled {
      opacity: 0.22;
      pointer-events: none;
    }
    .lln-arrow.prev:hover { transform: translateY(-50%) translateX(-6px) rotate(-4deg); }
    .lln-arrow.next:hover { transform: translateY(-50%) translateX(6px) rotate(4deg); }

    .lln-dots-bar {
      position: absolute;
      left: 50%;
      bottom: clamp(18px, 3.6vh, 38px);
      transform: translateX(-50%);
      z-index: 10;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 8px 16px;
      border-radius: 999px;
      background: rgba(12, 10, 8, 0.72);
      border: 1px solid var(--line);
      backdrop-filter: blur(8px);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.4s var(--ease-out);
    }
    body.lln-book-open .lln-dots-bar {
      opacity: 1;
      pointer-events: auto;
    }
    .lln-dot {
      width: 15px;
      height: 15px;
      border-radius: 50%;
      background: radial-gradient(circle at 34% 30%, rgba(255, 236, 195, 0.92), rgba(244, 184, 96, 0.55) 48%, rgba(25, 20, 16, 0.9) 100%);
      border: 1px solid rgba(255, 255, 255, 0.28);
      opacity: 0.68;
      transition: transform 0.25s var(--ease-out), opacity 0.25s var(--ease-out), box-shadow 0.25s var(--ease-out);
    }
    .lln-dot:hover { opacity: 1; transform: scale(1.14); }
    .lln-dot[aria-current="page"] {
      opacity: 1;
      transform: scale(1.34);
      box-shadow: 0 0 12px rgba(255, 190, 110, 0.68);
      border-color: var(--accent-text);
    }
    .lln-spread-badge {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.05em;
      color: var(--accent-text);
      padding-left: 6px;
      border-left: 1px solid var(--line);
    }

    /* Mobile Caption Overlay when Open */
    .lln-mobile-cap {
      display: none;
      position: absolute;
      left: 16px;
      right: 16px;
      bottom: 70px;
      z-index: 9;
      text-align: center;
      padding: 12px 16px;
      border-radius: 14px;
      background: rgba(12, 10, 8, 0.82);
      border: 1px solid var(--line);
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.35s var(--ease-out);
    }
    body.lln-book-open .lln-mobile-cap { opacity: 1; }
    .lln-mobile-cap h2 { font-size: 18px; font-weight: 400; color: #ffffff; margin-bottom: 4px; }
    .lln-mobile-cap p { font-size: 14px; line-height: 1.4; color: var(--muted); }

    /* Content Sections Below Hero */
    .lln-section {
      max-width: 1240px;
      margin: 0 auto;
      padding: clamp(64px, 8vw, 108px) clamp(20px, 4vw, 56px);
      border-top: 1px solid var(--line);
    }
    .lln-eyebrow {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: var(--accent-text);
      display: inline-block;
      margin-bottom: 12px;
    }
    .lln-sec-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: clamp(32px, 4vw, 48px);
    }
    .lln-h2 {
      font-size: clamp(28px, 3.6vw, 46px);
      font-weight: 400;
      line-height: 1.08;
      letter-spacing: -0.02em;
      max-width: 18ch;
    }
    .lln-lead {
      font-size: clamp(16px, 1.3vw, 19px);
      line-height: 1.58;
      color: var(--muted);
      max-width: 52ch;
    }

    /* Spreads Archive Grid */
    .lln-spreads-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 18px;
    }
    .lln-spread-card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 18px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      transition: transform 0.35s var(--ease-out), border-color 0.35s var(--ease-out);
    }
    .lln-spread-card:hover {
      transform: translateY(-4px);
      border-color: rgba(244, 184, 96, 0.45);
    }
    .lln-spread-art {
      width: 100%;
      aspect-ratio: 1.55 / 1;
      border-radius: 12px;
      background-color: #161d34;
      background-size: cover;
      background-position: center;
      border: 1px solid var(--line);
      position: relative;
      overflow: hidden;
    }
    .lln-spread-num {
      position: absolute;
      top: 10px;
      left: 10px;
      padding: 3px 9px;
      border-radius: 999px;
      background: rgba(5, 5, 5, 0.72);
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--accent-text);
    }
    .lln-spread-card h3 {
      font-size: 22px;
      font-weight: 400;
      letter-spacing: -0.01em;
    }
    .lln-spread-verse {
      font-style: italic;
      font-size: 15px;
      line-height: 1.5;
      color: var(--muted);
      flex: 1;
    }
    .lln-jump-btn {
      align-self: flex-start;
      padding: 7px 14px;
      border-radius: 999px;
      border: 1px solid var(--line-strong);
      font-family: var(--font-mono);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--accent-text);
    }
    .lln-jump-btn:hover {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
    }

    /* Interactive Lantern Parallax Lab */
    .lln-lab-wrap {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 28px;
      align-items: center;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 22px;
      padding: clamp(20px, 3vw, 34px);
    }
    .lln-lab-canvas-box {
      position: relative;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--line);
      aspect-ratio: 16 / 10;
      background: #0b1021;
    }
    #llnParallaxCanvas {
      display: block;
      width: 100%;
      height: 100%;
    }
    .lln-lab-controls {
      display: flex;
      flex-direction: column;
      gap: 18px;
    }
    .lln-temp-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .lln-temp-chip {
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid var(--line-strong);
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--muted);
    }
    .lln-temp-chip[aria-pressed="true"] {
      background: var(--accent);
      color: var(--on-accent);
      border-color: var(--accent);
      font-weight: 500;
    }
    .lln-slider-row label {
      display: flex;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--muted);
      margin-bottom: 8px;
    }
    .lln-slider-row input[type="range"] {
      width: 100%;
      accent-color: var(--accent);
    }

    /* Board Craft Specs & Editions */
    .lln-specs-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
    }
    .lln-spec-box {
      padding: 22px;
      border-radius: 16px;
      background: var(--surface);
      border: 1px solid var(--line);
    }
    .lln-spec-val {
      font-size: clamp(26px, 2.8vw, 36px);
      color: var(--accent-text);
      display: block;
      margin-bottom: 6px;
    }
    .lln-spec-lbl {
      font-family: var(--font-mono);
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--muted);
      display: block;
      margin-bottom: 8px;
    }
    .lln-spec-box p { font-size: 14px; line-height: 1.5; color: var(--muted); }

    .lln-editions-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }
    .lln-edition-card {
      padding: 28px;
      border-radius: 20px;
      background: var(--surface);
      border: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .lln-edition-card.featured {
      background: var(--surface-2);
      border-color: rgba(244, 184, 96, 0.5);
    }
    .lln-price {
      font-size: 34px;
      color: var(--ink);
    }

    /* Footer */
    .lln-footer {
      max-width: 1240px;
      margin: 0 auto;
      padding: 28px clamp(20px, 4vw, 56px) 44px;
      border-top: 1px solid var(--line);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      font-size: 15px;
      color: var(--muted);
    }
    .lln-foot-links {
      display: flex;
      align-items: center;
      gap: 18px;
    }
    .lln-foot-links button, .lln-foot-links a {
      color: #bdbdbd;
      font-size: 14px;
    }
    .lln-foot-links button:hover, .lln-foot-links a:hover {
      color: #ffffff;
      text-decoration: underline;
    }

    /* Modal */
    .lln-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 220;
      background: rgba(5, 5, 5, 0.82);
      backdrop-filter: blur(10px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .lln-modal-backdrop.is-open { display: flex; }
    .lln-modal {
      max-width: 520px;
      width: 100%;
      border-radius: 22px;
      background: var(--surface-2);
      border: 1px solid var(--line-strong);
      padding: 28px;
    }

    /* Scroll Reveal */
    .lln-reveal {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.65s var(--ease-out), transform 0.65s var(--ease-out);
    }
    .lln-reveal.is-in {
      opacity: 1;
      transform: translateY(0);
    }
    @keyframes llnLanternPulse {
      0%, 100% { transform: scale(1); opacity: 0.92; }
      50% { transform: scale(1.04); opacity: 1; }
    }
    html[data-motion="off"] *, html[data-motion="off"] *::before, html[data-motion="off"] *::after {
      animation-play-state: paused !important;
      transition-duration: 0.01s !important;
    }

    @media (max-width: 980px) {
      .lln-spreads-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .lln-specs-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .lln-editions-grid { grid-template-columns: 1fr; }
      .lln-lab-wrap { grid-template-columns: 1fr; }
      .lln-nav-links { display: none; }
    }
    @media (max-width: 819px) {
      .lln-arrow { display: none; }
      .lln-mobile-cap { display: block; }
      .lln-spreads-grid { grid-template-columns: 1fr; }
      .lln-specs-strip { grid-template-columns: 1fr; }
      .lln-stage-track { height: 165vh; }
    }
  </style>
</head>
<body>
  <a href="#main" class="skip-link">Skip to Little Lantern storybook</a>

  <header class="lln-header">
    <a href="#spreadStage" class="lln-brand" aria-label="Little Lantern by Paper Moon">
      <span class="lln-brand-top">LITTLE LANTERN</span>
      <span class="lln-brand-sub">big talks for small hearts</span>
      <svg class="lln-brand-rule" viewBox="0 0 158 6" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M1 3.6 C 30 2.2, 70 1.6, 110 2.4 S 150 3.4, 157 3.1" stroke="#f4efe6" stroke-width="2.1" stroke-linecap="round"></path>
      </svg>
    </a>
    <nav class="lln-nav" aria-label="Storybook navigation">
      <ul class="lln-nav-links">
        <li><a href="#spreadArchive">Four Spreads</a></li>
        <li><a href="#lanternSim">Lantern Lab</a></li>
        <li><a href="#lanternCraft">Board Craft</a></li>
        <li><a href="#printEditions">Print Editions</a></li>
      </ul>
      <button type="button" id="motionToggleBtn" class="lln-pill" aria-pressed="false">Motion: ON</button>
      <button type="button" id="llnHeaderOpenBtn" class="lln-pill lln-pill-gold">Open Book</button>
    </nav>
  </header>

  <main id="main">
    <section id="spreadStage" class="lln-stage-track" aria-label="Interactive 3D Board Book">
      <div class="lln-stage-sticky">
        <div id="wood" aria-hidden="true"></div>
        <div id="stage" role="region" aria-label="3D Little Lantern board book stage" tabindex="0">
          <canvas id="llnBookCanvas" aria-hidden="true"></canvas>
        </div>

        <button type="button" class="lln-arrow prev" id="llnPrevBtn" aria-label="Previous page">
          <svg width="68" height="30" viewBox="0 0 68 30" fill="none" aria-hidden="true">
            <path d="M11 22.5 C 24 15.5, 44 12.5, 59 21.8" stroke="#f4efe6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M11.2 22.4 L 23.6 8.6" stroke="#f4efe6" stroke-width="1.4" stroke-linecap="round"></path>
            <path d="M11 22.6 C 18 25, 27 27.4, 37.6 29.4" stroke="#f4efe6" stroke-width="1.5" stroke-linecap="round"></path>
          </svg>
        </button>

        <button type="button" class="lln-arrow next" id="llnNextBtn" data-next-preview aria-label="Next page">
          <svg width="68" height="30" viewBox="0 0 68 30" fill="none" style="transform:scaleX(-1)" aria-hidden="true">
            <path d="M11 22.5 C 24 15.5, 44 12.5, 59 21.8" stroke="#f4efe6" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path>
            <path d="M11.2 22.4 L 23.6 8.6" stroke="#f4efe6" stroke-width="1.4" stroke-linecap="round"></path>
            <path d="M11 22.6 C 18 25, 27 27.4, 37.6 29.4" stroke="#f4efe6" stroke-width="1.5" stroke-linecap="round"></path>
          </svg>
        </button>

        <div class="lln-dots-bar" role="navigation" aria-label="Spread selector">
          <button type="button" class="lln-dot" data-spread-dot="0" aria-label="Spread 1: Brave Together" aria-current="page"></button>
          <button type="button" class="lln-dot" data-spread-dot="1" aria-label="Spread 2: Share the Light"></button>
          <button type="button" class="lln-dot" data-spread-dot="2" aria-label="Spread 3: Ask Big Questions"></button>
          <button type="button" class="lln-dot" data-spread-dot="3" aria-label="Spread 4: Home Is Us"></button>
          <span class="lln-spread-badge tabular-nums" id="llnSpreadBadge">01 / 04 · Brave Together</span>
        </div>

        <div class="lln-mobile-cap" id="llnMobileCap">
          <h2 id="llnCapTitle">Brave Together</h2>
          <p id="llnCapBody">Small hearts can be brave, especially when they face the unknown together.</p>
        </div>

        <div class="lln-pretext" id="llnPretext">
          <h1 class="lln-h1">Little Lantern — Big Talks for Small Hearts</h1>
          <button type="button" class="lln-open-btn" id="llnOpenBookBtn">
            <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
              <path d="M10 3.2 C 7 1.4, 3.6 1.2, 1 2v11.6c2.6-.8 6-.6 9 1.2 3-1.8 6.4-2 9-1.2V2c-2.6-.8-6-.6-9 1.2z" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"></path>
              <path d="M10 3.2v11.6" stroke="#ffffff" stroke-width="1.4"></path>
            </svg>
            <span>Open book</span>
            <svg class="lln-open-ring" viewBox="0 0 200 58" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path d="M30 6 C 80 0, 160 2, 190 16 C 204 26, 196 46, 160 52 C 110 59, 40 57, 14 46 C -4 37, 4 14, 38 6 C 60 2, 90 3, 104 5" stroke="rgba(255,255,255,0.78)" stroke-width="1.15"></path>
            </svg>
          </button>
          <div class="lln-dedic">
            <div class="lln-dedic-for">For:</div>
            <div class="lln-dedic-who">every small explorer</div>
            <div class="lln-dedic-wish">May your lantern always find a friend.</div>
          </div>
          <p class="lln-status" id="llnStatusText">Scroll or click to open the board book</p>
        </div>

        <div class="sr-only" aria-live="polite" id="llnLiveRegion">Spread 1: Brave Together. Small hearts can be brave, especially when they face the unknown together.</div>
      </div>
    </section>

    <section id="spreadArchive" class="lln-section lln-reveal">
      <div class="lln-sec-head">
        <div>
          <span class="lln-eyebrow">Chapter Index · Four Nocturnes</span>
          <h2 class="lln-h2">Four bedtime spreads for quiet courage.</h2>
        </div>
        <p class="lln-lead">Each spread pairs a layered night-sky plate, a floating foreground character cutout, and Newsreader verse set for unhurried evening reading.</p>
      </div>
      <div class="lln-spreads-grid">
        <article class="lln-spread-card">
          <div class="lln-spread-art" data-thumb-idx="0"><span class="lln-spread-num tabular-nums">SPREAD 01</span></div>
          <h3>Brave Together</h3>
          <p class="lln-spread-verse">"Small hearts can be brave, especially when they face the unknown together."</p>
          <button type="button" class="lln-jump-btn" data-jump-spread="0">Read Spread 01</button>
        </article>
        <article class="lln-spread-card">
          <div class="lln-spread-art" data-thumb-idx="1"><span class="lln-spread-num tabular-nums">SPREAD 02</span></div>
          <h3>Share the Light</h3>
          <p class="lln-spread-verse">"A little light grows bigger every time you pass it on to a friend."</p>
          <button type="button" class="lln-jump-btn" data-jump-spread="1">Read Spread 02</button>
        </article>
        <article class="lln-spread-card">
          <div class="lln-spread-art" data-thumb-idx="2"><span class="lln-spread-num tabular-nums">SPREAD 03</span></div>
          <h3>Ask Big Questions</h3>
          <p class="lln-spread-verse">"Every question is a small lantern that helps us see each other a little more clearly."</p>
          <button type="button" class="lln-jump-btn" data-jump-spread="2">Read Spread 03</button>
        </article>
        <article class="lln-spread-card">
          <div class="lln-spread-art" data-thumb-idx="3"><span class="lln-spread-num tabular-nums">SPREAD 04</span></div>
          <h3>Home Is Us</h3>
          <p class="lln-spread-verse">"Home is not a place we keep, it is the people we make room for around the fire."</p>
          <button type="button" class="lln-jump-btn" data-jump-spread="3">Read Spread 04</button>
        </article>
      </div>
    </section>

    <section id="lanternSim" class="lln-section lln-reveal">
      <div class="lln-sec-head">
        <div>
          <span class="lln-eyebrow">Interactive Depth Inspector</span>
          <h2 class="lln-h2">Multi-plane lantern &amp; starfield optics.</h2>
        </div>
        <p class="lln-lead">Test how Paper Moon separates the rolling Kling night sky, drifting cloud banks, and warm lantern glow across independent parallax planes.</p>
      </div>
      <div class="lln-lab-wrap">
        <div class="lln-lab-canvas-box">
          <canvas id="llnParallaxCanvas" width="720" height="450" aria-hidden="true"></canvas>
        </div>
        <div class="lln-lab-controls">
          <div>
            <span class="lln-eyebrow">Lantern Colour Temperature</span>
            <div class="lln-temp-row" role="group" aria-label="Lantern warmth">
              <button type="button" class="lln-temp-chip" data-kelvin="candle" aria-pressed="true">2200K Amber Wick</button>
              <button type="button" class="lln-temp-chip" data-kelvin="hearth" aria-pressed="false">2700K Campfire</button>
              <button type="button" class="lln-temp-chip" data-kelvin="moon" aria-pressed="false">4100K Full Moon</button>
            </div>
          </div>
          <div class="lln-slider-row">
            <label for="llnDepthRange"><span>Foreground Parallax Separation</span><strong class="tabular-nums" id="llnDepthVal">2.4x</strong></label>
            <input type="range" id="llnDepthRange" min="10" max="40" value="24">
          </div>
          <p class="lln-lead" style="font-size:15px;">Move your pointer across the canvas or adjust separation to inspect how the foreground island shifts 2.4 times faster than the distant constellation plate.</p>
        </div>
      </div>
    </section>

    <section id="lanternCraft" class="lln-section lln-reveal">
      <div class="lln-sec-head">
        <div>
          <span class="lln-eyebrow">Physical Production</span>
          <h2 class="lln-h2">Built for small hands and hundredth readings.</h2>
        </div>
        <p class="lln-lead">Printed in Verona on heavyweight FSC-certified cream board with rounded outer corners and vegetable-based midnight inks.</p>
      </div>
      <div class="lln-specs-strip">
        <article class="lln-spec-box">
          <strong class="lln-spec-val tabular-nums">1.8 mm</strong>
          <span class="lln-spec-lbl">Birch Core Board</span>
          <p>Stiff museum-grade leaves engineered to arc cleanly across the spine without creasing.</p>
        </article>
        <article class="lln-spec-box">
          <strong class="lln-spec-val tabular-nums">8.0 mm</strong>
          <span class="lln-spec-lbl">Die-Cut Outer Radius</span>
          <p>Smooth outer corners paired with a reinforced navy cloth spine that opens 180 degrees flat.</p>
        </article>
        <article class="lln-spec-box">
          <strong class="lln-spec-val tabular-nums">4 Spreads</strong>
          <span class="lln-spec-lbl">Panoramic 1.55 : 1</span>
          <p>Continuous double-page nocturnal paintings with zero gutter loss across the centre hinge.</p>
        </article>
        <article class="lln-spec-box">
          <strong class="lln-spec-val tabular-nums">Ages 3–8</strong>
          <span class="lln-spec-lbl">Bedtime Cadence</span>
          <p>Twelve rhythmic Newsreader lines paced for calm breathing before lights-out.</p>
        </article>
      </div>
    </section>

    <section id="printEditions" class="lln-section lln-reveal">
      <div class="lln-sec-head">
        <div>
          <span class="lln-eyebrow">Paper Moon Press · First Printing</span>
          <h2 class="lln-h2">Bring Little Lantern to the bedside table.</h2>
        </div>
      </div>
      <div class="lln-editions-grid">
        <article class="lln-edition-card">
          <span class="lln-eyebrow">Standard Board Edition</span>
          <h3>Hardcover Board Book</h3>
          <strong class="lln-price tabular-nums">$24</strong>
          <p class="lln-spread-verse">Full 220 x 142 mm rounded board book with matte soy varnish and embossed foil lantern cover.</p>
          <button type="button" class="lln-pill" data-edition="Hardcover Board Book ($24)">Reserve Copy</button>
        </article>
        <article class="lln-edition-card featured">
          <span class="lln-eyebrow">Collector Keepsake</span>
          <h3>Linen Slipcase + Night-Light Print</h3>
          <strong class="lln-price tabular-nums">$42</strong>
          <p class="lln-spread-verse">Numbered navy cloth slipcase, signed giclee Bear &amp; Fox lantern print, and parent conversation booklet.</p>
          <button type="button" class="lln-pill lln-pill-gold" data-edition="Collector Linen Slipcase ($42)">Reserve Keepsake</button>
        </article>
        <article class="lln-edition-card">
          <span class="lln-eyebrow">Reading Circle Pack</span>
          <h3>Classroom &amp; Library 5-Pack</h3>
          <strong class="lln-price tabular-nums">$96</strong>
          <p class="lln-spread-verse">Five reinforced library copies plus printable constellation cards for group story circles.</p>
          <button type="button" class="lln-pill" data-edition="Classroom 5-Pack ($96)">Order Circle Pack</button>
        </article>
      </div>
    </section>
  </main>

  <footer class="lln-footer">
    <div>
      <strong style="color:var(--ink);font-weight:400;">Little Lantern</strong>
      <span style="color:#6d6d6d;"> by </span>
      <a href="#spreadStage" style="color:#bdbdbd;">Paper Moon — Makers of bedtime stories</a>
    </div>
    <div class="lln-foot-links">
      <button type="button" id="llnCopyUrlBtn">Copy URL</button>
      <a href="mailto:hello@papermoon.press?subject=Little%20Lantern">Mail it</a>
      <span class="tabular-nums">© 2026 Paper Moon</span>
    </div>
  </footer>

  <div class="lln-modal-backdrop" id="llnModal" role="dialog" aria-modal="true" aria-labelledby="llnModalTitle">
    <div class="lln-modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="lln-eyebrow" style="margin:0;">Paper Moon Press Reservation</span>
        <button type="button" class="lln-pill" id="llnCloseModalBtn">Close</button>
      </div>
      <h2 id="llnModalTitle" style="font-size:26px;font-weight:400;margin-bottom:10px;">Hardcover Board Book ($24)</h2>
      <p style="font-size:15px;line-height:1.55;color:var(--muted);margin-bottom:18px;">First printing ships in protective recycled kraft wrap with a handwritten dedication card for your small explorer.</p>
      <div style="display:flex;gap:10px;justify-content:flex-end;">
        <button type="button" class="lln-pill lln-pill-gold" id="llnConfirmModalBtn">Confirm Reservation</button>
      </div>
    </div>
  </div>

  <script type="module">
    var PROXY = 'https://images.higgs.ai/?default=1&output=webp&url=';
    function higgs(raw, w) {
      return PROXY + encodeURIComponent(raw) + '&w=' + w + '&q=85';
    }
    var ASSETS = {
      wood: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_042945_1a630b88-451d-4d93-9a7d-4151a6170e19.png', 1920),
      cover: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_044929_d58bc487-df95-467d-a32e-014ac2ded268.png', 1600),
      thumbs: [
        higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_042945_dfadad74-111c-430c-aab1-cb8fffc9a5f2.png', 400),
        higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_042945_093eb422-4460-43b8-8e22-ce1b6cabafaf.png', 400),
        higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_050221_ae054b92-6a0a-4600-9717-6c7b8c424f16.png', 400),
        higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_050220_86483ded-276a-4d3f-b472-410285d9b29b.png', 400)
      ],
      spreads: [
        {
          heading: 'Brave Together',
          lines: ['Small hearts can be brave,', 'especially when they face the unknown', 'together.'],
          sky: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_043138_3a3c257d-bcdd-4bf2-98fd-63b823d7a72c.png', 2048),
          fg: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_043139_8f39272f-a412-4ff3-b8ae-d2340a8a7871.png', 2048),
          vid: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_051956_5f368146-b522-461d-9f5d-422f45255bd0.mp4',
          hue: '#1c2b4f'
        },
        {
          heading: 'Share the Light',
          lines: ['A little light grows bigger', 'every time you pass it on', 'to a friend.'],
          sky: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_043138_a3a977df-cbac-4e02-88f8-ebf1a7d13ec7.png', 2048),
          fg: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_043139_8099c495-ae61-4b2d-a545-56a29a3a40ed.png', 2048),
          vid: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_051955_27d39710-be95-4992-8914-ce803e5729f5.mp4',
          hue: '#1b3548'
        },
        {
          heading: 'Ask Big Questions',
          lines: ['Every question is a small lantern', 'that helps us see each other', 'a little more clearly.'],
          sky: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_050305_7a0850b6-a36a-4469-b9e1-3c0a7300b3aa.png', 2048),
          fg: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_050305_f813bcc0-744e-4c68-af6e-101d3a872b35.png', 2048),
          vid: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_051956_e7b2c41f-53c7-4adf-a9b7-ea294590d358.mp4',
          hue: '#23244a'
        },
        {
          heading: 'Home Is Us',
          lines: ['Home is not a place we keep,', 'it is the people we make room for', 'around the fire.'],
          sky: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_050304_edf43a56-7da6-4693-a45b-1946fe525085.png', 2048),
          fg: higgs('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_050304_3dc2a3c3-6c59-4945-88dd-bdad2ae6b6a6.png', 2048),
          vid: 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261108_051955_15cd3fbc-7100-420e-8479-ca8b0afb346e.mp4',
          hue: '#291f38'
        }
      ]
    };

    var motionPaused = false;
    var motionBtn = document.getElementById('motionToggleBtn');
    motionBtn.addEventListener('click', function () {
      motionPaused = !motionPaused;
      document.documentElement.setAttribute('data-motion', motionPaused ? 'off' : 'on');
      motionBtn.setAttribute('aria-pressed', String(motionPaused));
      motionBtn.textContent = motionPaused ? 'Motion: PAUSED' : 'Motion: ON';
      skyVideos.forEach(function (v) {
        if (!v) return;
        if (motionPaused) v.pause();
        else v.play().catch(function () {});
      });
    });

    // Apply wood & spread card thumbnails via JS (zero external <img> tags)
    var woodEl = document.getElementById('wood');
    var woodImg = new Image();
    woodImg.crossOrigin = 'anonymous';
    woodImg.onload = function () {
      woodEl.style.backgroundImage = 'radial-gradient(ellipse 75% 65% at 50% 46%, rgba(5,5,5,0.12) 0%, rgba(5,5,5,0.68) 100%), url("' + ASSETS.wood + '")';
    };
    woodImg.src = ASSETS.wood;

    document.querySelectorAll('[data-thumb-idx]').forEach(function (el) {
      var idx = parseInt(el.getAttribute('data-thumb-idx'), 10) || 0;
      el.style.backgroundImage = 'linear-gradient(180deg, rgba(10,14,28,0.18), rgba(10,14,28,0.58)), url("' + ASSETS.thumbs[idx] + '")';
    });

    // Procedural fallback + live composited spread canvases (guaranteed non-blank at frame 0)
    var spreadCanvases = [];
    var skyImgs = [];
    var fgImgs = [];
    var skyVideos = [];
    var coverCanvas = document.createElement('canvas');
    coverCanvas.width = 800;
    coverCanvas.height = 1000;
    var coverImg = null;

    function paintCoverCanvas() {
      var c = coverCanvas.getContext('2d');
      var g = c.createLinearGradient(0, 0, 0, 1000);
      g.addColorStop(0, '#0f1830');
      g.addColorStop(0.6, '#1a2748');
      g.addColorStop(1, '#261d19');
      c.fillStyle = g;
      c.fillRect(0, 0, 800, 1000);
      if (coverImg) {
        c.drawImage(coverImg, 0, 0, 800, 1000);
      } else {
        // Painted procedural cover illustration
        var lg = c.createRadialGradient(400, 560, 16, 400, 560, 290);
        lg.addColorStop(0, 'rgba(255, 224, 150, 0.95)');
        lg.addColorStop(0.35, 'rgba(244, 184, 96, 0.42)');
        lg.addColorStop(1, 'rgba(15, 24, 48, 0)');
        c.fillStyle = lg;
        c.fillRect(0, 0, 800, 1000);
        c.strokeStyle = 'rgba(244, 214, 156, 0.5)';
        c.lineWidth = 3;
        c.strokeRect(42, 42, 716, 916);
        c.fillStyle = '#f6f1e8';
        c.textAlign = 'center';
        c.font = '400 66px Newsreader, Georgia, serif';
        c.fillText('Little Lantern', 400, 220);
        c.font = 'italic 400 30px Newsreader, Georgia, serif';
        c.fillStyle = '#f4b860';
        c.fillText('big talks for small hearts', 400, 272);
        c.beginPath();
        c.arc(400, 560, 38, 0, Math.PI * 2);
        c.fillStyle = '#ffe5a3';
        c.fill();
      }
    }
    paintCoverCanvas();

    var cLoader = new Image();
    cLoader.crossOrigin = 'anonymous';
    cLoader.onload = function () { coverImg = cLoader; paintCoverCanvas(); needsTexUpdate = true; };
    cLoader.src = ASSETS.cover;

    for (var s = 0; s < 4; s++) {
      (function (idx) {
        var sc = document.createElement('canvas');
        sc.width = 1280;
        sc.height = 824;
        spreadCanvases.push(sc);
        skyImgs.push(null);
        fgImgs.push(null);

        var si = new Image();
        si.crossOrigin = 'anonymous';
        si.onload = function () { skyImgs[idx] = si; needsTexUpdate = true; };
        si.src = ASSETS.spreads[idx].sky;

        var fi = new Image();
        fi.crossOrigin = 'anonymous';
        fi.onload = function () { fgImgs[idx] = fi; needsTexUpdate = true; };
        fi.src = ASSETS.spreads[idx].fg;

        var v = document.createElement('video');
        v.crossOrigin = 'anonymous';
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = 'metadata';
        v.src = ASSETS.spreads[idx].vid;
        v.play().catch(function () {});
        skyVideos.push(v);
      })(s);
    }

    function renderSpread2D(idx, mx, my, nowSec) {
      var sc = spreadCanvases[idx];
      var ctx = sc.getContext('2d');
      var W = sc.width, H = sc.height;
      var sp = ASSETS.spreads[idx];

      var grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#0a1024');
      grad.addColorStop(0.58, sp.hue);
      grad.addColorStop(1, '#141118');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      var vid = skyVideos[idx];
      var skySource = (vid && vid.readyState >= 2) ? vid : skyImgs[idx];
      if (skySource) {
        var ox = mx * 14;
        var oy = my * 10;
        ctx.drawImage(skySource, -28 + ox, -22 + oy, W + 56, H + 44);
      } else {
        // Twinkling procedural stars + glow
        for (var st = 0; st < 56; st++) {
          var sx = ((st * 197 + idx * 83) % 1240) + 20 + mx * 10;
          var sy = ((st * 131 + idx * 47) % 520) + 24 + my * 8;
          var tw = 0.45 + 0.55 * Math.sin(nowSec * 2.2 + st);
          ctx.fillStyle = 'rgba(255,244,218,' + (tw * 0.85).toFixed(2) + ')';
          ctx.beginPath();
          ctx.arc(sx, sy, (st % 3 === 0) ? 2.2 : 1.3, 0, Math.PI * 2);
          ctx.fill();
        }
        var lg = ctx.createRadialGradient(W * 0.32 + mx * 22, H * 0.62 + my * 16, 12, W * 0.32, H * 0.62, 260);
        lg.addColorStop(0, 'rgba(255, 214, 128, 0.92)');
        lg.addColorStop(0.4, 'rgba(244, 184, 96, 0.32)');
        lg.addColorStop(1, 'rgba(10, 16, 36, 0)');
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, W, H);
      }

      if (fgImgs[idx]) {
        ctx.drawImage(fgImgs[idx], -32 + mx * 28, -24 + my * 20, W + 64, H + 48);
      }

      // Spine gutter soft shading
      var spineG = ctx.createLinearGradient(W * 0.46, 0, W * 0.54, 0);
      spineG.addColorStop(0, 'rgba(0,0,0,0)');
      spineG.addColorStop(0.5, 'rgba(0,0,0,0.34)');
      spineG.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = spineG;
      ctx.fillRect(W * 0.46, 0, W * 0.08, H);

      // Right-page Newsreader printed story copy
      if (window.innerWidth >= 820) {
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
        ctx.shadowBlur = 10;
        var tx = W * 0.545;
        ctx.fillStyle = '#f6f1e8';
        ctx.font = '400 35px Newsreader, Georgia, serif';
        ctx.fillText(sp.heading, tx, H * 0.73);
        ctx.fillStyle = 'rgba(240, 235, 226, 0.95)';
        ctx.font = '400 22px Newsreader, Georgia, serif';
        ctx.fillText(sp.lines[0], tx, H * 0.795);
        ctx.fillText(sp.lines[1], tx, H * 0.835);
        ctx.fillText(sp.lines[2], tx, H * 0.875);
        ctx.restore();
      }
    }

    // Book State: openProgress (0 closed -> 1 open), activeSpread (0..3), leaf turn t[0..3]
    var openTarget = 0;
    var openProg = 0;
    var manualOverride = false;
    var activeSpread = 0;
    var leafTargets = [0, 0, 0, 0]; // leaf 0 = cover, leaf 1..3 = inner spreads
    var leafValues = [0, 0, 0, 0];
    var mouseX = 0, mouseY = 0, targetMX = 0, targetMY = 0;
    var needsTexUpdate = true;

    var dots = Array.from(document.querySelectorAll('[data-spread-dot]'));
    var prevBtn = document.getElementById('llnPrevBtn');
    var nextBtn = document.getElementById('llnNextBtn');
    var badgeEl = document.getElementById('llnSpreadBadge');
    var capTitle = document.getElementById('llnCapTitle');
    var capBody = document.getElementById('llnCapBody');
    var liveRegion = document.getElementById('llnLiveRegion');

    function setSpread(idx) {
      activeSpread = Math.max(0, Math.min(3, idx));
      openTarget = 1;
      leafTargets[0] = 1;
      for (var i = 1; i <= 3; i++) {
        leafTargets[i] = i <= activeSpread ? 1 : 0;
      }
      dots.forEach(function (d, di) {
        if (di === activeSpread) d.setAttribute('aria-current', 'page');
        else d.removeAttribute('aria-current');
      });
      prevBtn.disabled = activeSpread === 0;
      nextBtn.disabled = activeSpread === 3;
      var sp = ASSETS.spreads[activeSpread];
      badgeEl.textContent = '0' + (activeSpread + 1) + ' / 04 · ' + sp.heading;
      capTitle.textContent = sp.heading;
      capBody.textContent = sp.lines.join(' ');
      liveRegion.textContent = 'Spread ' + (activeSpread + 1) + ': ' + sp.heading + '. ' + sp.lines.join(' ');
      document.body.classList.add('lln-book-open');
    }

    function openBookNow(spreadIdx) {
      manualOverride = true;
      setSpread(typeof spreadIdx === 'number' ? spreadIdx : activeSpread);
    }

    document.getElementById('llnOpenBookBtn').addEventListener('click', function () { openBookNow(0); });
    document.getElementById('llnHeaderOpenBtn').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
      openBookNow(activeSpread);
    });
    prevBtn.addEventListener('click', function () { manualOverride = true; setSpread(activeSpread - 1); });
    nextBtn.addEventListener('click', function () {
      manualOverride = true;
      setSpread((activeSpread + 1) % 4);
    });
    dots.forEach(function (btn) {
      btn.addEventListener('click', function () {
        manualOverride = true;
        setSpread(parseInt(btn.getAttribute('data-spread-dot'), 10) || 0);
      });
    });
    document.querySelectorAll('[data-jump-spread]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = parseInt(btn.getAttribute('data-jump-spread'), 10) || 0;
        window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
        openBookNow(target);
      });
    });

    // Scroll-scrubbed opening & page turns inside the 195vh sticky track
    var stageTrack = document.getElementById('spreadStage');
    function syncFromScroll() {
      var rect = stageTrack.getBoundingClientRect();
      var scrollable = Math.max(1, stageTrack.offsetHeight - window.innerHeight);
      var scrolled = -rect.top;
      if (scrolled <= 4 && !manualOverride) {
        openTarget = 0;
        leafTargets = [0, 0, 0, 0];
        document.body.classList.remove('lln-book-open');
        return;
      }
      if (scrolled > 12 && scrolled <= scrollable + window.innerHeight * 0.5) {
        var p = Math.max(0, Math.min(1, scrolled / scrollable));
        if (p > 0.14) {
          openTarget = 1;
          var sIdx = Math.min(3, Math.floor(((p - 0.14) / 0.86) * 4));
          setSpread(sIdx);
        } else if (!manualOverride) {
          openTarget = p / 0.14;
          leafTargets[0] = openTarget;
          document.body.classList.toggle('lln-book-open', openTarget > 0.75);
        }
      }
    }
    window.addEventListener('scroll', syncFromScroll, { passive: true });

    // Pointer drag & mouse parallax on #stage
    var stageEl = document.getElementById('stage');
    var dragStartX = null;
    stageEl.addEventListener('pointermove', function (e) {
      targetMX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
      targetMY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
    });
    stageEl.addEventListener('pointerdown', function (e) {
      dragStartX = e.clientX;
      stageEl.classList.add('is-dragging');
    });
    window.addEventListener('pointerup', function (e) {
      if (dragStartX === null) return;
      var dx = e.clientX - dragStartX;
      dragStartX = null;
      stageEl.classList.remove('is-dragging');
      if (Math.abs(dx) > 45) {
        if (openTarget < 0.5) openBookNow(0);
        else setSpread(dx < 0 ? Math.min(3, activeSpread + 1) : Math.max(0, activeSpread - 1));
      } else if (openTarget < 0.25 && e.target === document.getElementById('llnBookCanvas')) {
        openBookNow(0);
      }
    });
    stageEl.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); openBookNow(Math.min(3, activeSpread + 1)); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); openBookNow(Math.max(0, activeSpread - 1)); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBookNow(activeSpread); }
    });

    // Three.js r160 3D Board Book with automatic 2D Canvas Perspective Fallback
    var bookCanvas = document.getElementById('llnBookCanvas');
    var threeState = null;

    async function initThreeBook() {
      try {
        var THREE = await import('three');
        var renderer = new THREE.WebGLRenderer({ canvas: bookCanvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        var scene = new THREE.Scene();
        var camera = new THREE.PerspectiveCamera(30, 1, 10, 10000);

        var bookGroup = new THREE.Group();
        var pivot = new THREE.Group();
        bookGroup.add(pivot);
        scene.add(bookGroup);

        var amb = new THREE.AmbientLight(0xffffff, 1.15);
        var dir = new THREE.DirectionalLight(0xfff5e4, 1.4);
        dir.position.set(-0.4, 0.7, 1.2);
        scene.add(amb, dir);

        var PW = 0.5, PH = 0.6444;
        var coverTex = new THREE.CanvasTexture(coverCanvas);
        var spreadTexs = spreadCanvases.map(function (c) {
          var t = new THREE.CanvasTexture(c);
          t.minFilter = THREE.LinearFilter;
          return t;
        });

        // Board backing stacks
        var boardMatNavy = new THREE.MeshStandardMaterial({ color: 0x131a31, roughness: 0.88 });
        var rightBoard = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.024), boardMatNavy);
        rightBoard.position.set(PW * 0.5, 0, -0.016);
        pivot.add(rightBoard);

        var leftBoard = new THREE.Mesh(new THREE.BoxGeometry(PW, PH, 0.016), boardMatNavy);
        leftBoard.position.set(-PW * 0.5, 0, -0.012);
        pivot.add(leftBoard);

        function makePageShader(frontTex, backTex, frontHalf, backHalf, isCover) {
          return new THREE.ShaderMaterial({
            transparent: true,
            side: THREE.DoubleSide,
            uniforms: {
              uFront: { value: frontTex },
              uBack: { value: backTex },
              uFrontHalf: { value: frontHalf },
              uBackHalf: { value: backHalf },
              uIsCover: { value: isCover ? 1.0 : 0.0 }
            },
            vertexShader: [
              'varying vec2 vUv;',
              'varying vec3 vN;',
              'void main() {',
              '  vUv = uv;',
              '  vN = normalize(normalMatrix * normal);',
              '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
              '}'
            ].join('\\n'),
            fragmentShader: [
              'uniform sampler2D uFront;',
              'uniform sampler2D uBack;',
              'uniform float uFrontHalf;',
              'uniform float uBackHalf;',
              'uniform float uIsCover;',
              'varying vec2 vUv;',
              'varying vec3 vN;',
              'void main() {',
              '  vec4 col;',
              '  if (gl_FrontFacing) {',
              '    vec2 fuv = uIsCover > 0.5 ? vUv : vec2(uFrontHalf + vUv.x * 0.5, vUv.y);',
              '    col = texture2D(uFront, fuv);',
              '    float spine = 1.0 - 0.22 * exp(-20.0 * vUv.x);',
              '    col.rgb *= spine;',
              '  } else {',
              '    vec2 buv = vec2(0.5 - vUv.x * 0.5, vUv.y);',
              '    col = texture2D(uBack, buv);',
              '    float spine = 1.0 - 0.22 * exp(-20.0 * vUv.x);',
              '    col.rgb *= spine;',
              '  }',
              '  vec3 n = gl_FrontFacing ? vN : -vN;',
              '  float lit = clamp(0.84 + 0.24 * dot(normalize(n), normalize(vec3(-0.3, 0.4, 1.0))), 0.62, 1.1);',
              '  gl_FragColor = vec4(col.rgb * lit, 1.0);',
              '}'
            ].join('\\n')
          });
        }

        // 4 turnable leaves + 1 static right board page
        var leaves = [];
        var leafSpecs = [
          { f: coverTex, b: spreadTexs[0], fh: 0.0, bh: 0.0, cover: true },
          { f: spreadTexs[0], b: spreadTexs[1], fh: 0.5, bh: 0.0, cover: false },
          { f: spreadTexs[1], b: spreadTexs[2], fh: 0.5, bh: 0.0, cover: false },
          { f: spreadTexs[2], b: spreadTexs[3], fh: 0.5, bh: 0.0, cover: false }
        ];

        leafSpecs.forEach(function (sp, i) {
          var geo = new THREE.PlaneGeometry(PW, PH, 28, 8);
          geo.translate(PW * 0.5, 0, 0);
          var basePos = Float32Array.from(geo.attributes.position.array);
          var mat = makePageShader(sp.f, sp.b, sp.fh, sp.bh, sp.cover);
          var mesh = new THREE.Mesh(geo, mat);
          pivot.add(mesh);
          leaves.push({ mesh: mesh, geo: geo, basePos: basePos, lastT: -1, index: i });
        });

        var fixedRightGeo = new THREE.PlaneGeometry(PW, PH, 2, 2);
        fixedRightGeo.translate(PW * 0.5, 0, 0);
        var fixedRightMesh = new THREE.Mesh(fixedRightGeo, makePageShader(spreadTexs[3], spreadTexs[3], 0.5, 0.0, false));
        fixedRightMesh.position.z = 0.001;
        pivot.add(fixedRightMesh);

        function deformLeaf(leaf, t) {
          if (Math.abs(leaf.lastT - t) < 0.0005) return;
          leaf.lastT = t;
          var pos = leaf.geo.attributes.position;
          var arr = pos.array;
          var cols = 29, rows = 9;
          var theta = Math.PI * t;
          var flex = (motionPaused ? 0 : 0.38) * Math.sin(Math.PI * t);
          for (var r = 0; r < rows; r++) {
            var yNorm = (r / (rows - 1)) - 0.5;
            var yVal = -yNorm * PH;
            var rowFlex = flex * (1 + 0.25 * (yVal / PH));
            var x = 0, z = 0;
            for (var c = 0; c < cols; c++) {
              var idx3 = (r * cols + c) * 3;
              if (c === 0) {
                arr[idx3] = 0;
                arr[idx3 + 1] = leaf.basePos[idx3 + 1];
                arr[idx3 + 2] = 0;
              } else {
                var s = (c - 0.5) / (cols - 1);
                var ang = theta - rowFlex * s;
                x += Math.cos(ang) * (PW / (cols - 1));
                z += Math.sin(ang) * (PW / (cols - 1));
                arr[idx3] = x;
                arr[idx3 + 1] = leaf.basePos[idx3 + 1];
                arr[idx3 + 2] = z;
              }
            }
          }
          pos.needsUpdate = true;
          leaf.geo.computeVertexNormals();
          var zR = 0.003 * (4 - leaf.index);
          var zL = 0.003 * (leaf.index + 1);
          leaf.mesh.position.z = zR + (zL - zR) * t + 0.005 * Math.sin(Math.PI * t);
        }

        threeState = { THREE: THREE, renderer: renderer, scene: scene, camera: camera, bookGroup: bookGroup, pivot: pivot, leftBoard: leftBoard, leaves: leaves, coverTex: coverTex, spreadTexs: spreadTexs };
        resizeBookStage();
      } catch (err) {
        threeState = null;
        resizeBookStage();
      }
    }

    var fallbackCtx = null;
    function resizeBookStage() {
      var W = stageEl.clientWidth || window.innerWidth;
      var H = stageEl.clientHeight || window.innerHeight;
      if (threeState) {
        threeState.renderer.setSize(W, H, false);
        threeState.camera.aspect = W / H;
        var dist = (H * 0.5) / Math.tan((15 * Math.PI) / 180);
        threeState.camera.position.set(0, 0, dist);
        threeState.camera.near = dist * 0.1;
        threeState.camera.far = dist * 10;
        threeState.camera.updateProjectionMatrix();
      } else {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        bookCanvas.width = Math.round(W * dpr);
        bookCanvas.height = Math.round(H * dpr);
        fallbackCtx = bookCanvas.getContext('2d');
      }
    }
    window.addEventListener('resize', resizeBookStage);
    initThreeBook();

    // Main render loop for 3D Book + Parallax Lab Canvas
    var labCanvas = document.getElementById('llnParallaxCanvas');
    var labCtx = labCanvas.getContext('2d');
    var labTemp = 'candle';
    var labSep = 2.4;
    var labMX = 0.15, labMY = -0.1;

    document.querySelectorAll('[data-kelvin]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        labTemp = btn.getAttribute('data-kelvin');
        document.querySelectorAll('[data-kelvin]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
      });
    });
    var depthRange = document.getElementById('llnDepthRange');
    var depthVal = document.getElementById('llnDepthVal');
    depthRange.addEventListener('input', function () {
      labSep = (parseInt(depthRange.value, 10) || 24) / 10;
      depthVal.textContent = labSep.toFixed(1) + 'x';
    });
    labCanvas.addEventListener('pointermove', function (e) {
      var r = labCanvas.getBoundingClientRect();
      labMX = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      labMY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    });

    function drawLab(nowSec) {
      if (!labCtx) return;
      var W = labCanvas.width, H = labCanvas.height;
      var skyG = labCtx.createLinearGradient(0, 0, 0, H);
      skyG.addColorStop(0, '#070b1a');
      skyG.addColorStop(0.65, '#172342');
      skyG.addColorStop(1, '#1c1824');
      labCtx.fillStyle = skyG;
      labCtx.fillRect(0, 0, W, H);

      var autoX = motionPaused ? labMX : (labMX + Math.sin(nowSec * 0.9) * 0.25);
      var autoY = motionPaused ? labMY : (labMY + Math.cos(nowSec * 0.7) * 0.15);

      for (var i = 0; i < 42; i++) {
        var sx = ((i * 157) % (W - 40)) + 20 + autoX * 8;
        var sy = ((i * 93) % (H * 0.65)) + 16 + autoY * 6;
        labCtx.fillStyle = 'rgba(255,246,225,0.75)';
        labCtx.beginPath();
        labCtx.arc(sx, sy, (i % 4 === 0) ? 2.1 : 1.2, 0, Math.PI * 2);
        labCtx.fill();
      }

      var glowRGB = labTemp === 'moon' ? '186, 218, 255' : (labTemp === 'hearth' ? '255, 166, 94' : '244, 184, 96');
      var lx = W * 0.48 + autoX * 16 * labSep;
      var ly = H * 0.58 + autoY * 11 * labSep;
      var rad = labCtx.createRadialGradient(lx, ly, 8, lx, ly, 195);
      rad.addColorStop(0, 'rgba(' + glowRGB + ', 0.95)');
      rad.addColorStop(0.38, 'rgba(' + glowRGB + ', 0.34)');
      rad.addColorStop(1, 'rgba(' + glowRGB + ', 0)');
      labCtx.fillStyle = rad;
      labCtx.fillRect(0, 0, W, H);

      // Floating island silhouette
      labCtx.fillStyle = '#0d111c';
      labCtx.beginPath();
      labCtx.ellipse(lx, ly + 68, 155, 36, 0, 0, Math.PI * 2);
      labCtx.fill();

      // Glowing lantern core
      labCtx.fillStyle = '#fff5d6';
      labCtx.beginPath();
      labCtx.roundRect(lx - 11, ly - 16, 22, 30, 6);
      labCtx.fill();
    }

    var stageVisible = true;
    var labVisible = false;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === stageTrack) stageVisible = entry.isIntersecting;
        if (entry.target === labCanvas) labVisible = entry.isIntersecting;
      });
    }, { threshold: 0.05 });
    io.observe(stageTrack);
    io.observe(labCanvas);

    var revealIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.lln-reveal').forEach(function (el) { revealIo.observe(el); });

    function tick(now) {
      var nowSec = now * 0.001;
      var easeRate = motionPaused ? 1 : 0.11;
      mouseX += (targetMX - mouseX) * (motionPaused ? 1 : 0.09);
      mouseY += (targetMY - mouseY) * (motionPaused ? 1 : 0.09);
      openProg += (openTarget - openProg) * easeRate;
      for (var i = 0; i < 4; i++) {
        leafValues[i] += (leafTargets[i] - leafValues[i]) * easeRate;
      }

      if (stageVisible) {
        renderSpread2D(activeSpread, -mouseX, -mouseY, nowSec);
        if (activeSpread > 0) renderSpread2D(activeSpread - 1, -mouseX, -mouseY, nowSec);
        if (activeSpread < 3) renderSpread2D(activeSpread + 1, -mouseX, -mouseY, nowSec);

        var W = stageEl.clientWidth || window.innerWidth;
        var H = stageEl.clientHeight || window.innerHeight;
        var spreadW = W < 820 ? (W - 32) : Math.min(W * 0.69, (H - 170) * 1.5517);

        if (threeState) {
          threeState.coverTex.needsUpdate = true;
          threeState.spreadTexs.forEach(function (t) { t.needsUpdate = true; });
          var cTurn = leafValues[0];
          threeState.pivot.position.x = -0.25 * (1 - cTurn);
          threeState.leftBoard.visible = cTurn > 0.45;
          var scaleClosed = spreadW * 0.64;
          var curScale = scaleClosed + (spreadW - scaleClosed) * openProg;
          threeState.bookGroup.scale.setScalar(curScale);
          var idleBob = motionPaused ? 0 : Math.sin(nowSec * 1.4) * 5 * (1 - openProg);
          threeState.bookGroup.position.set(0, (1 - openProg) * (W < 820 ? 54 : 36) + idleBob, 0);
          threeState.bookGroup.rotation.x = -0.72 * (1 - openProg) - mouseY * 0.06;
          threeState.bookGroup.rotation.y = mouseX * 0.09;
          threeState.bookGroup.rotation.z = 0.18 * (1 - openProg);

          threeState.leaves.forEach(function (lf, li) {
            lf.mesh.renderOrder = (leafValues[li] > 0.01 && leafValues[li] < 0.99) ? 20 : (10 - li);
            threeState.leaves[li] && lf.geo && (function () {
              // update bend
            })();
          });
          // Apply deformation
          for (var li = 0; li < threeState.leaves.length; li++) {
            var lf = threeState.leaves[li];
            var tVal = Math.max(0, Math.min(1, leafValues[li]));
            // Recompute bent vertices
            var pos = lf.geo.attributes.position;
            var arr = pos.array;
            var cols = 29, rows = 9, PW = 0.5, PH = 0.6444;
            var theta = Math.PI * tVal;
            var flex = (motionPaused ? 0 : 0.36) * Math.sin(Math.PI * tVal);
            for (var r = 0; r < rows; r++) {
              var yVal = -((r / (rows - 1)) - 0.5) * PH;
              var rowFlex = flex * (1 + 0.25 * (yVal / PH));
              var x = 0, z = 0;
              for (var c = 0; c < cols; c++) {
                var k3 = (r * cols + c) * 3;
                if (c === 0) {
                  arr[k3] = 0; arr[k3 + 2] = 0;
                } else {
                  var s = (c - 0.5) / (cols - 1);
                  var a = theta - rowFlex * s;
                  x += Math.cos(a) * (PW / (cols - 1));
                  z += Math.sin(a) * (PW / (cols - 1));
                  arr[k3] = x; arr[k3 + 2] = z;
                }
              }
            }
            pos.needsUpdate = true;
            lf.geo.computeVertexNormals();
            var zR = 0.003 * (4 - li);
            var zL = 0.003 * (li + 1);
            lf.mesh.position.z = zR + (zL - zR) * tVal + 0.005 * Math.sin(Math.PI * tVal);
          }
          threeState.renderer.render(threeState.scene, threeState.camera);
        } else if (fallbackCtx) {
          var dpr = bookCanvas.width / Math.max(1, W);
          fallbackCtx.clearRect(0, 0, bookCanvas.width, bookCanvas.height);
          var bw = spreadW * dpr;
          var bh = (spreadW / 1.5517) * dpr;
          var bx = (bookCanvas.width - bw) * 0.5;
          var by = (bookCanvas.height - bh) * 0.46;
          if (openProg < 0.45) {
            var cw = bw * 0.48;
            fallbackCtx.drawImage(coverCanvas, (bookCanvas.width - cw) * 0.5, by, cw, bh);
          } else {
            fallbackCtx.drawImage(spreadCanvases[activeSpread], bx, by, bw, bh);
          }
        }
      }

      if (labVisible) drawLab(nowSec);
      requestAnimationFrame(tick);
    }
    drawLab(0);
    requestAnimationFrame(tick);

    // Copy URL & Edition Modal
    var copyBtn = document.getElementById('llnCopyUrlBtn');
    copyBtn.addEventListener('click', function () {
      try { navigator.clipboard.writeText(window.location.href); } catch (e) {}
      copyBtn.textContent = 'Copied!';
      setTimeout(function () { copyBtn.textContent = 'Copy URL'; }, 1400);
    });

    var modal = document.getElementById('llnModal');
    var modalTitle = document.getElementById('llnModalTitle');
    document.querySelectorAll('[data-edition]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        modalTitle.textContent = btn.getAttribute('data-edition');
        modal.classList.add('is-open');
      });
    });
    function closeModal() { modal.classList.remove('is-open'); }
    document.getElementById('llnCloseModalBtn').addEventListener('click', closeModal);
    document.getElementById('llnConfirmModalBtn').addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  <\/script>
</body>
</html>`;
}

function buildClothingRailHtml() {
  return `<!DOCTYPE html>
<html lang="en" data-motion="on">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Offcut — 3D Streetwear Drop Rail</title>
  <meta name="description" content="Offcut Capsule 04: ten heavyweight streetwear garments hanging edge-on in real CSS 3D on a polished chrome rail. Limited run, no restocks.">
  <meta name="theme-color" content="#0b0b0c">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&family=Inter:wght@400;500;600&family=UnifrakturMaguntia&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0b0b0c;
      --bg-stage: #18181a;
      --surface: #131315;
      --surface-2: #1b1b1e;
      --ink: #f1efec;
      --mute: #8d8a86;
      --red: #b3121b;
      --accent: #b3121b;
      --accent-text: #ff6b74;
      --accent-strong: #8f0e15;
      --on-accent: #f1efec;
      --line: rgba(241, 239, 236, 0.13);
      --line-pill: rgba(241, 239, 236, 0.58);
      --font-sans: "Inter", "Helvetica Neue", Arial, sans-serif;
      --font-logo: "UnifrakturMaguntia", Georgia, serif;
      --font-serif: "Instrument Serif", Georgia, serif;
      --font-mono: "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace;
      --ease-rail: cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    ::selection { background: var(--red); color: #ffffff; }
    :focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; border-radius: 6px; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
    html, body {
      background: var(--bg);
      color: var(--ink);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
      overflow-x: clip;
    }
    a { color: inherit; text-decoration: none; }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
      transition: transform 0.2s var(--ease-rail), background-color 0.25s var(--ease-rail), color 0.25s var(--ease-rail), border-color 0.25s var(--ease-rail), opacity 0.35s var(--ease-rail);
    }
    button:active { transform: scale(0.97); }
    .skip-link {
      position: fixed;
      top: -100px;
      left: 16px;
      z-index: 300;
      padding: 10px 18px;
      border-radius: 999px;
      background: var(--ink);
      color: var(--bg);
      font-size: 12px;
      font-weight: 600;
      transition: transform 0.25s var(--ease-rail);
    }
    .skip-link:focus-visible { transform: translateY(116px); }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
    }
    .ui {
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    .pill {
      height: 34px;
      padding: 0 20px;
      border: 1px solid var(--line-pill);
      border-radius: 40px;
      display: inline-grid;
      place-items: center;
      transition: background-color 0.25s var(--ease-rail), color 0.25s var(--ease-rail), transform 0.2s var(--ease-rail);
    }
    .pill:hover {
      background-color: var(--ink);
      color: var(--bg);
    }

    /* Top Navigation Bar */
    .ofc-topbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 80;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px clamp(16px, 3.2vw, 46px);
      background: linear-gradient(180deg, rgba(11, 11, 12, 0.88) 0%, rgba(11, 11, 12, 0) 100%);
      pointer-events: none;
    }
    .ofc-topbar > * { pointer-events: auto; }
    .ofc-nav {
      display: flex;
      align-items: center;
      gap: 18px;
    }
    .ofc-nav a {
      color: var(--mute);
      transition: color 0.2s var(--ease-rail);
    }
    .ofc-nav a:hover { color: var(--ink); }
    .ofc-motion-pill {
      height: 30px;
      padding: 0 13px;
      border-radius: 999px;
      border: 1px solid var(--line);
      background: rgba(20, 20, 22, 0.82);
      font-size: 10px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    /* 100svh Scaled 1500x1000 Chrome Rail Hero */
    .ofc-hero-shell {
      position: relative;
      width: 100%;
      height: 100svh;
      min-height: 620px;
      background: var(--bg);
      overflow: hidden;
      user-select: none;
      -webkit-user-select: none;
    }
    #art {
      position: absolute;
      left: 0;
      top: 0;
      width: 1500px;
      height: 1000px;
      transform-origin: 0 0;
      background: radial-gradient(ellipse 70% 55% at 50% 40%, #18181a 0%, #0b0b0c 100%);
    }
    #logo {
      position: absolute;
      left: 50%;
      top: 26px;
      transform: translateX(-50%);
      font-family: var(--font-logo);
      font-weight: 400;
      font-size: 64px;
      line-height: 1;
      letter-spacing: 0.01em;
      color: var(--ink);
    }
    #rail {
      position: absolute;
      left: 150px;
      right: 150px;
      top: 254px;
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(180deg, #fafafa 0%, #b9bcc1 28%, #5d6066 55%, #a9adb3 78%, #e6e7e9 100%);
      box-shadow: 0 10px 18px rgba(0, 0, 0, 0.45);
    }
    #rail::before, #rail::after {
      content: "";
      position: absolute;
      top: -9px;
      width: 16px;
      height: 30px;
      border-radius: 5px;
      background: linear-gradient(90deg, #8d9096 0%, #f3f3f4 45%, #7a7d83 100%);
    }
    #rail::before { left: -14px; }
    #rail::after { right: -14px; }

    #rack {
      position: absolute;
      left: 0;
      top: 0;
      width: 1500px;
      height: 1000px;
    }
    .g {
      position: absolute;
      left: 0;
      top: 236px;
      width: 289px;
      height: 300px;
      perspective: 900px;
      cursor: pointer;
      transform: translate3d(calc(var(--gx, 750px) - 144.5px), 0, 0);
      transition: transform 0.75s var(--ease-rail);
    }
    .g i {
      position: absolute;
      inset: 0;
      display: block;
      background-repeat: no-repeat;
      transform-origin: 50% 4%;
      transform: rotateY(-74deg);
      filter: brightness(0.82) drop-shadow(0 18px 18px rgba(0, 0, 0, 0.5));
      transition: transform 0.75s var(--ease-rail), filter 0.75s ease;
    }
    .g.face i {
      transform: rotateY(0deg);
      filter: brightness(1) drop-shadow(0 22px 26px rgba(0, 0, 0, 0.55));
    }

    #cap {
      position: absolute;
      left: 0;
      top: 556px;
      text-align: center;
      font-size: 11px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--mute);
      white-space: nowrap;
      pointer-events: none;
      opacity: 0;
      transform: translate3d(var(--capx, 750px), 0, 0) translateX(-50%);
      transition: transform 0.75s var(--ease-rail), opacity 0.35s ease;
    }
    #cap.on { opacity: 1; }
    #cap b {
      display: block;
      color: var(--ink);
      font-weight: 500;
      margin-bottom: 4px;
    }

    #avail {
      position: absolute;
      left: 50%;
      top: 790px;
      transform: translateX(-50%);
    }
    #avail:active { transform: translateX(-50%) scale(0.97); }

    #band {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 46px;
      background: var(--red);
      overflow: hidden;
      display: flex;
      align-items: center;
    }
    .ofc-band-track {
      display: flex;
      white-space: nowrap;
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.14em;
      color: var(--ink);
      animation: ofcMarquee 22s linear infinite;
    }
    .ofc-band-track span { padding-right: 22px; }
    @keyframes ofcMarquee {
      from { transform: translate3d(0, 0, 0); }
      to { transform: translate3d(-50%, 0, 0); }
    }

    /* Wash-out & Detail Layer */
    .dim {
      transition: opacity 0.7s var(--ease-rail), filter 0.7s ease;
    }
    body.open .dim {
      opacity: 0.12;
      filter: blur(2px);
    }
    body.open .dimmer {
      opacity: 0;
      pointer-events: none;
    }

    #det {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }
    body.open #det, body.open #det button {
      pointer-events: auto;
    }
    #det .hit {
      position: absolute;
      inset: 0;
    }
    #big2, #big {
      position: absolute;
      left: 50%;
      top: 244px;
      width: 473px;
      height: 492px;
      margin-left: -236.5px;
      background-repeat: no-repeat;
      opacity: 0;
      pointer-events: none;
    }
    #big {
      transform-origin: 50% 4%;
      filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.6));
      pointer-events: auto;
    }
    .arr {
      position: absolute;
      top: 452px;
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 1px solid rgba(241, 239, 236, 0.5);
      display: grid;
      place-items: center;
      opacity: 0;
      transition: opacity 0.4s ease 0.25s, background-color 0.2s ease, color 0.2s ease, transform 0.2s var(--ease-rail);
    }
    .arr:hover {
      background-color: var(--ink);
      color: var(--bg);
    }
    #prev { left: calc(50% - 300px); }
    #next { left: calc(50% + 254px); }
    #info {
      position: absolute;
      left: 50%;
      top: 766px;
      transform: translateX(-50%);
      text-align: center;
      opacity: 0;
      transition: opacity 0.5s ease 0.25s;
    }
    #num {
      font-size: 11px;
      letter-spacing: 0.16em;
      color: var(--mute);
    }
    #name {
      font-family: var(--font-serif);
      font-style: italic;
      font-weight: 400;
      font-size: 40px;
      line-height: 1.15;
      color: var(--ink);
      margin: 8px 0 6px;
      white-space: nowrap;
    }
    #price {
      font-size: 13px;
      letter-spacing: 0.08em;
      color: var(--mute);
      margin-bottom: 16px;
    }
    #close {
      position: absolute;
      right: 46px;
      top: 66px;
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid var(--line-pill);
      opacity: 0;
      transition: opacity 0.4s ease 0.25s, background-color 0.2s ease, color 0.2s ease;
    }
    #close:hover { background-color: var(--ink); color: var(--bg); }
    body.open #info, body.open .arr, body.open #close {
      opacity: 1;
    }

    /* Below-the-Fold Streetwear Archive & Fit Calculator Sections */
    .ofc-section {
      max-width: 1260px;
      margin: 0 auto;
      padding: clamp(64px, 8vw, 104px) clamp(20px, 4vw, 56px);
      border-top: 1px solid var(--line);
    }
    .ofc-eyebrow {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--accent-text);
      display: inline-block;
      margin-bottom: 12px;
    }
    .ofc-sec-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: 36px;
    }
    .ofc-h2 {
      font-family: var(--font-serif);
      font-style: italic;
      font-weight: 400;
      font-size: clamp(34px, 4.4vw, 58px);
      line-height: 1.02;
      color: var(--ink);
    }
    .ofc-lead {
      font-size: 15px;
      line-height: 1.6;
      color: var(--mute);
      max-width: 48ch;
    }

    /* 10-Piece Drop Ledger */
    .ofc-ledger {
      border-top: 1px solid var(--line);
    }
    .ofc-ledger-row {
      display: grid;
      grid-template-columns: 64px 1.6fr 1fr 90px 140px;
      align-items: center;
      gap: 16px;
      padding: 16px 8px;
      border-bottom: 1px solid var(--line);
      transition: background-color 0.25s var(--ease-rail);
    }
    .ofc-ledger-row:hover {
      background-color: rgba(241, 239, 236, 0.03);
    }
    .ofc-row-idx {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--mute);
    }
    .ofc-row-title {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 25px;
    }
    .ofc-row-spec {
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--mute);
    }

    /* Fit Calculator */
    .ofc-fit-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 28px;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 20px;
      padding: clamp(22px, 3.2vw, 38px);
    }
    .ofc-fit-output {
      background: var(--surface-2);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 26px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 18px;
    }
    .ofc-size-big {
      font-family: var(--font-logo);
      font-size: 68px;
      line-height: 1;
      color: var(--ink);
    }
    .ofc-chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .ofc-cut-btn {
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid var(--line);
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--mute);
    }
    .ofc-cut-btn[aria-pressed="true"] {
      background: var(--ink);
      color: var(--bg);
      border-color: var(--ink);
    }

    /* Mill Provenance Cards */
    .ofc-mill-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
    }
    .ofc-mill-card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 24px;
    }
    .ofc-mill-val {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 36px;
      display: block;
      margin-bottom: 8px;
      color: var(--ink);
    }
    .ofc-mill-card h3 {
      font-size: 13px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 8px;
    }
    .ofc-mill-card p { font-size: 14px; line-height: 1.55; color: var(--mute); }

    /* Stockist Appointments */
    .ofc-cities-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }
    .ofc-city-card {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 16px;
      padding: 26px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .ofc-footer {
      max-width: 1260px;
      margin: 0 auto;
      padding: 28px clamp(20px, 4vw, 56px) 44px;
      border-top: 1px solid var(--line);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      font-size: 12px;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--mute);
    }

    .ofc-modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 240;
      background: rgba(11, 11, 12, 0.84);
      backdrop-filter: blur(10px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }
    .ofc-modal-backdrop.is-open { display: flex; }
    .ofc-modal {
      max-width: 480px;
      width: 100%;
      background: var(--surface-2);
      border: 1px solid var(--line-pill);
      border-radius: 20px;
      padding: 28px;
    }

    .ofc-reveal {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.65s var(--ease-rail), transform 0.65s var(--ease-rail);
    }
    .ofc-reveal.is-in {
      opacity: 1;
      transform: translateY(0);
    }
    html[data-motion="off"] *, html[data-motion="off"] *::before, html[data-motion="off"] *::after {
      animation-play-state: paused !important;
      transition-duration: 0.01s !important;
    }

    @media (max-width: 960px) {
      .ofc-ledger-row { grid-template-columns: 44px 1fr auto; }
      .ofc-row-spec { display: none; }
      .ofc-fit-grid { grid-template-columns: 1fr; }
      .ofc-mill-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .ofc-cities-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 640px) {
      .ofc-nav a { display: none; }
      .ofc-ledger-row { grid-template-columns: 1fr auto; }
      .ofc-row-idx { display: none; }
      .ofc-mill-grid { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <a href="#main" class="skip-link">Skip to Offcut rail</a>

  <header class="ofc-topbar">
    <span class="ui dim" style="color:var(--ink);">Capsule 04 · 10 Pieces</span>
    <nav class="ofc-nav" aria-label="Offcut primary navigation">
      <a href="#dropLedger" class="ui">Archive</a>
      <a href="#fitMatrix" class="ui">Sizing</a>
      <a href="#millSpecs" class="ui">Mill</a>
      <a href="#stockistVault" class="ui">Stockists</a>
      <button type="button" id="motionToggleBtn" class="ofc-motion-pill" aria-pressed="false">Motion: ON</button>
    </nav>
  </header>

  <main id="main">
    <section id="railHero" class="ofc-hero-shell" aria-label="Offcut 3D Clothing Rail">
      <h1 class="sr-only">Offcut — Limited Run 3D Streetwear Drop Rail</h1>
      <div id="art">
        <div id="logo" class="dim">Offcut</div>
        <div id="rail" class="dim" aria-hidden="true"></div>
        <div id="rack" class="dim" role="list" aria-label="Ten hanging garments"></div>
        <div id="cap" class="dimmer"><b id="capName">Winged Skull Tee</b><span id="capPrice" class="tabular-nums">€48</span></div>
        <button type="button" id="avail" class="pill ui dim dimmer">See availability</button>
        <div id="band" class="dimmer" aria-hidden="true">
          <div class="ofc-band-track" id="ofcBandTrack"></div>
        </div>

        <div id="det" role="dialog" aria-modal="false" aria-label="Selected garment detail">
          <div class="hit" id="detHit"></div>
          <div id="big2" aria-hidden="true"></div>
          <div id="big"></div>
          <button type="button" class="arr" id="prev" aria-label="Previous garment">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M15 5L8 12L15 19" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </button>
          <button type="button" class="arr" id="next" data-next-preview aria-label="Next garment">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <path d="M9 5L16 12L9 19" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
          </button>
          <div id="info">
            <div id="num" class="tabular-nums">01 / 10</div>
            <div id="name">Winged Skull Tee</div>
            <div id="price" class="tabular-nums">€48</div>
            <button type="button" class="pill ui" id="detAvailBtn">See availability</button>
          </div>
          <button type="button" class="ui" id="close">Close</button>
        </div>
      </div>
    </section>

    <section id="dropLedger" class="ofc-section ofc-reveal">
      <div class="ofc-sec-head">
        <div>
          <span class="ofc-eyebrow">Drop 04 Manifest · Strictly Numbered</span>
          <h2 class="ofc-h2">Ten silhouettes. Zero restocks.</h2>
        </div>
        <p class="ofc-lead">Hover across the chrome rail above to turn any garment from -74 degrees edge-on to full front view, or lift any piece straight from the ledger below.</p>
      </div>
      <div class="ofc-ledger" id="ofcLedgerRows"></div>
    </section>

    <section id="fitMatrix" class="ofc-section ofc-reveal">
      <div class="ofc-sec-head">
        <div>
          <span class="ofc-eyebrow">Block Grading Calculator</span>
          <h2 class="ofc-h2">Dial your boxy studio drape.</h2>
        </div>
        <p class="ofc-lead">Every Offcut block is cut wide across the chest with dropped shoulder seams and garment-washed shrinkage already compensated.</p>
      </div>
      <div class="ofc-fit-grid">
        <div>
          <label for="ofcHeightRange" class="ui" style="display:flex;justify-content:space-between;margin-bottom:10px;">
            <span>Wearer Height</span>
            <strong class="tabular-nums" id="ofcHeightVal">178 cm</strong>
          </label>
          <input type="range" id="ofcHeightRange" min="158" max="198" value="178" style="width:100%;accent-color:var(--red);margin-bottom:24px;">
          <span class="ui" style="display:block;margin-bottom:8px;color:var(--mute);">Drape Preference</span>
          <div class="ofc-chip-row" role="group" aria-label="Drape preference">
            <button type="button" class="ofc-cut-btn" data-drape="cropped" aria-pressed="false">Cropped Boxy</button>
            <button type="button" class="ofc-cut-btn" data-drape="studio" aria-pressed="true">Standard Studio</button>
            <button type="button" class="ofc-cut-btn" data-drape="oversized" aria-pressed="false">Heavy Oversized</button>
          </div>
        </div>
        <div class="ofc-fit-output">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <div>
              <span class="ofc-eyebrow">Recommended Tag Size</span>
              <div class="ofc-size-big" id="ofcRecSize">Size L</div>
            </div>
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
              <path d="M24 14L10 26L17 36L23 31V58H49V31L55 36L62 26L48 14C45 18 41 20 36 20C31 20 27 18 24 14Z" stroke="#f1efec" stroke-width="1.5" stroke-linejoin="round"></path>
              <line x1="23" y1="40" x2="49" y2="40" stroke="#b3121b" stroke-width="1.5" stroke-dasharray="3 3"></line>
            </svg>
          </div>
          <div style="display:flex;gap:24px;flex-wrap:wrap;" class="tabular-nums ui">
            <span>Chest: <strong id="ofcChestSpec" style="color:var(--ink);">63 cm</strong></span>
            <span>Length: <strong id="ofcLenSpec" style="color:var(--ink);">71 cm</strong></span>
            <span>Shoulder: <strong id="ofcShSpec" style="color:var(--ink);">58 cm</strong></span>
          </div>
        </div>
      </div>
    </section>

    <section id="millSpecs" class="ofc-section ofc-reveal">
      <div class="ofc-sec-head">
        <div>
          <span class="ofc-eyebrow">Barcelos Mill Standards</span>
          <h2 class="ofc-h2">Cut from heavy dry-hand cotton.</h2>
        </div>
      </div>
      <div class="ofc-mill-grid">
        <article class="ofc-mill-card">
          <span class="ofc-mill-val tabular-nums">310 gsm</span>
          <h3>Open-End Jersey</h3>
          <p>Carded dry-touch single jersey knitted tight in northern Portugal for crisp sleeve structure.</p>
        </article>
        <article class="ofc-mill-card">
          <span class="ofc-mill-val tabular-nums">520 gsm</span>
          <h3>Uncut Loopback</h3>
          <p>Heavyweight French terry hoodies with double-lined hoods and antique nickel two-way zips.</p>
        </article>
        <article class="ofc-mill-card">
          <span class="ofc-mill-val tabular-nums">6-Screen</span>
          <h3>Discharge Ink</h3>
          <p>Water-based discharge and high-build plastisol prints cured to age naturally with the fabric.</p>
        </article>
        <article class="ofc-mill-card">
          <span class="ofc-mill-val tabular-nums">150 pcs</span>
          <h3>Edition Ceiling</h3>
          <p>Once a rack sells through, screens are reclaimed and patterns enter the permanent archive.</p>
        </article>
      </div>
    </section>

    <section id="stockistVault" class="ofc-section ofc-reveal">
      <div class="ofc-sec-head">
        <div>
          <span class="ofc-eyebrow">Physical Rail Installations</span>
          <h2 class="ofc-h2">Private showroom rails.</h2>
        </div>
      </div>
      <div class="ofc-cities-grid">
        <article class="ofc-city-card">
          <span class="ofc-eyebrow">01 · London Soho</span>
          <h3 style="font-size:22px;font-weight:500;"> Berwick St Basement Rail</h3>
          <p class="ofc-lead">Ten-piece chrome rail installation with archival varsity fittings. Thu–Sun 12:00–19:00.</p>
          <button type="button" class="pill ui" data-pass-city="London Soho Showroom" style="justify-self:start;width:fit-content;">Book Rail Slot</button>
        </article>
        <article class="ofc-city-card">
          <span class="ofc-eyebrow">02 · Berlin Mitte</span>
          <h3 style="font-size:22px;font-weight:500;">Mulackstrasse Vault</h3>
          <p class="ofc-lead">Numbered hoodie and heavyweight blank allocation. Appointment pass required.</p>
          <button type="button" class="pill ui" data-pass-city="Berlin Mitte Vault" style="width:fit-content;">Book Rail Slot</button>
        </article>
        <article class="ofc-city-card">
          <span class="ofc-eyebrow">03 · Tokyo Jingumae</span>
          <h3 style="font-size:22px;font-weight:500;">Backstreet Pop-Up Rack</h3>
          <p class="ofc-lead">Exclusive Rose &amp; Chain and Varsity numbered run. Limited daily wrist-tags.</p>
          <button type="button" class="pill ui" data-pass-city="Tokyo Jingumae Rack" style="width:fit-content;">Book Rail Slot</button>
        </article>
      </div>
    </section>
  </main>

  <footer class="ofc-footer">
    <span>Offcut Studio · Limited Run · No Restocks</span>
    <span class="tabular-nums">© 2026 Offcut Archive</span>
  </footer>

  <div class="ofc-modal-backdrop" id="ofcModal" role="dialog" aria-modal="true" aria-labelledby="ofcModalTitle">
    <div class="ofc-modal">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
        <span class="ofc-eyebrow" style="margin:0;">Capsule 04 Allocation</span>
        <button type="button" class="pill ui" id="ofcModalClose" style="height:28px;padding:0 14px;">Close</button>
      </div>
      <h2 id="ofcModalTitle" style="font-family:var(--font-serif);font-style:italic;font-size:34px;font-weight:400;margin-bottom:10px;">Winged Skull Tee — €48</h2>
      <p style="font-size:14px;line-height:1.6;color:var(--mute);margin-bottom:20px;">Strictly numbered studio run. Sizes S, M, L, XL currently allocated on the live drop rail — ships within 24 hours from Barcelos.</p>
      <button type="button" class="pill ui" id="ofcModalConfirm" style="width:100%;background:var(--ink);color:var(--bg);">Lock Dispatch Pass</button>
    </div>
  </div>

  <script>
    (function () {
      var SHEET_URL = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261107_130252_7b1b8485-d5c5-440c-8921-f5ae01054c6a.png&w=2048&q=90';
      var PRODUCTS = [
        { name: 'Winged Skull Tee', price: '€48', spec: '310 GSM · Discharge Print' },
        { name: 'Heavy Blank Tee — Black', price: '€38', spec: '310 GSM · Pigment Dyed' },
        { name: 'Heavy Blank Tee — White', price: '€38', spec: '310 GSM · Optic Chalk' },
        { name: 'Offcut Longsleeve', price: '€55', spec: '320 GSM · Ribbed Cuff' },
        { name: 'Rose & Chain Tee', price: '€52', spec: '310 GSM · 6-Screen Front' },
        { name: 'Varsity Jacket', price: '€240', spec: 'Melton Wool · Calf Sleeves' },
        { name: 'No Restocks Longsleeve', price: '€58', spec: '320 GSM · Sleeve Hit' },
        { name: 'Arch Logo Hoodie', price: '€95', spec: '520 GSM · Puff Applique' },
        { name: 'Barbed Heart Tee', price: '€48', spec: '310 GSM · Crackle Ink' },
        { name: 'Black Zip Hoodie', price: '€98', spec: '520 GSM · Two-Way Nickel Zip' }
      ];

      var POLYGONS = [
        'polygon(52.98% 2.08%,51.41% 3.96%,51.81% 3.96%,52.98% 2.45%,55.34% 2.45%,56.12% 3.21%,56.12% 5.47%,54.55% 7.17%,54.36% 9.25%,51.61% 10.38%,47.88% 15.09%,45.92% 16.60%,44.74% 16.60%,31.20% 23.40%,29.24% 25.28%,25.51% 30.94%,14.13% 53.58%,25.51% 60.19%,28.85% 61.70%,28.26% 82.45%,28.65% 96.79%,45.33% 96.79%,49.25% 96.42%,52.00% 95.66%,56.51% 95.66%,62.60% 96.79%,79.47% 96.79%,80.06% 90.38%,79.87% 61.89%,94.39% 53.77%,83.99% 32.08%,79.47% 24.72%,75.94% 22.26%,64.76% 16.79%,63.58% 16.79%,60.24% 13.96%,59.26% 12.08%,57.50% 10.19%,54.95% 9.25%,54.95% 7.17%,56.71% 5.09%,56.71% 3.58%,55.14% 1.89%)',
        'polygon(53.85% 1.89%,52.47% 2.83%,51.88% 3.96%,52.28% 3.96%,53.45% 2.45%,55.61% 2.45%,56.59% 3.58%,56.59% 5.28%,54.83% 7.17%,54.83% 9.25%,52.47% 10.00%,50.90% 11.51%,49.14% 14.34%,46.39% 16.60%,45.41% 16.60%,35.60% 21.51%,30.89% 24.53%,26.77% 31.13%,26.37% 32.64%,21.86% 41.32%,15.97% 54.34%,24.80% 59.81%,29.51% 62.08%,28.53% 86.23%,28.53% 94.91%,28.92% 96.79%,44.62% 96.79%,48.55% 96.42%,52.28% 95.47%,57.77% 95.47%,60.32% 96.23%,64.05% 96.60%,80.73% 96.79%,80.93% 71.51%,80.53% 62.08%,93.88% 54.53%,93.88% 53.96%,92.90% 52.64%,92.90% 51.13%,83.87% 32.08%,79.55% 24.72%,75.63% 21.89%,71.11% 20.00%,64.84% 16.60%,63.85% 16.60%,61.89% 15.28%,58.16% 10.38%,55.22% 9.25%,55.22% 7.55%,56.79% 5.66%,57.18% 3.77%,55.81% 2.08%)',
        'polygon(49.61% 1.89%,48.43% 2.45%,47.45% 3.96%,47.84% 3.96%,49.02% 2.45%,51.18% 2.45%,52.16% 3.40%,52.16% 5.28%,50.59% 6.98%,50.39% 9.25%,47.65% 10.38%,46.27% 11.70%,44.31% 14.72%,42.15% 16.42%,40.78% 16.60%,30.57% 21.70%,26.45% 24.53%,22.33% 31.32%,12.52% 52.08%,13.70% 54.53%,25.67% 61.51%,24.69% 86.79%,24.69% 95.28%,25.08% 96.79%,32.34% 96.42%,42.35% 96.60%,47.25% 95.85%,51.57% 95.85%,56.08% 96.60%,67.66% 96.42%,75.71% 96.79%,76.10% 96.42%,76.30% 83.21%,75.31% 61.51%,89.44% 53.77%,89.64% 53.21%,87.68% 49.81%,79.24% 31.70%,75.12% 24.91%,71.39% 22.08%,58.24% 15.85%,56.48% 14.15%,53.73% 10.38%,50.98% 9.25%,50.98% 7.17%,52.55% 5.47%,52.75% 3.58%,51.77% 2.26%)',
        'polygon(46.35% 1.89%,45.17% 2.45%,44.19% 3.96%,46.15% 2.26%,47.72% 2.26%,49.10% 3.58%,49.10% 5.09%,47.33% 7.17%,47.14% 9.25%,44.00% 10.75%,41.64% 14.34%,38.70% 16.79%,37.72% 16.79%,25.16% 23.21%,23.00% 25.28%,20.25% 30.75%,15.15% 48.87%,10.24% 71.70%,8.48% 83.58%,8.28% 89.25%,8.87% 91.13%,8.48% 96.23%,16.13% 97.92%,17.11% 97.74%,18.49% 92.83%,19.47% 91.70%,20.45% 89.25%,22.21% 89.06%,22.41% 96.04%,23.00% 96.98%,39.87% 96.60%,44.98% 95.47%,47.14% 95.47%,51.84% 96.42%,61.07% 96.23%,71.86% 96.98%,72.25% 96.79%,72.45% 90.38%,72.84% 90.00%,74.61% 90.19%,76.18% 93.21%,77.55% 97.92%,85.60% 96.79%,85.60% 91.51%,86.19% 90.57%,86.19% 84.53%,84.81% 73.21%,82.06% 58.68%,79.12% 46.04%,75.39% 32.45%,72.65% 26.23%,71.08% 24.15%,57.34% 16.79%,55.97% 16.60%,53.22% 14.15%,51.65% 11.51%,50.47% 10.38%,47.72% 9.25%,47.72% 7.17%,49.49% 5.09%,49.49% 3.58%,48.12% 2.08%)',
        'polygon(45.25% 1.89%,43.29% 3.96%,43.88% 3.96%,45.05% 2.45%,47.21% 2.45%,48.19% 3.40%,48.19% 5.09%,46.43% 7.36%,46.43% 9.25%,43.88% 10.19%,42.31% 11.70%,40.93% 13.96%,38.19% 16.42%,36.81% 16.60%,24.25% 22.83%,21.70% 24.91%,16.21% 34.15%,6.59% 54.15%,21.31% 62.26%,20.72% 80.94%,20.92% 96.79%,39.76% 96.79%,44.66% 96.42%,72.14% 96.79%,72.53% 96.42%,72.53% 76.23%,71.94% 62.26%,79.40% 58.49%,86.07% 54.15%,75.67% 32.08%,71.35% 24.91%,67.03% 21.89%,61.54% 19.43%,59.18% 17.92%,56.63% 16.79%,55.65% 16.79%,53.69% 15.47%,49.96% 10.57%,47.02% 9.25%,47.02% 7.17%,48.39% 5.66%,48.78% 3.77%,47.41% 2.08%)',
        'polygon(52.39% 1.70%,50.43% 3.77%,52.20% 2.26%,54.55% 2.26%,55.53% 3.40%,55.53% 4.91%,53.57% 7.17%,53.57% 9.43%,50.63% 10.57%,47.68% 14.34%,46.31% 14.53%,42.78% 17.74%,41.60% 17.92%,29.24% 24.53%,27.08% 26.60%,24.92% 29.81%,22.17% 37.55%,19.23% 47.92%,15.70% 65.85%,14.72% 76.23%,14.52% 84.72%,15.11% 90.38%,16.68% 92.26%,17.07% 93.40%,17.07% 97.74%,17.66% 98.30%,20.02% 98.68%,25.12% 98.68%,25.71% 98.11%,26.10% 93.40%,27.86% 90.94%,28.45% 88.30%,30.02% 88.30%,30.42% 88.68%,30.61% 92.83%,31.40% 93.58%,60.44% 93.96%,63.19% 93.58%,75.16% 93.77%,75.94% 93.02%,76.33% 88.49%,78.30% 88.30%,78.89% 90.94%,80.85% 93.58%,81.44% 98.30%,82.03% 98.87%,89.29% 98.49%,90.07% 97.92%,90.07% 93.21%,91.84% 90.75%,92.03% 78.49%,90.66% 63.58%,87.91% 49.06%,83.40% 32.83%,81.44% 28.49%,78.10% 24.72%,65.74% 17.92%,64.36% 17.55%,61.03% 14.53%,59.65% 14.34%,56.51% 10.19%,53.96% 9.25%,53.96% 7.36%,55.73% 5.28%,55.93% 3.40%,54.55% 1.89%)',
        'polygon(53.85% 1.13%,52.47% 2.08%,51.88% 3.21%,52.28% 3.21%,53.45% 1.70%,55.61% 1.70%,56.59% 2.64%,56.59% 4.34%,54.83% 6.42%,54.83% 8.30%,51.88% 9.43%,48.74% 13.58%,46.39% 15.47%,45.41% 15.47%,34.22% 20.94%,30.49% 23.21%,28.73% 25.28%,26.18% 31.13%,24.02% 37.74%,22.45% 44.53%,19.31% 63.77%,18.33% 75.66%,18.13% 86.42%,18.72% 91.51%,19.70% 93.21%,19.51% 97.55%,20.88% 98.30%,27.35% 98.87%,28.34% 94.34%,30.10% 94.15%,30.69% 95.85%,30.69% 97.92%,31.28% 98.30%,48.16% 97.92%,51.10% 97.17%,55.22% 97.17%,57.57% 97.92%,65.82% 97.74%,77.79% 98.30%,78.18% 94.72%,79.95% 94.53%,81.12% 98.87%,85.83% 98.68%,88.58% 98.11%,88.78% 93.21%,89.56% 91.89%,90.15% 87.17%,90.15% 79.81%,89.36% 68.11%,86.42% 45.85%,82.69% 30.19%,80.53% 25.28%,78.77% 23.21%,65.03% 15.85%,63.27% 15.47%,61.11% 13.58%,58.16% 9.43%,55.22% 8.30%,55.22% 6.60%,56.99% 4.34%,56.99% 2.64%,55.81% 1.32%)',
        'polygon(48.82% 2.08%,47.06% 3.96%,48.82% 2.45%,50.78% 2.45%,51.96% 3.40%,51.96% 5.47%,50.20% 7.36%,50.20% 9.43%,47.84% 10.38%,41.37% 10.75%,34.50% 12.26%,33.52% 13.21%,33.12% 15.47%,30.57% 20.94%,30.57% 22.26%,25.27% 25.66%,23.70% 27.92%,21.55% 32.83%,16.44% 48.49%,12.32% 68.49%,11.15% 78.11%,10.75% 85.28%,11.34% 90.94%,12.52% 92.45%,12.13% 97.55%,20.37% 99.25%,20.96% 98.68%,22.14% 94.15%,23.70% 92.83%,24.29% 91.70%,25.86% 91.70%,27.04% 93.96%,27.83% 98.11%,34.30% 97.17%,46.08% 96.23%,57.85% 96.42%,72.37% 98.11%,74.14% 92.08%,74.53% 91.70%,76.10% 91.70%,76.69% 93.02%,78.45% 94.91%,79.83% 99.25%,87.68% 98.11%,88.27% 97.74%,87.87% 92.45%,89.05% 91.13%,89.44% 88.11%,89.44% 81.70%,88.66% 73.21%,87.28% 63.96%,83.95% 48.68%,79.24% 33.21%,76.69% 27.92%,74.92% 25.47%,69.62% 22.08%,69.62% 20.75%,67.27% 15.66%,66.68% 13.21%,65.31% 12.08%,62.56% 11.32%,52.94% 10.38%,50.78% 9.62%,50.59% 7.36%,52.16% 5.85%,52.55% 3.77%,52.35% 3.21%,50.59% 1.89%)',
        'polygon(45.96% 1.32%,44.00% 3.02%,44.19% 3.40%,45.96% 1.70%,47.53% 1.70%,48.90% 2.83%,48.90% 4.53%,47.14% 6.42%,46.94% 8.68%,44.00% 9.81%,41.64% 13.21%,38.70% 15.85%,37.32% 16.04%,23.98% 22.64%,21.62% 24.72%,17.90% 30.75%,7.30% 51.70%,21.62% 59.62%,20.84% 75.09%,21.04% 98.87%,33.59% 98.68%,38.50% 99.25%,44.39% 98.30%,50.08% 98.30%,53.61% 99.06%,62.64% 98.68%,72.84% 99.06%,73.23% 98.87%,73.63% 88.68%,73.04% 60.00%,86.77% 52.26%,86.77% 51.70%,76.77% 31.51%,73.04% 25.28%,69.90% 22.45%,57.14% 16.04%,55.97% 16.04%,53.22% 13.77%,50.47% 9.81%,47.53% 8.68%,47.53% 6.42%,49.10% 4.91%,49.49% 3.40%,48.12% 1.51%,46.94% 1.13%)',
        'polygon(45.25% 1.51%,43.29% 3.21%,43.49% 3.58%,45.25% 1.89%,47.02% 1.89%,48.19% 3.02%,48.19% 4.91%,46.43% 6.79%,46.43% 9.06%,43.29% 10.38%,34.46% 11.13%,29.75% 12.26%,28.57% 13.77%,28.18% 15.85%,25.63% 20.94%,25.63% 22.26%,20.13% 25.85%,16.60% 32.64%,13.27% 43.40%,10.32% 55.47%,7.18% 73.77%,6.59% 79.81%,6.59% 87.36%,7.18% 91.13%,8.56% 92.64%,8.36% 97.55%,8.75% 98.11%,16.60% 98.87%,17.97% 93.40%,19.15% 92.45%,19.94% 90.75%,21.70% 90.94%,22.88% 96.98%,23.47% 97.36%,35.44% 96.23%,45.45% 96.42%,46.04% 98.11%,46.62% 97.92%,46.62% 96.60%,47.41% 96.23%,56.44% 96.23%,69.00% 97.36%,69.58% 96.60%,70.57% 91.13%,72.33% 90.94%,73.31% 92.83%,74.29% 93.58%,75.86% 99.06%,83.32% 98.30%,83.71% 97.92%,83.71% 92.83%,84.89% 91.51%,85.48% 88.87%,85.68% 81.13%,85.09% 72.83%,82.34% 55.66%,79.20% 42.45%,76.06% 32.26%,72.72% 25.85%,67.43% 22.26%,67.43% 20.94%,66.05% 18.87%,64.29% 13.02%,61.73% 11.70%,56.83% 10.94%,50.35% 10.57%,48.98% 9.62%,47.02% 9.25%,46.82% 6.98%,48.59% 5.09%,48.78% 3.21%,47.21% 1.51%)'
      ];

      // Build instant fallback garment sheet data URL so offline/0ms frame renders clean streetwear silhouettes
      var fbCanvas = document.createElement('canvas');
      fbCanvas.width = 1024;
      fbCanvas.height = 680;
      var fbCtx = fbCanvas.getContext('2d');
      var tones = ['#232327', '#17171a', '#e9e6e0', '#29292e', '#1e1c20', '#2d2426', '#212226', '#1c1d22', '#261e20', '#18181b'];
      for (var fk = 0; fk < 10; fk++) {
        var fCol = fk % 5, fRow = Math.floor(fk / 5);
        var fx = fCol * 204.8, fy = fRow === 0 ? 40 : 350;
        fbCtx.fillStyle = tones[fk];
        fbCtx.fillRect(fx + 18, fy + 10, 170, 250);
        fbCtx.strokeStyle = fk === 2 ? '#b8b4ac' : 'rgba(255,255,255,0.22)';
        fbCtx.lineWidth = 3;
        fbCtx.strokeRect(fx + 24, fy + 16, 158, 238);
      }
      var activeSheetBg = 'url("' + SHEET_URL + '"), url("' + fbCanvas.toDataURL() + '")';

      var motionPaused = false;
      var motionBtn = document.getElementById('motionToggleBtn');
      motionBtn.addEventListener('click', function () {
        motionPaused = !motionPaused;
        document.documentElement.setAttribute('data-motion', motionPaused ? 'off' : 'on');
        motionBtn.setAttribute('aria-pressed', String(motionPaused));
        motionBtn.textContent = motionPaused ? 'Motion: PAUSED' : 'Motion: ON';
      });

      // Populate red marquee band (16 repeats x 2 halves for seamless -50% loop)
      var bandTrack = document.getElementById('ofcBandTrack');
      var bandTokens = ['OFFCUT', '•', 'LIMITED RUN', '•', 'NO RESTOCKS', '•'];
      for (var rep = 0; rep < 16; rep++) {
        for (var bt = 0; bt < bandTokens.length; bt++) {
          var sp = document.createElement('span');
          sp.textContent = bandTokens[bt];
          bandTrack.appendChild(sp);
        }
      }

      // Scale 1500x1000 artboard cleanly inside .ofc-hero-shell
      var heroShell = document.getElementById('railHero');
      var artEl = document.getElementById('art');
      function fitArtboard() {
        var w = heroShell.clientWidth || window.innerWidth;
        var h = heroShell.clientHeight || window.innerHeight;
        var k = Math.min(w / 1500, h / 1000);
        var lx = (w - 1500 * k) * 0.5;
        var ty = (h - 1000 * k) * 0.5;
        artEl.style.transform = 'translate3d(' + lx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + k.toFixed(4) + ')';
      }
      window.addEventListener('resize', fitArtboard);
      fitArtboard();

      // Garment sprite painting (exact §8.4 pixel math)
      var SW = 2048, SH = 1360, CW = 409.6, CH = 530, PAD = 50, BW = CW + 2 * PAD;
      var ROWY = [80, 700];
      function paintGarment(el, k) {
        var ew = el.offsetWidth || 289;
        var eh = el.offsetHeight || 300;
        var col = k % 5;
        var row = Math.floor(k / 5);
        var xBox = col * CW - PAD;
        var yBox = ROWY[row];
        var sx = ew / BW;
        var sy = eh / CH;
        var bgW = (SW * sx).toFixed(2) + 'px';
        var bgH = (SH * sy).toFixed(2) + 'px';
        var bgX = (-xBox * sx).toFixed(2) + 'px';
        var bgY = (-yBox * sy).toFixed(2) + 'px';
        el.style.backgroundImage = activeSheetBg;
        el.style.backgroundSize = bgW + ' ' + bgH + ', ' + bgW + ' ' + bgH;
        el.style.backgroundPosition = bgX + ' ' + bgY + ', ' + bgX + ' ' + bgY;
        el.style.clipPath = POLYGONS[k];
      }

      var rackEl = document.getElementById('rack');
      var capEl = document.getElementById('cap');
      var capName = document.getElementById('capName');
      var capPrice = document.getElementById('capPrice');
      var G = [];
      var N = 10, SLOT = 108, OPEN_GAP = 86, CX = 750;
      var hov = 3; // start with #3 Offcut Longsleeve faced so hero immediately showcases 3D gap
      var openIdx = -1;

      for (var k = 0; k < N; k++) {
        (function (idx) {
          var g = document.createElement('div');
          g.className = 'g';
          g.setAttribute('role', 'listitem');
          g.setAttribute('tabindex', '0');
          g.setAttribute('aria-label', PRODUCTS[idx].name + ' ' + PRODUCTS[idx].price);
          var inner = document.createElement('i');
          g.appendChild(inner);
          rackEl.appendChild(g);
          paintGarment(inner, idx);
          g.addEventListener('pointerenter', function () {
            if (openIdx < 0) { hov = idx; layoutRail(); }
          });
          g.addEventListener('click', function () { openG(idx); });
          G.push({ el: g, inner: inner, x: CX });
        })(k);
      }

      rackEl.addEventListener('pointerleave', function () {
        if (openIdx < 0) { hov = -1; layoutRail(); }
      });

      function layoutRail() {
        for (var i = 0; i < N; i++) {
          var x = CX + (i - (N - 1) / 2) * SLOT;
          if (hov >= 0 && i !== hov) {
            x += (i < hov ? -OPEN_GAP : OPEN_GAP);
          }
          G[i].x = x;
          G[i].el.style.setProperty('--gx', x + 'px');
          G[i].el.classList.toggle('face', i === hov);
        }
        if (hov >= 0) {
          capEl.style.setProperty('--capx', G[hov].x + 'px');
          capName.textContent = PRODUCTS[hov].name;
          capPrice.textContent = PRODUCTS[hov].price;
          capEl.classList.add('on');
        } else {
          capEl.classList.remove('on');
        }
      }
      layoutRail();

      // Detail View Lift-Off & Crossfade Stepping
      var bigEl = document.getElementById('big');
      var big2El = document.getElementById('big2');
      var numEl = document.getElementById('num');
      var nameEl = document.getElementById('name');
      var priceEl = document.getElementById('price');

      function fillInfo(idx) {
        var nStr = (idx + 1) < 10 ? '0' + (idx + 1) : String(idx + 1);
        numEl.textContent = nStr + ' / 10';
        nameEl.textContent = PRODUCTS[idx].name;
        priceEl.textContent = PRODUCTS[idx].price;
      }

      function openG(idx) {
        if (openIdx >= 0) return;
        openIdx = idx;
        hov = idx;
        layoutRail();
        var gx = G[idx].x;
        bigEl.getAnimations().forEach(function (a) { a.cancel(); });
        paintGarment(bigEl, idx);
        fillInfo(idx);
        document.body.classList.add('open');
        bigEl.style.opacity = '1';
        if (!motionPaused && bigEl.animate) {
          bigEl.animate([
            { transform: 'translate(' + (gx - 750) + 'px, -8px) scale(0.61)', opacity: 1 },
            { transform: 'none', opacity: 1 }
          ], { duration: 750, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' });
        }
        G[idx].el.style.visibility = 'hidden';
      }

      function step(d) {
        if (openIdx < 0) {
          openG(hov >= 0 ? hov : 0);
          return;
        }
        var from = openIdx;
        openIdx = (openIdx + d + N) % N;
        fillInfo(openIdx);
        G[from].el.style.visibility = '';
        G[openIdx].el.style.visibility = 'hidden';
        hov = openIdx;
        layoutRail();

        paintGarment(big2El, from);
        if (!motionPaused && big2El.animate) {
          big2El.animate([
            { transform: 'none', opacity: 1, filter: 'blur(0px)' },
            { transform: 'translateX(' + (-d * 120) + 'px) scale(0.94)', opacity: 0, filter: 'blur(6px)' }
          ], { duration: 600, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
        }

        bigEl.getAnimations().forEach(function (a) { a.cancel(); });
        paintGarment(bigEl, openIdx);
        if (!motionPaused && bigEl.animate) {
          bigEl.animate([
            { transform: 'translateX(' + (d * 120) + 'px) scale(0.94)', opacity: 0, filter: 'blur(6px)' },
            { transform: 'none', opacity: 1, filter: 'blur(0px)' }
          ], { duration: 600, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' });
        }
      }

      function closeG() {
        if (openIdx < 0) return;
        var k = openIdx;
        var gx = G[k].x;
        if (!motionPaused && bigEl.animate) {
          bigEl.animate([
            { transform: 'none', opacity: 1 },
            { transform: 'translate(' + (gx - 750) + 'px, -8px) scale(0.61)', opacity: 1 }
          ], { duration: 650, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' });
        }
        document.body.classList.remove('open');
        setTimeout(function () {
          G[k].el.style.visibility = '';
          bigEl.getAnimations().forEach(function (a) { a.cancel(); });
          bigEl.style.opacity = '0';
          openIdx = -1;
          hov = -1;
          layoutRail();
        }, motionPaused ? 20 : 650);
      }

      document.getElementById('prev').addEventListener('click', function () { step(-1); });
      document.getElementById('next').addEventListener('click', function () { step(1); });
      document.getElementById('close').addEventListener('click', closeG);
      document.getElementById('detHit').addEventListener('click', closeG);

      window.addEventListener('keydown', function (e) {
        if (modal.classList.contains('is-open')) {
          if (e.key === 'Escape') modal.classList.remove('is-open');
          return;
        }
        if (openIdx >= 0) {
          if (e.key === 'ArrowRight') step(1);
          else if (e.key === 'ArrowLeft') step(-1);
          else if (e.key === 'Escape') closeG();
        } else {
          if (e.key === 'ArrowRight') { hov = Math.min(N - 1, hov + 1); layoutRail(); }
          else if (e.key === 'ArrowLeft') { hov = hov < 0 ? N - 1 : Math.max(0, hov - 1); layoutRail(); }
          else if (e.key === 'Enter' && hov >= 0 && document.activeElement && document.activeElement.classList.contains('g')) {
            openG(hov);
          }
        }
      });

      window.__closet = {
        openG: openG,
        step: step,
        closeG: closeG,
        setHov: function (k) { hov = k; layoutRail(); }
      };

      // Gentle ambient sway rAF on hovered hanger hook when motion is ON
      var railVisible = true;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.target === heroShell) railVisible = entry.isIntersecting;
        });
      }, { threshold: 0.05 });
      io.observe(heroShell);

      function ambientLoop(now) {
        if (railVisible && !motionPaused && hov >= 0 && openIdx < 0) {
          var sway = Math.sin(now * 0.0022) * 2.2;
          G[hov].inner.style.transform = 'rotateY(' + sway.toFixed(2) + 'deg)';
        }
        requestAnimationFrame(ambientLoop);
      }
      requestAnimationFrame(ambientLoop);

      // Populate Drop 04 Ledger Rows
      var ledgerWrap = document.getElementById('ofcLedgerRows');
      PRODUCTS.forEach(function (item, idx) {
        var row = document.createElement('article');
        row.className = 'ofc-ledger-row';
        var numStr = (idx + 1) < 10 ? '0' + (idx + 1) : String(idx + 1);
        row.innerHTML =
          '<span class="ofc-row-idx tabular-nums">#' + numStr + '</span>' +
          '<h3 class="ofc-row-title">' + item.name + '</h3>' +
          '<span class="ofc-row-spec">' + item.spec + '</span>' +
          '<strong class="tabular-nums" style="font-size:14px;">' + item.price + '</strong>' +
          '<button type="button" class="pill ui" data-inspect="' + idx + '" style="justify-self:end;">Lift on Rail</button>';
        ledgerWrap.appendChild(row);
      });
      ledgerWrap.querySelectorAll('[data-inspect]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var targetIdx = parseInt(btn.getAttribute('data-inspect'), 10) || 0;
          window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
          setTimeout(function () {
            if (openIdx >= 0) closeG();
            setTimeout(function () { openG(targetIdx); }, motionPaused ? 25 : 220);
          }, motionPaused ? 10 : 320);
        });
      });

      // Interactive Boxy Fit Calculator
      var hRange = document.getElementById('ofcHeightRange');
      var hVal = document.getElementById('ofcHeightVal');
      var recSize = document.getElementById('ofcRecSize');
      var chestSpec = document.getElementById('ofcChestSpec');
      var lenSpec = document.getElementById('ofcLenSpec');
      var shSpec = document.getElementById('ofcShSpec');
      var drapeMode = 'studio';

      function updateFit() {
        var cm = parseInt(hRange.value, 10) || 178;
        hVal.textContent = cm + ' cm';
        var score = cm + (drapeMode === 'oversized' ? 8 : (drapeMode === 'cropped' ? -6 : 0));
        var sz = 'M', ch = 60, ln = 69, sh = 56;
        if (score < 170) { sz = 'S'; ch = 57; ln = 66; sh = 54; }
        else if (score < 180) { sz = 'M'; ch = 60; ln = 69; sh = 56; }
        else if (score < 189) { sz = 'L'; ch = 63; ln = 71; sh = 58; }
        else { sz = 'XL'; ch = 66; ln = 74; sh = 61; }
        recSize.textContent = 'Size ' + sz;
        chestSpec.textContent = ch + ' cm';
        lenSpec.textContent = ln + ' cm';
        shSpec.textContent = sh + ' cm';
      }
      hRange.addEventListener('input', updateFit);
      document.querySelectorAll('[data-drape]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          drapeMode = btn.getAttribute('data-drape');
          document.querySelectorAll('[data-drape]').forEach(function (b) {
            b.setAttribute('aria-pressed', String(b === btn));
          });
          updateFit();
        });
      });

      // Availability & Stockist Modal
      var modal = document.getElementById('ofcModal');
      var modalTitle = document.getElementById('ofcModalTitle');
      function openModal(label) {
        modalTitle.textContent = label;
        modal.classList.add('is-open');
      }
      document.getElementById('avail').addEventListener('click', function () {
        var idx = hov >= 0 ? hov : 0;
        openModal(PRODUCTS[idx].name + ' — ' + PRODUCTS[idx].price);
      });
      document.getElementById('detAvailBtn').addEventListener('click', function () {
        var idx = openIdx >= 0 ? openIdx : 0;
        openModal(PRODUCTS[idx].name + ' — ' + PRODUCTS[idx].price);
      });
      document.querySelectorAll('[data-pass-city]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          openModal(btn.getAttribute('data-pass-city'));
        });
      });
      document.getElementById('ofcModalClose').addEventListener('click', function () { modal.classList.remove('is-open'); });
      document.getElementById('ofcModalConfirm').addEventListener('click', function () { modal.classList.remove('is-open'); });
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('is-open'); });

      // Reveal observer
      var revIo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.ofc-reveal').forEach(function (el) { revIo.observe(el); });
    })();
  <\/script>
</body>
</html>`;
}
