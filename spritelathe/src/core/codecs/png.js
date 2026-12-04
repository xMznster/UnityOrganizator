// PNG encoder and decoder. Compression comes from fflate; the container, filters,
// palette handling and interlacing are here.

import { zlibSync, unzlibSync } from 'fflate';

const SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
const MAX_PIXELS = 1 << 28;

const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}

/**
 * CRC-32 (the PNG and ZIP polynomial). Pass a previous result as `seed` to continue it.
 * @param {Uint8Array} bytes
 * @param {number} [seed]
 * @returns {number} unsigned 32-bit
 */
export function crc32(bytes, seed = 0) {
  let c = ~seed >>> 0;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}

function toBytes(data, who) {
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  throw new TypeError(`${who}: expected a Uint8Array or ArrayBuffer`);
}

// ---------------------------------------------------------------------------
// Encoder
// ---------------------------------------------------------------------------

function chunk(type, data) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

/**
 * Turn the image into palette indices, or return null when it needs more than 256
 * entries. An entry is a colour plus its alpha; all fully transparent pixels share
 * one entry (their hidden rgb is not kept). With a caller palette, index i is
 * palette colour i and anything else in the image is appended after it.
 */
function indexImage(rgba, pixelCount, palette) {
  const lookup = new Map();
  const entries = [];
  if (palette) {
    for (let i = 0; i + 2 < palette.length; i += 3) {
      const key = (0xff000000 | (palette[i] << 16) | (palette[i + 1] << 8) | palette[i + 2]) >>> 0;
      if (!lookup.has(key)) lookup.set(key, entries.length);
      entries.push(key);
    }
    if (entries.length > 256) return null;
  }
  const indices = new Uint8Array(pixelCount);
  let lastKey = -1;
  let lastIndex = 0;
  for (let p = 0, i = 0; p < pixelCount; p++, i += 4) {
    const a = rgba[i + 3];
    const key = a === 0 ? 0 : ((a << 24) | (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2]) >>> 0;
    if (key !== lastKey) {
      let index = lookup.get(key);
      if (index === undefined) {
        if (entries.length === 256) return null;
        index = entries.length;
        lookup.set(key, index);
        entries.push(key);
      }
      lastKey = key;
      lastIndex = index;
    }
    indices[p] = lastIndex;
  }
  if (!palette) {
    // tRNS only has to reach the last non-opaque entry, so those go first.
    const order = entries.map((key, index) => index);
    order.sort((x, y) => (entries[x] >>> 24 === 255) - (entries[y] >>> 24 === 255) || x - y);
    const remap = new Uint8Array(entries.length);
    order.forEach((oldIndex, newIndex) => { remap[oldIndex] = newIndex; });
    for (let p = 0; p < pixelCount; p++) indices[p] = remap[indices[p]];
    return { indices, entries: order.map((oldIndex) => entries[oldIndex]) };
  }
  return { indices, entries };
}

function packIndices(indices, width, height, depth) {
  const rowBytes = Math.ceil((width * depth) / 8);
  if (depth === 8) return { raw: indices, rowBytes };
  const raw = new Uint8Array(rowBytes * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const bit = x * depth;
      raw[y * rowBytes + (bit >> 3)] |= indices[y * width + x] << (8 - depth - (bit & 7));
    }
  }
  return { raw, rowBytes };
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = p > a ? p - a : a - p;
  const pb = p > b ? p - b : b - p;
  const pc = p > c ? p - c : c - p;
  return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

function filterNone(raw, rowBytes, height) {
  const out = new Uint8Array((rowBytes + 1) * height);
  for (let y = 0; y < height; y++) {
    out.set(raw.subarray(y * rowBytes, (y + 1) * rowBytes), y * (rowBytes + 1) + 1);
  }
  return out;
}

