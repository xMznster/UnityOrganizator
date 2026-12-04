#!/usr/bin/env node
// End-to-end tests of the built browser app (Playwright + Chromium).
//
//   node tools/build.mjs && node test/e2e/run.mjs            all tests
//   node test/e2e/run.mjs --shots                            also write screenshots to .tmp/app-*.png
//   node test/e2e/run.mjs --only pro                         tests whose name contains "pro"
//
// Not part of `node --test` (no .test.js suffix): it needs a browser and the built output.

import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unzipSync } from 'fflate';
import { decodePng, renderJob } from '../../src/core/index.js';
import { loadModel } from '../../src/three/loaders.js';
import { createSceneAdapter } from '../../src/three/scene-adapter.js';
import { serve } from './server.mjs';

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = join(ROOT, '..', 'web', 'spritelathe');
const PRO_FILE = join(ROOT, 'dist', 'pro', 'spritelathe.html');
const WEB_ZIP = join(ROOT, 'dist', 'spritelathe-web-1.0.0.zip');
const TMP = join(ROOT, '.tmp');
const args = process.argv.slice(2);
const SHOTS = args.includes('--shots');
const ONLY = args.includes('--only') ? args[args.indexOf('--only') + 1] : null;

// `node --test` runs every file below test/. This suite needs a browser and the built app,
// so there it only runs on request: SPRITELATHE_E2E=1 node --test
if (process.env.NODE_TEST_CONTEXT && process.env.SPRITELATHE_E2E !== '1') {
  console.log('test/e2e/run.mjs: skipped under node --test (run it directly, or set SPRITELATHE_E2E=1)');
  process.exit(0);
}
if (!existsSync(join(SITE, 'app', 'index.html')) || !existsSync(PRO_FILE)) {
  console.error('Build output is missing. Run: node tools/build.mjs');
  process.exit(2);
}
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (error) {
  console.error('Playwright is not available: the end-to-end tests were skipped.');
  process.exit(2);
}
mkdirSync(TMP, { recursive: true });

// ---------------------------------------------------------------------------
// tiny harness
// ---------------------------------------------------------------------------

const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const notes = [];
const note = (text) => notes.push(text);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}
function equal(actual, expected, message) {
  if (actual !== expected) throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
}

let server;
let browser;

/** Open the app in a fresh context. Collects console errors and every request. */
async function openApp(opts = {}) {
  const context = await browser.newContext({
    viewport: opts.viewport || { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    hasTouch: Boolean(opts.touch),
    isMobile: Boolean(opts.touch),
    acceptDownloads: true,
  });
  const page = await context.newPage();
  const log = { errors: [], requests: [] };
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') log.errors.push(`${message.type()}: ${message.text()}`);
  });
  page.on('pageerror', (error) => log.errors.push(`pageerror: ${error.message}`));
  page.on('request', (request) => log.requests.push(request.url()));
  if (opts.before) await opts.before(page, context);
  await page.goto(opts.url || `${server.url}/app/`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 30000 });
  return { context, page, log };
}

/** Pixels of the preview canvas: { width, height, opaque, hash }. */
function canvasInfo(page, selector = '#preview-canvas') {
  return page.evaluate((sel) => {
    const canvas = document.querySelector(sel);
    const data = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    let opaque = 0;
    let hash = 2166136261;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 0) opaque += 1;
      hash = Math.imul(hash ^ data[i], 16777619);
      hash = Math.imul(hash ^ data[i + 1], 16777619);
      hash = Math.imul(hash ^ data[i + 2], 16777619);
      hash = Math.imul(hash ^ data[i + 3], 16777619);
    }
    return { width: canvas.width, height: canvas.height, opaque, hash: hash >>> 0, rev: canvas.dataset.rev };
  }, selector);
}

/** Pause on frame 0 so that canvas hashes are comparable. */
async function freeze(page) {
  if ((await page.getAttribute('#btn-play', 'aria-pressed')) === 'true') await page.click('#btn-play');
  for (let i = 0; i < 80; i++) {
    if ((await page.getAttribute('#preview-canvas', 'data-frame')) === '0') return;
    await page.keyboard.press(',');
    await page.waitForTimeout(40);
  }
  throw new Error('could not step the preview to frame 0');
}

/** Wait until the preview has been rebuilt after a settings change and is drawn. */
async function settled(page, previousRev) {
  await page.waitForFunction((rev) => {
    const canvas = document.querySelector('#preview-canvas');
    return canvas.dataset.rev !== rev;
  }, previousRev, { timeout: 15000 });
  await page.waitForTimeout(650); // the refined palette follows the quick one
}

async function download(page, action) {
  const [item] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), action()]);
  const path = await item.path();
  return { name: item.suggestedFilename(), data: new Uint8Array(readFileSync(path)) };
}

async function renderSheet(page) {
  await page.click('#btn-render');
  await page.waitForSelector('#file-list', { timeout: 120000 });
  const names = await page.$$eval('#file-list .file__get', (links) => links.map((a) => a.getAttribute('download')));
  return names;
}

function fileLink(name) {
  return `#file-list .file__get[download="${name}"]`;
}

async function nodeAdapter(file) {
  const data = new Uint8Array(readFileSync(join(ROOT, 'samples', file)));
  const model = await loadModel([{ name: file, data }]);
  return createSceneAdapter(model.object3d, model.clips);
}

