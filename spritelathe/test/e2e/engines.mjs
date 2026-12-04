#!/usr/bin/env node
// Checks that real game engines can load what Spritelathe exports (Playwright + Chromium).
//
//   node test/e2e/engines.mjs            all checks
//   node test/e2e/engines.mjs --keep     keep the host folder (.tmp/engines) for a look
//
// Sheets are rendered with the command-line tool (src/cli/spritelathe.js), then loaded in a
// page by Phaser 3, Phaser 4 and PixiJS 8 from node_modules (devDependencies). For every
// engine the check asserts that
//   - every frame of the JSON exists as a texture frame,
//   - the animations exist (one per clip and direction) with the right frame count,
//   - frames DRAW: the pixels the engine puts on its canvas are the pixels of the sheet cell,
//   - an animation plays (the shown frame advances).
//
// Not part of `node --test` (no .test.js suffix): it needs a browser.

import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodePng } from '../../src/core/index.js';
import { serve } from './server.mjs';

const require = createRequire(import.meta.url);
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const HOST = join(ROOT, '.tmp', 'engines');
const KEEP = process.argv.includes('--keep');

if (process.env.NODE_TEST_CONTEXT && process.env.SPRITELATHE_E2E !== '1') {
  console.log('test/e2e/engines.mjs: skipped under node --test (run it directly, or set SPRITELATHE_E2E=1)');
  process.exit(0);
}

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch (error) {
  console.error('Playwright is not available: the engine checks were skipped.');
  process.exit(2);
}

function modulePath(name, file) {
  const path = join(ROOT, 'node_modules', name, file);
  if (!existsSync(path)) {
    console.error(`${name} is not installed (npm install): the engine checks were skipped.`);
    process.exit(2);
  }
  return path;
}
const versionOf = (name) => JSON.parse(readFileSync(join(ROOT, 'node_modules', name, 'package.json'), 'utf8')).version;

const ENGINES = {
  phaser3: { label: `Phaser ${versionOf('phaser')}`, script: modulePath('phaser', 'dist/phaser.min.js') },
  phaser4: { label: `Phaser ${versionOf('phaser4')}`, script: modulePath('phaser4', 'dist/phaser.min.js') },
  pixi: { label: `PixiJS ${versionOf('pixi.js')}`, script: modulePath('pixi.js', 'dist/pixi.min.js') },
};

// ---------------------------------------------------------------------------
// sheets to load
// ---------------------------------------------------------------------------

const JOBS = [
  { id: 'hash', title: 'two clips, 8 directions, hash JSON (the default)', args: ['--clips', 'Walking_A,Idle', '--directions', '8', '--size', '64'], sheets: ['knight'] },
  { id: 'array', title: 'array JSON', args: ['--clips', 'Walking_A', '--directions', '4', '--size', '48', '--set', 'export.asepriteJson=array'], sheets: ['knight'] },
  { id: 'trim', title: 'trimmed frames with padding and margin', args: ['--clips', 'Walking_A', '--directions', '4', '--size', '64', '--set', 'sheet.trim=true', '--set', 'sheet.padding=2', '--set', 'sheet.margin=1'], sheets: ['knight'] },
  { id: 'perclip', title: 'one sheet per clip', args: ['--clips', 'Walking_A,Idle', '--directions', '4', '--size', '48', '--set', 'sheet.perClip=true'], sheets: ['knight_Walking_A', 'knight_Idle'] },
  { id: 'static', title: 'a prop without animation (turntable)', model: 'car_taxi.glb', args: ['--preset', 'isoprop', '--directions', '8', '--size', '64', '--name', 'taxi'], sheets: ['taxi'] },
];

function renderSheets() {
  rmSync(HOST, { recursive: true, force: true });
  mkdirSync(HOST, { recursive: true });
  for (const [id, engine] of Object.entries(ENGINES)) copyFileSync(engine.script, join(HOST, `${id}.js`));
  for (const job of JOBS) {
    const out = join(HOST, job.id);
    const done = spawnSync(process.execPath, [join(ROOT, 'src', 'cli', 'spritelathe.js'), 'render', join(ROOT, 'samples', job.model || 'knight.glb'), ...job.args, '--out', out, '--quiet'], { encoding: 'utf8' });
    if (done.status !== 0) throw new Error(`render of "${job.id}" failed: ${done.stderr}`);
  }
  writeFileSync(join(HOST, 'phaser3.html'), '<!DOCTYPE html><meta charset="utf-8"><title>Phaser 3</title><body><script src="phaser3.js"></script><script src="driver.js"></script>');
  writeFileSync(join(HOST, 'phaser4.html'), '<!DOCTYPE html><meta charset="utf-8"><title>Phaser 4</title><body><script src="phaser4.js"></script><script src="driver.js"></script>');
  writeFileSync(join(HOST, 'pixi.html'), '<!DOCTYPE html><meta charset="utf-8"><title>PixiJS</title><body><script src="pixi.js"></script><script src="driver.js"></script>');
  writeFileSync(join(HOST, 'driver.js'), `(${driver.toString()})();`);
}

