// planJob / renderJob: SceneAdapter + config -> frames, sheets, metadata and files.
// Also the fast path for a live preview: preparePalette + renderPreviewFrame.
//
// Pure module: no DOM, no Node built-ins, no three.js. The same adapter and config give
// the same bytes on every run.

import { directions as cameraDirections, frameBounds, groundFromBounds } from './camera.js';
import { encodeGif } from './codecs/gif.js';
import { encodePng } from './codecs/png.js';
import { createZip } from './codecs/zip.js';
import { configPaletteColors, styleFromConfig, validateConfig } from './config.js';
import {
  applyPalette, buildPalette, nearestPaletteIndex, paletteFromHexList, paletteToHexList, serializePalette,
} from './palette.js';
import { createScratch, renderFrame, resolveStyle } from './render.js';
import { PIXEL_OUTLINE, PIXEL_SHADOW, parseColor } from './shade.js';
import { composeSheet, cropFrames, layoutSheet, toAsepriteJson, toNativeJson, trimBounds } from './sheet.js';

/** Written to the metadata of every export. */
export const TOOL_VERSION = '1.0.0';

const BOUNDS_SAMPLES = 24; //       poses per clip measured for the shared framing
const LOOP_TOLERANCE = 0.03; //     a clip loops when its last pose is within 3% of the model size of its first
const PREVIEW_PALETTE_FRAMES = 24; // frames preparePalette renders by default
const GIF_MAX_SIDE = 4096;
const TURNTABLE = 'turntable';
const ALPHA_STIPPLE = [32, 160, 224, 96]; // alpha thresholds of a 2x2 ordered pattern

function fileLabel(text, fallback) {
  const clean = String(text ?? '').trim().replace(/[^A-Za-z0-9-]+/g, '_').replace(/^_+|_+$/g, '');
  return clean || fallback;
}

function round3(v) {
  return Math.round(v * 1000) / 1000;
}

function findClip(adapter, name) {
  const clips = adapter.clips || [];
  let hit = clips.find((c) => c.name === name);
  if (!hit) {
    const lower = String(name).toLowerCase();
    const loose = clips.filter((c) => String(c.name).toLowerCase() === lower);
    if (loose.length === 1) hit = loose[0];
  }
  if (!hit) {
    const known = clips.map((c) => c.name).join(', ') || 'none';
    throw new Error(`The model has no animation clip "${name}" (clips: ${known})`);
  }
  return hit;
}

// Does the clip end (almost) where it starts? Then it is a cycle and the last pose
// must not be rendered twice.
function clipLoops(adapter, name, duration, lockRoot) {
  if (!(duration > 0)) return true;
  const first = Float32Array.from(adapter.sample(name, 0, { lockRoot }).positions);
  const last = adapter.sample(name, duration, { lockRoot }).positions;
  if (first.length !== last.length) return false;
  let minY = Infinity, maxY = -Infinity, minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  let worst = 0;
  for (let i = 0; i < first.length; i += 3) {
    const x = first[i], y = first[i + 1], z = first[i + 2];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
    for (let k = 0; k < 3; k++) {
      const d = first[i + k] - last[i + k];
      const a = d < 0 ? -d : d;
      if (a > worst) worst = a;
    }
  }
  const size = Math.max(maxX - minX, maxY - minY, maxZ - minZ);
  return size > 0 ? worst <= size * LOOP_TOLERANCE : true;
}

// Frame times of one clip. Looping clips are sampled at i * duration / n (the pose at
// `duration` equals the pose at 0 and is left out); the others run from 0 to duration
// inclusive.
function clipTiming(duration, loop, animation) {
  const fps = animation.fps;
  let count;
  let fromFps = false;
  if (!(duration > 0)) {
    count = 1;
  } else if (animation.frameCount > 0) {
    count = animation.frameCount;
  } else {
    count = Math.max(1, Math.round(duration * fps)) + (loop ? 0 : 1);
    fromFps = true;
  }
  let capped = false;
  if (count > animation.maxFrames) {
    count = animation.maxFrames;
    capped = true;
    fromFps = false;
  }
  const times = [];
  for (let i = 0; i < count; i++) {
    if (!(duration > 0) || count === 1) times.push(0);
    else times.push(loop ? (duration * i) / count : (duration * i) / (count - 1));
  }
  let playFps = fps;
  if (!fromFps && duration > 0) {
    const steps = loop ? count : count - 1;
    if (steps > 0) playFps = Math.min(60, Math.max(0.5, round3(steps / duration)));
  }
  return { times, fps: playFps, capped };
}