// Split a .glb into .gltf + .bin + texture files (what a user gets from many exporters).
function explodeGlb(file, stem) {
  const glb = readFileSync(join(ROOT, 'samples', file));
  const jsonLength = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLength).toString('utf8'));
  const binStart = 20 + jsonLength + 8;
  const bin = glb.subarray(binStart, binStart + glb.readUInt32LE(20 + jsonLength));
  const out = [];
  (json.images || []).forEach((image, index) => {
    const view = json.bufferViews[image.bufferView];
    const bytes = bin.subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
    const name = `${stem}_texture_${index}.png`;
    out.push({ name, mimeType: 'image/png', buffer: Buffer.from(bytes) });
    delete image.bufferView;
    delete image.mimeType;
    image.uri = name;
  });
  json.buffers[0].uri = `${stem}.bin`;
  out.unshift({ name: `${stem}.bin`, mimeType: 'application/octet-stream', buffer: Buffer.from(bin) });
  out.unshift({ name: `${stem}.gltf`, mimeType: 'model/gltf+json', buffer: Buffer.from(JSON.stringify(json)) });
  return out;
}

async function dropFiles(page, files) {
  const payload = files.map((f) => ({ name: f.name, type: f.mimeType, base64: f.buffer.toString('base64') }));
  await page.evaluate((list) => {
    const transfer = new DataTransfer();
    for (const item of list) {
      const binary = atob(item.base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      transfer.items.add(new File([bytes], item.name, { type: item.type }));
    }
    const target = document.querySelector('#stage');
    for (const type of ['dragenter', 'dragover', 'drop']) {
      target.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: transfer }));
    }
  }, payload);
}

function samePixels(a, b) {
  if (a.width !== b.width || a.height !== b.height) return { same: false, different: -1 };
  let different = 0;
  for (let i = 0; i < a.rgba.length; i += 4) {
    if (a.rgba[i] !== b.rgba[i] || a.rgba[i + 1] !== b.rgba[i + 1] || a.rgba[i + 2] !== b.rgba[i + 2] || a.rgba[i + 3] !== b.rgba[i + 3]) different += 1;
  }
  return { same: different === 0, different };
}

function sameBytes(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

// ---------------------------------------------------------------------------
// free web build
// ---------------------------------------------------------------------------

test('free: loads without console errors or external requests, first sample is animating', async () => {
  const started = Date.now();
  const { context, page, log } = await openApp();
  const ready = Date.now() - started;
  note(`free build: first preview frame ${ready} ms after navigation start (local server, cold context)`);
  const first = await canvasInfo(page);
  assert(first.opaque > 200, `the preview canvas is empty (${first.opaque} opaque pixels)`);
  equal(await page.evaluate(() => window.spritelathe.tier), 'free', 'tier');
  const config = await page.evaluate(() => window.spritelathe.config);
  equal(config.camera.directions, 8, 'directions on first load');
  equal(config.animation.clips.join(','), 'Walking_A', 'clip on first load');
  assert((await page.textContent('#model-summary')).includes('knight.glb'), 'the knight sample is not shown as the model');
  // animating: the frame counter moves and the pixels change
  const frames = new Set();
  const hashes = new Set();
  for (let i = 0; i < 12; i++) {
    frames.add(await page.getAttribute('#preview-canvas', 'data-frame'));
    hashes.add((await canvasInfo(page)).hash);
    await page.waitForTimeout(90);
  }
  assert(frames.size >= 3 && hashes.size >= 3, `the preview is not animating (${frames.size} frames, ${hashes.size} images seen)`);
  await page.waitForTimeout(1500); // style thumbnails
  const thumbs = await page.$$eval('.style__thumb', (list) => list.filter((c) => {
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) return true;
    return false;
  }).length);
  equal(thumbs, 10, 'style thumbnails drawn');
  const external = log.requests.filter((url) => !url.startsWith(server.url) && !url.startsWith('blob:') && !url.startsWith('data:'));
  equal(external.length, 0, `external requests (${external.join(', ')})`);
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-desktop-1440.png') });
  await context.close();
});