// ---------------------------------------------------------------------------
// runs inside the page
// ---------------------------------------------------------------------------

function driver() {
  const pixelsOf = (canvas, w, h) => {
    const copy = document.createElement('canvas');
    copy.width = w;
    copy.height = h;
    const ctx = copy.getContext('2d');
    ctx.drawImage(canvas, 0, 0);
    return Array.from(ctx.getImageData(0, 0, w, h).data);
  };

  /**
   * Phaser 3 / 4. mode 'atlas': this.load.atlas + generateFrameNames; mode 'aseprite':
   * this.load.aseprite + this.anims.createFromAseprite.
   */
  window.runPhaser = ({ mode, png, json, width, height, draw, tags }) => new Promise((resolve, reject) => {
    const out = { version: Phaser.VERSION, frames: [], animations: {}, drawn: {}, warnings: [] };
    const warn = console.warn;
    console.warn = (...parts) => { out.warnings.push(parts.join(' ')); warn.apply(console, parts); };
    const timer = setTimeout(() => reject(new Error('Phaser did not finish within 30 s')), 30000);
    const nextRender = (game) => new Promise((done) => game.events.once('postrender', done));
    new Phaser.Game({
      // WebGL is Phaser's default renderer. (Its Canvas renderer repeats the last pixel row of a
      // trimmed frame one row further down, with any atlas; that is not something a sheet can fix.)
      type: Phaser.WEBGL,
      width,
      height,
      transparent: true,
      pixelArt: true,
      banner: false,
      audio: { noAudio: true },
      render: { preserveDrawingBuffer: true, premultipliedAlpha: true },
      scene: {
        preload() {
          this.load.on('loaderror', (file) => reject(new Error(`Phaser could not load ${file.key} (${file.url})`)));
          if (mode === 'aseprite') this.load.aseprite('sheet', png, json);
          else if (mode === 'grid') this.load.spritesheet('sheet', png, { frameWidth: width, frameHeight: height });
          else this.load.atlas('sheet', png, json);
        },
        async create() {
          try {
            const texture = this.textures.get('sheet');
            out.frames = texture.getFrameNames();
            if (mode === 'aseprite') {
              const made = this.anims.createFromAseprite('sheet');
              out.created = made.length;
            } else if (mode === 'grid') {
              // the snippet from the app's Help: no JSON, frames are numbered row by row
              for (const tag of tags) {
                this.anims.create({ key: tag.name, frames: this.anims.generateFrameNumbers('sheet', { start: tag.start, end: tag.end }), frameRate: tag.fps, repeat: -1 });
              }
            } else {
              // the snippet from GUIDE.md: frame names are <tag>_<two-digit frame number>
              for (const tag of tags) {
                this.anims.create({
                  key: tag.name,
                  frames: this.anims.generateFrameNames('sheet', { prefix: `${tag.prefix}_`, start: 0, end: tag.frames.length - 1, zeroPad: tag.zeroPad }),
                  frameRate: tag.fps,
                  repeat: -1,
                });
              }
            }
            for (const tag of tags) {
              const anim = this.anims.get(tag.name);
              out.animations[tag.name] = anim ? anim.frames.map((f) => (f.frame && f.frame.name !== '__BASE' ? String(f.frame.name) : null)) : null;
            }
            out.renderer = this.game.renderer.type === Phaser.WEBGL ? 'webgl' : 'canvas';
            const sprite = this.add.sprite(0, 0, 'sheet').setOrigin(0, 0);
            for (const name of draw) {
              if (!texture.has(name)) { out.drawn[name] = null; continue; }
              sprite.setFrame(mode === 'grid' ? Number(name) : name);
              await nextRender(this.game);
              await nextRender(this.game);
              out.drawn[name] = pixelsOf(this.game.canvas, width, height);
            }
            const first = tags.find((tag) => out.animations[tag.name] && out.animations[tag.name].length > 1 && out.animations[tag.name].every(Boolean));
            if (first) {
              sprite.play({ key: first.name, repeat: -1 });
              const seen = new Set();
              const until = performance.now() + 2500;
              while (performance.now() < until && seen.size < 3) {
                await nextRender(this.game);
                seen.add(String(sprite.frame.name));
              }
              out.played = { tag: first.name, isPlaying: sprite.anims.isPlaying, framesSeen: Array.from(seen) };
            }
            clearTimeout(timer);
            console.warn = warn;
            resolve(out);
          } catch (error) {
            reject(error);
          }
        },
      },
    });
  });

  /** PixiJS 8: Assets.load of the JSON gives a Spritesheet with textures and animations. */
  window.runPixi = async ({ json, width, height, draw, tags }) => {
    const out = { version: PIXI.VERSION, frames: [], animations: {}, drawn: {}, warnings: [] };
    const app = new PIXI.Application();
    await app.init({ width, height, backgroundAlpha: 0, antialias: false, preference: 'webgl', autoDensity: false, resolution: 1, preserveDrawingBuffer: true });
    document.body.appendChild(app.canvas);
    out.renderer = app.renderer.name || String(app.renderer.type);
    const sheet = await PIXI.Assets.load(json);
    out.isSpritesheet = sheet instanceof PIXI.Spritesheet;
    out.frames = Object.keys(sheet.textures);
    for (const tag of tags) {
      const list = sheet.animations[tag.name];
      out.animations[tag.name] = list ? list.map((texture) => out.frames.find((name) => sheet.textures[name] === texture) || null) : null;
    }
    sheet.textureSource.scaleMode = 'nearest';
    const sprite = new PIXI.Sprite();
    app.stage.addChild(sprite);
    for (const name of draw) {
      if (!sheet.textures[name]) { out.drawn[name] = null; continue; }
      sprite.texture = sheet.textures[name];
      app.renderer.render(app.stage);
      out.drawn[name] = pixelsOf(app.canvas, width, height);
    }
    app.stage.removeChild(sprite);
    const first = tags.find((tag) => out.animations[tag.name] && out.animations[tag.name].length > 1);
    if (first) {
      const animated = new PIXI.AnimatedSprite(sheet.animations[first.name]);
      animated.animationSpeed = first.fps / 60;
      app.stage.addChild(animated);
      animated.play();
      const seen = new Set();
      const until = performance.now() + 2500;
      while (performance.now() < until && seen.size < 3) {
        await new Promise((done) => requestAnimationFrame(done));
        seen.add(animated.currentFrame);
      }
      out.played = { tag: first.name, isPlaying: animated.playing, framesSeen: Array.from(seen) };
    }
    return out;
  };
}