function configError(issues) {
  const error = new Error(`Invalid config: ${issues.map((i) => i.message).join('; ')}`);
  error.code = 'INVALID_CONFIG';
  error.errors = issues.map((i) => i.message);
  return error;
}

/**
 * Work out everything a job will render, without rendering it.
 *
 * @param {object} adapter  SceneAdapter (see docs/ARCHITECTURE.md)
 * @param {object} [config] partial or complete config. Unknown keys, wrong types and bad enum
 *                          values throw (error.code 'INVALID_CONFIG', error.errors: string[]);
 *                          clamped numbers only add a warning.
 * @returns {{
 *   config: object,                     the complete validated config
 *   style: object,                      resolved flat renderer style
 *   name: string,                       file-safe base name
 *   frameWidth: number, frameHeight: number,   size of a rendered frame (before sheet.trim)
 *   pitch: number,
 *   static: boolean,                    true = turntable of the rest pose (clips = one entry named 'turntable')
 *   directions: Array<{ index: number, yaw: number, name: string }>,
 *   clips: Array<{ index: number, name: string, source: string | null, duration: number, loop: boolean,
 *                  fps: number, frameCount: number, times: number[] }>,
 *   frameCount: number,                 total frames = sum(clip.frameCount) * directions.length
 *   bounds: object, ground: { x, y, z, radius },
 *   framing: { center: number[], worldHeight: number, scale: number, groundPixel: number[] },
 *   layout: object,                     layoutSheet result for untrimmed frames
 *   sheets: Array<{ name: string, width: number, height: number }>,   sheet sizes (before sheet.trim)
 *   warnings: string[]
 * }}
 */
export function planJob(adapter, config) {
  if (!adapter || typeof adapter.sample !== 'function' || typeof adapter.bounds !== 'function') {
    throw new TypeError('planJob: expected a SceneAdapter with sample() and bounds()');
  }
  const checked = validateConfig(config);
  const fatal = checked.issues.filter((i) => i.kind !== 'clamped');
  if (fatal.length) throw configError(fatal);
  const cfg = checked.config;
  const warnings = checked.issues.map((i) => i.message);
  const style = resolveStyle(styleFromConfig(cfg));
  const animation = cfg.animation;
  const lockRoot = animation.lockRoot;
  const available = adapter.clips || [];

  // clips
  const isStatic = animation.static || available.length === 0;
  const clips = [];
  if (isStatic) {
    if (animation.clips.length > 0 && available.length === 0) {
      warnings.push('The model has no animation; it is rendered as a turntable.');
    }
    clips.push({ index: 0, name: TURNTABLE, source: null, duration: 0, loop: true, fps: animation.fps, frameCount: 1, times: [0] });
  } else {
    let chosen = animation.clips.length > 0 ? animation.clips.map((name) => findClip(adapter, name)) : available.slice();
    chosen = chosen.filter((clip, i) => chosen.indexOf(clip) === i);
    if (animation.maxClips > 0 && chosen.length > animation.maxClips) {
      warnings.push(`Only the first ${animation.maxClips} of ${chosen.length} clips ${animation.maxClips === 1 ? 'is' : 'are'} rendered (animation.maxClips).`);
      chosen = chosen.slice(0, animation.maxClips);
    }
    for (const clip of chosen) {
      const duration = clip.duration > 0 ? clip.duration : 0;
      const loop = animation.loop === 'always' ? true : animation.loop === 'never' ? false : clipLoops(adapter, clip.name, duration, lockRoot);
      const timing = clipTiming(duration, loop, animation);
      if (timing.capped) warnings.push(`Clip "${clip.name}" was limited to ${animation.maxFrames} frames (animation.maxFrames).`);
      clips.push({
        index: clips.length, name: clip.name, source: clip.name, duration, loop,
        fps: timing.fps, frameCount: timing.times.length, times: timing.times,
      });
    }
  }

  // directions and one framing for everything
  const pitch = cfg.camera.pitch;
  const dirs = cameraDirections(cfg.camera.directions, { startAngle: cfg.camera.startAngle, clockwise: cfg.camera.clockwise });
  const bounds = adapter.bounds({
    clips: isStatic ? [] : clips.map((c) => c.source),
    samples: BOUNDS_SAMPLES,
    lockRoot,
    pitch,
  });
  const ground = groundFromBounds(bounds);
  const frameWidth = cfg.frame.width;
  const frameHeight = cfg.frame.height;
  const padding = style.outline === 'outside' && cfg.frame.padding < 1 ? 1 : cfg.frame.padding;
  const framing = frameBounds(bounds, pitch, dirs.map((d) => d.yaw), frameWidth, frameHeight, {
    padding,
    zoom: cfg.frame.zoom,
    shadowRadius: style.shadow ? ground.radius * style.shadowScale : 0,
    shadowMinRatio: style.shadowMinRatio,
  });

  let perDirection = 0;
  for (const clip of clips) perDirection += clip.frameCount;
  const name = fileLabel(cfg.export.name, 'sprite');
  const plan = {
    config: cfg, style, name, frameWidth, frameHeight, pitch, static: isStatic,
    directions: dirs, clips, frameCount: perDirection * dirs.length,
    bounds, ground, framing, layout: null, sheets: [], warnings,
  };
  plan.layout = layoutSheet(sheetJob(plan, frameWidth, frameHeight), sheetOptions(plan));
  plan.sheets = plan.layout.sheets.map((s) => ({ name: s.name, width: s.width, height: s.height }));
  return plan;
}

