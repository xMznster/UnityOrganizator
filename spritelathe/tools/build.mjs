#!/usr/bin/env node
// Builds the browser app with esbuild.
//
//   node tools/build.mjs            both builds
//   node tools/build.mjs --free     only the free web build
//   node tools/build.mjs --pro      only the Pro single file
//
// Free web build  -> ../web/spritelathe/app/  (index.html, app.js, app.css, samples/, icons/)
//                    and dist/spritelathe-web-<version>.zip for itch.io's HTML5 upload
// Pro single file -> dist/pro/spritelathe.html (inline CSS + JS + a few samples, works from file://)

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { build } from 'esbuild';
import { createZip } from '../src/core/codecs/zip.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, '..', 'web', 'spritelathe');
const WEB_OUT = join(SITE, 'app');
const DIST = join(ROOT, 'dist');
const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;

const WEB_SAMPLES = ['knight', 'mage', 'skeleton', 'robot', 'taxi', 'building-a', 'chest'];
const EMBEDDED_SAMPLES = ['knight', 'robot', 'taxi', 'chest'];

const args = process.argv.slice(2);
const only = args.includes('--free') ? 'free' : args.includes('--pro') ? 'pro' : null;

const manifest = JSON.parse(readFileSync(join(ROOT, 'samples', 'manifest.json'), 'utf8'));
function pickSamples(ids) {
  return ids.map((id) => {
    const sample = manifest.samples.find((s) => s.id === id);
    if (!sample) throw new Error(`build: samples/manifest.json has no sample "${id}"`);
    return sample;
  });
}

async function bundle(tier, samples) {
  const result = await build({
    entryPoints: [join(ROOT, 'src', 'app', 'main.js')],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    minify: true,
    legalComments: 'none',
    write: false,
    define: {
      __TIER__: JSON.stringify(tier),
      __VERSION__: JSON.stringify(VERSION),
      __SAMPLES__: JSON.stringify(samples.map((s) => ({
        id: s.id, file: s.file, name: s.name, kind: s.kind, credit: s.credit, defaultClip: s.defaultClip || null,
      }))),
    },
    logLevel: 'warning',
  });
  return result.outputFiles[0].text;
}

function css() {
  return `${readFileSync(join(ROOT, 'src', 'app', 'theme.css'), 'utf8')}\n${readFileSync(join(ROOT, 'src', 'app', 'app.css'), 'utf8')}`;
}

async function minifyCss(text) {
  const result = await build({ stdin: { contents: text, loader: 'css' }, minify: true, write: false, logLevel: 'warning' });
  return result.outputFiles[0].text;
}

function lockup() {
  return readFileSync(join(ROOT, 'brand', 'logo', 'lockup.svg'), 'utf8')
    .replace(/<\?xml[^>]*\?>/, '').replace(/<title>[^<]*<\/title>/, '').replace('<svg ', '<svg aria-hidden="true" focusable="false" ').trim();
}

function page(values) {
  let html = readFileSync(join(ROOT, 'src', 'app', 'index.html'), 'utf8');
  for (const key of Object.keys(values)) html = html.split(`{{${key}}}`).join(values[key]);
  const left = html.match(/\{\{[A-Z_]+\}\}/);
  if (left) throw new Error(`build: index.html placeholder ${left[0]} was not filled`);
  return html;
}

function hash(text) {
  return createHash('sha256').update(text).digest('hex').slice(0, 10);
}

function listFiles(dir, base = dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listFiles(full, base));
    else out.push(relative(base, full).split('\\').join('/'));
  }
  return out;
}

function siteConfig() {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(join(SITE, 'site.config.js'), 'utf8'), sandbox);
  const site = sandbox.window.SPRITELATHE_SITE || {};
  return { itchUrl: typeof site.itchUrl === 'string' ? site.itchUrl : '', version: VERSION, priceUsd: typeof site.priceUsd === 'number' ? site.priceUsd : null };
}

// Nothing in the app talks to a server; the policy makes the browser enforce it.
const CSP_WEB = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; connect-src 'self' data: blob:; object-src 'none'; base-uri 'none'; form-action 'none'";
const CSP_FILE = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; connect-src data: blob:; object-src 'none'; base-uri 'none'; form-action 'none'";

