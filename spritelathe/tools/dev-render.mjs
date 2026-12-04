#!/usr/bin/env node
// Developer preview: load a model, render frames with the core renderer, write PNG
// contact sheets. Not part of the product; it exists so the output can be LOOKED at.
//
//   node tools/dev-render.mjs <model> [more files...] [options]
//     --out file.png        output (default .tmp/preview/<model>.png)
//     --size 64 | 64x96     frame size
//     --dirs 8              number of directions (rows)
//     --start 0             start yaw
//     --pitch 0             camera pitch in degrees, or a preset name (side, topdown30, isometric ...)
//     --clip Walking        animation clip (default: rest pose); --clip ? lists clips
//     --frames 1            frames per direction (columns), evenly spaced over the clip
//     --time 0.2            single time instead of --frames
//     --lock-root           remove root motion
//     --style a=1,b=x       style overrides (see STYLE_DEFAULTS in src/core/render.js)
//     --map normal|depth    write the normal or depth map instead of the colour frame
//     --scale 4             integer upscale of the sheet
//     --bg 5b6777           background colour of the sheet ("none" = transparent)
//     --cols N              wrap the frames into N columns (default: frames per direction)
//     --hide name,name      hide meshes by name
//     --bench               print timing for the first frame
//   node tools/dev-render.mjs --suite      renders the standard preview set into .tmp/preview/

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateSync } from 'node:zlib';
import { loadModel } from '../src/three/loaders.js';
import { createSceneAdapter } from '../src/three/scene-adapter.js';
import { renderFrame, createScratch, resolveStyle, STYLE_DEFAULTS } from '../src/core/render.js';
import { directionYaws, frameBounds, groundFromBounds, PITCH_PRESETS } from '../src/core/camera.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// ---- tiny PNG writer (RGBA, 8 bit) ------------------------------------------------
const CRC = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC[n] = c >>> 0;
}
function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) c = CRC[(c ^ buffer[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'latin1');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}
export function writePng(path, width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0;
    Buffer.from(rgba.buffer, rgba.byteOffset + y * width * 4, width * 4).copy(raw, y * (width * 4 + 1) + 1);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = 6;
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]));
}

// ---- helpers ----------------------------------------------------------------------
export async function loadAdapter(paths) {
  const files = paths.map((p) => ({ name: basename(p), data: new Uint8Array(readFileSync(p)) }));
  const model = await loadModel(files);
  const adapter = createSceneAdapter(model.object3d, model.clips);
  return { adapter, warnings: model.warnings.concat(adapter.warnings) };
}

function parseStyle(text) {
  const style = {};
  if (!text) return style;
  for (const part of text.split(',')) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    const key = part.slice(0, eq).trim();
    const raw = part.slice(eq + 1).trim();
    const spec = STYLE_DEFAULTS[key];
    if (!spec) throw new Error(`Unknown style option "${key}"`);
    if (spec.type === 'boolean') style[key] = raw === 'true' || raw === '1';
    else if (spec.type === 'int' || spec.type === 'number') style[key] = Number(raw);
    else if (spec.type === 'enum') style[key] = typeof spec.values[0] === 'number' ? Number(raw) : raw;
    else style[key] = raw;
  }
  return style;
}

/**
 * Render rows = directions, columns = frames. Returns { frames: [{rgba, ...}], cols, width, height, ms }.
 */
export function renderGrid(adapter, o = {}) {
  const width = o.width || 64;
  const height = o.height || width;
  const pitch = o.pitch || 0;
  const yaws = o.yaws || directionYaws(o.dirs || 1, { startAngle: o.start || 0 });
  const style = resolveStyle(o.style || {});
  const clip = o.clip || null;
  const lockRoot = !!o.lockRoot;
  const duration = clip ? adapter.clips.find((c) => c.name === clip).duration : 0;
  let times = o.times;
  if (!times) {
    const n = o.frames || 1;
    times = [];
    for (let i = 0; i < n; i++) times.push(clip ? (duration * i) / n : 0);
  }
  const bounds = o.bounds || adapter.bounds({ clips: clip ? [clip] : [], samples: 16, lockRoot, pitch });
  const ground = groundFromBounds(bounds);
  const framing = frameBounds(bounds, pitch, yaws, width, height, {
    padding: o.padding === undefined ? 2 : o.padding,
    zoom: o.zoom || 1,
    shadowRadius: style.shadow ? ground.radius * style.shadowScale : 0,
    shadowMinRatio: style.shadowMinRatio,
  });
  const scratch = createScratch();
  const frames = [];
  let ms = 0;
  for (const yaw of yaws) {
    for (const time of times) {
      const soup = adapter.sample(clip, time, { lockRoot });
      const view = { yaw, pitch, center: framing.center, worldHeight: framing.worldHeight, width, height, ground };
      const t0 = performance.now();
      const frame = renderFrame(soup, adapter.materials, view, style, scratch);
      ms += performance.now() - t0;
      frames.push(o.map === 'normal' ? { ...frame, rgba: frame.normal } : o.map === 'depth' ? { ...frame, rgba: frame.depth } : frame);
    }
  }
  return { frames, cols: o.cols || times.length, width, height, ms: ms / frames.length, framing };
}