function sheetJob(plan, frameWidth, frameHeight) {
  return {
    name: plan.name,
    frameWidth,
    frameHeight,
    directions: plan.directions.map((d) => ({ yaw: d.yaw, name: d.name })),
    clips: plan.clips.map((c) => ({ name: c.name, frameCount: c.frameCount, fps: c.fps, loop: c.loop })),
    fps: plan.config.animation.fps,
    version: TOOL_VERSION,
  };
}

function sheetOptions(plan) {
  const sheet = plan.config.sheet;
  const mode = sheet.layout === 'auto' ? (plan.static ? 'strip' : 'directions-rows') : sheet.layout;
  const opts = { mode, perClip: sheet.perClip, padding: sheet.padding, margin: sheet.margin, powerOfTwo: sheet.powerOfTwo };
  if (mode === 'grid' && sheet.columns > 0) opts.columns = sheet.columns;
  return opts;
}

function viewFor(plan, yaw) {
  return {
    yaw,
    pitch: plan.pitch,
    center: plan.framing.center,
    worldHeight: plan.framing.worldHeight,
    width: plan.frameWidth,
    height: plan.frameHeight,
    ground: plan.ground,
  };
}

function needsKinds(cfg) {
  return cfg.palette.mode !== 'none' && cfg.palette.dither !== 'none' && cfg.palette.ditherStrength > 0;
}

// Render one truecolour frame. `kind` (a copy of the renderer's pixel classes) is kept
// when the palette stage needs to know which pixels are outline or shadow.
function renderRaw(plan, adapter, soup, direction, scratch, keepKind) {
  const frame = renderFrame(soup, adapter.materials, viewFor(plan, direction.yaw), plan.style, scratch);
  if (keepKind) frame.kind = scratch.output.mask.slice();
  return frame;
}

// Fixed line colours the user chose: they go into an automatic palette verbatim.
function reservedColors(style) {
  const out = [];
  if (style.outline !== 'none' && style.outlineColor !== 'auto') out.push(style.outlineColor);
  if (style.innerLines && style.innerColor !== 'auto' && out.indexOf(style.innerColor) < 0) out.push(style.innerColor);
  return out;
}

function hexOf(color) {
  const [r, g, b] = parseColor(color);
  return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}

// The palette of a job: fixed for 'preset' / 'custom', built from `frames` for 'auto', null for 'none'.
function makePalette(cfg, style, frames, warnings) {
  const mode = cfg.palette.mode;
  if (mode === 'none') return null;
  if (mode === 'auto') {
    const reserve = reservedColors(style).map(hexOf);
    let colors = cfg.palette.colors;
    if (reserve.length >= colors) colors = reserve.length + 1;
    const palette = buildPalette(frames, colors, { reserve });
    return palette.length ? palette : paletteFromHexList(reserve.length ? reserve : ['#000000']);
  }
  const list = configPaletteColors(cfg);
  if (!list || list.length === 0) throw new Error(`Unknown palette "${cfg.palette.preset}"`);
  if (warnings) {
    const lower = list.map((c) => c.toLowerCase());
    for (const color of reservedColors(style).map(hexOf)) {
      if (lower.indexOf(color) < 0) {
        warnings.push(`The line colour ${color} is not in the chosen palette; the nearest palette colour is used instead.`);
      }
    }
  }
  return paletteFromHexList(list);
}

