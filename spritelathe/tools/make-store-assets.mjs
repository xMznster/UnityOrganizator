#!/usr/bin/env node
// Makes every picture used to present Spritelathe, from the CC0 models in samples/,
// with the real engine. Nothing is drawn by hand: sprites come from renderJob, app
// pictures are screenshots of the built app. Run it again after a change to the
// renderer or the app, then look at the results.
//
//   node tools/make-store-assets.mjs              everything
//   node tools/make-store-assets.mjs --renders    only the composed renders (no browser needed)
//   node tools/make-store-assets.mjs --shots      only the app screenshots (needs the built app + Playwright)
//
// Composed renders (sprites enlarged by whole numbers, nearest neighbour):
//   ../web/spritelathe/assets/hero.png                       1200 x 900
//   ../web/spritelathe/assets/og.png                         1200 x 630
//   ../web/spritelathe/assets/gallery/*.png                  960 x 720 (six files, see gallery/README.md)
//   store/cover.png                                          630 x 500 (itch.io cover)
//   store/demo.gif                                           animated, under 3 MB
// App screenshots (Chromium, 1440 x 900, device scale 1):
//   store/screenshot-1.png ... store/screenshot-5.png
//
// Build the app first for the screenshots: node tools/build.mjs

import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { encodeGif, encodePng, getPalette, renderJob } from '../src/core/index.js';
import { layout as textLayout, runs as textRuns } from '../brand/tools/pixelfont.mjs';
import { configFromArgs, loadAdapter } from './dev-sheet.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = resolve(ROOT, '..', 'web', 'spritelathe');
const ASSETS = join(SITE, 'assets');
const STORE = join(ROOT, 'store');
const args = new Set(process.argv.slice(2));
const DO_RENDERS = !args.has('--shots');
const DO_SHOTS = !args.has('--renders');

// ---------------------------------------------------------------- brand colours (brand/BRAND.md)
const hex = (text) => [parseInt(text.slice(1, 3), 16), parseInt(text.slice(3, 5), 16), parseInt(text.slice(5, 7), 16), 255];
const C = {
  ink: hex('#0D0F13'), tile: hex('#14181F'), surface2: hex('#1B2029'), surface3: hex('#242A35'),
  border: hex('#2B323E'), borderStrong: hex('#3D4655'),
  text: hex('#ECEAE4'), muted: hex('#A9B0BD'), faint: hex('#8A93A3'),
  amber: hex('#FFB238'), checkA: hex('#1D222B'), checkB: hex('#252B36'),
};

// ---------------------------------------------------------------- a tiny RGBA canvas
function image(width, height, color = C.tile) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  const out = { width, height, rgba };
  fill(out, 0, 0, width, height, color);
  return out;
}

function fill(dst, x, y, w, h, color) {
  const x0 = Math.max(0, x);
  const y0 = Math.max(0, y);
  const x1 = Math.min(dst.width, x + w);
  const y1 = Math.min(dst.height, y + h);
  for (let py = y0; py < y1; py++) {
    for (let px = x0; px < x1; px++) {
      const i = (py * dst.width + px) * 4;
      dst.rgba[i] = color[0];
      dst.rgba[i + 1] = color[1];
      dst.rgba[i + 2] = color[2];
      dst.rgba[i + 3] = color[3];
    }
  }
}

/** The transparency checkerboard, `size` px squares. */
function checker(dst, x, y, w, h, size = 16) {
  for (let cy = 0; cy * size < h; cy++) {
    for (let cx = 0; cx * size < w; cx++) {
      fill(dst, x + cx * size, y + cy * size, Math.min(size, w - cx * size), Math.min(size, h - cy * size), (cx + cy) % 2 ? C.checkB : C.checkA);
    }
  }
}

function border(dst, x, y, w, h, color) {
  fill(dst, x, y, w, 1, color);
  fill(dst, x, y + h - 1, w, 1, color);
  fill(dst, x, y, 1, h, color);
  fill(dst, x + w - 1, y, 1, h, color);
}

/** 1 px lines every stepX / stepY inside a box. */
function grid(dst, x, y, w, h, stepX, stepY, color) {
  for (let p = stepX; p < w; p += stepX) fill(dst, x + p, y, 1, h, color);
  for (let p = stepY; p < h; p += stepY) fill(dst, x, y + p, w, 1, color);
}