test('free: direction, all-directions view and style preset change the preview', async () => {
  const { context, page, log } = await openApp();
  await freeze(page);
  const south = await canvasInfo(page);
  await page.click('#dir-next');
  await page.waitForTimeout(200);
  const next = await canvasInfo(page);
  assert(next.hash !== south.hash, 'the next direction shows the same image');
  await page.keyboard.press('ArrowLeft');
  await page.waitForTimeout(200);
  equal((await canvasInfo(page)).hash, south.hash, 'ArrowLeft returns to the first direction');
  // keyboard: space toggles play
  await page.focus('#stage');
  await page.keyboard.press('Space');
  equal(await page.getAttribute('#btn-play', 'aria-pressed'), 'true', 'Space starts playback');
  await page.keyboard.press('Space');
  equal(await page.getAttribute('#btn-play', 'aria-pressed'), 'false', 'Space pauses playback');
  await freeze(page);
  // style preset
  const rev = south.rev;
  await page.click('[data-style="gameboy"]');
  await settled(page, rev);
  const gameboy = await canvasInfo(page);
  assert(gameboy.hash !== south.hash, 'the Game Boy preset shows the same image as the default');
  equal(await page.getAttribute('[data-style="gameboy"]', 'aria-pressed'), 'true', 'Game Boy preset marked active');
  const colors = await page.evaluate(() => {
    const c = document.querySelector('#preview-canvas');
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const seen = new Set();
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) seen.add((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]);
    return seen.size;
  });
  assert(colors <= 4, `Game Boy preview uses ${colors} colours, expected at most 4`);
  // all directions: one canvas with 8 cells, each with pixels
  await page.click('[data-view="all"]');
  await page.waitForTimeout(500);
  const all = await canvasInfo(page);
  equal(await page.$$eval('#preview-cells .stage__cell', (cells) => cells.length), 8, 'cells in the all-directions view');
  assert(all.width * all.height >= 8 * 64 * 64 && all.opaque > south.opaque * 5, 'the all-directions canvas does not hold 8 sprites');
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-desktop-1440-all.png') });
  // backgrounds
  for (const bg of ['dark', 'light', 'checker']) {
    await page.click(`button.bgbtn[data-bg="${bg}"]`);
    equal(await page.getAttribute('#stage-view', 'data-bg'), bg, 'background');
  }
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: sliders keep the page responsive and settings persist across reloads', async () => {
  const { context, page, log } = await openApp();
  // drag a slider through many values; no frame may block the main thread for long
  const worst = await page.evaluate(async () => {
    const range = document.querySelector('[data-path="light.lightAzimuth"] input[type=range]');
    let worstGap = 0;
    let last = performance.now();
    let stop = false;
    const tick = () => {
      const now = performance.now();
      worstGap = Math.max(worstGap, now - last);
      last = now;
      if (!stop) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    for (let v = -180; v <= 180; v += 10) {
      range.value = String(v);
      range.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((resolve) => setTimeout(resolve, 16));
    }
    await new Promise((resolve) => setTimeout(resolve, 900));
    stop = true;
    return Math.round(worstGap);
  });
  note(`free build: longest main-thread gap while dragging a light slider through 37 values: ${worst} ms`);
  assert(worst < 700, `the page froze for ${worst} ms while a slider moved`);
  equal(await page.evaluate(() => window.spritelathe.config.light.lightAzimuth), 180, 'slider value reached the config');
  // typing is not overwritten while the field has focus
  await page.evaluate(() => { document.querySelector('details[data-group="export"]').open = true; });
  const name = page.locator('[data-path="export.name"] input');
  await name.fill('');
  await name.pressSequentially('hero walk', { delay: 20 });
  equal(await name.inputValue(), 'hero walk', 'text typed into the base name');
  await page.click('[data-path="camera.directions"] [data-value="4"]');
  await page.waitForTimeout(600);
  await page.reload();
  await page.waitForSelector('body[data-ready="1"]');
  const config = await page.evaluate(() => window.spritelathe.config);
  equal(config.camera.directions, 4, 'directions after reload');
  equal(config.light.lightAzimuth, 180, 'light azimuth after reload');
  // save settings -> file, reset, load settings
  const saved = await download(page, () => page.click('#btn-save-settings'));
  const parsed = JSON.parse(new TextDecoder().decode(saved.data));
  equal(parsed.camera.directions, 4, 'directions in the saved settings file');
  await page.click('#btn-reset');
  await page.waitForTimeout(300);
  equal(await page.evaluate(() => window.spritelathe.config.camera.directions), 8, 'directions after reset');
  await page.setInputFiles('#settings-input', { name: 'saved.json', mimeType: 'application/json', buffer: Buffer.from(saved.data) });
  await page.waitForFunction(() => window.spritelathe.config.camera.directions === 4, null, { timeout: 5000 });
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: render and download give a PNG that decodes and a JSON with matching frames', async () => {
  const { context, page, log } = await openApp();
  const plan = await page.evaluate(() => ({ frames: window.spritelathe.plan.frameCount, sheet: window.spritelathe.plan.sheets[0] }));
  const names = await renderSheet(page);
  assert(names.includes('knight.png') && names.includes('knight.json') && names.includes('knight.gif'), `unexpected files: ${names.join(', ')}`);
  assert(!names.some((n) => n.includes('aseprite')), 'the free build wrote an Aseprite JSON');
  const png = await download(page, () => page.click(fileLink('knight.png')));
  equal(png.name, 'knight.png', 'download name');
  const image = decodePng(png.data);
  equal(image.width, plan.sheet.width, 'sheet width');
  equal(image.height, plan.sheet.height, 'sheet height');
  equal(`${image.width}x${image.height}`, '576x512', 'sheet size for 8 directions x 9 frames at 64 px');
  const json = await download(page, () => page.click(fileLink('knight.json')));
  const meta = JSON.parse(new TextDecoder().decode(json.data));
  equal(meta.frames.length, plan.frames, 'frames in the JSON');
  equal(meta.frames.length, 72, 'frame count');
  equal(meta.directions.length, 8, 'directions in the JSON');
  const gif = await download(page, () => page.click(fileLink('knight.gif')));
  equal(new TextDecoder().decode(gif.data.subarray(0, 6)), 'GIF89a', 'GIF signature');
  const zip = await download(page, () => page.click('#btn-zip'));
  const entries = unzipSync(zip.data);
  equal(Object.keys(entries).sort().join(','), names.slice().sort().join(','), 'files in the ZIP');
  assert(sameBytes(entries['knight.png'], png.data), 'the PNG in the ZIP differs from the single download');
  // the sheet viewer shows the sheet, zoom works
  equal(await page.getAttribute('[data-view="sheet"]', 'aria-pressed'), 'true', 'sheet view opened after render');
  const sheet = await canvasInfo(page, '#sheet-canvas');
  equal(`${sheet.width}x${sheet.height}`, '576x512', 'sheet canvas size');
  assert(sheet.opaque > 5000, 'the sheet canvas is empty');
  const before = await page.$eval('#sheet-canvas', (c) => c.getBoundingClientRect().width);
  await page.click('#zoom-in');
  const after = await page.$eval('#sheet-canvas', (c) => c.getBoundingClientRect().width);
  assert(after > before, 'zoom in did not enlarge the sheet');
  const scrollable = await page.$eval('#sheet-scroll', (s) => s.scrollWidth > s.clientWidth || s.scrollHeight > s.clientHeight);
  assert(scrollable, 'the zoomed sheet cannot be panned');
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-desktop-1440-sheet.png') });
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: cancel stops a running render', async () => {
  const { context, page } = await openApp();
  await page.click('[data-path="animation.fps"] input[type=number]');
  await page.fill('[data-path="animation.fps"] input[type=number]', '60');
  await page.fill('[data-path="frame.width"] input[type=number]', '96');
  await page.fill('[data-path="frame.height"] input[type=number]', '96');
  await page.keyboard.press('Tab');
  await page.waitForTimeout(700);
  await page.click('#btn-render');
  await page.waitForSelector('#export-progress:not([hidden])');
  await page.click('#btn-cancel');
  await page.waitForSelector('#export-progress', { state: 'hidden', timeout: 20000 });
  equal(await page.$('#file-list'), null, 'no files after a cancelled render');
  assert((await page.textContent('#toasts')).includes('cancelled'), 'no "cancelled" message');
  await context.close();
});