// Map one frame to the palette in place. Dithering applies to the sprite's surfaces
// only: outline and ground-shadow pixels take the nearest palette colour, so lines stay
// solid and the shadow stays one flat colour.
function mapFrame(frame, palette, cfg) {
  const dither = cfg.palette.dither;
  const strength = cfg.palette.ditherStrength;
  const kind = frame.kind;
  if (dither === 'none' || !(strength > 0) || !kind) {
    applyPalette(frame.rgba, frame.width, frame.height, palette);
    return;
  }
  const rgba = frame.rgba;
  const lines = [];
  for (let p = 0; p < kind.length; p++) {
    if (kind[p] === PIXEL_OUTLINE || kind[p] === PIXEL_SHADOW) {
      lines.push(p, nearestPaletteIndex(palette, rgba[p * 4], rgba[p * 4 + 1], rgba[p * 4 + 2]));
    }
  }
  applyPalette(rgba, frame.width, frame.height, palette, { dither, strength });
  for (let i = 0; i < lines.length; i += 2) {
    const at = lines[i] * 4;
    const c = lines[i + 1] * 3;
    rgba[at] = palette[c];
    rgba[at + 1] = palette[c + 1];
    rgba[at + 2] = palette[c + 2];
  }
}

function defaultYield() {
  return new Promise((resolve) => {
    if (typeof setTimeout === 'function') setTimeout(resolve, 0);
    else resolve();
  });
}

function cancelled() {
  const error = new Error('The job was cancelled');
  error.name = 'AbortError';
  error.code = 'CANCELLED';
  return error;
}

function textBytes(text) {
  return new TextEncoder().encode(text);
}

function cellNames(layout) {
  const names = new Map();
  for (const sheet of layout.sheets) {
    for (const cell of sheet.cells) names.set(`${cell.clipIndex}/${cell.direction}/${cell.frame}`, cell.name);
  }
  return names;
}

function gifColumns(count) {
  if (count <= 4) return count;
  if (count <= 16) return 4;
  return 8;
}