/** Draw `src` enlarged k times (whole number, nearest neighbour), alpha-blended over what is there. */
function blit(dst, src, x, y, k = 1, crop = null) {
  if (!Number.isInteger(k) || k < 1) throw new Error('blit: the scale must be a whole number');
  const c = crop || { x: 0, y: 0, width: src.width, height: src.height };
  for (let sy = 0; sy < c.height; sy++) {
    for (let sx = 0; sx < c.width; sx++) {
      const s = ((c.y + sy) * src.width + c.x + sx) * 4;
      const a = src.rgba[s + 3];
      if (a === 0) continue;
      for (let dy = 0; dy < k; dy++) {
        const py = y + sy * k + dy;
        if (py < 0 || py >= dst.height) continue;
        for (let dx = 0; dx < k; dx++) {
          const px = x + sx * k + dx;
          if (px < 0 || px >= dst.width) continue;
          const d = (py * dst.width + px) * 4;
          if (a === 255) {
            dst.rgba[d] = src.rgba[s];
            dst.rgba[d + 1] = src.rgba[s + 1];
            dst.rgba[d + 2] = src.rgba[s + 2];
            dst.rgba[d + 3] = 255;
          } else {
            const t = a / 255;
            dst.rgba[d] = Math.round(src.rgba[s] * t + dst.rgba[d] * (1 - t));
            dst.rgba[d + 1] = Math.round(src.rgba[s + 1] * t + dst.rgba[d + 1] * (1 - t));
            dst.rgba[d + 2] = Math.round(src.rgba[s + 2] * t + dst.rgba[d + 2] * (1 - t));
            dst.rgba[d + 3] = Math.max(dst.rgba[d + 3], a);
          }
        }
      }
    }
  }
}

/** Text in the project's pixel font. anchor: 'start' | 'middle' | 'end'. Returns the width in px. */
function text(dst, string, x, y, { scale = 2, color = C.text, bold = false, anchor = 'start' } = {}) {
  const { cells, width } = textLayout(string, { bold });
  const w = width * scale;
  const ox = anchor === 'middle' ? Math.round(x - w / 2) : anchor === 'end' ? x - w : x;
  if (ox < 0 || ox + w > dst.width || y < 0 || y + 9 * scale > dst.height) throw new Error(`text "${string}" does not fit: it would be clipped at ${ox},${y}`);
  for (const [cx, cy, cw] of textRuns(cells)) fill(dst, ox + cx * scale, y + cy * scale, cw * scale, scale, color);
  return w;
}
const textWidth = (string, scale = 2, bold = false) => textLayout(string, { bold }).width * scale;

/** A right-pointing arrow, 10 x 8 cells of k px. */
function arrow(dst, x, y, k, color = C.amber) {
  fill(dst, x, y + 3 * k, 6 * k, 2 * k, color);
  for (let i = 0; i < 4; i++) fill(dst, x + (6 + i) * k, y + i * k, k, (8 - 2 * i) * k, color);
}

/** A small label box. Returns its width. */
function chip(dst, x, y, label, { color = C.muted, scale = 2 } = {}) {
  const w = textWidth(label, scale) + 12 * scale;
  const h = 15 * scale;
  fill(dst, x, y, w, h, C.surface2);
  border(dst, x, y, w, h, C.border);
  text(dst, label, x + 6 * scale, y + 4 * scale, { scale, color });
  return w;
}
function chips(dst, x, y, labels, o = {}) {
  let cx = x;
  for (const label of labels) cx += chip(dst, cx, y, label, o) + 5 * (o.scale || 2);
  return cx - x;
}

/** The logo lockup, read from brand/logo/lockup.svg (rectangles on a 77 x 16 grid), k px per cell. */
function logo(dst, x, y, k) {
  const svg = readFileSync(join(ROOT, 'brand', 'logo', 'lockup.svg'), 'utf8');
  for (const path of svg.matchAll(/<path fill="(#[0-9A-Fa-f]{6})" d="([^"]+)"/g)) {
    const color = hex(path[1]);
    for (const r of path[2].matchAll(/M(-?\d+) (-?\d+)h(\d+)v(\d+)h-\d+z/g)) fill(dst, x + Number(r[1]) * k, y + Number(r[2]) * k, Number(r[3]) * k, Number(r[4]) * k, color);
  }
  return { width: 77 * k, height: 16 * k };
}

/** A panel that shows sprites: checkerboard with a border. */
function stage(dst, x, y, w, h, size = 16) {
  checker(dst, x, y, w, h, size);
  border(dst, x - 1, y - 1, w + 2, h + 2, C.borderStrong);
}