test('free: downloads work when the app runs inside a cross-origin iframe', async () => {
  const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1200, height: 800 } });
  const page = await context.newPage();
  // the host page comes from a second server (another port = another origin), like itch.io embedding the app
  const hostDir = join(TMP, 'e2e-host');
  mkdirSync(hostDir, { recursive: true });
  writeFileSync(join(hostDir, 'index.html'), `<!DOCTYPE html><title>host</title><iframe id="game" src="${server.url}/app/" style="width:1100px;height:720px;border:0"></iframe>`);
  const host = await serve(hostDir);
  await page.goto(`${host.url}/`);
  const frame = page.frameLocator('#game');
  await frame.locator('body[data-ready="1"]').waitFor({ timeout: 30000 });
  await frame.locator('#btn-render').click();
  await frame.locator('#file-list').waitFor({ timeout: 60000 });
  const png = await download(page, () => frame.locator(fileLink('knight.png')).click());
  equal(decodePng(png.data).width, 576, 'PNG downloaded from the iframe');
  const zip = await download(page, () => frame.locator('#btn-zip').click());
  assert(Object.keys(unzipSync(zip.data)).includes('knight.png'), 'ZIP downloaded from the iframe');
  await context.close();
  await host.close();
});

test('free: limits are enforced and Pro options are locked, not hidden', async () => {
  const { context, page, log } = await openApp();
  const width = page.locator('[data-path="frame.width"] input[type=number]');
  await width.fill('200');
  await page.keyboard.press('Tab');
  equal(await width.inputValue(), '96', 'frame width field after typing 200');
  equal(await page.evaluate(() => window.spritelathe.config.frame.width), 96, 'frame width in the config');
  equal(await page.getAttribute('[data-path="frame.width"] input[type=range]', 'max'), '96', 'frame width slider maximum');
  // 16 directions: visible, locked, opens the Pro dialog, changes nothing
  const sixteen = page.locator('[data-path="camera.directions"] [data-value="16"]');
  equal(await sixteen.getAttribute('data-locked'), 'true', '16 directions is marked locked');
  await sixteen.click();
  await page.waitForSelector('dialog[open]');
  const text = await page.textContent('dialog[open]');
  assert(text.includes('16 and 32 directions'), 'the Pro dialog does not explain the directions limit');
  assert(text.includes('Pro version: coming soon on itch.io'), 'the Pro dialog does not show the coming-soon line');
  equal(await page.$$eval('dialog[open] a', (links) => links.length), 0, 'links in the Pro dialog while itchUrl is empty');
  await page.keyboard.press('Escape');
  await page.waitForSelector('dialog[open]', { state: 'detached' });
  equal(await page.evaluate(() => window.spritelathe.config.camera.directions), 8, 'directions after clicking the locked 16');
  // other Pro options: present with a badge, switch stays off
  for (const path of ['render.normalMap', 'render.depthMap', 'export.framesZip', 'export.asepriteJson']) {
    const group = path.split('.')[0];
    await page.evaluate((g) => { document.querySelector(`details[data-group="${g}"]`).open = true; }, group);
    assert(await page.locator(`[data-path="${path}"] .probadge`).count() === 1, `${path} has no Pro badge`);
  }
  await page.locator('[data-path="render.normalMap"] input').click({ force: true }); // aria-disabled, but people can still click it
  await page.waitForSelector('dialog[open]');
  await page.keyboard.press('Escape');
  equal(await page.evaluate(() => window.spritelathe.config.render.normalMap), false, 'normal map stays off');
  // one clip at a time
  await page.locator('.clip', { hasText: 'Running_A' }).click();
  await page.waitForTimeout(100);
  equal(await page.evaluate(() => window.spritelathe.config.animation.clips.join(',')), 'Running_A', 'clip selection is single');
  // a settings file with Pro values is clamped
  const pro = { frame: { width: 256, height: 256 }, camera: { directions: 32 }, render: { normalMap: true }, export: { asepriteJson: 'hash', framesZip: true } };
  await page.setInputFiles('#settings-input', { name: 'pro.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(pro)) });
  await page.waitForFunction(() => window.spritelathe.config.frame.height === 96, null, { timeout: 5000 });
  const config = await page.evaluate(() => window.spritelathe.config);
  equal(`${config.frame.width},${config.camera.directions},${config.render.normalMap},${config.export.asepriteJson},${config.export.framesZip}`, '96,8,false,none,false', 'Pro settings file clamped');
  equal(await page.locator('#batch-input').count(), 0, 'batch input in the free build');
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  if (SHOTS) {
    await sixteen.click();
    await page.waitForSelector('dialog[open]');
    await page.screenshot({ path: join(TMP, 'app-desktop-1440-prodialog.png') });
  }
  await context.close();
});

test('free: with an itch URL in site.config.js the Pro dialog links to it', async () => {
  const { context, page } = await openApp({
    before: (p) => p.route('**/site.config.js', (route) => route.fulfill({
      contentType: 'text/javascript',
      body: 'window.SPRITELATHE_SITE = { itchUrl: "https://example.itch.io/spritelathe", version: "1.0.0", priceUsd: 9 };',
    })),
  });
  await page.click('#btn-pro');
  await page.waitForSelector('dialog[open]');
  equal(await page.getAttribute('dialog[open] a[data-pro-link]', 'href'), 'https://example.itch.io/spritelathe', 'Pro link');
  assert(!(await page.textContent('dialog[open]')).includes('coming soon'), 'coming-soon line shown although a URL is set');
  await context.close();
});

test('free: a model opens through the file input (RobotExpressive.glb)', async () => {
  const { context, page, log } = await openApp();
  await page.setInputFiles('#file-input', join(ROOT, 'samples', 'RobotExpressive.glb'));
  await page.waitForFunction(() => document.querySelector('#model-summary').textContent.includes('RobotExpressive.glb'), null, { timeout: 30000 });
  await page.waitForTimeout(800);
  const info = await canvasInfo(page);
  assert(info.opaque > 200, 'the robot preview is empty');
  const config = await page.evaluate(() => window.spritelathe.config);
  equal(config.animation.clips.join(','), 'Walking', 'default clip of the robot');
  equal(config.export.name, 'RobotExpressive', 'export name follows the model');
  equal(await page.$$eval('.clip', (rows) => rows.length), 14, 'clips listed');
  // parts: hiding a mesh changes the picture
  await freeze(page);
  const before = await canvasInfo(page);
  const parts = await page.$$eval('#parts-list .part', (rows) => rows.length);
  assert(parts >= 2, `only ${parts} parts listed`);
  await page.locator('#parts-list .part input').first().uncheck();
  await settled(page, before.rev);
  const after = await canvasInfo(page);
  assert(after.hash !== before.hash, 'hiding a part did not change the preview');
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: unreadable files give a readable message and keep the current model', async () => {
  const { context, page } = await openApp();
  await page.setInputFiles('#file-input', { name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') });
  await page.waitForFunction(() => document.querySelector('#toasts').textContent.includes('No model file found'), null, { timeout: 5000 });
  await page.setInputFiles('#file-input', { name: 'broken.glb', mimeType: 'model/gltf-binary', buffer: Buffer.from('glTF this is not a real file at all') });
  await page.waitForFunction(() => /broken\.glb/.test(document.querySelector('#toasts').textContent), null, { timeout: 5000 });
  // a .gltf without its .bin names the missing file
  const parts = explodeGlb('chest.glb', 'chest');
  await page.setInputFiles('#file-input', { name: parts[0].name, mimeType: parts[0].mimeType, buffer: parts[0].buffer });
  await page.waitForFunction(() => document.querySelector('#toasts').textContent.includes('chest.bin'), null, { timeout: 5000 });
  assert((await page.textContent('#model-summary')).includes('knight.glb'), 'the previous model was lost');
  assert((await canvasInfo(page)).opaque > 200, 'the preview went blank after a failed load');
  await context.close();
});

test('free: a dropped .gltf + .bin + texture loads and matches the .glb pixel for pixel', async () => {
  const { context, page, log } = await openApp();
  // reference: the same model as one .glb
  await page.setInputFiles('#file-input', join(ROOT, 'samples', 'chest.glb'));
  await page.waitForFunction(() => document.querySelector('#model-summary').textContent.includes('chest.glb'), null, { timeout: 30000 });
  await page.waitForTimeout(900);
  const reference = await canvasInfo(page);
  const files = explodeGlb('chest.glb', 'chest');
  equal(files.map((f) => f.name).join(','), 'chest.gltf,chest.bin,chest_texture_0.png', 'files to drop');
  await dropFiles(page, files);
  await page.waitForFunction(() => document.querySelector('#model-summary').textContent.includes('chest.gltf'), null, { timeout: 30000 });
  await page.waitForTimeout(900);
  equal(await page.$('#model-warnings'), null, 'warnings after the multi-file drop');
  const dropped = await canvasInfo(page);
  assert(dropped.opaque > 200, 'the dropped model preview is empty');
  equal(dropped.hash, reference.hash, 'preview of the dropped glTF equals the GLB');
  // a texture left out is reported, the model still loads
  await dropFiles(page, files.slice(0, 2));
  await page.waitForSelector('#model-warnings', { timeout: 30000 });
  assert(/chest_texture_0\.png/.test(await page.textContent('#model-warnings')), 'the missing texture is not named in the warning');
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: palette import (pasted hex list and .gpl file)', async () => {
  const { context, page, log } = await openApp();
  await page.evaluate(() => { document.querySelector('details[data-group="palette"]').open = true; });
  await page.selectOption('[data-path="palette.mode"] select', 'custom');
  await page.waitForFunction(() => window.spritelathe.config.palette.mode === 'custom');
  await page.fill('[data-path="palette.custom"] textarea', '#000000\n#ff0000, #00ff00\n0000ff');
  await page.click('#palette-use');
  await page.waitForFunction(() => window.spritelathe.config.palette.custom.length === 4, null, { timeout: 5000 });
  await freeze(page);
  await page.waitForTimeout(700);
  const colors = await page.evaluate(() => {
    const c = document.querySelector('#preview-canvas');
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const seen = new Set();
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 0) seen.add(`#${((d[i] << 16) | (d[i + 1] << 8) | d[i + 2]).toString(16).padStart(6, '0')}`);
    return Array.from(seen);
  });
  assert(colors.every((c) => ['#000000', '#ff0000', '#00ff00', '#0000ff'].includes(c)), `preview has colours outside the pasted palette: ${colors.join(' ')}`);
  const gpl = 'GIMP Palette\nName: Test\n#\n 10  20  30\tDark\n200 210 220\tLight\n';
  await page.setInputFiles('#palette-file', { name: 'test.gpl', mimeType: 'text/plain', buffer: Buffer.from(gpl) });
  await page.waitForFunction(() => window.spritelathe.config.palette.custom.join(',') === '#0a141e,#c8d2dc', null, { timeout: 5000 });
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: phone viewport 390x844 has no horizontal scroll and every main action is reachable by touch', async () => {
  const { context, page, log } = await openApp({ viewport: { width: 390, height: 844 }, touch: true });
  const overflow = () => page.evaluate(() => ({
    doc: document.documentElement.scrollWidth, body: document.body.scrollWidth, inner: window.innerWidth,
    wide: Array.from(document.querySelectorAll('body *')).filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1) && !el.closest('.sheetview__scroll, .sl-tabs, .help__code, .sl-sr-only, [hidden]') && getComputedStyle(el).position !== 'fixed' && !el.classList.contains('sl-sr-only');
    }).map((el) => `${el.tagName.toLowerCase()}.${el.className}`).slice(0, 5),
  }));
  const inViewport = async (selector) => {
    const box = await page.locator(selector).first().boundingBox();
    return Boolean(box) && box.x >= 0 && box.y >= 0 && box.x + box.width <= 390.5 && box.y + box.height <= 844.5;
  };
  let o = await overflow();
  assert(o.doc <= o.inner && o.body <= o.inner, `horizontal scroll on load: ${JSON.stringify(o)}`);
  equal(o.wide.length, 0, `elements wider than the screen (${o.wide.join(', ')})`);
  for (const selector of ['#btn-open', '#btn-help', '#btn-play', '#dir-next', '#tab-model', '#tab-style', '#tab-settings', '#tab-export', '#preview-canvas']) {
    assert(await inViewport(selector), `${selector} is not on screen`);
  }
  const touchSize = await page.$$eval('.tabs__tab, #btn-open, #btn-play, #dir-prev, #dir-next', (els) => Math.min(...els.map((e) => Math.min(e.getBoundingClientRect().width, e.getBoundingClientRect().height))));
  assert(touchSize >= 32, `a main control is only ${touchSize} px`);
  assert((await canvasInfo(page)).opaque > 200, 'the phone preview is empty');
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-phone-390.png') });
  // style tab: tap a preset
  await freeze(page);
  const before = await canvasInfo(page);
  await page.tap('[data-style="pico8"]');
  await settled(page, before.rev);
  assert((await canvasInfo(page)).hash !== before.hash, 'tapping a style preset changed nothing');
  // settings tab: controls usable
  await page.tap('#tab-settings');
  assert(await page.locator('[data-path="frame.width"] input[type=number]').isVisible(), 'settings are not visible on the phone');
  await page.tap('[data-path="camera.directions"] [data-value="4"]');
  await page.waitForFunction(() => window.spritelathe.config.camera.directions === 4);
  await page.evaluate(() => { for (const d of document.querySelectorAll('details.group')) d.open = true; });
  o = await overflow();
  assert(o.doc <= o.inner, `horizontal scroll with every settings group open: ${JSON.stringify(o)}`);
  equal(o.wide.length, 0, `settings elements wider than the screen (${o.wide.join(', ')})`);
  if (SHOTS) {
    await page.evaluate(() => { for (const d of document.querySelectorAll('details.group')) d.open = ['frame', 'camera'].includes(d.dataset.group); });
    await page.screenshot({ path: join(TMP, 'app-phone-390-settings.png') });
  }
  // model tab: samples and parts
  await page.tap('#tab-model');
  await page.tap('[data-sample="chest"]');
  await page.waitForFunction(() => window.spritelathe.config.export.name === 'chest', null, { timeout: 30000 });
  assert(await page.locator('#parts-list .part').first().isVisible(), 'parts are not visible on the phone');
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-phone-390-model.png') });
  // export tab: render, files, download
  await page.tap('#tab-export');
  assert(await inViewport('#btn-render'), 'Render sheet is not on screen in the Export tab');
  await page.tap('#btn-render');
  await page.waitForSelector('#file-list', { timeout: 60000 });
  const png = await download(page, () => page.tap(fileLink('chest.png')));
  assert(decodePng(png.data).width > 0, 'PNG from the phone layout');
  assert(await page.locator('#btn-zip').isVisible(), 'Download all is not visible');
  o = await overflow();
  assert(o.doc <= o.inner, `horizontal scroll after rendering: ${JSON.stringify(o)}`);
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-phone-390-export.png') });
  // help dialog fits
  await page.tap('#btn-help');
  await page.waitForSelector('dialog[open]');
  const dialog = await page.locator('dialog[open]').boundingBox();
  assert(dialog.x >= 0 && dialog.x + dialog.width <= 390.5 && dialog.y >= 0 && dialog.y + dialog.height <= 844.5, 'the help dialog does not fit the phone screen');
  for (const word of ['Godot', 'Unity', 'GameMaker', 'Phaser', 'Kay Lousberg', 'Quaternius', 'CC0', 'Space']) {
    assert((await page.textContent('dialog[open]')).includes(word), `help does not mention ${word}`);
  }
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-phone-390-help.png') });
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('free: the itch.io ZIP holds the app with index.html at its root', async () => {
  const entries = unzipSync(new Uint8Array(readFileSync(WEB_ZIP)));
  const names = Object.keys(entries);
  for (const name of ['index.html', 'app.js', 'app.css', 'site.config.js', 'samples/knight.glb', 'samples/manifest.json', 'icons/favicon.svg']) {
    assert(names.includes(name), `the ZIP has no ${name}`);
  }
  const html = new TextDecoder().decode(entries['index.html']);
  assert(html.includes('src="site.config.js"') && !html.includes('../'), 'the ZIP index.html still points outside the ZIP');
  assert(sameBytes(entries['app.js'], new Uint8Array(readFileSync(join(SITE, 'app', 'app.js')))), 'app.js in the ZIP differs from the web build');
});

// ---------------------------------------------------------------------------
// Pro single file
// ---------------------------------------------------------------------------

async function openPro() {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true, offline: true });
  const page = await context.newPage();
  const log = { errors: [], requests: [], blocked: [] };
  await context.route(/^(https?|wss?):/, (route) => {
    log.blocked.push(route.request().url());
    route.abort();
  });
  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') log.errors.push(`${message.type()}: ${message.text()}`);
  });
  page.on('pageerror', (error) => log.errors.push(`pageerror: ${error.message}`));
  page.on('request', (request) => log.requests.push(request.url()));
  await page.goto(pathToFileURL(PRO_FILE).href);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 30000 });
  return { context, page, log };
}