/** Per row, the filter with the smallest sum of absolute residuals (the libpng heuristic). */
function filterAdaptive(raw, rowBytes, height, bpp) {
  const out = new Uint8Array((rowBytes + 1) * height);
  const tries = [1, 2, 3, 4].map(() => new Uint8Array(rowBytes));
  const sums = new Float64Array(5);
  for (let y = 0; y < height; y++) {
    const at = y * rowBytes;
    const up = at - rowBytes;
    sums.fill(0);
    for (let x = 0; x < rowBytes; x++) {
      const cur = raw[at + x];
      const a = x >= bpp ? raw[at + x - bpp] : 0;
      const b = y > 0 ? raw[up + x] : 0;
      const c = x >= bpp && y > 0 ? raw[up + x - bpp] : 0;
      const sub = (cur - a) & 255;
      const upv = (cur - b) & 255;
      const avg = (cur - ((a + b) >> 1)) & 255;
      const pae = (cur - paeth(a, b, c)) & 255;
      tries[0][x] = sub;
      tries[1][x] = upv;
      tries[2][x] = avg;
      tries[3][x] = pae;
      sums[0] += cur < 128 ? cur : 256 - cur;
      sums[1] += sub < 128 ? sub : 256 - sub;
      sums[2] += upv < 128 ? upv : 256 - upv;
      sums[3] += avg < 128 ? avg : 256 - avg;
      sums[4] += pae < 128 ? pae : 256 - pae;
    }
    let best = 0;
    for (let f = 1; f < 5; f++) if (sums[f] < sums[best]) best = f;
    const o = y * (rowBytes + 1);
    out[o] = best;
    out.set(best === 0 ? raw.subarray(at, at + rowBytes) : tries[best - 1], o + 1);
  }
  return out;
}

/**
 * Encode an image as PNG.
 *
 * Default output is truecolour RGBA, 8 bits per channel. An indexed PNG (palette +
 * tRNS, 1/2/4/8 bits per pixel) is written when `opts.palette` is given or
 * `opts.indexed` is 'auto' and the image fits in 256 palette entries; otherwise the
 * encoder falls back to RGBA. Both forms are lossless, except that the hidden rgb of
 * fully transparent pixels is dropped in indexed files.
 *
 * @param {{ width: number, height: number, rgba: Uint8ClampedArray | Uint8Array }} image
 * @param {{
 *   palette?: Uint8Array,              rgb triplets; index i in the file is palette colour i
 *   indexed?: boolean | 'auto',        true: throw instead of falling back to RGBA; false: always RGBA
 *   filter?: 'auto'|'none'|'adaptive', 'auto' (default) compresses both ways and keeps the smaller
 *   level?: number                     zlib level 0..9, default 9
 * }} [opts]
 * @returns {Uint8Array}
 */