function save(file, img) {
  mkdirSync(dirname(file), { recursive: true });
  // every colour is opaque: write RGB-like indexed or truecolour PNG, whichever the encoder picks
  const data = encodePng(img, { indexed: 'auto' });
  writeFileSync(file, data);
  console.log(`${relative(resolve(ROOT, '..'), file)}  ${img.width}x${img.height}  ${(data.length / 1024).toFixed(0)} KB`);
}

// ---------------------------------------------------------------- engine renders
const adapters = new Map();
async function adapterOf(file) {
  if (!adapters.has(file)) adapters.set(file, (await loadAdapter([join(ROOT, 'samples', file)])).adapter);
  return adapters.get(file);
}

/** Render a sample with the real pipeline. `words` are presets and group.key=value pairs, as in tools/dev-sheet.mjs. */
async function render(file, words) {
  const config = configFromArgs(['export.gif=false', 'export.asepriteJson=none', ...words]);
  const result = await renderJob(await adapterOf(file), config);
  for (const warning of result.warnings) console.warn(`  ${file}: ${warning}`);
  const directions = result.plan.directions.length;
  const frame = (direction, index, channel = 'rgba') => {
    const f = result.frames.find((entry) => entry.direction === direction && entry.frame === index && entry.clipIndex === 0);
    if (!f) throw new Error(`${file}: no frame ${index} for direction ${direction}`);
    return { width: f.width, height: f.height, rgba: f[channel] };
  };
  return { result, sheet: result.sheets[0], frame, directions, frames: result.frames.length / directions, size: { w: result.frameWidth, h: result.frameHeight } };
}

const title = (dst, main, sub) => {
  text(dst, main, 40, 32, { scale: 4, bold: true });
  text(dst, sub, 40, 78, { scale: 2, color: C.faint });
};

// ---------------------------------------------------------------- gallery (960 x 720)
async function galleryWalk() {
  const out = image(960, 720);
  const r = await render('knight.glb', ['topdown30', 'frame.width=64', 'frame.height=64', 'camera.directions=8', 'animation.clips=Walking_A', 'animation.frameCount=8']);
  title(out, 'WALK CYCLE, 8 DIRECTIONS', '8 DIRECTIONS × 8 FRAMES · 64 PX FRAMES · ONE SHEET, 512 × 512 PX');
  const x = 84;
  const y = 136;
  stage(out, x, y, 512, 512);
  grid(out, x, y, 512, 512, 64, 64, C.border);
  blit(out, r.sheet, x, y, 1);
  const names = r.result.metadata.native.directions.map((d) => d.name);
  names.forEach((name, row) => text(out, name, x - 12, y + row * 64 + 25, { scale: 2, color: C.muted, anchor: 'end' }));
  // one cell enlarged, to show the pixels
  const zx = 664;
  text(out, 'ONE FRAME, 4 ×', zx, y, { scale: 2, color: C.muted });
  stage(out, zx, y + 32, 256, 256);
  blit(out, r.frame(1, 2), zx, y + 32, 4);
  text(out, 'ROWS', zx, y + 328, { scale: 2, color: C.faint });
  text(out, 'DIRECTIONS', zx + 112, y + 328, { scale: 2 });
  text(out, 'COLUMNS', zx, y + 358, { scale: 2, color: C.faint });
  text(out, 'FRAMES', zx + 112, y + 358, { scale: 2 });
  text(out, 'CAMERA', zx, y + 388, { scale: 2, color: C.faint });
  text(out, 'TOP-DOWN 30', zx + 112, y + 388, { scale: 2 });
  text(out, 'OUTLINE', zx, y + 418, { scale: 2, color: C.faint });
  text(out, '1 PX', zx + 112, y + 418, { scale: 2 });
  text(out, 'COLOURS', zx, y + 448, { scale: 2, color: C.faint });
  text(out, String(r.result.stats.colors), zx + 112, y + 448, { scale: 2 });
  text(out, 'MODEL', zx, y + 478, { scale: 2, color: C.faint });
  text(out, 'KNIGHT, CC0', zx + 112, y + 478, { scale: 2 });
  save(join(ASSETS, 'gallery', 'knight-walk-8dir.png'), out);
}

