// Sprite sheet layout, composition, trimming and metadata exporters.
//
// A "job" describes what was rendered. Every function here takes the same shape:
//
//   {
//     name?: string,                    base name for sheets and images (default 'sheet')
//     frames?: Frame[],                 rendered frames; used to fill in whatever is missing below
//     frameWidth?, frameHeight?,        size of one frame in pixels
//     directions?: number | number[] | Array<{ yaw: number, name?: string }>,
//                                       a count (evenly spaced yaws), a yaw list, or full entries
//     clips?: Array<{ name: string | null, frameCount: number, fps?: number, loop?: boolean }>,
//     fps?: number,                     default for clips without one (12)
//     palette?: Uint8Array | string[],  rgb triplets or '#rrggbb' strings
//     trim?: { x, y, width, height, sourceWidth, sourceHeight },   result of trimBounds, when frames were cropped
//     layout?: Layout,                  result of layoutSheet; computed with `sheet` options when missing
//     sheet?: object,                   layoutSheet options used when `layout` is missing
//     images?: string[],                image file name per sheet (default '<sheet name>.png')
//     version?: string                  tool version written to metadata (default '1.0.0')
//   }
//
// A Frame is { width, height, rgba, normal?, depth?, clip, clipIndex, direction, frame }.

import { paletteToHexList, paletteFromHexList } from './palette.js';

const TOOL = 'Spritelathe';
const DEFAULT_VERSION = '1.0.0';
const DEFAULT_FPS = 12;
const MODES = ['directions-rows', 'grid', 'strip'];
const MAX_SHEET_SIDE = 16384;

// Which way the character appears to face for a camera yaw, in 22.5 degree steps.
// Yaw 0 looks at the model's front, so the character faces the viewer ("south").
const COMPASS = ['S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW', 'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE'];

function fail(who, message) {
  throw new Error(`${who}: ${message}`);
}

function isCount(v) {
  return Number.isInteger(v) && v >= 1;
}

/**
 * Default direction names for a list of camera yaws (degrees): compass points when
 * every yaw sits on a 22.5 degree step ('S' = facing the viewer at yaw 0, then
 * 'SW', 'W', ... as yaw grows), otherwise 'D00', 'D01', ...
 * @param {number[]} yaws
 * @returns {string[]}
 */
export function directionNames(yaws) {
  const names = yaws.map((yaw) => {
    const step = ((((yaw % 360) + 360) % 360) / 22.5);
    return Number.isInteger(step) ? COMPASS[step] : null;
  });
  if (names.every((n) => n !== null) && new Set(names).size === names.length) return names;
  const digits = Math.max(2, String(yaws.length - 1).length);
  return yaws.map((yaw, i) => 'D' + String(i).padStart(digits, '0'));
}

/** File- and key-safe label: letters, digits, '-' and '_' only. */
function label(text, fallback) {
  const clean = String(text ?? '').trim().replace(/[^A-Za-z0-9-]+/g, '_').replace(/^_+|_+$/g, '');
  return clean || fallback;
}

function uniqueLabels(labels) {
  const used = new Set();
  return labels.map((base) => {
    let name = base;
    for (let n = 2; used.has(name); n++) name = `${base}_${n}`;
    used.add(name);
    return name;
  });
}

