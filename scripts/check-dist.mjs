import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const assetsDir = path.join(distDir, 'assets');

const jsFiles = ['story.js', 'tree.js', 'tree-particles.js', 'gesture.js'].map((f) => path.join(distDir, f));
for (const file of jsFiles) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' });
}

const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(distDir, 'style.css'), 'utf8');
const storyJs = fs.readFileSync(path.join(distDir, 'story.js'), 'utf8');
const treeJs = fs.readFileSync(path.join(distDir, 'tree.js'), 'utf8');
const particlesJs = fs.readFileSync(path.join(distDir, 'tree-particles.js'), 'utf8');
const gestureJs = fs.readFileSync(path.join(distDir, 'gesture.js'), 'utf8');

const combinedText = [html, css, storyJs, treeJs, particlesJs, gestureJs].join('\n');

const errors = [];

// 1. Verify every assets/... reference and pictures[...] entry exists on disk
const assetMatches = [...combinedText.matchAll(/assets\/([a-zA-Z0-9._/-]+)/g)]
  .map((m) => m[1])
  .filter((name) => name !== 'clip-');
const referencedAssets = new Set(assetMatches);

const pictureBlock = storyJs.match(/const pictures = \{([\s\S]*?)\n\};/);
if (pictureBlock) {
  for (const m of pictureBlock[1].matchAll(/\[\s*'([^']+\.(?:webp|png|jpg|svg))'/g)) {
    referencedAssets.add(m[1]);
  }
}

for (const clip of ['clip-wind.mp4', 'clip-kiss.mp4', 'clip-fall.mp4']) {
  referencedAssets.add(clip);
}

for (const name of referencedAssets) {
  const full = path.join(assetsDir, ...name.split('/'));
  if (!fs.existsSync(full)) {
    errors.push(`Missing referenced asset: dist/assets/${name}`);
  }
}

// 2. Verify no orphan files exist in dist/assets/ (recursively)
function walkRelativeFiles(dir, prefix = '') {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkRelativeFiles(full, rel));
    else out.push(rel);
  }
  return out;
}

const diskAssets = walkRelativeFiles(assetsDir);
for (const rel of diskAssets) {
  if (rel.endsWith('-license.txt')) continue;
  if (!referencedAssets.has(rel)) {
    errors.push(`Orphan asset in dist/assets/: ${rel}`);
  }
}

// 3. Verify favicon.svg exists if referenced
if (html.includes('favicon.svg') && !fs.existsSync(path.join(distDir, 'favicon.svg'))) {
  errors.push('Missing dist/favicon.svg');
}

// 4. Verify all scenes targets & pictures keys in story.js
const sceneBlock = storyJs.match(/const scenes = \{([\s\S]*?)\n\};/);
if (!pictureBlock || !sceneBlock) {
  errors.push('Could not parse pictures or scenes block in dist/story.js');
} else {
  const picKeys = new Set([...pictureBlock[1].matchAll(/^\s*([a-zA-Z0-9_]+)\s*:/gm)].map((m) => m[1]));
  const sceneKeys = new Set([...sceneBlock[1].matchAll(/^\s{2}([a-zA-Z0-9_]+)\s*:\s*\{/gm)].map((m) => m[1]));

  for (const m of sceneBlock[1].matchAll(/pic:\s*'([^']+)'/g)) {
    if (!picKeys.has(m[1])) errors.push(`Unknown picture key in scenes: ${m[1]}`);
  }
  for (const m of sceneBlock[1].matchAll(/actions:\s*\[([^\]]*(?:\[[^\]]*\][^\]]*)*)\]/g)) {
    for (const target of m[1].matchAll(/\[\s*'[^']*'\s*,\s*'([^']+)'\s*\]/g)) {
      if (!sceneKeys.has(target[1])) errors.push(`Unknown action target scene: ${target[1]}`);
    }
  }
  for (const m of sceneBlock[1].matchAll(/(?:preload|fallbackPreload):\s*\[([^\]]+)\]/g)) {
    for (const pic of m[1].matchAll(/'([^']+)'/g)) {
      if (!picKeys.has(pic[1])) errors.push(`Unknown preload picture key: ${pic[1]}`);
    }
  }
}

// 5. Calculate dist size
function walkSize(dir) {
  let sum = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) sum += walkSize(full);
    else sum += fs.statSync(full).size;
  }
  return sum;
}

const totalBytes = walkSize(distDir);
console.log(`Checked ${diskAssets.length} asset(s), ${jsFiles.length} JS module(s).`);
console.log(`Total dist/ size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MB (${totalBytes.toLocaleString()} bytes)`);

if (errors.length) {
  console.error('Errors found:');
  for (const err of errors) console.error(' - ' + err);
  process.exit(1);
}
console.log('All dist/ integrity checks passed.');