async function galleryTaxi() {
  const out = image(960, 720);
  const r = await render('car_taxi.glb', ['isoprop', 'camera.directions=8', 'frame.width=64', 'frame.height=64']);
  title(out, 'ISOMETRIC VEHICLE', 'A MODEL WITHOUT ANIMATION · 8 DIRECTIONS · 2:1 ISOMETRIC CAMERA · 64 PX, SHOWN 3 ×');
  const cell = 192;
  const x = (960 - cell * 4) / 2;
  const y = 152;
  stage(out, x, y, cell * 4, cell * 2);
  grid(out, x, y, cell * 4, cell * 2, cell, cell, C.border);
  const names = r.result.metadata.native.directions.map((d) => d.name);
  for (let d = 0; d < 8; d++) {
    const cx = x + (d % 4) * cell;
    const cy = y + Math.floor(d / 4) * cell;
    blit(out, r.frame(d, 0), cx, cy, 3);
    text(out, names[d], cx + 8, cy + 8, { scale: 2, color: C.faint });
  }
  chips(out, x, y + cell * 2 + 28, ['TAXI, CC0', 'GROUND SHADOW', `${r.result.stats.colors} COLOURS`, 'PNG + JSON']);
  save(join(ASSETS, 'gallery', 'taxi-isometric-8dir.png'), out);
}

async function galleryPalettes() {
  const out = image(960, 720);
  title(out, 'ONE FRAME, SIX PALETTES', 'THE SAME MAGE FRAME · 64 PX, SHOWN 4 × · COLOUR SWATCHES BELOW EACH');
  const base = ['topdown30', 'frame.width=64', 'frame.height=64', 'camera.directions=8', 'animation.clips=Walking_A', 'animation.frameCount=8'];
  const variants = [
    { label: 'PICO-8', words: ['palette.mode=preset', 'palette.preset=pico-8'] },
    { label: 'GAME BOY', words: ['palette.mode=preset', 'palette.preset=nintendo-gameboy-bgb'] },
    { label: 'DAWNBRINGER 16', words: ['palette.mode=preset', 'palette.preset=dawnbringer-16'] },
    { label: 'ENDESGA 32', words: ['palette.mode=preset', 'palette.preset=endesga-32'] },
    { label: 'SWEETIE 16', words: ['palette.mode=preset', 'palette.preset=sweetie-16'] },
    { label: 'AUTO, 12 COLOURS', words: ['palette.mode=auto', 'palette.colors=12'] },
  ];
  const cw = 256;
  const ch = 240;
  const gap = 24;
  const x0 = (960 - cw * 3 - gap * 2) / 2;
  const y0 = 120;
  for (let i = 0; i < variants.length; i++) {
    const r = await render('mage.glb', [...base, ...variants[i].words]);
    const x = x0 + (i % 3) * (cw + gap);
    const y = y0 + Math.floor(i / 3) * (ch + 52);
    stage(out, x, y, cw, ch);
    // 64 px frame at 4 x is 256 px; the top 4 rows of the frame are empty, so show rows 4..63
    blit(out, r.frame(1, 2), x, y, 4, { x: 0, y: 4, width: 64, height: 60 });
    text(out, variants[i].label, x, y + ch + 10, { scale: 2 });
    // swatches of the colours this frame set really uses
    const colors = r.result.paletteHex || [];
    const sw = Math.max(3, Math.min(10, Math.floor((cw - textWidth(variants[i].label) - 16) / Math.max(1, colors.length))));
    colors.forEach((value, n) => fill(out, x + cw - (colors.length - n) * sw, y + ch + 10, sw, 14, hex(value)));
  }
  save(join(ASSETS, 'gallery', 'mage-palettes.png'), out);
}