async function buildFree() {
  const samples = pickSamples(WEB_SAMPLES);
  const js = await bundle('free', samples);
  const style = await minifyCss(css());
  rmSync(WEB_OUT, { recursive: true, force: true });
  mkdirSync(join(WEB_OUT, 'samples'), { recursive: true });
  mkdirSync(join(WEB_OUT, 'icons'), { recursive: true });
  writeFileSync(join(WEB_OUT, 'app.js'), js);
  writeFileSync(join(WEB_OUT, 'app.css'), style);
  for (const sample of samples) copyFileSync(join(ROOT, 'samples', sample.file), join(WEB_OUT, 'samples', sample.file));
  writeFileSync(join(WEB_OUT, 'samples', 'manifest.json'), `${JSON.stringify({ note: manifest.note, samples }, null, 2)}\n`);
  copyFileSync(join(ROOT, 'samples', 'LICENSES.md'), join(WEB_OUT, 'samples', 'LICENSES.md'));
  const icons = [
    ['icon/favicon.svg', 'favicon.svg'], ['icon/favicon-32.png', 'favicon-32.png'],
    ['icon/apple-touch-icon-180.png', 'apple-touch-icon.png'], ['icon/app-icon-512.png', 'icon-512.png'],
  ];
  for (const [from, to] of icons) copyFileSync(join(ROOT, 'brand', from), join(WEB_OUT, 'icons', to));

  const html = (configPath, brandHref) => page({
    TITLE: 'Spritelathe: 3D model to pixel-art sprite sheet',
    TIER: 'free',
    TIER_LABEL: 'Free',
    TIER_BADGE_CLASS: '',
    BRAND_HREF: brandHref,
    LOCKUP: lockup(),
    HEAD: [
      `<meta http-equiv="Content-Security-Policy" content="${CSP_WEB}">`,
      '<link rel="icon" href="icons/favicon.svg" type="image/svg+xml">',
      '<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">',
      '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">',
      `<link rel="stylesheet" href="app.css?v=${hash(style)}">`,
    ].join('\n'),
    SCRIPTS: `<script src="${configPath}"></script>\n<script src="app.js?v=${hash(js)}"></script>`,
  });
  // on the site the app lives next to the landing page and shares its site.config.js
  writeFileSync(join(WEB_OUT, 'index.html'), html('../site.config.js', 'href="../" title="Spritelathe home"'));

  // itch.io HTML5 upload: the same folder with index.html at the zip root and its own copy of the site config
  const entries = listFiles(WEB_OUT).filter((name) => name !== 'index.html').map((name) => ({ name, data: new Uint8Array(readFileSync(join(WEB_OUT, name))) }));
  entries.unshift({ name: 'index.html', data: html('site.config.js', '') });
  entries.push({ name: 'site.config.js', data: new Uint8Array(readFileSync(join(SITE, 'site.config.js'))) });
  mkdirSync(DIST, { recursive: true });
  const zipPath = join(DIST, `spritelathe-web-${VERSION}.zip`);
  const zip = createZip(entries);
  writeFileSync(zipPath, zip);
  const total = listFiles(WEB_OUT).reduce((sum, name) => sum + statSync(join(WEB_OUT, name)).size, 0);
  console.log(`free  ${relative(ROOT, WEB_OUT)}/  app.js ${(js.length / 1024).toFixed(0)} KB, app.css ${(style.length / 1024).toFixed(0)} KB, ${samples.length} samples, ${(total / 1048576).toFixed(2)} MB in all`);
  console.log(`      ${relative(ROOT, zipPath)}  ${(zip.length / 1048576).toFixed(2)} MB, ${entries.length} files`);
}

// Text placed inside <script> must not contain "</script" or "<!--".
function inlineScript(text) {
  return text.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
}

async function buildPro() {
  const samples = pickSamples(EMBEDDED_SAMPLES);
  const js = await bundle('pro', samples);
  const style = (await minifyCss(css())).replace(/<\/(style)/gi, '<\\/$1');
  const embedded = {};
  for (const sample of samples) embedded[sample.file] = readFileSync(join(ROOT, 'samples', sample.file)).toString('base64');
  const favicon = `data:image/svg+xml;base64,${readFileSync(join(ROOT, 'brand', 'icon', 'favicon.svg')).toString('base64')}`;
  const data = `window.SPRITELATHE_SITE=${JSON.stringify(siteConfig())};window.__SPRITELATHE_SAMPLES__=${JSON.stringify(embedded)};`;
  const html = page({
    TITLE: 'Spritelathe Pro',
    TIER: 'pro',
    TIER_LABEL: 'Pro',
    TIER_BADGE_CLASS: 'sl-badge--pro',
    BRAND_HREF: '',
    LOCKUP: lockup(),
    HEAD: [
      `<meta http-equiv="Content-Security-Policy" content="${CSP_FILE}">`,
      `<link rel="icon" href="${favicon}" type="image/svg+xml">`,
      `<style>${style}</style>`,
    ].join('\n'),
    SCRIPTS: `<script>${inlineScript(data)}</script>\n<script>${inlineScript(js)}</script>`,
  });
  const out = join(DIST, 'pro');
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, 'spritelathe.html'), html);
  console.log(`pro   ${relative(ROOT, join(out, 'spritelathe.html'))}  ${(html.length / 1048576).toFixed(2)} MB (${samples.length} samples embedded)`);
}

if (only !== 'pro') await buildFree();
if (only !== 'free') await buildPro();