/** Lay frames out in a grid on a background, upscaled by an integer factor. */
export function composeSheet(frames, cols, o = {}) {
  const scale = o.scale || 1;
  const gap = o.gap === undefined ? 1 : o.gap;
  const bg = o.bg === 'none' ? null : parseHex(o.bg || '5b6777');
  const fw = frames[0].width;
  const fh = frames[0].height;
  const rows = Math.ceil(frames.length / cols);
  const w = cols * fw + (cols + 1) * gap;
  const h = rows * fh + (rows + 1) * gap;
  const small = new Uint8ClampedArray(w * h * 4);
  if (bg) {
    for (let i = 0; i < w * h; i++) {
      // gap lines slightly darker than the cell background
      small[i * 4] = bg[0] * 0.8; small[i * 4 + 1] = bg[1] * 0.8; small[i * 4 + 2] = bg[2] * 0.8; small[i * 4 + 3] = 255;
    }
  }
  frames.forEach((frame, index) => {
    const ox = gap + (index % cols) * (fw + gap);
    const oy = gap + Math.floor(index / cols) * (fh + gap);
    for (let y = 0; y < fh; y++) {
      for (let x = 0; x < fw; x++) {
        const s = (y * fw + x) * 4;
        const d = ((oy + y) * w + ox + x) * 4;
        const a = frame.rgba[s + 3] / 255;
        if (bg) {
          small[d] = frame.rgba[s] * a + bg[0] * (1 - a);
          small[d + 1] = frame.rgba[s + 1] * a + bg[1] * (1 - a);
          small[d + 2] = frame.rgba[s + 2] * a + bg[2] * (1 - a);
          small[d + 3] = 255;
        } else {
          small[d] = frame.rgba[s]; small[d + 1] = frame.rgba[s + 1]; small[d + 2] = frame.rgba[s + 2]; small[d + 3] = frame.rgba[s + 3];
        }
      }
    }
  });
  if (scale === 1) return { width: w, height: h, rgba: small };
  const W = w * scale;
  const H = h * scale;
  const big = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) {
    const sy = Math.floor(y / scale);
    for (let x = 0; x < W; x++) {
      const s = (sy * w + Math.floor(x / scale)) * 4;
      const d = (y * W + x) * 4;
      big[d] = small[s]; big[d + 1] = small[s + 1]; big[d + 2] = small[s + 2]; big[d + 3] = small[s + 3];
    }
  }
  return { width: W, height: H, rgba: big };
}