test('pro: the single file opens from file:// with the network blocked and renders', async () => {
  const { context, page, log } = await openPro();
  equal(await page.evaluate(() => window.spritelathe.tier), 'pro', 'tier');
  assert((await canvasInfo(page)).opaque > 200, 'the preview canvas is empty');
  const network = log.requests.filter((url) => !url.startsWith('file:') && !url.startsWith('blob:') && !url.startsWith('data:'));
  equal(network.length, 0, `network requests (${network.join(', ')})`);
  equal(log.blocked.length, 0, 'blocked requests');
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  equal(await page.$$eval('.probadge, [data-locked]', (els) => els.length), 0, 'locks in the Pro build');
  // every embedded sample loads
  for (const id of ['robot', 'taxi', 'chest', 'knight']) {
    await page.click(`[data-sample="${id}"]`);
    await page.waitForFunction((sample) => document.querySelector(`[data-sample="${sample}"]`).getAttribute('aria-pressed') === 'true', id, { timeout: 30000 });
  }
  equal(log.errors.length, 0, `console errors after loading samples (${log.errors.join(' | ')})`);
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-pro-1440.png') });
  await context.close();
});

test('pro: 32 directions, 256 px frames, several clips and extra maps are allowed', async () => {
  const { context, page, log } = await openPro();
  await page.click('[data-path="camera.directions"] [data-value="32"]');
  const width = page.locator('[data-path="frame.width"] input[type=number]');
  await width.fill('256');
  await page.locator('[data-path="frame.height"] input[type=number]').fill('256');
  await page.keyboard.press('Tab');
  equal(await width.inputValue(), '256', 'frame width field');
  await page.locator('[data-path="animation.frameCount"] input[type=number]').fill('2');
  await page.locator('.clip', { hasText: 'Idle' }).click();
  await page.evaluate(() => { for (const d of document.querySelectorAll('details.group')) d.open = true; });
  await page.locator('[data-path="render.normalMap"] input').check();
  await page.locator('[data-path="export.framesZip"] input').check();
  await page.locator('[data-path="export.gif"] input').uncheck();
  await page.waitForFunction(() => window.spritelathe.plan && window.spritelathe.plan.directions.length === 32 && window.spritelathe.plan.frameWidth === 256 && window.spritelathe.plan.clips.length === 2, null, { timeout: 30000 });
  const config = await page.evaluate(() => window.spritelathe.config);
  equal(`${config.camera.directions},${config.frame.width},${config.frame.height},${config.animation.clips.length},${config.render.normalMap}`, '32,256,256,2,true', 'Pro config');
  const names = await renderSheet(page);
  for (const name of ['knight.png', 'knight_normal.png', 'knight.json', 'knight.aseprite.json', 'knight_frames.zip']) {
    assert(names.includes(name), `Pro render did not write ${name} (got ${names.join(', ')})`);
  }
  const png = await download(page, () => page.click(fileLink('knight.png')));
  const image = decodePng(png.data);
  equal(`${image.width}x${image.height}`, `${4 * 256}x${32 * 256}`, 'sheet size for 32 directions x 4 frames at 256 px');
  const json = await download(page, () => page.click(fileLink('knight.json')));
  equal(JSON.parse(new TextDecoder().decode(json.data)).frames.length, 128, 'frames in the JSON');
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  await context.close();
});