async function galleryStyleSteps() {
  const out = image(960, 720);
  title(out, 'STYLE STEPS', 'THE SAME KNIGHT FRAME, ONE SETTING ADDED AT A TIME · 56 × 72 PX, SHOWN 4 ×');
  const base = ['topdown30', 'frame.width=56', 'frame.height=72', 'camera.directions=8', 'animation.clips=Walking_A', 'animation.frameCount=8'];
  const steps = [
    { label: '1  FLAT COLOUR', note: 'NO SHADING, NO LINES', words: ['light.bands=1', 'outline.outline=none', 'outline.innerLines=false', 'palette.mode=none'] },
    { label: '2  CEL BANDS', note: '3 LIGHT LEVELS', words: ['light.bands=3', 'outline.outline=none', 'outline.innerLines=false', 'palette.mode=none'] },
    { label: '3  OUTLINE', note: '1 PX, PLUS INNER LINES', words: ['light.bands=3', 'palette.mode=none'] },
    { label: '4  PALETTE + DITHER', note: '12 COLOURS, ORDERED', words: ['light.bands=3', 'palette.mode=auto', 'palette.colors=12', 'palette.dither=bayer4', 'palette.ditherStrength=1'] },
  ];
  const cw = 56 * 4;
  const ch = 72 * 4;
  const gap = 8;
  const x0 = (960 - cw * 4 - gap * 3) / 2;
  const y0 = 168;
  for (let i = 0; i < steps.length; i++) {
    const r = await render('knight.glb', [...base, ...steps[i].words]);
    const x = x0 + i * (cw + gap);
    stage(out, x, y0, cw, ch);
    blit(out, r.frame(1, 2), x, y0, 4);
    text(out, steps[i].label, x, y0 + ch + 16, { scale: 2 });
    text(out, steps[i].note, x, y0 + ch + 44, { scale: 2, color: C.faint });
  }
  save(join(ASSETS, 'gallery', 'knight-style-steps.png'), out);
}

async function galleryMaps() {
  const out = image(960, 720);
  const r = await render('skeleton.glb', ['topdown30', 'frame.width=64', 'frame.height=64', 'camera.directions=8', 'animation.clips=Walking_A', 'animation.frameCount=6', 'render.normalMap=true', 'render.depthMap=true']);
  title(out, 'COLOUR, NORMAL, DEPTH', 'THREE SHEETS WITH THE SAME GRID, FOR 2D LIGHTING · 6 FRAMES · 64 PX, SHOWN 2 × · PRO');
  const cell = 128;
  const x = 150;
  const y = 136;
  const rows = [['COLOUR', 'rgba'], ['NORMAL', 'normal'], ['DEPTH', 'depth']];
  rows.forEach(([label, channel], row) => {
    const ry = y + row * (cell + 24);
    stage(out, x, ry, cell * 6, cell);
    grid(out, x, ry, cell * 6, cell, cell, cell, C.border);
    for (let f = 0; f < 6; f++) blit(out, r.frame(1, f, channel), x + f * cell, ry, 2);
    text(out, label, x - 14, ry + 54, { scale: 2, color: C.muted, anchor: 'end' });
  });
  chips(out, x, y + 3 * (cell + 24) + 8, ['SKELETON WARRIOR, CC0', 'NORMALS IN VIEW SPACE', 'DEPTH: BRIGHTER = NEARER']);
  save(join(ASSETS, 'gallery', 'skeleton-normal-depth.png'), out);
}

async function gallerySideRun() {
  const out = image(960, 720);
  const r = await render('rogue.glb', ['side', 'camera.directions=1', 'camera.startAngle=270', 'frame.width=96', 'frame.height=96', 'animation.clips=Running_A', 'animation.frameCount=8']);
  title(out, 'SIDE VIEW RUN CYCLE', '1 DIRECTION × 8 FRAMES · 96 PX FRAMES · ONE ROW, 768 × 96 PX');
  const x = 96;
  const y = 132;
  stage(out, x, y, 768, 96);
  grid(out, x, y, 768, 96, 96, 96, C.border);
  blit(out, r.sheet, x, y, 1);
  for (let f = 0; f < 8; f++) text(out, String(f), x + f * 96 + 48, y + 106, { scale: 2, color: C.faint, anchor: 'middle' });
  // three frames enlarged
  const zy = 312;
  text(out, 'FRAMES 0, 3 AND 5, 3 ×', x, zy - 28, { scale: 2, color: C.muted });
  stage(out, x, zy, 768, 288);
  [0, 3, 5].forEach((f, i) => blit(out, r.frame(0, f), x + i * 256 - 16, zy, 3));
  chips(out, x, zy + 288 + 20, ['ROGUE, CC0', 'SIDE CAMERA, FACING RIGHT', 'WALK IN PLACE', `${r.result.stats.colors} COLOURS`]);
  save(join(ASSETS, 'gallery', 'rogue-side-run.png'), out);
}

// ---------------------------------------------------------------- hero (1200 x 900) and social card (1200 x 630)
const HERO_SHEET = ['topdown30', 'frame.width=48', 'frame.height=48', 'camera.directions=8', 'animation.clips=Walking_A', 'animation.frameCount=6'];