// ---------------------------------------------------------------------------
// expectations, from the exported files themselves
// ---------------------------------------------------------------------------

function readSheet(job, sheetName) {
  const dir = join(HOST, job.id);
  const doc = JSON.parse(readFileSync(join(dir, `${sheetName}.aseprite.json`), 'utf8'));
  const image = decodePng(new Uint8Array(readFileSync(join(dir, doc.meta.image))));
  const list = Array.isArray(doc.frames) ? doc.frames : Object.keys(doc.frames).map((filename) => ({ filename, ...doc.frames[filename] }));
  // One tag per clip and direction ("Walking_A_SW"). A model without animation also gets one tag
  // over all directions ("turntable"); its frames carry the direction in their names, so it has
  // no common prefix and is left to the per-direction tags here.
  const tags = doc.meta.frameTags.map((tag) => ({
    name: tag.name,
    prefix: tag.name,
    frames: list.slice(tag.from, tag.to + 1).map((f) => f.filename),
    zeroPad: list[tag.from].filename.length - tag.name.length - 1,
    fps: Math.round(1000 / list[tag.from].duration),
  })).filter((tag) => tag.frames.every((name, i) => name === `${tag.prefix}_${String(i).padStart(tag.zeroPad, '0')}`));
  const source = list[0].sourceSize;
  // what one frame must look like on screen: the cell, placed at its trim offset inside the untrimmed frame
  const expected = (name) => {
    const f = list.find((entry) => entry.filename === name);
    const rgba = new Uint8ClampedArray(source.w * source.h * 4);
    for (let y = 0; y < f.frame.h; y++) {
      for (let x = 0; x < f.frame.w; x++) {
        const from = ((f.frame.y + y) * image.width + f.frame.x + x) * 4;
        const to = ((f.spriteSourceSize.y + y) * source.w + f.spriteSourceSize.x + x) * 4;
        for (let c = 0; c < 4; c++) rgba[to + c] = image.rgba[from + c];
      }
    }
    return rgba;
  };
  // first, a middle and the last frame: catches off-by-one rows and columns
  const draw = [list[0].filename, list[Math.floor(list.length / 2) + 1 < list.length ? Math.floor(list.length / 2) + 1 : 0].filename, list[list.length - 1].filename]
    .filter((name, i, all) => all.indexOf(name) === i);
  return { doc, list, tags, source, expected, draw, json: `${job.id}/${sheetName}.aseprite.json`, png: `${job.id}/${doc.meta.image}`, array: Array.isArray(doc.frames) };
}