export function encodePng(image, opts = {}) {
  const width = image?.width;
  const height = image?.height;
  const rgba = image?.rgba;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    throw new RangeError('encodePng: width and height must be positive integers');
  }
  if (width * height > MAX_PIXELS) throw new RangeError(`encodePng: ${width}x${height} is too large`);
  if (!rgba || rgba.length !== width * height * 4) {
    throw new RangeError(`encodePng: expected ${width * height * 4} bytes of RGBA for ${width}x${height}`);
  }
  const level = opts.level ?? 9;
  if (!Number.isInteger(level) || level < 0 || level > 9) throw new RangeError('encodePng: level must be 0..9');
  const filter = opts.filter ?? 'auto';
  if (filter !== 'auto' && filter !== 'none' && filter !== 'adaptive') {
    throw new RangeError(`encodePng: unknown filter "${filter}" (use auto, none or adaptive)`);
  }
  const indexed = opts.indexed ?? (opts.palette ? 'auto' : false);
  if (opts.palette && opts.palette.length % 3 !== 0) {
    throw new TypeError('encodePng: palette must be an array of rgb triplets');
  }

  const plan = indexed ? indexImage(rgba, width * height, opts.palette ?? null) : null;
  if (indexed === true && !plan) {
    throw new Error('encodePng: the image needs more than 256 palette entries, so it cannot be indexed');
  }

  const header = new Uint8Array(13);
  const headerView = new DataView(header.buffer);
  headerView.setUint32(0, width);
  headerView.setUint32(4, height);
  const parts = [Uint8Array.from(SIGNATURE)];
  let raw;
  let rowBytes;
  let bpp;
  if (plan) {
    const count = Math.max(1, plan.entries.length);
    const depth = count <= 2 ? 1 : count <= 4 ? 2 : count <= 16 ? 4 : 8;
    ({ raw, rowBytes } = packIndices(plan.indices, width, height, depth));
    bpp = 1;
    header[8] = depth;
    header[9] = 3;
    const plte = new Uint8Array(count * 3);
    let alphaCount = 0;
    plan.entries.forEach((key, i) => {
      plte[i * 3] = (key >>> 16) & 255;
      plte[i * 3 + 1] = (key >>> 8) & 255;
      plte[i * 3 + 2] = key & 255;
      if (key >>> 24 !== 255) alphaCount = i + 1;
    });
    const trns = new Uint8Array(alphaCount);
    for (let i = 0; i < alphaCount; i++) trns[i] = plan.entries[i] >>> 24;
    parts.push(chunk('IHDR', header), chunk('PLTE', plte));
    if (alphaCount > 0) parts.push(chunk('tRNS', trns));
  } else {
    raw = ArrayBuffer.isView(rgba) ? new Uint8Array(rgba.buffer, rgba.byteOffset, rgba.byteLength) : Uint8Array.from(rgba);
    rowBytes = width * 4;
    bpp = 4;
    header[8] = 8;
    header[9] = 6;
    parts.push(chunk('IHDR', header));
  }

  // Flat pixel art often deflates best unfiltered and shaded art best filtered;
  // which one wins is not predictable, so 'auto' measures both. Sub-byte indices
  // gain nothing from byte filters.
  const packedBits = plan !== null && header[8] < 8;
  let data = null;
  if (filter !== 'adaptive' || packedBits) data = zlibSync(filterNone(raw, rowBytes, height), { level });
  if (filter !== 'none' && !packedBits) {
    const adaptive = zlibSync(filterAdaptive(raw, rowBytes, height, bpp), { level });
    if (data === null || adaptive.length < data.length) data = adaptive;
  }
  parts.push(chunk('IDAT', data), chunk('IEND', new Uint8Array(0)));

  let total = 0;
  for (const part of parts) total += part.length;
  const out = new Uint8Array(total);
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

// ---------------------------------------------------------------------------
// Decoder
// ---------------------------------------------------------------------------

const CHANNELS = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
const DEPTHS = { 0: [1, 2, 4, 8, 16], 2: [8, 16], 3: [1, 2, 4, 8], 4: [8, 16], 6: [8, 16] };
// Adam7 passes: x start, y start, x step, y step.
const ADAM7 = [
  [0, 0, 8, 8], [4, 0, 8, 8], [0, 4, 4, 8], [2, 0, 4, 4], [0, 2, 2, 4], [1, 0, 2, 2], [0, 1, 1, 2],
];

function unfilter(data, at, rowBytes, rows, bpp) {
  const out = new Uint8Array(rowBytes * rows);
  for (let y = 0; y < rows; y++) {
    const type = data[at++];
    const o = y * rowBytes;
    const up = o - rowBytes;
    if (type === 0 || (type === 2 && y === 0)) {
      out.set(data.subarray(at, at + rowBytes), o);
    } else if (type === 1) {
      for (let x = 0; x < rowBytes; x++) out[o + x] = data[at + x] + (x >= bpp ? out[o + x - bpp] : 0);
    } else if (type === 2) {
      for (let x = 0; x < rowBytes; x++) out[o + x] = data[at + x] + out[up + x];
    } else if (type === 3) {
      for (let x = 0; x < rowBytes; x++) {
        const a = x >= bpp ? out[o + x - bpp] : 0;
        const b = y > 0 ? out[up + x] : 0;
        out[o + x] = data[at + x] + ((a + b) >> 1);
      }
    } else if (type === 4) {
      for (let x = 0; x < rowBytes; x++) {
        const a = x >= bpp ? out[o + x - bpp] : 0;
        const b = y > 0 ? out[up + x] : 0;
        const c = x >= bpp && y > 0 ? out[up + x - bpp] : 0;
        out[o + x] = data[at + x] + paeth(a, b, c);
      }
    } else {
      throw new Error(`decodePng: unknown row filter ${type}`);
    }
    at += rowBytes;
  }
  return out;
}