function normalizeJob(job, who) {
  if (!job || typeof job !== 'object') throw new TypeError(`${who}: expected a job object`);
  const frames = job.frames ?? null;
  if (frames !== null && !Array.isArray(frames)) throw new TypeError(`${who}: job.frames must be an array`);
  const first = frames && frames.length > 0 ? frames[0] : null;
  const frameWidth = job.frameWidth ?? first?.width;
  const frameHeight = job.frameHeight ?? first?.height;
  if (!isCount(frameWidth) || !isCount(frameHeight)) fail(who, 'the job needs frameWidth and frameHeight (or frames to take them from)');

  let directions = job.directions;
  if (directions == null) {
    if (!first) fail(who, 'the job needs directions (or frames to count them from)');
    let count = 0;
    for (const f of frames) count = Math.max(count, (f.direction ?? 0) + 1);
    directions = count;
  }
  if (typeof directions === 'number') {
    if (!isCount(directions)) fail(who, 'directions must be a positive integer');
    const n = directions;
    directions = Array.from({ length: n }, (unused, i) => (i * 360) / n);
  }
  if (!Array.isArray(directions) || directions.length === 0) fail(who, 'directions must be a count or a non-empty list');
  const entries = directions.map((d) => (typeof d === 'number' ? { yaw: d } : d));
  for (const d of entries) if (!d || !Number.isFinite(d.yaw)) fail(who, 'every direction needs a numeric yaw');
  const fallbackNames = directionNames(entries.map((d) => d.yaw));
  const dirNames = uniqueLabels(entries.map((d, i) => label(d.name, fallbackNames[i])));
  const outDirections = entries.map((d, i) => ({ index: i, name: dirNames[i], yaw: d.yaw }));

  let clips = job.clips;
  if (clips == null) {
    if (!first) fail(who, 'the job needs clips (or frames to derive them from)');
    const found = [];
    for (const f of frames) {
      const ci = f.clipIndex ?? 0;
      if (!Number.isInteger(ci) || ci < 0) fail(who, 'frame.clipIndex must be a non-negative integer');
      if (!found[ci]) found[ci] = { name: f.clip ?? null, frameCount: 0 };
      found[ci].frameCount = Math.max(found[ci].frameCount, (f.frame ?? 0) + 1);
    }
    for (let i = 0; i < found.length; i++) if (!found[i]) fail(who, `no frames for clip index ${i}`);
    clips = found;
  }
  if (!Array.isArray(clips) || clips.length === 0) fail(who, 'clips must be a non-empty list');
  const defaultFps = job.fps ?? DEFAULT_FPS;
  const clipLabels = uniqueLabels(clips.map((c) => label(c?.name, 'pose')));
  const outClips = clips.map((c, i) => {
    const frameCount = c?.frameCount ?? c?.frames;
    if (!isCount(frameCount)) fail(who, `clip ${i} needs a positive frameCount`);
    const fps = c.fps ?? defaultFps;
    if (!(fps > 0) || !Number.isFinite(fps)) fail(who, `clip ${i} has an invalid fps`);
    return { index: i, name: c.name ?? null, label: clipLabels[i], frameCount, fps, loop: c.loop ?? true };
  });

  return {
    name: label(job.name, 'sheet'),
    frameWidth,
    frameHeight,
    directions: outDirections,
    clips: outClips,
  };
}

function nextPowerOfTwo(v) {
  let p = 1;
  while (p < v) p *= 2;
  return p;
}

/**
 * Decide where every frame goes.
 *
 * Modes:
 *  - 'directions-rows' (default): one row per direction, one column per frame. All
 *    clips sit side by side in one sheet, or each clip gets its own sheet with
 *    `perClip`.
 *  - 'grid': frames in clip, direction, frame order, filled row by row into a block
 *    that is as square as possible (or `columns` wide).
 *  - 'strip': the same order in a single row.
 *
 * Cells are uniform: every cell is exactly one frame, `padding` pixels apart, with
 * `margin` pixels around the sheet. `powerOfTwo` grows the sheet (not the cells) to
 * the next power of two on each side; frames stay anchored top left.
 *
 * @param {object} job  see the top of this file
 * @param {{ mode?: 'directions-rows'|'grid'|'strip', perClip?: boolean, padding?: number,
 *           margin?: number, powerOfTwo?: boolean, columns?: number }} [opts]
 * @returns {{
 *   mode: string, perClip: boolean, padding: number, margin: number, powerOfTwo: boolean,
 *   frameWidth: number, frameHeight: number,
 *   sheets: Array<{ index: number, name: string, clipIndex: number | null, width: number, height: number,
 *     columns: number, rows: number,
 *     cells: Array<{ name: string, clip: string | null, clipIndex: number, direction: number, frame: number,
 *       sheet: number, column: number, row: number, x: number, y: number, w: number, h: number }> }>
 * }}  cells are listed in clip, direction, frame order
 */