/** The same sheet seen as a plain grid (no JSON): frames are numbered row by row, as every engine's grid slicer does. */
function asGrid(sheet) {
  const columns = sheet.doc.meta.size.w / sheet.source.w;
  const number = (f) => String((f.frame.y / f.frame.h) * columns + f.frame.x / f.frame.w);
  const list = sheet.list.map((f) => ({ ...f, filename: number(f) }));
  const tags = sheet.doc.meta.frameTags.map((tag) => ({
    name: tag.name,
    frames: list.slice(tag.from, tag.to + 1).map((f) => f.filename),
    start: Number(list[tag.from].filename),
    end: Number(list[tag.to].filename),
    fps: Math.round(1000 / list[tag.from].duration),
  }));
  const expected = (name) => sheet.expected(sheet.list[list.findIndex((f) => f.filename === name)].filename);
  return { ...sheet, list, tags, expected, draw: sheet.draw.map((name) => list[sheet.list.findIndex((f) => f.filename === name)].filename) };
}

function comparePixels(actual, expected) {
  let wrong = 0;
  let opaque = 0;
  for (let i = 0; i < expected.length; i += 4) {
    if (expected[i + 3] > 0) opaque += 1;
    // Fully transparent pixels: only alpha matters. Opaque pixels must be exact. Half-transparent
    // ones (the ground shadow) go through premultiplied alpha in WebGL and may be off by rounding.
    const a = expected[i + 3];
    const slack = a === 255 ? 0 : Math.ceil(255 / a) + 1;
    if (a === 0 ? actual[i + 3] !== 0 : (Math.abs(actual[i] - expected[i]) > slack || Math.abs(actual[i + 1] - expected[i + 1]) > slack || Math.abs(actual[i + 2] - expected[i + 2]) > slack || Math.abs(actual[i + 3] - a) > (a === 255 ? 0 : 1))) {
      wrong += 1;
      if (process.env.ENGINES_DEBUG && wrong < 4) console.log(`   debug: pixel ${(i / 4)} is ${actual.slice(i, i + 4).join(',')}, the sheet has ${Array.from(expected.slice(i, i + 4)).join(',')}`);
    }
  }
  return { wrong, opaque };
}

function judge(sheet, result, o = {}) {
  const problems = [];
  const names = result.frames.filter((name) => name !== '__BASE').map(String);
  const want = sheet.list.map((f) => f.filename);
  const missing = want.filter((name) => names.indexOf(name) < 0);
  if (missing.length) problems.push(`${missing.length} of ${want.length} frames are missing by name (first: ${missing[0]}; the engine has ${names.slice(0, 3).join(', ')}...)`);
  if (names.length !== want.length) problems.push(`${names.length} frames instead of ${want.length}`);
  for (const tag of sheet.tags) {
    const got = result.animations[tag.name];
    if (!got) problems.push(`animation "${tag.name}" does not exist`);
    else if (got.length !== tag.frames.length) problems.push(`animation "${tag.name}" has ${got.length} frames instead of ${tag.frames.length}`);
    else if (got.some((name, i) => name !== tag.frames[i])) problems.push(`animation "${tag.name}" has the wrong frames (${got.slice(0, 3).join(', ')}...)`);
    if (problems.length > 4) break;
  }
  let drawnPixels = 0;
  for (const name of sheet.draw) {
    const pixels = result.drawn[name];
    if (!pixels) { problems.push(`frame "${name}" could not be drawn`); continue; }
    const { wrong, opaque } = comparePixels(pixels, sheet.expected(name));
    drawnPixels += opaque;
    if (opaque === 0) problems.push(`frame "${name}" is empty in the sheet`);
    if (wrong > 0) problems.push(`frame "${name}" was drawn with ${wrong} wrong pixels`);
  }
  const animated = sheet.tags.some((tag) => tag.frames.length > 1);
  if (animated && !o.noPlay) {
    if (!result.played) problems.push('no animation could be played');
    else if (result.played.framesSeen.length < 2) problems.push(`animation "${result.played.tag}" did not advance (${result.played.framesSeen.join(', ')})`);
  }
  for (const warning of result.warnings || []) problems.push(`engine warning: ${warning}`);
  return { problems, frames: names.length, animations: sheet.tags.length, drawnPixels };
}