async function hero() {
  const out = image(1200, 900);
  border(out, 0, 0, 1200, 900, C.border);
  // left: the model itself. Same renderer, set to look like a 3D viewport: smooth shading,
  // no outline, no palette, 400 px. Shown 1:1.
  const model = await render('knight.glb', ['topdown30', 'camera.startAngle=325', 'camera.directions=1', 'frame.width=400', 'frame.height=400', 'frame.zoom=1.3', 'animation.clips=Walking_A', 'animation.frameCount=6',
    'light.bands=0', 'light.hueShift=0', 'outline.outline=none', 'outline.innerLines=false', 'palette.mode=none', 'render.supersample=4', 'render.downsample=average', 'shadow.shadow=true', 'shadow.shadowOpacity=0.5']);
  text(out, '3D MODEL', 48, 44, { scale: 3, bold: true });
  text(out, 'GLB · GLTF · FBX · OBJ', 48, 82, { scale: 2, color: C.faint });
  fill(out, 48, 150, 400, 520, C.ink);
  border(out, 47, 149, 402, 522, C.border);
  grid(out, 48, 150, 400, 520, 40, 40, C.tile);
  blit(out, model.frame(0, 1), 48, 222, 1);
  chips(out, 48, 700, ['TOP-DOWN 30', '8 DIRECTIONS']);
  chips(out, 48, 740, ['6 FRAMES', '48 PX', '1 PX OUTLINE']);
  text(out, 'KNIGHT BY KAY LOUSBERG, CC0', 48, 800, { scale: 2, color: C.faint });

  arrow(out, 478, 400, 8);

  // right: the sheet made from it
  const r = await render('knight.glb', HERO_SHEET);
  const sx = 588;
  const sy = 108;
  text(out, 'SPRITE SHEET', sx, 44, { scale: 3, bold: true });
  text(out, '8 DIRECTIONS × 6 FRAMES · PNG + JSON', sx, 82, { scale: 2, color: C.faint });
  stage(out, sx, sy, 576, 768);
  grid(out, sx, sy, 576, 768, 96, 96, C.border);
  blit(out, r.sheet, sx, sy, 2);
  save(join(ASSETS, 'hero.png'), out);
}

/** One sprite per sample, for strips: [file, words, direction, frame]. */
const CAST = [
  ['knight.glb', ['animation.clips=Walking_A'], 1, 2],
  ['mage.glb', ['animation.clips=Walking_A'], 7, 1],
  ['skeleton.glb', ['animation.clips=Walking_A'], 0, 3],
  ['rogue.glb', ['animation.clips=Running_A'], 2, 1],
  ['barbarian.glb', ['animation.clips=Walking_A'], 6, 2],
  ['RobotExpressive.glb', ['animation.clips=Walking'], 1, 3],
  ['chest_gold.glb', [], 1, 0],
  ['knight.glb', ['animation.clips=Running_A'], 6, 2],
  ['mage.glb', ['animation.clips=Walking_A'], 3, 4],
  ['skeleton.glb', ['animation.clips=Walking_A'], 5, 1],
  ['barbarian.glb', ['animation.clips=Walking_A'], 0, 0],
];

async function castSprite(index, size) {
  const [file, words, direction, frame] = CAST[index];
  const r = await render(file, ['topdown30', `frame.width=${size}`, `frame.height=${size}`, 'camera.directions=8', 'animation.frameCount=6', ...words]);
  return r.frame(direction, Math.min(frame, r.frames - 1));
}

async function og() {
  const out = image(1200, 630, C.ink);
  logo(out, 72, 64, 6);
  text(out, 'Turn 3D models into', 72, 214, { scale: 7, bold: true });
  text(out, 'pixel-art sprite sheets.', 72, 290, { scale: 7, bold: true });
  text(out, 'RUNS IN YOUR BROWSER · NOTHING IS UPLOADED', 72, 382, { scale: 3, color: C.amber });
  stage(out, 72, 462, 1056, 96);
  grid(out, 72, 462, 1056, 96, 96, 96, C.border);
  for (let i = 0; i < 11; i++) blit(out, await castSprite(i, 48), 72 + i * 96, 462, 2);
  save(join(ASSETS, 'og.png'), out);
}