// GIF preview: every clip in turn, all directions side by side. A static model spins
// through its directions in a single cell.
function buildGif(plan, frames, palette, warnings) {
  const cfg = plan.config;
  const fw = frames[0].width;
  const fh = frames[0].height;
  const dirCount = plan.directions.length;
  const cols = plan.static ? 1 : gifColumns(dirCount);
  const rows = plan.static ? 1 : Math.ceil(dirCount / cols);
  const width = cols * fw;
  const height = rows * fh;
  let scale = cfg.export.gifScale;
  while (scale > 1 && (width * scale > GIF_MAX_SIDE || height * scale > GIF_MAX_SIDE)) scale--;
  if (scale !== cfg.export.gifScale) warnings.push(`The GIF preview was scaled ${scale}x instead of ${cfg.export.gifScale}x to stay under ${GIF_MAX_SIDE} px.`);
  if (width > 65535 || height > 65535) {
    warnings.push('The GIF preview was skipped: it would be larger than 65535 px.');
    return null;
  }
  const background = cfg.export.gifBackground === 'transparent' ? null : parseColor(cfg.export.gifBackground);
  const byId = new Map();
  for (const f of frames) byId.set(`${f.clipIndex}/${f.direction}/${f.frame}`, f);

  const blank = () => {
    const rgba = new Uint8ClampedArray(width * height * 4);
    if (background) {
      for (let i = 0; i < width * height; i++) {
        rgba[i * 4] = background[0];
        rgba[i * 4 + 1] = background[1];
        rgba[i * 4 + 2] = background[2];
        rgba[i * 4 + 3] = 255;
      }
    }
    return rgba;
  };
  const blit = (rgba, frame, ox, oy) => {
    const src = frame.rgba;
    for (let y = 0; y < fh; y++) {
      for (let x = 0; x < fw; x++) {
        const s = (y * fw + x) * 4;
        const a = src[s + 3];
        if (a === 0) continue;
        const d = ((oy + y) * width + ox + x) * 4;
        if (!background && a < 255) {
          // GIF has no partial transparency: semi-transparent pixels (the ground shadow)
          // become a fixed 2x2 stipple with the same average coverage
          if (a <= ALPHA_STIPPLE[(y & 1) * 2 + (x & 1)]) continue;
          rgba[d] = src[s];
          rgba[d + 1] = src[s + 1];
          rgba[d + 2] = src[s + 2];
          rgba[d + 3] = 255;
        } else if (background && a < 255) {
          rgba[d] = Math.round((src[s] * a + background[0] * (255 - a)) / 255);
          rgba[d + 1] = Math.round((src[s + 1] * a + background[1] * (255 - a)) / 255);
          rgba[d + 2] = Math.round((src[s + 2] * a + background[2] * (255 - a)) / 255);
          rgba[d + 3] = 255;
        } else {
          rgba[d] = src[s];
          rgba[d + 1] = src[s + 1];
          rgba[d + 2] = src[s + 2];
          rgba[d + 3] = a;
        }
      }
    }
  };

  const images = [];
  for (const clip of plan.clips) {
    const delay = 1000 / clip.fps;
    if (plan.static) {
      for (let d = 0; d < dirCount; d++) {
        const rgba = blank();
        blit(rgba, byId.get(`${clip.index}/${d}/0`), 0, 0);
        images.push({ width, height, rgba, delayMs: delay });
      }
      continue;
    }
    for (let f = 0; f < clip.frameCount; f++) {
      const rgba = blank();
      for (let d = 0; d < dirCount; d++) blit(rgba, byId.get(`${clip.index}/${d}/${f}`), (d % cols) * fw, Math.floor(d / cols) * fh);
      // a clip that does not loop rests on its last pose before the next clip starts
      const hold = !clip.loop && f === clip.frameCount - 1 ? 500 : 0;
      images.push({ width, height, rgba, delayMs: delay + hold });
    }
  }
  const opts = { loop: 0, scale };
  if (palette && !background && palette.length / 3 <= 255) opts.palette = palette;
  return encodeGif(images, opts);
}

/**
 * Render a whole job.
 *
 * Stages: plan -> render every frame in truecolour -> one palette for all frames, then
 * map + dither each frame -> optional trim -> sheets -> metadata -> files.
 *
 * @param {object} adapter  SceneAdapter
 * @param {object} [config] partial or complete config (validated like planJob)
 * @param {{
 *   onProgress?: (done: number, total: number, stage: 'render'|'palette'|'encode') => void,
 *   shouldCancel?: () => boolean,       checked before every frame; true rejects with error.code 'CANCELLED' (name 'AbortError')
 *   yield?: () => Promise<void>         how to give the event loop a turn between frames (default: setTimeout 0)
 * }} [hooks]
 * @returns {Promise<{
 *   plan: object,                       from planJob
 *   config: object,                     the complete validated config
 *   palette: Uint8Array | null,         rgb triplets (null in palette mode 'none')
 *   paletteHex: string[] | null,
 *   frames: Array<object>,              finished frames in clip, frame, direction order:
 *                                       { width, height, rgba, normal, depth, clip, clipIndex, direction, frame, time, yaw, name }
 *   frameWidth: number, frameHeight: number,   size of the finished frames (smaller than the plan's with sheet.trim)
 *   trim: object | null,                trimBounds result when sheet.trim cropped the frames
 *   pivot: { x: number, y: number },    cell position of the floor point under the model's centre
 *   layout: object,                     layoutSheet result
 *   sheets: Array<{ name, width, height, rgba }>,          colour sheets (raw RGBA), one per layout sheet
 *   normalSheets: Array<{ name, width, height, rgba }> | null,
 *   depthSheets: Array<{ name, width, height, rgba }> | null,
 *   metadata: { native: object, aseprite: object[] },      aseprite: one document per sheet (always built)
 *   files: Array<{ name: string, mime: string, data: Uint8Array }>,
 *   warnings: string[],
 *   stats: { frames: number, colors: number | null }
 * }>}
 */