/**
 * Decode a PNG to 8-bit RGBA.
 *
 * Handles colour types 0, 2, 3, 4 and 6 at every legal bit depth (16-bit samples
 * keep their high byte), tRNS transparency, and both non-interlaced and Adam7
 * files. Chunk CRCs are verified. Colour management chunks (gAMA, iCCP, ...) are
 * ignored: pixel values are returned as stored.
 *
 * @param {Uint8Array | ArrayBuffer} bytes
 * @returns {{ width: number, height: number, rgba: Uint8ClampedArray,
 *   colorType: number, bitDepth: number, interlaced: boolean, palette: Uint8Array | null }}
 *   `palette` holds the file's PLTE as rgb triplets for indexed files.
 */
export function decodePng(bytes) {
  const data = toBytes(bytes, 'decodePng');
  if (data.length < 8 || SIGNATURE.some((v, i) => data[i] !== v)) throw new Error('decodePng: not a PNG file');
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);

  let header = null;
  let palette = null;
  let trns = null;
  let ended = false;
  const idat = [];
  let at = 8;
  while (!ended) {
    if (at + 12 > data.length) throw new Error('decodePng: the file is truncated');
    const length = view.getUint32(at);
    if (at + 12 + length > data.length) throw new Error('decodePng: the file is truncated');
    const type = String.fromCharCode(data[at + 4], data[at + 5], data[at + 6], data[at + 7]);
    const body = data.subarray(at + 8, at + 8 + length);
    if (crc32(data.subarray(at + 4, at + 8 + length)) !== view.getUint32(at + 8 + length)) {
      throw new Error(`decodePng: CRC mismatch in ${type} chunk (the file is corrupt)`);
    }
    const critical = (data[at + 4] & 32) === 0;
    at += 12 + length;
    if (header === null && type !== 'IHDR') throw new Error('decodePng: IHDR must be the first chunk');
    if (type === 'IHDR') {
      if (header !== null || length !== 13) throw new Error('decodePng: bad IHDR chunk');
      header = {
        width: ((body[0] << 24) | (body[1] << 16) | (body[2] << 8) | body[3]) >>> 0,
        height: ((body[4] << 24) | (body[5] << 16) | (body[6] << 8) | body[7]) >>> 0,
        depth: body[8],
        colorType: body[9],
        interlace: body[12],
      };
      if (!DEPTHS[header.colorType] || !DEPTHS[header.colorType].includes(header.depth)) {
        throw new Error(`decodePng: unsupported colour type ${header.colorType} at bit depth ${header.depth}`);
      }
      if (body[10] !== 0 || body[11] !== 0 || header.interlace > 1) {
        throw new Error('decodePng: unsupported compression, filter or interlace method');
      }
      if (header.width === 0 || header.height === 0 || header.width * header.height > MAX_PIXELS) {
        throw new Error(`decodePng: unsupported image size ${header.width}x${header.height}`);
      }
    } else if (type === 'PLTE') {
      if (length === 0 || length % 3 !== 0 || length > 768) throw new Error('decodePng: bad PLTE chunk');
      palette = body.slice();
    } else if (type === 'tRNS') {
      trns = body.slice();
    } else if (type === 'IDAT') {
      idat.push(body);
    } else if (type === 'IEND') {
      ended = true;
    } else if (critical) {
      throw new Error(`decodePng: unknown critical chunk ${type}`);
    }
  }
  if (idat.length === 0) throw new Error('decodePng: the file has no image data');
  const { width, height, depth, colorType } = header;
  if (colorType === 3 && palette === null) throw new Error('decodePng: indexed image without a palette');

  let compressedSize = 0;
  for (const part of idat) compressedSize += part.length;
  const compressed = new Uint8Array(compressedSize);
  let offset = 0;
  for (const part of idat) {
    compressed.set(part, offset);
    offset += part.length;
  }
  let inflated;
  try {
    inflated = unzlibSync(compressed);
  } catch (err) {
    throw new Error(`decodePng: cannot decompress image data (${err.message})`);
  }

  const channels = CHANNELS[colorType];
  const bitsPerPixel = channels * depth;
  const bpp = Math.max(1, bitsPerPixel >> 3);
  const passes = header.interlace === 1 ? ADAM7 : [[0, 0, 1, 1]];
  const rgba = new Uint8ClampedArray(width * height * 4);
  const maxSample = (1 << depth) - 1;
  const paletteCount = palette ? palette.length / 3 : 0;
  // Samples below 8 bits are stretched to 0..255; 16-bit samples keep the high byte.
  const stretch = new Uint8Array(depth < 8 ? maxSample + 1 : 0);
  for (let v = 0; v < stretch.length; v++) stretch[v] = Math.round((v * 255) / maxSample);
  // tRNS for grey and truecolour names one fully transparent colour, as 16-bit samples.
  const keyed = trns !== null && (colorType === 0 || colorType === 2) && trns.length >= channels * 2;
  const key = [0, 0, 0];
  if (keyed) for (let c = 0; c < channels; c++) key[c] = (trns[c * 2] << 8) | trns[c * 2 + 1];
  const sample = [0, 0, 0, 0];

  let pos = 0;
  for (const [x0, y0, dx, dy] of passes) {
    const passWidth = Math.ceil((width - x0) / dx);
    const passHeight = Math.ceil((height - y0) / dy);
    if (passWidth <= 0 || passHeight <= 0) continue;
    const rowBytes = Math.ceil((passWidth * bitsPerPixel) / 8);
    if (pos + (rowBytes + 1) * passHeight > inflated.length) throw new Error('decodePng: image data is too short');
    const rows = unfilter(inflated, pos, rowBytes, passHeight, bpp);
    pos += (rowBytes + 1) * passHeight;

    // The common texture formats skip the per-sample work below.
    if (depth === 8 && colorType === 6 && dx === 1 && dy === 1) {
      rgba.set(rows);
      continue;
    }
    if (depth === 8 && colorType === 2 && !keyed && dx === 1 && dy === 1) {
      for (let p = 0, o = 0; p < rows.length; p += 3, o += 4) {
        rgba[o] = rows[p];
        rgba[o + 1] = rows[p + 1];
        rgba[o + 2] = rows[p + 2];
        rgba[o + 3] = 255;
      }
      continue;
    }

    for (let py = 0; py < passHeight; py++) {
      const row = py * rowBytes;
      let o = ((y0 + py * dy) * width + x0) * 4;
      for (let px = 0; px < passWidth; px++, o += dx * 4) {
        for (let c = 0; c < channels; c++) {
          const s = px * channels + c;
          if (depth === 8) sample[c] = rows[row + s];
          else if (depth === 16) sample[c] = (rows[row + s * 2] << 8) | rows[row + s * 2 + 1];
          else sample[c] = (rows[row + ((s * depth) >> 3)] >> (8 - depth - ((s * depth) & 7))) & maxSample;
        }
        if (colorType === 3) {
          const index = sample[0];
          if (index >= paletteCount) throw new Error('decodePng: palette index out of range');
          rgba[o] = palette[index * 3];
          rgba[o + 1] = palette[index * 3 + 1];
          rgba[o + 2] = palette[index * 3 + 2];
          rgba[o + 3] = trns !== null && index < trns.length ? trns[index] : 255;
          continue;
        }
        const transparent = keyed && sample[0] === key[0] && (channels === 1 || (sample[1] === key[1] && sample[2] === key[2]));
        if (depth === 16) for (let c = 0; c < channels; c++) sample[c] >>= 8;
        else if (depth < 8) for (let c = 0; c < channels; c++) sample[c] = stretch[sample[c]];
        if (colorType === 0 || colorType === 4) {
          rgba[o] = rgba[o + 1] = rgba[o + 2] = sample[0];
          rgba[o + 3] = colorType === 4 ? sample[1] : transparent ? 0 : 255;
        } else {
          rgba[o] = sample[0];
          rgba[o + 1] = sample[1];
          rgba[o + 2] = sample[2];
          rgba[o + 3] = colorType === 6 ? sample[3] : transparent ? 0 : 255;
        }
      }
    }
  }

  return { width, height, rgba, colorType, bitDepth: depth, interlaced: header.interlace === 1, palette };
}