export function layoutSheet(job, opts = {}) {
  const who = 'layoutSheet';
  const info = normalizeJob(job, who);
  const mode = opts.mode ?? 'directions-rows';
  if (!MODES.includes(mode)) throw new RangeError(`${who}: unknown mode "${mode}" (use ${MODES.join(', ')})`);
  const padding = opts.padding ?? 0;
  const margin = opts.margin ?? 0;
  if (!Number.isInteger(padding) || padding < 0) throw new RangeError(`${who}: padding must be a non-negative integer`);
  if (!Number.isInteger(margin) || margin < 0) throw new RangeError(`${who}: margin must be a non-negative integer`);
  if (opts.columns != null && !isCount(opts.columns)) throw new RangeError(`${who}: columns must be a positive integer`);
  const perClip = Boolean(opts.perClip);
  const powerOfTwo = Boolean(opts.powerOfTwo);
  const { frameWidth, frameHeight, directions, clips } = info;
  const dirCount = directions.length;
  let digits = 2;
  for (const clip of clips) digits = Math.max(digits, String(clip.frameCount - 1).length);

  const groups = perClip ? clips.map((clip) => [clip]) : [clips];
  const sheets = groups.map((group, sheetIndex) => {
    let total = 0;
    for (const clip of group) total += clip.frameCount * dirCount;
    let columns;
    let rows;
    if (mode === 'directions-rows') {
      columns = 0;
      for (const clip of group) columns += clip.frameCount;
      rows = dirCount;
    } else if (mode === 'strip') {
      columns = total;
      rows = 1;
    } else {
      columns = opts.columns ?? Math.ceil(Math.sqrt((total * frameHeight) / frameWidth));
      columns = Math.min(total, Math.max(1, columns));
      rows = Math.ceil(total / columns);
    }
    let width = margin * 2 + columns * frameWidth + (columns - 1) * padding;
    let height = margin * 2 + rows * frameHeight + (rows - 1) * padding;
    if (powerOfTwo) {
      width = nextPowerOfTwo(width);
      height = nextPowerOfTwo(height);
    }
    if (width > MAX_SHEET_SIDE || height > MAX_SHEET_SIDE) {
      fail(who, `the sheet would be ${width}x${height} pixels; the limit is ${MAX_SHEET_SIDE} per side. ` +
        'Use perClip, the grid mode, fewer frames or a smaller frame size');
    }
    const cells = [];
    let sequence = 0;
    let clipColumn = 0;
    for (const clip of group) {
      for (let d = 0; d < dirCount; d++) {
        for (let f = 0; f < clip.frameCount; f++, sequence++) {
          const column = mode === 'directions-rows' ? clipColumn + f : sequence % columns;
          const row = mode === 'directions-rows' ? d : Math.floor(sequence / columns);
          cells.push({
            name: `${clip.label}_${directions[d].name}_${String(f).padStart(digits, '0')}`,
            clip: clip.name,
            clipIndex: clip.index,
            direction: d,
            frame: f,
            sheet: sheetIndex,
            column,
            row,
            x: margin + column * (frameWidth + padding),
            y: margin + row * (frameHeight + padding),
            w: frameWidth,
            h: frameHeight,
          });
        }
      }
      clipColumn += clip.frameCount;
    }
    return {
      index: sheetIndex,
      name: perClip ? `${info.name}_${group[0].label}` : info.name,
      clipIndex: perClip ? group[0].index : null,
      width,
      height,
      columns,
      rows,
      cells,
    };
  });

  return { mode, perClip, padding, margin, powerOfTwo, frameWidth, frameHeight, sheets };
}

function checkLayout(layout, who) {
  if (!layout || !Array.isArray(layout.sheets)) throw new TypeError(`${who}: expected a layout from layoutSheet`);
}

/**
 * Draw frames into their sheets.
 *
 * @param {Array<object>} frames  rendered frames; each must have a cell in the layout
 * @param {object} layout  from layoutSheet
 * @param {'rgba'|'normal'|'depth'} [channel]  which frame buffer to draw (default 'rgba')
 * @returns {Array<{ name: string, width: number, height: number, rgba: Uint8ClampedArray }>}
 *   one image per layout sheet, in layout order; empty cells stay transparent
 */