test('pro: a batch of two models gives one ZIP with a folder per model', async () => {
  const { context, page, log } = await openPro();
  await page.setInputFiles('#batch-input', [join(ROOT, 'samples', 'car_taxi.glb'), join(ROOT, 'samples', 'mage.glb')]);
  await page.waitForSelector('#btn-batch-run');
  equal(await page.$$eval('#batch-list li', (items) => items.length), 2, 'models in the batch list');
  await page.click('#btn-batch-run');
  await page.waitForSelector('#batch-download', { timeout: 120000 });
  const zip = await download(page, () => page.click('#batch-download'));
  equal(zip.name, 'spritelathe-batch.zip', 'batch ZIP name');
  const entries = unzipSync(zip.data);
  const folders = Array.from(new Set(Object.keys(entries).map((name) => name.split('/')[0]))).sort();
  equal(folders.join(','), 'car_taxi,mage', 'folders in the batch ZIP');
  const taxi = decodePng(entries['car_taxi/car_taxi.png']);
  equal(`${taxi.width}x${taxi.height}`, '512x64', 'taxi sheet (static model: one strip of 8 directions)');
  const mage = decodePng(entries['mage/mage.png']);
  // the knight's selected clip (Walking_A) also exists in the mage: same 8 x 9 grid
  equal(`${mage.width}x${mage.height}`, '576x512', 'mage sheet');
  equal(JSON.parse(new TextDecoder().decode(entries['mage/mage.json'])).clips.map((c) => c.name).join(','), 'Walking_A', 'mage clips');
  equal(log.errors.length, 0, `console errors (${log.errors.join(' | ')})`);
  if (SHOTS) await page.screenshot({ path: join(TMP, 'app-pro-1440-batch.png') });
  await context.close();
});