// ---------------------------------------------------------------------------
// run
// ---------------------------------------------------------------------------

renderSheets();
const server = await serve(HOST);
const browser = await chromium.launch();
const rows = [];
let failed = 0;

const sheetIsArray = (job, sheetName) => Array.isArray(JSON.parse(readFileSync(join(HOST, job.id, `${sheetName}.aseprite.json`), 'utf8')).frames);

async function check(engineId, method, job, sheetName, o = {}) {
  const sheet = o.mode === 'grid' ? asGrid(readSheet(job, sheetName)) : readSheet(job, sheetName);
  const title = `${ENGINES[engineId].label}  ${method.padEnd(34)} ${job.id}/${sheetName}`;
  const page = await browser.newPage({ viewport: { width: 800, height: 600 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('requestfailed', (request) => errors.push(`request failed: ${request.url()}`));
  let verdict;
  try {
    await page.goto(`${server.url}/${engineId}.html`);
    const config = { png: sheet.png, json: sheet.json, width: sheet.source.w, height: sheet.source.h, draw: sheet.draw, tags: sheet.tags };
    const result = engineId === 'pixi'
      ? await page.evaluate((c) => window.runPixi(c), config)
      : await page.evaluate((c) => window.runPhaser(c), { ...config, mode: o.mode || 'atlas' });
    verdict = judge(sheet, result);
    verdict.problems.push(...errors);
  } catch (error) {
    verdict = { problems: [String(error.message || error).split('\n')[0], ...errors], frames: 0, animations: 0, drawnPixels: 0 };
  }
  await page.close();
  const ok = verdict.problems.length === 0;
  const expectedFailure = Boolean(o.expectFail);
  if (ok === expectedFailure) failed += 1;
  const mark = ok ? (expectedFailure ? 'UNEXPECTED PASS' : 'ok  ') : (expectedFailure ? 'n/a ' : 'FAIL');
  console.log(`${mark} ${title}  ${ok ? `${verdict.frames} frames, ${verdict.animations} animations, ${sheet.draw.length} frames compared pixel by pixel (${verdict.drawnPixels} opaque px)` : ''}`);
  if (!ok) for (const problem of verdict.problems.slice(0, 6)) console.log(`       ${expectedFailure ? 'as documented' : 'problem'}: ${problem}`);
  rows.push({ engine: ENGINES[engineId].label, method, job: job.id, sheet: sheetName, ok, expectedFailure, ...verdict });
}

try {
  for (const job of JOBS) {
    console.log(`\n# ${job.id}: ${job.title}`);
    for (const sheetName of job.sheets) {
      for (const engineId of ['phaser3', 'phaser4']) {
        await check(engineId, 'load.atlas + anims.create', job, sheetName);
        // createFromAseprite looks frames up by their index in an Aseprite "Array" export whose
        // file names are bare frame numbers. Spritelathe names frames (Walking_A_S_00), so this
        // route is documented as not supported; the check proves the documentation is right.
        await check(engineId, 'load.aseprite + createFromAseprite', job, sheetName, { mode: 'aseprite', expectFail: true });
      }
      // The free app has no Aseprite-style JSON: its Help shows load.spritesheet with the cell size.
      if (job.id === 'perclip') for (const engineId of ['phaser3', 'phaser4']) await check(engineId, 'load.spritesheet (grid, no JSON)', job, sheetName, { mode: 'grid' });
      // PixiJS's Spritesheet reads the "hash" form only (frames as an object). The "array" form is
      // for Phaser and other importers; the option's label and the guide say so.
      await check('pixi', 'Assets.load', job, sheetName, { expectFail: sheetIsArray(job, sheetName) });
    }
  }
} finally {
  await browser.close();
  await server.close();
  if (!KEEP) rmSync(HOST, { recursive: true, force: true });
}

const real = rows.filter((row) => !row.expectedFailure);
console.log(`\n${real.filter((row) => row.ok).length} of ${real.length} engine checks passed (${Object.values(ENGINES).map((e) => e.label).join(', ')}, Chromium ${browser.version()}).`);
const documented = rows.filter((row) => row.expectedFailure);
console.log(`${documented.filter((row) => !row.ok).length} of ${documented.length} checks of the two unsupported routes (Phaser createFromAseprite; PixiJS with the "array" form) failed as documented.`);
process.exit(failed ? 1 : 0);