export function composeSheet(frames, layout, channel = 'rgba') {
  const who = 'composeSheet';
  if (!Array.isArray(frames)) throw new TypeError(`${who}: frames must be an array`);
  checkLayout(layout, who);
  if (channel !== 'rgba' && channel !== 'normal' && channel !== 'depth') {
    throw new RangeError(`${who}: unknown channel "${channel}" (use rgba, normal or depth)`);
  }
  const { frameWidth, frameHeight } = layout;
  const images = layout.sheets.map((sheet) => ({
    name: sheet.name,
    width: sheet.width,
    height: sheet.height,
    rgba: new Uint8ClampedArray(sheet.width * sheet.height * 4),
  }));
  const cellOf = new Map();
  for (const sheet of layout.sheets) {
    for (const cell of sheet.cells) cellOf.set(`${cell.clipIndex}/${cell.direction}/${cell.frame}`, cell);
  }
  const drawn = new Set();
  for (const frame of frames) {
    const id = `${frame.clipIndex ?? 0}/${frame.direction ?? 0}/${frame.frame ?? 0}`;
    const cell = cellOf.get(id);
    if (!cell) fail(who, `frame (clip ${frame.clipIndex ?? 0}, direction ${frame.direction ?? 0}, frame ${frame.frame ?? 0}) has no cell in the layout`);
    if (drawn.has(id)) fail(who, `two frames claim the cell ${cell.name}`);
    drawn.add(id);
    if (frame.width !== frameWidth || frame.height !== frameHeight) {
      fail(who, `frame ${cell.name} is ${frame.width}x${frame.height} but the layout cells are ${frameWidth}x${frameHeight}`);
    }
    const src = frame[channel];
    if (!src || src.length !== frameWidth * frameHeight * 4) {
      fail(who, `frame ${cell.name} has no ${channel} buffer of ${frameWidth * frameHeight * 4} bytes`);
    }
    const image = images[cell.sheet];
    const rowLength = frameWidth * 4;
    for (let y = 0; y < frameHeight; y++) {
      const from = y * rowLength;
      const to = ((cell.y + y) * image.width + cell.x) * 4;
      if (typeof src.subarray === 'function') image.rgba.set(src.subarray(from, from + rowLength), to);
      else for (let i = 0; i < rowLength; i++) image.rgba[to + i] = src[from + i];
    }
  }
  return images;
}

/**
 * The smallest rectangle that holds every visible pixel of every frame, so all
 * frames can be cropped by the same amount and stay registered.
 *
 * @param {Array<{ width: number, height: number, rgba: ArrayLike<number> }>} frames  all the same size
 * @param {{ alphaThreshold?: number }} [opts]  pixels with alpha below it count as empty (default 1)
 * @returns {{ x: number, y: number, width: number, height: number, sourceWidth: number, sourceHeight: number } | null}
 *   null when there are no frames or no visible pixel at all
 */
