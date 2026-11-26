import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fingerprintHtml, compareFingerprints, verifyTemplateDomUniqueness, assertTemplateDomUniqueness } from './qa-verifier.mjs';

const original = '<main class="alpha-main"><section class="alpha-hero"><h1>Brand A</h1><p>Copy</p><a href="#work">Work</a></section><section class="alpha-grid"><article><img src="a.webp"><h2>Item</h2></article><article><h2>Item two</h2></article></section></main>';
const different = '<nav><ul><li><a href="/">Home</a></li></ul></nav><form><fieldset><legend>Quote</legend><label>Count<input type="number"></label><output>0</output></fieldset><button>Calculate</button></form><footer><small>Example</small></footer>';
const score = (a, b) => compareFingerprints(fingerprintHtml(a, 'alpha'), fingerprintHtml(b, 'beta')).similarity;
function fixture(t, peers = { alpha: original }) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'motionsites-dom-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const [slug, html] of Object.entries(peers)) {
    fs.mkdirSync(path.join(dir, slug, 'source'), { recursive: true });
    fs.writeFileSync(path.join(dir, slug, 'source/index.html'), html);
  }
  return dir;
}

test('copy, colours, media and slug prefixes do not hide a clone', () => {
  const renamed = original.replaceAll('alpha-', 'beta-').replaceAll('Brand A', 'Brand B').replace('a.webp', 'b.webp');
  assert.equal(score(original, `<style>body {color:red}</style>${renamed}`), 1);
});
test('renaming all classes still rejects an identical structure', () => {
  assert.ok(score(original, original.replaceAll('alpha-', 'totally-new-')) >= 0.45);
});
test('different layout remains below the gate threshold', () => {
  assert.ok(score(original, different) < 0.45);
});
test('scripts, comments, templates and SVG do not inflate layout similarity', () => {
  const fp = fingerprintHtml(`${original}<script>${different}</script><!-- ${different} --><template>${different}</template><svg><path d="M0 0"></path></svg>`);
  assert.deepEqual(fp, fingerprintHtml(original));
});
test('repetition counts affect structure rather than collapsing to a set', () => {
  const a = fingerprintHtml('<main><section><article><p>A</p></article></section></main>');
  const b = fingerprintHtml('<main><section>' + '<article><p>A</p></article>'.repeat(8) + '</section></main>');
  assert.ok(compareFingerprints(a, b).similarity < 1);
});
test('a clone fails, a distinct candidate passes, and scanning never writes', t => {
  const dir = fixture(t);
  const before = fs.readFileSync(path.join(dir, 'alpha/source/index.html'), 'utf8');
  assert.throws(() => assertTemplateDomUniqueness('beta', { productRoot: dir, html: original }), /FAIL/);
  const report = assertTemplateDomUniqueness('beta', { productRoot: dir, html: different });
  assert.equal(report.compared, 1);
  assert.equal(fs.readFileSync(path.join(dir, 'alpha/source/index.html'), 'utf8'), before);
  assert.equal(fs.existsSync(path.join(dir, 'beta')), false);
});
test('exact threshold is rejected; no rounding before decision', t => {
  const dir = fixture(t);
  const renamed = original.replaceAll('alpha-', 'other-');
  const similarity = score(original, renamed);
  assert.equal(verifyTemplateDomUniqueness('beta', { productRoot: dir, html: renamed, threshold: similarity }).status, 'FAIL');
});
test('latest 15 peers are selected deterministically, excluding self and missing sources', t => {
  const peers = Object.fromEntries(Array.from({ length: 17 }, (_, i) => [`peer-${i}`, different]));
  peers.beta = original;
  const dir = fixture(t, peers);
  for (let i = 0; i < 17; i++) fs.utimesSync(path.join(dir, `peer-${i}/source/index.html`), 100 + i, 100 + i);
  fs.mkdirSync(path.join(dir, 'docs'));
  const report = verifyTemplateDomUniqueness('beta', { productRoot: dir, html: original });
  assert.equal(report.compared, 15);
  assert.ok(report.comparisons.every(c => !['beta', 'peer-0', 'peer-1'].includes(c.slug)));
});
test('empty baseline never claims PASS and assertion blocks packaging', t => {
  const dir = fixture(t, {});
  assert.equal(verifyTemplateDomUniqueness('beta', { productRoot: dir, html: original }).status, 'NO_BASELINE');
  assert.throws(() => assertTemplateDomUniqueness('beta', { productRoot: dir, html: original }), /NO_BASELINE/);
});
test('bad slugs, empty HTML, invalid limits and unreadable inputs fail closed', t => {
  const dir = fixture(t);
  for (const slug of ['../alpha', 'alpha/beta', '', 'C:\\temp']) assert.throws(() => verifyTemplateDomUniqueness(slug));
  assert.throws(() => verifyTemplateDomUniqueness('beta', { productRoot: dir, html: '<script>1</script>' }), /no inspectable/);
  assert.throws(() => verifyTemplateDomUniqueness('beta', { productRoot: dir, html: original, limit: 0 }), /positive integer/);
  assert.throws(() => verifyTemplateDomUniqueness('beta', { productRoot: dir, html: original, threshold: NaN }), /threshold/);
  assert.throws(() => verifyTemplateDomUniqueness('missing', { productRoot: dir }), /ENOENT/);
});

test('CLI reports pass/fail with matching exit codes and a custom product directory', async t => {
  const { spawnSync } = await import('node:child_process');
  const { fileURLToPath } = await import('node:url');
  const cli = fileURLToPath(new URL('./qa-verifier.mjs', import.meta.url));
  const dir = fixture(t, { alpha: original, beta: original, gamma: different });
  for (const [slug, expected] of [['beta', 1], ['gamma', 0]]) {
    const result = spawnSync(process.execPath, [cli, slug, '--products', dir], { encoding: 'utf8' });
    assert.equal(result.status, expected, result.stderr);
    assert.equal(JSON.parse(result.stdout).status, expected ? 'FAIL' : 'PASS');
  }
  const missing = spawnSync(process.execPath, [cli, 'beta', '--products'], { encoding: 'utf8' });
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Missing --products/);
});

test('invisible display:contents wrappers cannot disguise the same layout (audit regression)', () => {
  const a = '<main class="m"><section class="hero"><h1 class="title">Hi</h1></section></main>';
  const b = '<main class="m"><div style="display:contents"><section class="hero"><div style="display:contents"><h1 class="title">Hi</h1></div></section></div></main>';
  assert.equal(score(a, b), 1);
});

test('wrapper normalization respects inline display cascade and important declarations', () => {
  const plain='<main><h1>Hi</h1></main>';
  const wrap=style=>`<main><div style="${style}"><h1>Hi</h1></div></main>`;
  assert.equal(score(plain,wrap('display: contents !important; display: block')),1);
  assert.equal(score(plain,wrap('/* layout */ DISPLAY : contents; color: red')),1);
  assert.ok(score(plain,wrap('display: contents; display: block'))<1);
  assert.ok(score(plain,wrap('display: contents !important; display: block !important'))<1);
});