// ---------------------------------------------------------------------------
// Same pixels everywhere: browser export against the Node renderer
// ---------------------------------------------------------------------------

async function compareWithNode(label, sampleFile, steps) {
  const { context, page } = await openApp();
  if (sampleFile !== 'knight.glb') {
    await page.setInputFiles('#file-input', join(ROOT, 'samples', sampleFile));
    await page.waitForFunction((file) => document.querySelector('#model-summary').textContent.includes(file), sampleFile, { timeout: 30000 });
  }
  if (steps) await steps(page);
  await page.waitForTimeout(700);
  const names = await renderSheet(page);
  const pngName = names.find((n) => n.endsWith('.png'));
  const jsonName = names.find((n) => n.endsWith('.json'));
  const browserPng = await download(page, () => page.click(fileLink(pngName)));
  const browserJson = await download(page, () => page.click(fileLink(jsonName)));
  const browserGif = names.some((n) => n.endsWith('.gif')) ? await download(page, () => page.click(fileLink(names.find((n) => n.endsWith('.gif'))))) : null;
  const agent = await page.evaluate(() => navigator.userAgent);
  await context.close();
  const meta = JSON.parse(new TextDecoder().decode(browserJson.data));
  const adapter = await nodeAdapter(sampleFile);
  const result = await renderJob(adapter, meta.config);
  const nodePng = result.files.find((f) => f.name === pngName).data;
  const nodeJson = result.files.find((f) => f.name === jsonName).data;
  const nodeGif = result.files.find((f) => f.name.endsWith('.gif'));
  const a = decodePng(browserPng.data);
  const b = decodePng(nodePng);
  const pixels = samePixels(a, b);
  const report = {
    label, model: sampleFile, sheet: `${a.width}x${a.height}`, frames: meta.frames.length,
    pixelsIdentical: pixels.same, differingPixels: pixels.different,
    pngBytesIdentical: sameBytes(browserPng.data, nodePng),
    jsonBytesIdentical: sameBytes(browserJson.data, nodeJson),
    gifBytesIdentical: browserGif && nodeGif ? sameBytes(browserGif.data, nodeGif.data) : null,
    browser: agent.replace(/^.*(HeadlessChrome\/[\d.]+|Chrome\/[\d.]+).*$/, '$1'), node: process.version,
  };
  note(`browser vs Node: ${JSON.stringify(report)}`);
  assert(pixels.same, `${label}: ${pixels.different} pixels differ between the browser and Node`);
  return report;
}