function parseHex(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function save(path, grid, o = {}) {
  const sheet = composeSheet(grid.frames, grid.cols, o);
  writePng(path, sheet.width, sheet.height, sheet.rgba);
  console.log(`${path}  ${sheet.width}x${sheet.height}  (${grid.frames.length} frames, ${grid.ms.toFixed(2)} ms/frame)`);
}

function pitchValue(text) {
  if (text === undefined) return { pitch: 0, start: 0 };
  if (PITCH_PRESETS[text]) return { pitch: PITCH_PRESETS[text].pitch, start: PITCH_PRESETS[text].startAngle };
  return { pitch: Number(text), start: 0 };
}

// ---- standard preview set ----------------------------------------------------------
async function suite() {
  const out = join(ROOT, '.tmp/preview');
  const sample = (name) => join(ROOT, 'samples', name);
  const robot = (await loadAdapter([sample('RobotExpressive.glb')])).adapter;
  const knight = (await loadAdapter([sample('knight.glb')])).adapter;

  for (const [name, adapter, clip] of [['robot', robot, 'Walking'], ['knight', knight, 'Walking_A']]) {
    for (const size of [64, 128]) {
      save(join(out, `${name}-8dir-${size}.png`), renderGrid(adapter, { dirs: 8, width: size, clip, times: [0], cols: 8, pitch: 30 }), { scale: size === 64 ? 4 : 2 });
    }
    save(join(out, `${name}-side-8dir-64.png`), renderGrid(adapter, { dirs: 8, width: 64, clip, times: [0], cols: 8, pitch: 0 }), { scale: 4 });
    const d = adapter.clips.find((c) => c.name === clip).duration;
    save(join(out, `${name}-walk3-64.png`), renderGrid(adapter, { yaws: [0, 45, 90], width: 64, clip, times: [d * 0.25, d * 0.29, d * 0.33], pitch: 30 }), { scale: 6 });
    save(join(out, `${name}-walk8-64.png`), renderGrid(adapter, { yaws: [45], width: 64, clip, frames: 8, pitch: 30 }), { scale: 4 });
    const bands = [];
    for (const b of [0, 2, 3, 4]) bands.push(...renderGrid(adapter, { yaws: [45], width: 64, clip, times: [0], pitch: 30, style: { bands: b } }).frames);
    save(join(out, `${name}-bands-0-2-3-4.png`), { frames: bands, cols: 4, ms: 0 }, { scale: 6 });
    const outlines = [];
    const variants = [
      { outline: 'outside' }, { outline: 'outside', outlineNeighbors: 8 }, { outline: 'outside', outlineColor: '#1a1c2c' },
      { outline: 'inside' }, { outline: 'none' }, { outline: 'none', innerLines: false },
      { outline: 'outside', innerNormal: 50 }, { outline: 'outside', shadow: true },
    ];
    for (const v of variants) outlines.push(...renderGrid(adapter, { yaws: [45], width: 64, clip, times: [0], pitch: 30, style: v }).frames);
    save(join(out, `${name}-outlines.png`), { frames: outlines, cols: 4, ms: 0 }, { scale: 6 });
    save(join(out, `${name}-normal-64.png`), renderGrid(adapter, { dirs: 4, width: 64, clip, times: [0], cols: 4, pitch: 30, style: { normalMap: true }, map: 'normal' }), { scale: 4, bg: '000000' });
    save(join(out, `${name}-depth-64.png`), renderGrid(adapter, { dirs: 4, width: 64, clip, times: [0], cols: 4, pitch: 30, style: { depthMap: true }, map: 'depth' }), { scale: 4, bg: '202040' });
  }
  for (const name of ['mage', 'skeleton']) {
    const adapter = (await loadAdapter([sample(`${name}.glb`)])).adapter;
    save(join(out, `${name}-8dir-64.png`), renderGrid(adapter, { dirs: 8, width: 64, clip: 'Walking_A', times: [0], cols: 8, pitch: 30 }), { scale: 4 });
  }
  for (const name of ['car_taxi', 'building_A', 'chest']) {
    const adapter = (await loadAdapter([sample(`${name}.glb`)])).adapter;
    for (const size of [64, 128]) {
      save(join(out, `${name}-iso-${size}.png`), renderGrid(adapter, { dirs: 4, start: 45, width: size, pitch: 30, cols: 4, style: { shadow: name !== 'building_A' } }), { scale: size === 64 ? 4 : 2 });
    }
  }
}

// ---- command line ------------------------------------------------------------------
async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes('--suite')) return suite();
  const flags = {};
  const paths = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--lock-root' || a === '--bench') flags[a.slice(2)] = true;
    else if (a.startsWith('--')) flags[a.slice(2)] = argv[++i];
    else paths.push(a);
  }
  if (paths.length === 0) {
    console.error('usage: node tools/dev-render.mjs <model> [files...] [options]   (see the top of this file)');
    process.exit(2);
  }
  const { adapter, warnings } = await loadAdapter(paths);
  for (const w of warnings) console.warn(`warning: ${w}`);
  if (flags.clip === '?') {
    console.log(adapter.clips.map((c) => `${c.name} (${c.duration.toFixed(2)} s)`).join('\n') || 'no clips');
    console.log(adapter.meshes.map((m) => `mesh ${m.id}: ${m.name} (${m.triangles} tris)`).join('\n'));
    return;
  }
  if (flags.hide) {
    const names = flags.hide.split(',');
    for (const m of adapter.meshes) if (names.includes(m.name)) adapter.setMeshVisible(m.id, false);
  }
  const [w, h] = String(flags.size || '64').split('x').map(Number);
  const { pitch, start } = pitchValue(flags.pitch);
  const style = parseStyle(flags.style);
  if (flags.map === 'normal') style.normalMap = true;
  if (flags.map === 'depth') style.depthMap = true;
  const grid = renderGrid(adapter, {
    width: w, height: h || w, pitch, start: flags.start !== undefined ? Number(flags.start) : start,
    dirs: Number(flags.dirs || 1), clip: flags.clip || null,
    frames: Number(flags.frames || 1), times: flags.time !== undefined ? [Number(flags.time)] : undefined,
    lockRoot: !!flags['lock-root'], style, map: flags.map, cols: flags.cols ? Number(flags.cols) : undefined,
  });
  const out = flags.out || join(ROOT, '.tmp/preview', `${basename(paths[0]).replace(/\.[^.]+$/, '')}.png`);
  save(out, grid, { scale: Number(flags.scale || 4), bg: flags.bg });
  if (flags.bench) console.log(`stats: ${JSON.stringify(adapter.stats)}  render ${grid.ms.toFixed(2)} ms/frame`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.stack || error.message);
    process.exit(1);
  });
}