export async function renderJob(adapter, config, hooks = {}) {
  const plan = planJob(adapter, config);
  const cfg = plan.config;
  const warnings = plan.warnings.slice();
  const onProgress = typeof hooks.onProgress === 'function' ? hooks.onProgress : null;
  const shouldCancel = typeof hooks.shouldCancel === 'function' ? hooks.shouldCancel : null;
  const pause = typeof hooks.yield === 'function' ? hooks.yield : defaultYield;
  const total = plan.frameCount + 2;
  let done = 0;
  if (onProgress) onProgress(0, total, 'render');

  // 1. truecolour frames
  const scratch = createScratch();
  const keepKind = needsKinds(cfg);
  const lockRoot = cfg.animation.lockRoot;
  let frames = [];
  for (const clip of plan.clips) {
    for (let f = 0; f < clip.frameCount; f++) {
      const time = clip.times[f];
      // one pose serves all directions; its buffers stay valid until the next sample()
      const soup = adapter.sample(clip.source, time, { lockRoot });
      for (const direction of plan.directions) {
        if (shouldCancel && shouldCancel()) throw cancelled();
        const frame = renderRaw(plan, adapter, soup, direction, scratch, keepKind);
        frame.clip = clip.name;
        frame.clipIndex = clip.index;
        frame.direction = direction.index;
        frame.frame = f;
        frame.time = time;
        frame.yaw = direction.yaw;
        frames.push(frame);
        done++;
        if (onProgress) onProgress(done, total, 'render');
        await pause();
      }
    }
  }
  if (shouldCancel && shouldCancel()) throw cancelled();

  // 2. one palette for everything, then map + dither
  const palette = makePalette(cfg, plan.style, frames, warnings);
  if (palette) for (const frame of frames) mapFrame(frame, palette, cfg);
  for (const frame of frames) delete frame.kind;
  done++;
  if (onProgress) onProgress(done, total, 'palette');
  await pause();
  if (shouldCancel && shouldCancel()) throw cancelled();

  // 3. trim, layout, sheets
  let trim = null;
  if (cfg.sheet.trim) {
    trim = trimBounds(frames);
    if (trim && (trim.width !== plan.frameWidth || trim.height !== plan.frameHeight)) frames = cropFrames(frames, trim);
    else trim = null;
  }
  const frameWidth = trim ? trim.width : plan.frameWidth;
  const frameHeight = trim ? trim.height : plan.frameHeight;
  const job = sheetJob(plan, frameWidth, frameHeight);
  const layout = trim ? layoutSheet(job, sheetOptions(plan)) : plan.layout;
  job.layout = layout;
  if (trim) job.trim = trim;
  if (palette) job.palette = palette;
  const names = cellNames(layout);
  for (const frame of frames) frame.name = names.get(`${frame.clipIndex}/${frame.direction}/${frame.frame}`);

  const sheets = composeSheet(frames, layout, 'rgba');
  const normalSheets = plan.style.normalMap ? composeSheet(frames, layout, 'normal') : null;
  const depthSheets = plan.style.depthMap ? composeSheet(frames, layout, 'depth') : null;
  if (normalSheets) for (const s of normalSheets) s.name += '_normal';
  if (depthSheets) for (const s of depthSheets) s.name += '_depth';

  // 4. metadata
  const pivot = {
    x: plan.framing.groundPixel[0] - (trim ? trim.x : 0),
    y: plan.framing.groundPixel[1] - (trim ? trim.y : 0),
  };
  const native = toNativeJson(job);
  native.pivot = pivot;
  native.camera = {
    pitch: plan.pitch, startAngle: cfg.camera.startAngle, directions: plan.directions.length, clockwise: cfg.camera.clockwise,
  };
  native.turntable = plan.static;
  native.maps = {
    normal: normalSheets ? normalSheets.map((s) => `${s.name}.png`) : null,
    depth: depthSheets ? depthSheets.map((s) => `${s.name}.png`) : null,
  };
  native.config = cfg;
  const asepriteFormat = cfg.export.asepriteJson === 'array' ? 'array' : 'hash';
  const aseprite = layout.sheets.map((sheet, i) => {
    const doc = toAsepriteJson(job, asepriteFormat, i);
    if (plan.static && sheet.cells.length > 1) {
      // the directions of a static model also play as one spin
      doc.meta.frameTags.push({ name: TURNTABLE, from: 0, to: sheet.cells.length - 1, direction: 'forward' });
      doc.animations[TURNTABLE] = sheet.cells.map((cell) => cell.name);
    }
    return doc;
  });

  // 5. files
  const files = [];
  const pngOptions = (image) => {
    if (!cfg.export.indexedPng) return { indexed: false };
    return image && palette ? { palette, indexed: 'auto' } : { indexed: 'auto' };
  };
  for (const sheet of sheets) files.push({ name: `${sheet.name}.png`, mime: 'image/png', data: encodePng(sheet, pngOptions(true)) });
  if (normalSheets) for (const s of normalSheets) files.push({ name: `${s.name}.png`, mime: 'image/png', data: encodePng(s, { indexed: false }) });
  if (depthSheets) for (const s of depthSheets) files.push({ name: `${s.name}.png`, mime: 'image/png', data: encodePng(s, pngOptions(false)) });
  if (cfg.export.nativeJson) {
    files.push({ name: `${plan.name}.json`, mime: 'application/json', data: textBytes(JSON.stringify(native, null, 2) + '\n') });
  }
  if (cfg.export.asepriteJson !== 'none') {
    aseprite.forEach((doc, i) => {
      files.push({ name: `${layout.sheets[i].name}.aseprite.json`, mime: 'application/json', data: textBytes(JSON.stringify(doc, null, 2) + '\n') });
    });
  }
  if (cfg.export.paletteFile !== 'none') {
    if (palette) {
      const format = cfg.export.paletteFile;
      files.push({ name: `${plan.name}.palette.${format}`, mime: 'text/plain', data: textBytes(serializePalette(palette, format, plan.name)) });
    } else {
      warnings.push("No palette file was written: palette.mode is 'none'.");
    }
  }
  if (cfg.export.gif) {
    const gif = buildGif(plan, frames, palette, warnings);
    if (gif) files.push({ name: `${plan.name}.gif`, mime: 'image/gif', data: gif });
  }
  if (cfg.export.framesZip) {
    const entries = [];
    for (const frame of frames) {
      entries.push({ name: `frames/${frame.name}.png`, data: encodePng(frame, pngOptions(true)) });
    }
    if (normalSheets) for (const frame of frames) entries.push({ name: `normal/${frame.name}.png`, data: encodePng({ width: frame.width, height: frame.height, rgba: frame.normal }, { indexed: false }) });
    if (depthSheets) for (const frame of frames) entries.push({ name: `depth/${frame.name}.png`, data: encodePng({ width: frame.width, height: frame.height, rgba: frame.depth }, pngOptions(false)) });
    files.push({ name: `${plan.name}_frames.zip`, mime: 'application/zip', data: createZip(entries) });
  }
  done++;
  if (onProgress) onProgress(done, total, 'encode');

  return {
    plan,
    config: cfg,
    palette,
    paletteHex: palette ? paletteToHexList(palette) : null,
    frames,
    frameWidth,
    frameHeight,
    trim,
    pivot,
    layout,
    sheets,
    normalSheets,
    depthSheets,
    metadata: { native, aseprite },
    files,
    warnings,
    stats: { frames: frames.length, colors: palette ? palette.length / 3 : null },
  };
}

