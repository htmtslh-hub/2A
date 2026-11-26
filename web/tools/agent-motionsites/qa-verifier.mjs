import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parse } from 'parse5';

const here = path.dirname(fileURLToPath(import.meta.url));
const products = path.resolve(here, '../../product/giao-dien-web');
const excluded = new Set(['head', 'script', 'style', 'svg', 'template', 'noscript']);
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Neutral display:contents wrappers do not create layout boxes. Honour inline
// declaration order and !important; stylesheet-computed display is not available.
function isTransparentWrapper(node) {
  if (!['div', 'span'].includes(node.tagName)) return false;
  const style = (node.attrs?.find(a => a.name === 'style')?.value || '').replace(/\/\*[\s\S]*?\*\//g, '');
  let display = '';
  let important = false;
  for (const declaration of style.split(';')) {
    const match = declaration.match(/^\s*display\s*:\s*(.*?)\s*$/i);
    if (!match) continue;
    const priority = /!\s*important\s*$/i.test(match[1]);
    if (important && !priority) continue;
    display = match[1].replace(/!\s*important\s*$/i, '').trim().toLowerCase();
    important = priority;
  }
  return display === 'contents';
}

function layoutChildren(node) {
  return (node.childNodes || []).flatMap(child => {
    if (!child.tagName || excluded.has(child.tagName)) return [];
    return isTransparentWrapper(child) ? layoutChildren(child) : [child];
  });
}

// Ignore copy, media URLs and decorative SVG paths; preserve layout ancestry,
// element order and repetition so changing a brand/palette cannot hide a clone.
export function fingerprintHtml(html, slug = '') {
  const tree = parse(html);
  const structure = new Map();
  const classes = new Map();
  let elements = 0;
  function add(map, key) { map.set(key, (map.get(key) || 0) + 1); }
  function visit(node, ancestors = []) {
    if (excluded.has(node.tagName)) return;
    if (isTransparentWrapper(node)) {
      for (const child of node.childNodes || []) visit(child, ancestors);
      return;
    }
    let chain = ancestors;
    if (node.tagName && !['html', 'body'].includes(node.tagName)) {
      chain = [...ancestors, node.tagName];
      add(structure, chain.slice(-4).join('>'));
      elements++;
      const raw = node.attrs?.find(a => a.name === 'class')?.value || '';
      for (let name of raw.split(/\s+/).filter(Boolean)) {
        if (slug && name.startsWith(`${slug}-`)) name = name.slice(slug.length + 1);
        name = name.replace(/^[a-z]{2,}\d{2,}-/i, '');
        if (name) add(classes, name);
      }
      const children = layoutChildren(node);
      if (children.length) add(structure, `${chain.slice(-3).join('>')}:[${children.map(n => n.tagName).join(',')}]`);
    }
    for (const child of node.childNodes || []) visit(child, chain);
  }
  visit(tree);
  return { structure, classes, elements };
}

function dice(a, b) {
  let total = 0;
  let overlap = 0;
  for (const [key, n] of a) { total += n; overlap += Math.min(n, b.get(key) || 0); }
  for (const n of b.values()) total += n;
  return total ? 2 * overlap / total : 0;
}

export function compareFingerprints(a, b) {
  const structural = dice(a.structure, b.structure);
  const classSimilarity = dice(a.classes, b.classes);
  // Renaming every class still leaves 75% of the signal intact.
  const similarity = a.classes.size && b.classes.size
    ? 0.75 * structural + 0.25 * classSimilarity : structural;
  return { similarity, structural, classSimilarity };
}

export function verifyTemplateDomUniqueness(slug, options = {}) {
  if (!slugPattern.test(slug)) throw new Error('Invalid template slug');
  const productRoot = options.productRoot || products;
  const threshold = options.threshold ?? 0.45;
  const limit = options.limit ?? 15;
  if (!(threshold > 0 && threshold < 1) || !Number.isInteger(limit) || limit < 1) {
    throw new Error('Expected threshold between 0 and 1 and a positive integer limit');
  }
  const sourcePath = path.join(productRoot, slug, 'source/index.html');
  const html = options.html ?? fs.readFileSync(sourcePath, 'utf8');
  const candidate = fingerprintHtml(html, slug);
  if (!candidate.elements) throw new Error('Candidate has no inspectable HTML elements');
  const peers = fs.readdirSync(productRoot, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && entry.name !== slug && slugPattern.test(entry.name))
    .map(entry => ({ slug: entry.name, file: path.join(productRoot, entry.name, 'source/index.html') }))
    .filter(entry => fs.existsSync(entry.file))
    .map(entry => ({ ...entry, modified: fs.statSync(entry.file).mtimeMs }))
    .sort((a, b) => b.modified - a.modified || a.slug.localeCompare(b.slug))
    .slice(0, limit);
  const comparisons = peers.map(peer => {
    const fingerprint = fingerprintHtml(fs.readFileSync(peer.file, 'utf8'), peer.slug);
    if (!fingerprint.elements) throw new Error(`Peer has no inspectable HTML: ${peer.slug}`);
    return { slug: peer.slug, ...compareFingerprints(candidate, fingerprint) };
  }).sort((a, b) => b.similarity - a.similarity || a.slug.localeCompare(b.slug));
  const conflicts = comparisons.filter(result => result.similarity >= threshold);
  return {
    slug, status: conflicts.length ? 'FAIL' : comparisons.length ? 'PASS' : 'NO_BASELINE',
    algorithm: 'dom-ancestry-multiset-dice-v1', threshold, limit,
    compared: comparisons.length, comparisons, conflicts,
    limitation: 'Static DOM heuristic only; does not certify visual uniqueness or runtime behaviour.',
  };
}

export function assertTemplateDomUniqueness(slug, options = {}) {
  const report = verifyTemplateDomUniqueness(slug, options);
  if (report.status !== 'PASS') {
    const detail = report.conflicts.map(c => `${c.slug} ${(c.similarity * 100).toFixed(1)}%`).join(', ');
    throw new Error(`DOM uniqueness ${report.status} for ${slug}: ${detail || 'no comparison baseline'}`);
  }
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    if (process.argv[2] === '--self-test') {
      execFileSync(process.execPath, ['--test', path.join(here, 'qa-verifier.test.mjs')], { stdio: 'inherit' });
    } else {
      const rootIndex = process.argv.indexOf('--products');
      if (rootIndex !== -1 && !process.argv[rootIndex + 1]) throw new Error('Missing --products directory');
      const report = verifyTemplateDomUniqueness(process.argv[2] || '',
        rootIndex === -1 ? {} : { productRoot: path.resolve(process.argv[rootIndex + 1]) });
      console.log(JSON.stringify(report, null, 2));
      if (report.status !== 'PASS') process.exitCode = 1;
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
