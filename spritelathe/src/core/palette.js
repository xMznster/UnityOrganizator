// Colour utilities, palette quantiser, palette mapper with ordered dithering and
// palette file formats. Pure and deterministic: everything that decides a pixel is
// built from + - * / and sqrt, which IEEE 754 rounds identically on every engine.

const MAX_PALETTE = 256;

// ---------------------------------------------------------------------------
// hex <-> rgb
// ---------------------------------------------------------------------------

/**
 * '#rgb', '#rrggbb', '#rrggbbaa' (alpha ignored), with or without '#' or '0x'.
 * @param {string} hex
 * @returns {[number, number, number]} r, g, b in 0..255
 */
export function hexToRgb(hex) {
  if (typeof hex !== 'string') throw new TypeError('hexToRgb: expected a string');
  const m = /^\s*(?:#|0x)?([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})\s*$/i.exec(hex);
  if (!m) throw new Error(`hexToRgb: "${hex}" is not a hex colour`);
  let digits = m[1];
  if (digits.length === 3) digits = digits[0] + digits[0] + digits[1] + digits[1] + digits[2] + digits[2];
  const value = parseInt(digits.slice(0, 6), 16);
  return [value >> 16, (value >> 8) & 255, value & 255];
}

/**
 * @returns {string} '#rrggbb', lower case. Channels are rounded and clamped to 0..255.
 */
export function rgbToHex(r, g, b) {
  const key = (clampByte(r) << 16) | (clampByte(g) << 8) | clampByte(b);
  return '#' + key.toString(16).padStart(6, '0');
}

function clampByte(v) {
  const n = Math.round(Number(v));
  if (!(n > 0)) return 0;
  return n > 255 ? 255 : n;
}

/** ['#rrggbb', ...] -> Uint8Array of rgb triplets. */
export function paletteFromHexList(list) {
  const out = new Uint8Array(list.length * 3);
  for (let i = 0; i < list.length; i++) out.set(hexToRgb(list[i]), i * 3);
  return out;
}

/** Uint8Array of rgb triplets -> ['#rrggbb', ...]. */
export function paletteToHexList(palette) {
  const count = paletteSize(palette, 'paletteToHexList');
  const out = new Array(count);
  for (let i = 0; i < count; i++) out[i] = rgbToHex(palette[i * 3], palette[i * 3 + 1], palette[i * 3 + 2]);
  return out;
}

function paletteSize(palette, who) {
  if (!palette || typeof palette.length !== 'number' || palette.length % 3 !== 0) {
    throw new TypeError(`${who}: palette must be an array of rgb triplets`);
  }
  return palette.length / 3;
}

// ---------------------------------------------------------------------------
// sRGB <-> OKLab
// ---------------------------------------------------------------------------

// Math.pow may differ in the last bit between JS engines. Snapping the table to a
// 2^-20 grid absorbs that, so every engine works from the same 256 numbers.
const LINEAR_GRID = 1048576;

function decodeSrgb(u) {
  const lin = u <= 0.04045 ? u / 12.92 : Math.pow((u + 0.055) / 1.055, 2.4);
  return Math.round(lin * LINEAR_GRID) / LINEAR_GRID;
}

const SRGB_TO_LINEAR = new Float64Array(256);
// LINEAR_EDGE[i] is the linear value halfway between sRGB bytes i and i + 1, so
// encoding to sRGB is a table search instead of another Math.pow.
const LINEAR_EDGE = new Float64Array(255);
for (let i = 0; i < 256; i++) SRGB_TO_LINEAR[i] = decodeSrgb(i / 255);
for (let i = 0; i < 255; i++) LINEAR_EDGE[i] = decodeSrgb((i + 0.5) / 255);

function encodeSrgb(lin) {
  let lo = 0;
  let hi = 255;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (lin >= LINEAR_EDGE[mid]) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Cube root from exact operations only (Math.cbrt is not specified to the bit).
// Range reduction by powers of 8 is exact; Newton then converges to full precision.
function cbrt(x) {
  if (!(x > 0)) return 0;
  let scale = 1;
  while (x < 0.125) { x *= 8; scale *= 0.5; }
  while (x >= 1) { x *= 0.125; scale *= 2; }
  let y = 0.4285714285714286 + 0.5714285714285714 * x;
  for (let i = 0; i < 6; i++) y = (2 * y + x / (y * y)) / 3;
  return y * scale;
}

function linearToOklab(r, g, b, out, at) {
  const l = cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  out[at] = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  out[at + 1] = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  out[at + 2] = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
}

/**
 * sRGB bytes -> OKLab (Björn Ottosson, 2020).
 * @returns {[number, number, number]} L in 0..1, a and b roughly -0.4..0.4
 */
export function srgbToOklab(r, g, b) {
  const out = [0, 0, 0];
  linearToOklab(SRGB_TO_LINEAR[clampByte(r)], SRGB_TO_LINEAR[clampByte(g)], SRGB_TO_LINEAR[clampByte(b)], out, 0);
  return out;
}

/**
 * OKLab -> sRGB bytes. Out-of-gamut colours are clipped per channel.
 * @returns {[number, number, number]} r, g, b in 0..255
 */
export function oklabToSrgb(L, a, b) {
  const l = L + 0.3963377774 * a + 0.2158037573 * b;
  const m = L - 0.1055613458 * a - 0.0638541728 * b;
  const s = L - 0.0894841775 * a - 1.291485548 * b;
  const l3 = l * l * l;
  const m3 = m * m * m;
  const s3 = s * s * s;
  return [
    encodeSrgb(4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3),
    encodeSrgb(-1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3),
    encodeSrgb(-0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3),
  ];
}

// Plain OKLab stretches near-black: sRGB 0 and 10 end up as far apart as 128 and
// 167. Distances therefore use Ottosson's Lr lightness estimate (the "toe" from
// his Okhsl work), which tracks CIELAB L* and keeps dark outlines from eating the
// palette or from being matched to the wrong dark colour.
const TOE_K1 = 0.206;
const TOE_K2 = 0.03;
const TOE_K3 = (1 + TOE_K1) / (1 + TOE_K2);

function toe(L) {
  const t = TOE_K3 * L - TOE_K1;
  return 0.5 * (t + Math.sqrt(t * t + 4 * TOE_K2 * TOE_K3 * L));
}

function toeInverse(Lr) {
  return (Lr * Lr + TOE_K1 * Lr) / (TOE_K3 * (Lr + TOE_K2));
}

// The working space of the quantiser and the mapper: (Lr, a, b).
function keyToWork(key, out, at) {
  linearToOklab(SRGB_TO_LINEAR[key >> 16], SRGB_TO_LINEAR[(key >> 8) & 255], SRGB_TO_LINEAR[key & 255], out, at);
  out[at] = toe(out[at]);
}

function workToKey(Lr, a, b) {
  const rgb = oklabToSrgb(toeInverse(Lr > 0 ? Lr : 0), a, b);
  return (rgb[0] << 16) | (rgb[1] << 8) | rgb[2];
}

function paletteToWork(palette, count) {
  const work = new Float64Array(count * 3);
  for (let i = 0; i < count; i++) {
    keyToWork((palette[i * 3] << 16) | (palette[i * 3 + 1] << 8) | palette[i * 3 + 2], work, i * 3);
  }
  return work;
}

// ---------------------------------------------------------------------------
// Colour table: open addressing over typed arrays. Per-pixel work goes through
// this, and it is several times faster than a Map of numbers.
// ---------------------------------------------------------------------------

class ColorTable {
  constructor(Values, bits) {
    this.Values = Values;
    this.allocate(bits);
  }

  allocate(bits) {
    this.bits = bits;
    this.mask = (1 << bits) - 1;
    this.keys = new Int32Array(1 << bits).fill(-1);
    this.values = new this.Values(1 << bits);
    this.size = 0;
  }

  /** Slot holding `key`, or the empty slot where it belongs. */
  slot(key) {
    const keys = this.keys;
    let s = Math.imul(key, 0x9e3779b1) >>> (32 - this.bits);
    while (keys[s] !== -1 && keys[s] !== key) s = (s + 1) & this.mask;
    return s;
  }

  set(key, value) {
    let s = this.slot(key);
    if (this.keys[s] === -1) {
      if ((this.size + 1) * 2 > this.keys.length) {
        this.grow();
        s = this.slot(key);
      }
      this.keys[s] = key;
      this.size++;
    }
    this.values[s] = value;
  }

  add(key, amount) {
    const s = this.slot(key);
    if (this.keys[s] === -1) this.set(key, amount);
    else this.values[s] += amount;
  }

  grow() {
    const keys = this.keys;
    const values = this.values;
    this.allocate(this.bits + 1);
    for (let i = 0; i < keys.length; i++) {
      if (keys[i] === -1) continue;
      const s = this.slot(keys[i]);
      this.keys[s] = keys[i];
      this.values[s] = values[i];
      this.size++;
    }
  }
}

function frameRgba(frame, who) {
  const rgba = frame && frame.rgba ? frame.rgba : frame;
  if (!rgba || typeof rgba.length !== 'number' || rgba.length % 4 !== 0) {
    throw new TypeError(`${who}: expected RGBA pixel data`);
  }
  return rgba;
}

/** Opaque colours of all frames with their pixel counts, sorted by colour key. */
function countColors(frames, alphaThreshold) {
  const table = new ColorTable(Float64Array, 12);
  for (const frame of frames) {
    const rgba = frameRgba(frame, 'buildPalette');
    let runKey = -1;
    let run = 0;
    for (let i = 0; i < rgba.length; i += 4) {
      if (rgba[i + 3] < alphaThreshold) continue;
      const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
      if (key === runKey) {
        run++;
        continue;
      }
      if (run > 0) table.add(runKey, run);
      runKey = key;
      run = 1;
    }
    if (run > 0) table.add(runKey, run);
  }
  // Sorting makes the palette depend on which colours exist and how often, not on
  // the order the frames were rendered in.
  const order = [];
  for (let s = 0; s < table.keys.length; s++) if (table.keys[s] !== -1) order.push(s);
  order.sort((x, y) => table.keys[x] - table.keys[y]);
  const keys = new Int32Array(order.length);
  const counts = new Float64Array(order.length);
  for (let i = 0; i < order.length; i++) {
    keys[i] = table.keys[order[i]];
    counts[i] = table.values[order[i]];
  }
  return { keys, counts };
}

// ---------------------------------------------------------------------------
// Quantiser
// ---------------------------------------------------------------------------

// Above this many distinct colours the quantiser clusters 5-bit RGB cells instead
// of single colours, which bounds k-means cost for textured models.
const MAX_POINTS = 4096;
const LLOYD_ROUNDS = 24;

/**
 * Cluster input: one point per colour (or per 5-bit cell), with its position in the
 * working space, pixel weight and the single most common colour it stands for.
 */
function makePoints(keys, counts) {
  const n = keys.length;
  if (n <= MAX_POINTS) {
    const pos = new Float64Array(n * 3);
    for (let i = 0; i < n; i++) keyToWork(keys[i], pos, i * 3);
    return { n, pos, weight: counts, topKey: keys, topCount: counts };
  }
  const cells = 32768;
  const sum = new Float64Array(cells * 3);
  const cellWeight = new Float64Array(cells);
  const cellTopKey = new Int32Array(cells);
  const cellTopCount = new Float64Array(cells);
  const work = new Float64Array(3);
  for (let i = 0; i < n; i++) {
    const key = keys[i];
    const cell = ((key >> 19) << 10) | (((key >> 11) & 31) << 5) | ((key >> 3) & 31);
    keyToWork(key, work, 0);
    const w = counts[i];
    sum[cell * 3] += work[0] * w;
    sum[cell * 3 + 1] += work[1] * w;
    sum[cell * 3 + 2] += work[2] * w;
    cellWeight[cell] += w;
    if (w > cellTopCount[cell]) {
      cellTopCount[cell] = w;
      cellTopKey[cell] = key;
    }
  }
  let used = 0;
  for (let c = 0; c < cells; c++) if (cellWeight[c] > 0) used++;
  const pos = new Float64Array(used * 3);
  const weight = new Float64Array(used);
  const topKey = new Int32Array(used);
  const topCount = new Float64Array(used);
  let p = 0;
  for (let c = 0; c < cells; c++) {
    const w = cellWeight[c];
    if (w === 0) continue;
    pos[p * 3] = sum[c * 3] / w;
    pos[p * 3 + 1] = sum[c * 3 + 1] / w;
    pos[p * 3 + 2] = sum[c * 3 + 2] / w;
    weight[p] = w;
    topKey[p] = cellTopKey[c];
    topCount[p] = cellTopCount[c];
    p++;
  }
  return { n: used, pos, weight, topKey, topCount };
}

/**
 * Pick `k` starting centres. The next centre is always the point with the largest
 * weight^0.75 x squared distance to the centres chosen so far. The sub-linear weight
 * is what keeps a 30-pixel red eye alive next to 100 000 grey pixels: it is far from
 * everything else, so it is picked long before grey gets a ninth shade. Anti-aliasing
 * blends lie between the colours they blend and have tiny counts, so they come last.
 */
function seedCentres(points, k, fixed) {
  const { n, pos, weight } = points;
  const centres = new Float64Array(k * 3);
  const saliency = new Float64Array(n);
  for (let i = 0; i < n; i++) saliency[i] = Math.sqrt(weight[i] * Math.sqrt(weight[i]));
  const nearest = new Float64Array(n).fill(Infinity);
  const place = (c, x, y, z) => {
    centres[c * 3] = x;
    centres[c * 3 + 1] = y;
    centres[c * 3 + 2] = z;
    for (let i = 0; i < n; i++) {
      const dx = pos[i * 3] - x;
      const dy = pos[i * 3 + 1] - y;
      const dz = pos[i * 3 + 2] - z;
      const d = dx * dx + dy * dy + dz * dz;
      if (d < nearest[i]) nearest[i] = d;
    }
  };
  const fixedCount = fixed.length / 3;
  for (let c = 0; c < fixedCount; c++) place(c, fixed[c * 3], fixed[c * 3 + 1], fixed[c * 3 + 2]);
  for (let c = fixedCount; c < k; c++) {
    let best = -1;
    let bestScore = -1;
    for (let i = 0; i < n; i++) {
      const score = c === 0 ? weight[i] : saliency[i] * nearest[i];
      if (score > bestScore) {
        bestScore = score;
        best = i;
      }
    }
    place(c, pos[best * 3], pos[best * 3 + 1], pos[best * 3 + 2]);
  }
  return centres;
}

function assignPoints(points, centres, k, owner) {
  const { n, pos } = points;
  let changed = false;
  for (let i = 0; i < n; i++) {
    const x = pos[i * 3];
    const y = pos[i * 3 + 1];
    const z = pos[i * 3 + 2];
    let best = 0;
    let bestD = Infinity;
    for (let c = 0; c < k; c++) {
      const dx = x - centres[c * 3];
      const dy = y - centres[c * 3 + 1];
      const dz = z - centres[c * 3 + 2];
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    if (owner[i] !== best) {
      owner[i] = best;
      changed = true;
    }
  }
  return changed;
}

/**
 * k-means in the working space. Seeding decides which colours get a palette slot;
 * the Lloyd rounds only settle each centre on the area-weighted mean of its cluster.
 * Centres below `fixedCount` are reserved colours and never move.
 */
function cluster(points, k, fixed) {
  const { n, pos, weight, topKey, topCount } = points;
  const fixedCount = fixed.length / 3;
  const centres = seedCentres(points, k, fixed);
  const owner = new Int32Array(n).fill(-1);
  const sum = new Float64Array(k * 3);
  const mass = new Float64Array(k);
  for (let round = 0; round < LLOYD_ROUNDS; round++) {
    if (!assignPoints(points, centres, k, owner)) break;
    sum.fill(0);
    mass.fill(0);
    for (let i = 0; i < n; i++) {
      const c = owner[i];
      const w = weight[i];
      sum[c * 3] += pos[i * 3] * w;
      sum[c * 3 + 1] += pos[i * 3 + 1] * w;
      sum[c * 3 + 2] += pos[i * 3 + 2] * w;
      mass[c] += w;
    }
    for (let c = fixedCount; c < k; c++) {
      if (mass[c] === 0) continue;
      centres[c * 3] = sum[c * 3] / mass[c];
      centres[c * 3 + 1] = sum[c * 3 + 1] / mass[c];
      centres[c * 3 + 2] = sum[c * 3 + 2] / mass[c];
    }
  }
  assignPoints(points, centres, k, owner);

  mass.fill(0);
  const leadKey = new Int32Array(k).fill(-1);
  const leadCount = new Float64Array(k);
  for (let i = 0; i < n; i++) {
    const c = owner[i];
    mass[c] += weight[i];
    if (topCount[i] > leadCount[c]) {
      leadCount[c] = topCount[i];
      leadKey[c] = topKey[i];
    }
  }
  const out = [];
  for (let c = fixedCount; c < k; c++) {
    if (mass[c] === 0) continue;
    // A flat cel-shaded band should come out as exactly the colour that was
    // rendered, not that colour nudged by its anti-aliased fringe.
    if (leadCount[c] * 2 >= mass[c]) out.push(leadKey[c]);
    else out.push(workToKey(centres[c * 3], centres[c * 3 + 1], centres[c * 3 + 2]));
  }
  return out;
}

function reservedKeys(reserve) {
  if (reserve == null) return [];
  const list = typeof reserve === 'string' ? [reserve] : reserve;
  const triplets = list.length > 0 && typeof list[0] === 'string' ? paletteFromHexList(Array.from(list)) : list;
  const count = paletteSize(triplets, 'buildPalette (opts.reserve)');
  const keys = [];
  for (let i = 0; i < count; i++) {
    const key = (triplets[i * 3] << 16) | (triplets[i * 3 + 1] << 8) | triplets[i * 3 + 2];
    if (!keys.includes(key)) keys.push(key);
  }
  return keys;
}

/** Dark to light, so exported palettes read as ramps and the order is stable. */
function keysToPalette(keys) {
  const unique = Array.from(new Set(keys));
  const work = new Float64Array(3);
  const light = new Map();
  for (const key of unique) {
    keyToWork(key, work, 0);
    light.set(key, work[0]);
  }
  unique.sort((x, y) => light.get(x) - light.get(y) || x - y);
  const out = new Uint8Array(unique.length * 3);
  for (let i = 0; i < unique.length; i++) {
    out[i * 3] = unique[i] >> 16;
    out[i * 3 + 1] = (unique[i] >> 8) & 255;
    out[i * 3 + 2] = unique[i] & 255;
  }
  return out;
}

/**
 * Build one palette for all frames together.
 *
 * @param {Array<{rgba: ArrayLike<number>} | ArrayLike<number>>} frames  frames (or bare RGBA buffers)
 * @param {number} maxColors  1..256
 * @param {{ alphaThreshold?: number, reserve?: Uint8Array | string[] | string }} [opts]
 *   alphaThreshold: pixels with alpha below it are ignored (default 128).
 *   reserve: colours that must be in the palette verbatim (they count toward maxColors).
 * @returns {Uint8Array} rgb triplets sorted dark to light; fewer than maxColors when the
 *   frames hold fewer colours, and empty when there is no opaque pixel and nothing reserved.
 */
export function buildPalette(frames, maxColors, opts = {}) {
  if (!Array.isArray(frames)) throw new TypeError('buildPalette: frames must be an array');
  if (!Number.isInteger(maxColors) || maxColors < 1 || maxColors > MAX_PALETTE) {
    throw new RangeError(`buildPalette: maxColors must be an integer from 1 to ${MAX_PALETTE}`);
  }
  const alphaThreshold = opts.alphaThreshold ?? 128;
  const reserved = reservedKeys(opts.reserve);
  if (reserved.length > maxColors) {
    throw new RangeError(`buildPalette: ${reserved.length} reserved colours do not fit in ${maxColors}`);
  }
  const { keys, counts } = countColors(frames, alphaThreshold);

  let free = 0;
  for (let i = 0; i < keys.length; i++) if (!reserved.includes(keys[i])) free++;
  if (reserved.length + free <= maxColors) {
    return keysToPalette(reserved.concat(Array.from(keys)));
  }
  if (reserved.length === maxColors) return keysToPalette(reserved);

  const points = makePoints(keys, counts);
  const fixed = new Float64Array(reserved.length * 3);
  for (let i = 0; i < reserved.length; i++) keyToWork(reserved[i], fixed, i * 3);
  const k = Math.min(maxColors, reserved.length + points.n);
  return keysToPalette(reserved.concat(cluster(points, k, fixed)));
}

// ---------------------------------------------------------------------------
// Mapper
// ---------------------------------------------------------------------------

// How strongly a candidate pair is penalised for being far apart when choosing the
// second colour of a dither mix: a mix of two near colours that misses the target
// slightly reads better than a harsh mix of distant colours that hits it exactly.
const MIX_CONTRAST_PENALTY = 0.25;
const Q_STEPS = 16383;
const CACHE_LIMIT = 1 << 18;

/**
 * Per palette: nearest colour and best dither partner for any sRGB colour, cached.
 * A cache entry packs: nearest index (bits 0-7), partner index (bits 8-15), how far
 * the colour lies toward the partner as 0..Q_STEPS for 0..0.5 (bits 16-29), and
 * whether the partner is the lighter of the two (bit 30).
 */
function createMapper(palette) {
  const count = paletteSize(palette, 'applyPalette');
  if (count === 0) throw new Error('applyPalette: the palette is empty');
  if (count > MAX_PALETTE) throw new RangeError(`applyPalette: the palette has ${count} colours; the limit is ${MAX_PALETTE}`);
  const bytes = Uint8Array.from(palette);
  const work = paletteToWork(bytes, count);
  const point = new Float64Array(3);
  let cache = new ColorTable(Int32Array, 10);

  const resolve = (key) => {
    keyToWork(key, point, 0);
    const x = point[0];
    const y = point[1];
    const z = point[2];
    let first = 0;
    let firstD = Infinity;
    for (let c = 0; c < count; c++) {
      const dx = x - work[c * 3];
      const dy = y - work[c * 3 + 1];
      const dz = z - work[c * 3 + 2];
      const d = dx * dx + dy * dy + dz * dz;
      if (d < firstD) {
        firstD = d;
        first = c;
      }
    }
    const fx = work[first * 3];
    const fy = work[first * 3 + 1];
    const fz = work[first * 3 + 2];
    let second = first;
    let secondT = 0;
    let secondCost = Infinity;
    for (let c = 0; c < count; c++) {
      const vx = work[c * 3] - fx;
      const vy = work[c * 3 + 1] - fy;
      const vz = work[c * 3 + 2] - fz;
      const span = vx * vx + vy * vy + vz * vz;
      if (span === 0) continue;
      const t = ((x - fx) * vx + (y - fy) * vy + (z - fz) * vz) / span;
      if (t <= 0) continue;
      const miss = firstD - t * t * span;
      const cost = (miss > 0 ? miss : 0) + MIX_CONTRAST_PENALTY * t * (1 - t) * span;
      if (cost < secondCost) {
        secondCost = cost;
        second = c;
        secondT = t;
      }
    }
    const q = Math.round((secondT > 0.5 ? 0.5 : secondT) * 2 * Q_STEPS);
    const lighter = work[second * 3] > fx || (work[second * 3] === fx && second > first) ? 1 : 0;
    return first | (second << 8) | (q << 16) | (lighter << 30);
  };

  return {
    bytes,
    count,
    lookup(key) {
      const s = cache.slot(key);
      if (cache.keys[s] === key) return cache.values[s];
      const packed = resolve(key);
      // Bounded so a long session of truecolour frames cannot grow it forever.
      if (cache.size >= CACHE_LIMIT) cache = new ColorTable(Int32Array, 10);
      cache.set(key, packed);
      return packed;
    },
  };
}

// The pipeline maps hundreds of frames with one palette; keeping the last mapper
// lets all of them share one lookup cache. It is compared by content, so a palette
// edited in place is never served stale results.
let lastMapper = null;

function mapperFor(palette) {
  if (lastMapper && lastMapper.bytes.length === palette.length) {
    let same = true;
    for (let i = 0; i < palette.length && same; i++) same = lastMapper.bytes[i] === palette[i];
    if (same) return lastMapper;
  }
  lastMapper = createMapper(palette);
  return lastMapper;
}

/** Index of the palette colour nearest to an sRGB colour (same metric as applyPalette). */
export function nearestPaletteIndex(palette, r, g, b) {
  return mapperFor(palette).lookup((clampByte(r) << 16) | (clampByte(g) << 8) | clampByte(b)) & 255;
}

const BAYER = { bayer2: bayerMatrix(2), bayer4: bayerMatrix(4), bayer8: bayerMatrix(8) };

function bayerMatrix(size) {
  let m = [0];
  for (let n = 1; n < size; n *= 2) {
    const next = new Array(n * n * 4);
    for (let y = 0; y < n * 2; y++) {
      for (let x = 0; x < n * 2; x++) {
        const quadrant = (y < n ? 0 : 1) * 2 + (x < n ? 0 : 1);
        next[y * n * 2 + x] = 4 * m[(y % n) * n + (x % n)] + [0, 2, 3, 1][quadrant];
      }
    }
    m = next;
  }
  return m;
}

/**
 * Map every pixel with alpha > 0 to the palette, in place. Alpha is never changed.
 *
 * Dithering is ordered (Bayer) and anchored to pixel coordinates, so the pattern is
 * the same in every animation frame. `strength` is the width of the dithered band
 * around the midpoint between two palette colours: 1 dithers the whole way between
 * them, 0.5 only the middle half, 0 not at all.
 *
 * @param {Uint8ClampedArray | Uint8Array} rgba
 * @param {number} width
 * @param {number} height
 * @param {Uint8Array} palette  rgb triplets, 1..256 colours
 * @param {{ dither?: 'none'|'bayer2'|'bayer4'|'bayer8', strength?: number }} [opts]
 * @returns the same `rgba` buffer
 */
export function applyPalette(rgba, width, height, palette, opts = {}) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 0 || height < 0) {
    throw new RangeError('applyPalette: width and height must be non-negative integers');
  }
  if (!rgba || rgba.length !== width * height * 4) {
    throw new RangeError(`applyPalette: expected ${width * height * 4} bytes of RGBA for ${width}x${height}`);
  }
  const mapper = mapperFor(palette);
  const bytes = mapper.bytes;
  const dither = opts.dither ?? 'none';
  if (dither !== 'none' && !BAYER[dither]) {
    throw new RangeError(`applyPalette: unknown dither "${dither}" (use none, bayer2, bayer4 or bayer8)`);
  }
  const strength = Math.min(1, Math.max(0, Number(opts.strength ?? 1)));
  const matrix = dither === 'none' || !(strength > 0) ? null : BAYER[dither];

  // limits[m] / limits[cells + m]: how far toward its partner a colour must lie
  // before matrix cell m switches to the partner, for a darker / lighter partner.
  // Mirroring the threshold for darker partners makes the lighter colour always
  // claim the same cells first, so gradients dither without a phase flip.
  let size = 1;
  let limits = null;
  if (matrix) {
    const cells = matrix.length;
    size = dither === 'bayer2' ? 2 : dither === 'bayer4' ? 4 : 8;
    limits = new Float64Array(cells * 2);
    for (let m = 0; m < cells; m++) {
      const threshold = (matrix[m] + 0.5) / cells;
      limits[m] = (0.5 - strength * (threshold - 0.5)) * 2 * Q_STEPS;
      limits[cells + m] = (0.5 - strength * (0.5 - threshold)) * 2 * Q_STEPS;
    }
  }
  const cells = size * size;
  const mask = size - 1;

  let lastKey = -1;
  let packed = 0;
  for (let y = 0; y < height; y++) {
    const row = (y & mask) * size;
    let i = y * width * 4;
    for (let x = 0; x < width; x++, i += 4) {
      if (rgba[i + 3] === 0) continue;
      const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
      if (key !== lastKey) {
        packed = mapper.lookup(key);
        lastKey = key;
      }
      let index = packed & 255;
      if (limits !== null) {
        const q = (packed >> 16) & Q_STEPS;
        const cell = row + (x & mask);
        if (q > limits[(packed >> 30) * cells + cell]) index = (packed >> 8) & 255;
      }
      rgba[i] = bytes[index * 3];
      rgba[i + 1] = bytes[index * 3 + 1];
      rgba[i + 2] = bytes[index * 3 + 2];
    }
  }
  return rgba;
}

// ---------------------------------------------------------------------------
// Palette files
// ---------------------------------------------------------------------------

function cleanName(nameHint) {
  if (typeof nameHint !== 'string') return '';
  const base = nameHint.replace(/\\/g, '/').split('/').pop().replace(/\.[A-Za-z0-9]{1,5}$/, '');
  return base.trim();
}

function byteValue(text) {
  const n = Number(text);
  if (!Number.isInteger(n) || n < 0 || n > 255) throw new Error(`parsePalette: "${text}" is not a colour value from 0 to 255`);
  return n;
}

/**
 * Read a palette from text: Lospec .hex, Paint.NET .txt, GIMP .gpl, JASC .pal, or any
 * text containing #rrggbb / #rgb values. Duplicate colours are dropped, order is kept.
 *
 * @param {string} text
 * @param {string} [nameHint]  usually the file name; used when the file has no name of its own
 * @returns {{ name: string, format: 'hex'|'gpl'|'pal'|'text', palette: Uint8Array }}
 */
export function parsePalette(text, nameHint) {
  if (typeof text !== 'string') throw new TypeError('parsePalette: expected the palette file as text');
  const lines = text.replace(/^﻿/, '').split(/\r\n|\r|\n/).map((line) => line.trim());
  const first = lines.find((line) => line.length > 0) ?? '';
  const keys = [];
  let name = '';
  let format;

  if (/^GIMP Palette/i.test(first)) {
    format = 'gpl';
    for (const line of lines.slice(lines.indexOf(first) + 1)) {
      if (line === '' || line.startsWith('#')) continue;
      const header = /^(Name|Columns)\s*:\s*(.*)$/i.exec(line);
      if (header) {
        if (header[1].toLowerCase() === 'name') name = header[2].trim();
        continue;
      }
      const m = /^(\d+)\s+(\d+)\s+(\d+)(?:\s.*)?$/.exec(line);
      if (!m) throw new Error(`parsePalette: cannot read GIMP palette line "${line}"`);
      keys.push((byteValue(m[1]) << 16) | (byteValue(m[2]) << 8) | byteValue(m[3]));
    }
  } else if (/^JASC-PAL/i.test(first)) {
    format = 'pal';
    // Header is three lines: magic, version, colour count.
    for (const line of lines.filter((l) => l !== '').slice(3)) {
      const m = /^(\d+)\s+(\d+)\s+(\d+)(?:\s+\d+)?$/.exec(line);
      if (!m) throw new Error(`parsePalette: cannot read JASC palette line "${line}"`);
      keys.push((byteValue(m[1]) << 16) | (byteValue(m[2]) << 8) | byteValue(m[3]));
    }
  } else {
    const tokens = lines
      .filter((line) => line !== '' && !line.startsWith(';') && !line.startsWith('//'))
      .join(' ')
      .split(/[\s,]+/)
      .filter((token) => token !== '');
    const hexToken = /^(#|0x)?([0-9a-f]{6}|[0-9a-f]{8})$/i;
    if (tokens.length > 0 && tokens.every((token) => hexToken.test(token))) {
      format = 'hex';
      for (const token of tokens) {
        const m = hexToken.exec(token);
        // Bare 8-digit lines are Paint.NET's AARRGGBB; with a '#' it is CSS RRGGBBAA.
        const digits = m[2].length === 8 && !m[1] ? m[2].slice(2) : m[2].slice(0, 6);
        keys.push(parseInt(digits, 16));
      }
    } else {
      format = 'text';
      const pattern = /#([0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3})(?![0-9a-z_])/gi;
      for (let m = pattern.exec(text); m !== null; m = pattern.exec(text)) {
        const rgb = hexToRgb(m[1]);
        keys.push((rgb[0] << 16) | (rgb[1] << 8) | rgb[2]);
      }
    }
  }

  const unique = Array.from(new Set(keys));
  if (unique.length === 0) throw new Error('parsePalette: no colours found');
  if (unique.length > MAX_PALETTE) {
    throw new Error(`parsePalette: the palette has ${unique.length} colours; the limit is ${MAX_PALETTE}`);
  }
  const palette = new Uint8Array(unique.length * 3);
  for (let i = 0; i < unique.length; i++) {
    palette[i * 3] = unique[i] >> 16;
    palette[i * 3 + 1] = (unique[i] >> 8) & 255;
    palette[i * 3 + 2] = unique[i] & 255;
  }
  return { name: name || cleanName(nameHint) || 'Custom palette', format, palette };
}

/**
 * Colours of a palette image (for example a Lospec palette PNG) in reading order.
 * Pixels with alpha below 128 are skipped.
 *
 * @param {ArrayLike<number> | { rgba: ArrayLike<number> }} image  RGBA bytes or a decoded image
 * @returns {Uint8Array} rgb triplets, at most 256 colours
 */
export function paletteFromImage(image) {
  const rgba = frameRgba(image, 'paletteFromImage');
  const seen = new Set();
  let lastKey = -1;
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
    if (key === lastKey) continue;
    lastKey = key;
    seen.add(key);
    if (seen.size > MAX_PALETTE) {
      throw new Error(`paletteFromImage: the image has more than ${MAX_PALETTE} colours, so it is not a palette image`);
    }
  }
  const out = new Uint8Array(seen.size * 3);
  let at = 0;
  for (const key of seen) {
    out[at++] = key >> 16;
    out[at++] = (key >> 8) & 255;
    out[at++] = key & 255;
  }
  return out;
}

/**
 * Write a palette as text.
 *
 * @param {Uint8Array} palette  rgb triplets
 * @param {'hex'|'gpl'|'pal'} [format]  Lospec hex list (default), GIMP palette, JASC palette
 * @param {string} [name]  palette name for the GIMP header
 * @returns {string}
 */
export function serializePalette(palette, format = 'hex', name = 'Spritelathe palette') {
  const count = paletteSize(palette, 'serializePalette');
  const hex = paletteToHexList(palette).map((h) => h.slice(1));
  if (format === 'hex') return hex.map((h) => h + '\n').join('');
  if (format === 'gpl') {
    const title = String(name).replace(/[\r\n]+/g, ' ').trim() || 'Spritelathe palette';
    let out = `GIMP Palette\nName: ${title}\nColumns: ${Math.min(16, Math.max(1, count))}\n#\n`;
    for (let i = 0; i < count; i++) {
      const cols = [palette[i * 3], palette[i * 3 + 1], palette[i * 3 + 2]].map((v) => String(v).padStart(3, ' '));
      out += `${cols.join(' ')}\t${hex[i]}\n`;
    }
    return out;
  }
  if (format === 'pal') {
    let out = `JASC-PAL\r\n0100\r\n${count}\r\n`;
    for (let i = 0; i < count; i++) out += `${palette[i * 3]} ${palette[i * 3 + 1]} ${palette[i * 3 + 2]}\r\n`;
    return out;
  }
  throw new RangeError(`serializePalette: unknown format "${format}" (use hex, gpl or pal)`);
}