// ---------------------------------------------------------------------------
// Live preview
// ---------------------------------------------------------------------------

/**
 * Prepare what a live preview needs once per config: the plan (shared framing) and the
 * palette. In palette mode 'auto' the palette is built from a spread of at most
 * `opts.maxFrames` frames of the job (default 24) instead of all of them, so it can
 * differ slightly from the palette of the full export; pass maxFrames: Infinity for the
 * exact one. Call it again whenever the config or the model changes.
 *
 * @param {object} adapter
 * @param {object} [config]
 * @param {{ maxFrames?: number }} [opts]
 * @returns {{ plan: object, config: object, palette: Uint8Array | null, key: string }}
 */
export function preparePalette(adapter, config, opts = {}) {
  const plan = planJob(adapter, config);
  const cfg = plan.config;
  const key = JSON.stringify(cfg);
  let palette = null;
  if (cfg.palette.mode === 'auto') {
    const limit = opts.maxFrames > 0 ? opts.maxFrames : PREVIEW_PALETTE_FRAMES;
    // every (clip, frame) pose in order, each paired with directions that rotate through
    // the list, thinned out evenly to the limit
    const poses = [];
    for (const clip of plan.clips) for (let f = 0; f < clip.frameCount; f++) poses.push({ clip, f });
    const dirCount = plan.directions.length;
    const all = poses.length * dirCount;
    const count = Math.min(all, limit);
    const scratch = createScratch();
    const lockRoot = cfg.animation.lockRoot;
    const frames = [];
    let lastPose = -1;
    let soup = null;
    for (let i = 0; i < count; i++) {
      const index = count === all ? i : Math.floor((i * all) / count);
      const poseIndex = Math.floor(index / dirCount);
      const direction = count === all ? plan.directions[index % dirCount] : plan.directions[(i * 3 + poseIndex) % dirCount];
      if (poseIndex !== lastPose) {
        const pose = poses[poseIndex];
        soup = adapter.sample(pose.clip.source, pose.clip.times[pose.f], { lockRoot });
        lastPose = poseIndex;
      }
      frames.push(renderRaw(plan, adapter, soup, direction, scratch, false));
    }
    palette = makePalette(cfg, plan.style, frames, null);
  } else {
    palette = makePalette(cfg, plan.style, [], null);
  }
  return { plan, config: cfg, palette, key };
}