test('same pixels: knight, default settings (textured, skinned, auto palette)', () => compareWithNode('knight default', 'knight.glb'));

test('same pixels: robot, gritty dither preset, isometric 4 directions, shadow', () => compareWithNode('robot gritty iso', 'RobotExpressive.glb', async (page) => {
  await page.click('[data-style="gritty"]');
  await page.click('[data-preset="isometric30"]');
  await page.click('[data-path="camera.directions"] [data-value="4"]');
  await page.evaluate(() => { document.querySelector('details[data-group="shadow"]').open = true; });
  await page.locator('[data-path="shadow.shadow"] input').check();
  await page.locator('[data-path="frame.width"] input[type=number]').fill('80');
  await page.locator('[data-path="frame.height"] input[type=number]').fill('96');
  await page.keyboard.press('Tab');
}));

test('same pixels: taxi turntable, PICO-8 preset palette, top-down 45', () => compareWithNode('taxi pico8', 'car_taxi.glb', async (page) => {
  await page.click('[data-style="pico8"]');
  await page.click('[data-preset="topdown45"]');
}));

// ---------------------------------------------------------------------------
// run
// ---------------------------------------------------------------------------

server = await serve(SITE);
browser = await chromium.launch();
let failed = 0;
let ran = 0;
const started = Date.now();
for (const t of tests) {
  if (ONLY && !t.name.includes(ONLY)) continue;
  ran += 1;
  const t0 = Date.now();
  try {
    await t.fn();
    console.log(`ok    ${t.name}  (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL  ${t.name}\n      ${String(error && error.message ? error.message : error).split('\n').join('\n      ')}`);
  }
}
await browser.close();
await server.close();
if (notes.length) console.log(`\nnotes\n${notes.map((n) => `  - ${n}`).join('\n')}`);
console.log(`\n${ran - failed} passed, ${failed} failed, ${ran} run in ${((Date.now() - started) / 1000).toFixed(1)} s (Node ${process.version})`);
process.exit(failed ? 1 : 0);