// ---------------------------------------------------------------- itch.io cover (630 x 500) and demo GIF
async function cover() {
  const out = image(630, 500, C.ink);
  logo(out, 30, 28, 4);
  text(out, 'Turn 3D models into', 30, 116, { scale: 4, bold: true });
  text(out, 'pixel-art sprite sheets.', 30, 158, { scale: 4, bold: true });
  stage(out, 30, 222, 570, 192);
  for (let i = 0; i < 3; i++) blit(out, await castSprite([0, 1, 2][i], 64), 30 + i * 190 - 1, 222, 3);
  text(out, '1 TO 32 DIRECTIONS · PALETTES · OUTLINES', 30, 436, { scale: 2, color: C.muted });
  text(out, 'FREE IN THE BROWSER · NOTHING IS UPLOADED', 30, 462, { scale: 2, color: C.amber });
  save(join(STORE, 'cover.png'), out);
}

async function demoGif() {
  // Five characters walking on the spot; every loop of the cycle they turn one direction further.
  const cast = [['knight.glb', 'Walking_A'], ['mage.glb', 'Walking_A'], ['skeleton.glb', 'Walking_A'], ['barbarian.glb', 'Walking_A'], ['rogue.glb', 'Running_A']];
  const count = 8;
  const palette = getPalette('endesga-32');
  const renders = [];
  for (const [file, clip] of cast) {
    renders.push(await render(file, ['topdown30', 'frame.width=64', 'frame.height=64', 'camera.directions=8', `animation.clips=${clip}`, `animation.frameCount=${count}`, 'palette.mode=preset', 'palette.preset=endesga-32']));
  }
  const k = 2;
  const cell = 64 * k;
  const width = cell * cast.length;
  const height = cell + 44;
  const names = renders[0].result.metadata.native.directions.map((d) => d.name);
  const frames = [];
  for (let d = 0; d < 8; d++) {
    for (let f = 0; f < count; f++) {
      const out = image(width, height, C.tile);
      checker(out, 0, 0, width, cell, 16);
      renders.forEach((r, i) => blit(out, r.frame(d, f), i * cell, 0, k));
      text(out, 'SPRITELATHE', 12, cell + 14, { scale: 2, color: C.amber });
      text(out, `8 DIRECTIONS · FACING ${names[d]}`, width - 12, cell + 14, { scale: 2, color: C.muted, anchor: 'end' });
      frames.push({ width, height, rgba: out.rgba, delayMs: 125 });
    }
  }
  const used = new Set();
  for (const frame of frames) for (let i = 0; i < frame.rgba.length; i += 4) used.add((frame.rgba[i] << 16) | (frame.rgba[i + 1] << 8) | frame.rgba[i + 2]);
  if (used.size > 256) throw new Error(`demo.gif would need ${used.size} colours`);
  const data = encodeGif(frames, { loop: 0 });
  mkdirSync(STORE, { recursive: true });
  writeFileSync(join(STORE, 'demo.gif'), data);
  console.log(`spritelathe/store/demo.gif  ${width}x${height}  ${frames.length} frames, ${used.size} colours (sprites: ${palette.name || 'Endesga 32'})  ${(data.length / 1048576).toFixed(2)} MB`);
  if (data.length > 3 * 1048576) throw new Error('demo.gif is larger than 3 MB');
}

