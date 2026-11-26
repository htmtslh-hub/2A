# MotionSites DOM uniqueness gate

This CLI implements Task 1 / Step 2 of `PLAN-30-DAYS-MOTIONSITES.md`.
Requires Node.js 20.19+ and the existing web dependency `parse5@8.0.1`. Tested runtime: Node.js 24.18.0 on Windows.

From the 2A project root:

```powershell
node web/tools/agent-motionsites/qa-verifier.mjs --self-test
node web/tools/agent-motionsites/qa-verifier.mjs equilibrium
```

For a standalone copy, run `npm install --ignore-scripts`, then:

```powershell
node qa-verifier.mjs --self-test
node qa-verifier.mjs equilibrium --products E:/DONG_PHU/2A/web/product/giao-dien-web
```

The module exports `fingerprintHtml`, `compareFingerprints`,
`verifyTemplateDomUniqueness(slug, options)` and
`assertTemplateDomUniqueness(slug, options)`. Options: `html` (candidate HTML
before any writes), `productRoot`, `limit` (default 15), `threshold` (default
0.45). The compiler and preview recorder use the defaults; they expose no
bypass flag.

The baseline is the 15 other product `source/index.html` files most recently
modified, with slug as a stable tie-breaker. This is file modification order,
not a claim of chronological publication order. Candidate self-comparisons
and directories without source HTML are excluded.

HTML is parsed, not scanned with a tag regex. Copy, URLs, script/style text,
SVG internals, comments, templates and noscript fallbacks do not contribute.
DOM paths and sibling tag sequences retain nesting, order and repetition.
Neutral div/span wrappers with inline display:contents are flattened using
declaration order and !important; stylesheet-computed display is not resolved.
Classes have product slug/compiler prefixes removed. Similarity uses multiset
Dice: 75% DOM structure and 25% classes; classless inputs use structure alone.
Unrounded similarity >=45% rejects the candidate. Missing inputs, empty
inspectable DOM and missing baseline cannot pass. CLI exit status is 0 for
PASS and 1 for FAIL/NO_BASELINE/errors.

Compiler integration checks the generated HTML before scaffolding, writing
source, copying demos, packaging ZIPs or changing catalog data. Preview
integration checks the actual demo before loading browser/image tooling or
writing preview assets.

This score is a conservative static heuristic. Shared navigation/dialog
scaffolding can trigger review even for visually different scenes, and
JavaScript-generated DOM, CSS layout, WebGL/canvas appearance and user
interactions are not inspected. A PASS does not prove visual uniqueness,
reference fidelity, accessibility, preview validity or release readiness.
Do not compare this numeric score directly with the older ForgeScore
class-sensitive Jaccard score: the algorithms and baselines differ.

Evidence for 2026-11-15 is under `reviews/2026-11-15-*`.