/**
 * Render one finished frame (shaded, outlined, palette-mapped and dithered) for an
 * on-screen preview, with the same framing as the full job.
 *
 * @param {object} adapter
 * @param {object} [config]
 * @param {{
 *   clip?: string | number | null,   clip name, or index into the planned clips; null / omitted = the first planned clip
 *   time?: number,                   seconds (the adapter clamps it; wrap it yourself to loop). Default 0
 *   direction?: number,              index into the planned directions (default 0)
 *   yaw?: number,                    free camera yaw in degrees instead of `direction` (orbit preview)
 *   prepared?: object                from preparePalette; reused when it was made for this config, otherwise rebuilt
 * }} [opts]
 * @returns {{ width, height, rgba, normal, depth, clip, clipIndex, direction, frame: null, time, yaw, prepared }}
 *   `prepared` is the prepared state that was used: keep it and pass it to the next call.
 */
export function renderPreviewFrame(adapter, config, opts = {}) {
  let prepared = opts.prepared;
  if (!prepared || !prepared.plan || prepared.key !== JSON.stringify(validateConfig(config).config)) {
    prepared = preparePalette(adapter, config);
  }
  const plan = prepared.plan;
  const cfg = plan.config;
  let clip = plan.clips[0];
  if (typeof opts.clip === 'number') {
    clip = plan.clips[opts.clip];
    if (!clip) throw new RangeError(`renderPreviewFrame: there is no clip ${opts.clip} (the job has ${plan.clips.length})`);
  } else if (typeof opts.clip === 'string') {
    clip = plan.clips.find((c) => c.name === opts.clip) || plan.clips.find((c) => c.name.toLowerCase() === opts.clip.toLowerCase());
    if (!clip) throw new Error(`renderPreviewFrame: "${opts.clip}" is not one of the job's clips (${plan.clips.map((c) => c.name).join(', ')})`);
  }
  const index = opts.direction === undefined || opts.direction === null ? 0 : opts.direction;
  let direction = plan.directions[index];
  if (!direction) throw new RangeError(`renderPreviewFrame: there is no direction ${index} (the job has ${plan.directions.length})`);
  if (typeof opts.yaw === 'number') direction = { index: -1, yaw: opts.yaw, name: 'free' };
  const time = typeof opts.time === 'number' && opts.time > 0 ? opts.time : 0;

  const scratch = prepared.scratch || (prepared.scratch = createScratch());
  const soup = adapter.sample(clip.source, time, { lockRoot: cfg.animation.lockRoot });
  const frame = renderRaw(plan, adapter, soup, direction, scratch, needsKinds(cfg));
  const palette = prepared.palette || (cfg.palette.mode === 'none' ? null : makePalette(cfg, plan.style, [frame], null));
  if (palette) mapFrame(frame, palette, cfg);
  delete frame.kind;
  frame.clip = clip.name;
  frame.clipIndex = clip.index;
  frame.direction = direction.index;
  frame.frame = null;
  frame.time = time;
  frame.yaw = direction.yaw;
  frame.prepared = prepared;
  return frame;
}