// ---------------------------------------------------------------- app screenshots
async function screenshots() {
  const appIndex = join(SITE, 'app', 'index.html');
  const proFile = join(ROOT, 'dist', 'pro', 'spritelathe.html');
  if (!existsSync(appIndex) || !existsSync(proFile)) throw new Error('The built app is missing. Run: node tools/build.mjs');
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright');
  const { serve } = await import('../test/e2e/server.mjs');
  const server = await serve(SITE);
  const browser = await chromium.launch();
  mkdirSync(STORE, { recursive: true });

  const open = async (url) => {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    await page.goto(url);
    await page.waitForSelector('body[data-ready="1"]', { timeout: 30000 });
    await page.waitForTimeout(1800); // style thumbnails
    return { context, page, errors };
  };
  // Pause on a given frame so the picture is the same on every run.
  const pauseAt = async (page, frame) => {
    if ((await page.getAttribute('#btn-play', 'aria-pressed')) === 'true') await page.click('#btn-play');
    for (let i = 0; i < 80; i++) {
      if ((await page.getAttribute('#preview-canvas', 'data-frame')) === String(frame)) return;
      await page.keyboard.press('.');
      await page.waitForTimeout(40);
    }
    throw new Error(`could not step the preview to frame ${frame}`);
  };
  const quiet = async (page) => {
    // toasts would cover the corner of the picture
    await page.evaluate(() => { for (const toast of document.querySelectorAll('#toasts > *')) toast.remove(); });
    await page.mouse.move(700, 880);
    await page.waitForTimeout(250);
  };
  const shot = async (page, errors, n, what) => {
    if (errors.length) throw new Error(`screenshot ${n}: the app logged errors: ${errors.join(' | ')}`);
    await quiet(page);
    const file = join(STORE, `screenshot-${n}.png`);
    await page.screenshot({ path: file });
    console.log(`spritelathe/store/screenshot-${n}.png  1440x900  ${(statSync(file).size / 1024).toFixed(0)} KB  ${what}`);
  };

  try {
    // 1: the main view, free app, knight walking
    {
      const { context, page, errors } = await open(`${server.url}/app/`);
      await page.click('#dir-next');
      await pauseAt(page, 2);
      await shot(page, errors, 1, 'main view: knight, live preview');
      // 2: all eight directions
      await page.click('[data-view="all"]');
      await page.waitForTimeout(600);
      await shot(page, errors, 2, 'all directions');
      // 3: the rendered sheet with its files
      await page.click('#btn-render');
      await page.waitForSelector('#file-list', { timeout: 120000 });
      await page.waitForTimeout(400);
      await page.keyboard.press('0'); // zoom to fit
      await page.waitForTimeout(300);
      await shot(page, errors, 3, 'rendered sheet and its files');
      await context.close();
    }
    // 4: another model, another style: mage with the PICO-8 preset, palette settings open
    {
      const { context, page, errors } = await open(`${server.url}/app/`);
      await page.click('[data-sample="mage"]');
      await page.waitForFunction(() => window.spritelathe.config.export.name === 'mage', null, { timeout: 30000 });
      const rev = await page.getAttribute('#preview-canvas', 'data-rev');
      await page.click('[data-style="pico8"]');
      await page.waitForFunction((r) => document.querySelector('#preview-canvas').dataset.rev !== r, rev, { timeout: 15000 });
      await page.waitForTimeout(900);
      await page.evaluate(() => {
        for (const d of document.querySelectorAll('details.group')) d.open = d.dataset.group === 'palette';
        // scroll only the settings pane, not the page
        const group = document.querySelector('details.group[data-group="palette"]');
        const pane = document.querySelector('#pane-settings');
        if (group && pane) pane.scrollTop += group.getBoundingClientRect().top - pane.getBoundingClientRect().top - 56;
      });
      await page.evaluate(() => { for (const side of document.querySelectorAll('.side, .pane')) if (!side.matches('#pane-settings')) side.scrollTop = 0; });
      await pauseAt(page, 2);
      await page.click('[data-view="all"]');
      await page.waitForTimeout(700);
      await shot(page, errors, 4, 'mage, PICO-8 style, palette settings');
      await context.close();
    }
    // 5: Pro, opened from the file, batch of four models finished
    {
      const { context, page, errors } = await open(pathToFileURL(proFile).href);
      await page.click('[data-style="soft16"]');
      await page.waitForTimeout(900);
      await page.setInputFiles('#batch-input', ['knight.glb', 'mage.glb', 'skeleton.glb', 'car_taxi.glb'].map((name) => join(ROOT, 'samples', name)));
      await page.waitForSelector('#btn-batch-run');
      await page.click('#btn-batch-run');
      await page.waitForSelector('#batch-download', { timeout: 180000 });
      await pauseAt(page, 2);
      await page.click('[data-view="all"]');
      await page.waitForTimeout(700);
      await page.evaluate(() => {
        const pane = document.querySelector('#pane-export');
        if (pane) pane.scrollTop = pane.scrollHeight;
      });
      await shot(page, errors, 5, 'Pro: batch of four models');
      await context.close();
    }
  } finally {
    await browser.close();
    await server.close();
  }
}

// ---------------------------------------------------------------- main
if (DO_RENDERS) {
  await hero();
  await og();
  await galleryWalk();
  await galleryTaxi();
  await galleryPalettes();
  await galleryStyleSteps();
  await galleryMaps();
  await gallerySideRun();
  await cover();
  await demoGif();
  // the landing page reads this file only as documentation of what the images are
  const manifestFile = join(ASSETS, 'gallery', 'manifest.json');
  const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
  manifest.note = 'Images used by the landing page. All are real Spritelathe renders of the CC0 sample models, written by spritelathe/tools/make-store-assets.mjs. See README.md in this folder.';
  for (const entry of manifest.images) entry.status = 'final';
  writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
}
if (DO_SHOTS) await screenshots();