export function trimBounds(frames, opts = {}) {
  const who = 'trimBounds';
  if (!Array.isArray(frames)) throw new TypeError(`${who}: frames must be an array`);
  if (frames.length === 0) return null;
  const threshold = opts.alphaThreshold ?? 1;
  const { width, height } = frames[0];
  if (!isCount(width) || !isCount(height)) fail(who, 'frames need a positive width and height');
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (const frame of frames) {
    if (frame.width !== width || frame.height !== height) fail(who, 'all frames must have the same size');
    const rgba = frame.rgba;
    if (!rgba || rgba.length !== width * height * 4) fail(who, `a frame does not have ${width * height * 4} bytes of RGBA`);
    for (let y = 0; y < height; y++) {
      const row = y * width * 4 + 3;
      // Inside the box found so far only the columns outside it can change it.
      const inside = y >= minY && y <= maxY;
      for (let x = 0; x < width; x++) {
        if (inside && x >= minX && x <= maxX) {
          x = maxX;
          continue;
        }
        if (rgba[row + x * 4] < threshold) continue;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  return { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1, sourceWidth: width, sourceHeight: height };
}

/**
 * Crop every frame to `bounds` (from trimBounds). Returns new frame objects with new
 * rgba / normal / depth buffers; everything else is copied over.
 *
 * @param {Array<object>} frames
 * @param {{ x: number, y: number, width: number, height: number }} bounds
 * @returns {Array<object>}
 */
export function cropFrames(frames, bounds) {
  const who = 'cropFrames';
  if (!Array.isArray(frames)) throw new TypeError(`${who}: frames must be an array`);
  if (!bounds || ![bounds.x, bounds.y].every((v) => Number.isInteger(v) && v >= 0) || !isCount(bounds.width) || !isCount(bounds.height)) {
    throw new RangeError(`${who}: bounds must be { x, y, width, height } in whole pixels`);
  }
  return frames.map((frame) => {
    if (bounds.x + bounds.width > frame.width || bounds.y + bounds.height > frame.height) {
      fail(who, `the bounds do not fit in a ${frame.width}x${frame.height} frame`);
    }
    const out = { ...frame, width: bounds.width, height: bounds.height };
    for (const channel of ['rgba', 'normal', 'depth']) {
      const src = frame[channel];
      if (!src) continue;
      const dst = new Uint8ClampedArray(bounds.width * bounds.height * 4);
      for (let y = 0; y < bounds.height; y++) {
        const from = ((bounds.y + y) * frame.width + bounds.x) * 4;
        for (let i = 0; i < bounds.width * 4; i++) dst[y * bounds.width * 4 + i] = src[from + i];
      }
      out[channel] = dst;
    }
    return out;
  });
}

function resolve(job, who) {
  const info = normalizeJob(job, who);
  const layout = job.layout ?? layoutSheet(job, job.sheet ?? {});
  checkLayout(layout, who);
  if (layout.frameWidth !== info.frameWidth || layout.frameHeight !== info.frameHeight) {
    fail(who, 'job.layout was made for a different frame size');
  }
  let trim = null;
  if (job.trim) {
    const t = job.trim;
    if (![t.x, t.y, t.width, t.height, t.sourceWidth, t.sourceHeight].every(Number.isInteger)) {
      fail(who, 'job.trim must be { x, y, width, height, sourceWidth, sourceHeight }');
    }
    trim = { x: t.x, y: t.y, width: t.width, height: t.height, sourceWidth: t.sourceWidth, sourceHeight: t.sourceHeight };
  }
  const images = layout.sheets.map((sheet, i) => job.images?.[i] ?? `${sheet.name}.png`);
  return { info, layout, trim, images, version: String(job.version ?? DEFAULT_VERSION) };
}

function paletteHex(palette) {
  if (palette == null) return null;
  if (Array.isArray(palette) && palette.every((c) => typeof c === 'string')) return paletteToHexList(paletteFromHexList(palette));
  return paletteToHexList(palette);
}

function durationMs(fps) {
  return Math.max(1, Math.round(1000 / fps));
}

/**
 * Spritelathe's own metadata: everything an importer needs to slice and play the
 * sheets. Returns a plain object (JSON.stringify it to write a file); key order is
 * fixed.
 *
 * `frames` lists every cell in clip, direction, frame order; each clip carries one
 * range per direction with `from` / `to` as inclusive indices into `frames`.
 *
 * @param {object} job  see the top of this file
 * @returns {object}
 */
export function toNativeJson(job) {
  const { info, layout, trim, images, version } = resolve(job, 'toNativeJson');
  const frames = [];
  const firstIndex = new Map();
  const sheetOfClip = new Map();
  for (const sheet of layout.sheets) {
    for (const cell of sheet.cells) {
      if (cell.frame === 0) firstIndex.set(`${cell.clipIndex}/${cell.direction}`, frames.length);
      if (!sheetOfClip.has(cell.clipIndex)) sheetOfClip.set(cell.clipIndex, { sheet: sheet.index, column: cell.column });
      frames.push({
        name: cell.name,
        clip: cell.clip,
        direction: info.directions[cell.direction].name,
        frame: cell.frame,
        sheet: cell.sheet,
        x: cell.x,
        y: cell.y,
        w: cell.w,
        h: cell.h,
      });
    }
  }
  return {
    tool: TOOL,
    version,
    format: 'spritelathe-sheet',
    formatVersion: 1,
    name: info.name,
    frame: { width: info.frameWidth, height: info.frameHeight },
    trim: trim && { x: trim.x, y: trim.y, sourceWidth: trim.sourceWidth, sourceHeight: trim.sourceHeight },
    layout: {
      mode: layout.mode,
      perClip: layout.perClip,
      padding: layout.padding,
      margin: layout.margin,
      powerOfTwo: layout.powerOfTwo,
    },
    directions: info.directions.map((d) => ({ index: d.index, name: d.name, yaw: d.yaw })),
    clips: info.clips.map((clip) => ({
      index: clip.index,
      name: clip.name,
      label: clip.label,
      frameCount: clip.frameCount,
      fps: clip.fps,
      loop: clip.loop,
      frameDurationMs: durationMs(clip.fps),
      sheet: sheetOfClip.get(clip.index).sheet,
      ranges: info.directions.map((d) => {
        const from = firstIndex.get(`${clip.index}/${d.index}`);
        return { direction: d.name, name: `${clip.label}_${d.name}`, from, to: from + clip.frameCount - 1 };
      }),
    })),
    sheets: layout.sheets.map((sheet, i) => ({
      index: sheet.index,
      name: sheet.name,
      image: images[i],
      width: sheet.width,
      height: sheet.height,
      columns: sheet.columns,
      rows: sheet.rows,
    })),
    frames,
    palette: paletteHex(job.palette),
  };
}

/**
 * Metadata in the shape of Aseprite's JSON export ("Hash" or "Array"), which
 * Phaser 3, PixiJS and many other importers read. One document describes one sheet.
 *
 * Frames are in clip, direction, frame order and `meta.frameTags` has one tag per
 * clip and direction ("walk_SW") whose `from` / `to` index that order. The extra
 * top-level `animations` map (tag name -> frame names) is what PixiJS's Spritesheet
 * turns into ready-made animations; other loaders ignore it.
 *
 * @param {object} job  see the top of this file
 * @param {'hash'|'array'} [format]  default 'hash'
 * @param {number} [sheetIndex]  which sheet of the layout (default 0)
 * @returns {object}  plain object; JSON.stringify it to write a file
 */
export function toAsepriteJson(job, format = 'hash', sheetIndex = 0) {
  const who = 'toAsepriteJson';
  if (format !== 'hash' && format !== 'array') throw new RangeError(`${who}: unknown format "${format}" (use hash or array)`);
  const { info, layout, trim, images, version } = resolve(job, who);
  const sheet = layout.sheets[sheetIndex];
  if (!sheet) throw new RangeError(`${who}: the layout has no sheet ${sheetIndex}`);

  const list = [];
  const frameTags = [];
  const animations = {};
  for (const cell of sheet.cells) {
    const clip = info.clips[cell.clipIndex];
    const tagName = `${clip.label}_${info.directions[cell.direction].name}`;
    if (cell.frame === 0) {
      frameTags.push({ name: tagName, from: list.length, to: list.length + clip.frameCount - 1, direction: 'forward' });
      animations[tagName] = [];
    }
    animations[tagName].push(cell.name);
    list.push({
      filename: cell.name,
      frame: { x: cell.x, y: cell.y, w: cell.w, h: cell.h },
      rotated: false,
      trimmed: trim !== null,
      spriteSourceSize: { x: trim ? trim.x : 0, y: trim ? trim.y : 0, w: cell.w, h: cell.h },
      sourceSize: { w: trim ? trim.sourceWidth : cell.w, h: trim ? trim.sourceHeight : cell.h },
      duration: durationMs(clip.fps),
    });
  }

  let frames;
  if (format === 'array') {
    frames = list;
  } else {
    frames = {};
    for (const entry of list) {
      const { filename, ...rest } = entry;
      frames[filename] = rest;
    }
  }
  return {
    frames,
    animations,
    meta: {
      app: TOOL,
      version,
      image: images[sheetIndex],
      format: 'RGBA8888',
      size: { w: sheet.width, h: sheet.height },
      scale: '1',
      frameTags,
      layers: [{ name: 'Sprite', opacity: 255, blendMode: 'normal' }],
      slices: [],
    },
  };
}
