// Animated GIF89a encoder for sprite previews.

import { buildPalette, nearestPaletteIndex } from '../palette.js';

const ALPHA_OPAQUE = 128;

/** Growable byte buffer. */
class ByteSink {
  constructor() {
    this.bytes = new Uint8Array(4096);
    this.length = 0;
  }

  reserve(extra) {
    if (this.length + extra <= this.bytes.length) return;
    let size = this.bytes.length * 2;
    while (size < this.length + extra) size *= 2;
    const grown = new Uint8Array(size);
    grown.set(this.bytes.subarray(0, this.length));
    this.bytes = grown;
  }

  byte(v) {
    this.reserve(1);
    this.bytes[this.length++] = v;
  }

  u16(v) {
    this.reserve(2);
    this.bytes[this.length++] = v & 255;
    this.bytes[this.length++] = (v >> 8) & 255;
  }

  write(values) {
    this.reserve(values.length);
    this.bytes.set(values, this.length);
    this.length += values.length;
  }

  ascii(text) {
    for (let i = 0; i < text.length; i++) this.byte(text.charCodeAt(i));
  }
}

/**
 * GIF's variable-width LZW. Codes start one bit wider than the pixels, grow when
 * the dictionary outgrows the current width and the dictionary is reset with a
 * clear code once it holds 4096 entries. Output is cut into sub-blocks of at most
 * 255 bytes, as the format requires.
 */
function writeLzw(sink, indices, minCodeSize) {
  const clearCode = 1 << minCodeSize;
  const endCode = clearCode + 1;
  // (prefix code, pixel) -> code, open addressing; 4096 entries at most, so 8192
  // slots never fill up.
  const tableKeys = new Int32Array(8192);
  const tableCodes = new Int16Array(8192);
  const block = new Uint8Array(255);
  let blockLength = 0;
  let bits = 0;
  let bitCount = 0;
  let codeSize = minCodeSize + 1;
  let nextCode = endCode + 1;

  const emit = (code) => {
    bits |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      block[blockLength++] = bits & 255;
      bits >>>= 8;
      bitCount -= 8;
      if (blockLength === 255) {
        sink.byte(255);
        sink.write(block);
        blockLength = 0;
      }
    }
  };

  sink.byte(minCodeSize);
  tableKeys.fill(-1);
  emit(clearCode);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const pixel = indices[i];
    const key = (prefix << 8) | pixel;
    let slot = Math.imul(key, 0x9e3779b1) >>> 19;
    while (tableKeys[slot] !== -1 && tableKeys[slot] !== key) slot = (slot + 1) & 8191;
    if (tableKeys[slot] === key) {
      prefix = tableCodes[slot];
      continue;
    }
    emit(prefix);
    if (nextCode === 4096) {
      emit(clearCode);
      tableKeys.fill(-1);
      codeSize = minCodeSize + 1;
      nextCode = endCode + 1;
    } else {
      // The decoder adds this entry one code later, so the width grows only once
      // the new code no longer fits.
      if (nextCode >= 1 << codeSize) codeSize++;
      tableKeys[slot] = key;
      tableCodes[slot] = nextCode++;
    }
    prefix = pixel;
  }
  emit(prefix);
  emit(endCode);
  if (bitCount > 0) block[blockLength++] = bits & 255;
  if (blockLength > 0) {
    sink.byte(blockLength);
    sink.write(block.subarray(0, blockLength));
  }
  sink.byte(0);
}

/** Colour table padded to a power of two, as GIF requires. Returns its size exponent. */
function writeColorTable(sink, colors, sizeBits) {
  const table = new Uint8Array(3 << sizeBits);
  table.set(colors);
  sink.write(table);
}

function tableBits(entryCount) {
  let bits = 1;
  while (1 << bits < entryCount) bits++;
  return bits;
}

/** Distinct opaque colours of a frame as rgb keys in first-seen order, capped at `limit` + 1. */
function collectColors(rgba, seen, limit) {
  let lastKey = -1;
  let transparent = false;
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < ALPHA_OPAQUE) {
      transparent = true;
      continue;
    }
    const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
    if (key === lastKey) continue;
    lastKey = key;
    if (seen.size <= limit) seen.add(key);
  }
  return transparent;
}

function keysToTriplets(keys) {
  const out = new Uint8Array(keys.length * 3);
  keys.forEach((key, i) => {
    out[i * 3] = key >> 16;
    out[i * 3 + 1] = (key >> 8) & 255;
    out[i * 3 + 2] = key & 255;
  });
  return out;
}

/**
 * Frame pixels -> colour table indices, scaled up by `scale` with nearest neighbour.
 * Colours missing from the table go to the nearest table colour.
 */
function indexFrame(frame, colors, transparentIndex, scale) {
  const { width, height, rgba } = frame;
  const exact = new Map();
  for (let i = colors.length / 3 - 1; i >= 0; i--) {
    exact.set((colors[i * 3] << 16) | (colors[i * 3 + 1] << 8) | colors[i * 3 + 2], i);
  }
  const out = new Uint8Array(width * scale * height * scale);
  const outWidth = width * scale;
  let lastKey = -1;
  let lastIndex = 0;
  for (let y = 0; y < height; y++) {
    const rowStart = y * scale * outWidth;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      let index;
      if (rgba[i + 3] < ALPHA_OPAQUE) {
        index = transparentIndex;
      } else {
        const key = (rgba[i] << 16) | (rgba[i + 1] << 8) | rgba[i + 2];
        if (key !== lastKey) {
          lastKey = key;
          lastIndex = exact.get(key);
          if (lastIndex === undefined) {
            lastIndex = nearestPaletteIndex(colors, rgba[i], rgba[i + 1], rgba[i + 2]);
            exact.set(key, lastIndex);
          }
        }
        index = lastIndex;
      }
      for (let s = 0; s < scale; s++) out[rowStart + x * scale + s] = index;
    }
    for (let s = 1; s < scale; s++) out.copyWithin(rowStart + s * outWidth, rowStart, rowStart + outWidth);
  }
  return out;
}

/**
 * Encode frames as an animated GIF.
 *
 * Colours: with `opts.palette` that palette is the global colour table; otherwise
 * one global table is used when all frames together have at most 256 colours
 * (255 plus a transparent slot when any pixel is transparent), and failing that
 * every frame gets its own local table, quantised when the frame alone has too many
 * colours. Pixels with alpha below 128 become transparent. Frames with transparency
 * use disposal method 2, so each frame replaces the previous one instead of piling up.
 *
 * Delays are stored in GIF's 1/100 s units; rounding is carried from frame to frame
 * so the total running time stays right (12 fps gives 8, 8, 9, 8, 8, 9, ...). Delays
 * under 20 ms are raised to 20 ms because browsers slow anything faster down.
 *
 * @param {Array<{ width: number, height: number, rgba: Uint8ClampedArray | Uint8Array, delayMs?: number }>} frames
 *   all the same size
 * @param {{
 *   loop?: number,          0 = loop forever (default), n > 0 = repeat n times, -1 = play once
 *   palette?: Uint8Array,   rgb triplets, up to 256 colours
 *   delayMs?: number,       delay for frames that have none (default 100)
 *   scale?: number          integer 1..16 nearest-neighbour upscale (default 1)
 * }} [opts]
 * @returns {Uint8Array}
 */
export function encodeGif(frames, opts = {}) {
  if (!Array.isArray(frames) || frames.length === 0) throw new Error('encodeGif: at least one frame is required');
  const { width, height } = frames[0];
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1) {
    throw new RangeError('encodeGif: width and height must be positive integers');
  }
  const scale = opts.scale ?? 1;
  if (!Number.isInteger(scale) || scale < 1 || scale > 16) throw new RangeError('encodeGif: scale must be an integer from 1 to 16');
  if (width * scale > 65535 || height * scale > 65535) throw new RangeError('encodeGif: GIF images are limited to 65535 pixels per side');
  frames.forEach((frame, i) => {
    if (frame.width !== width || frame.height !== height) {
      throw new Error(`encodeGif: frame ${i} is ${frame.width}x${frame.height} but frame 0 is ${width}x${height}`);
    }
    if (!frame.rgba || frame.rgba.length !== width * height * 4) {
      throw new RangeError(`encodeGif: frame ${i} needs ${width * height * 4} bytes of RGBA`);
    }
  });
  const loop = opts.loop ?? 0;
  if (!Number.isInteger(loop) || loop < -1 || loop > 65535) throw new RangeError('encodeGif: loop must be an integer from -1 to 65535');
  const defaultDelay = opts.delayMs ?? 100;
  if (opts.palette && (opts.palette.length % 3 !== 0 || opts.palette.length === 0 || opts.palette.length > 768)) {
    throw new RangeError('encodeGif: palette must hold 1 to 256 rgb triplets');
  }

  const all = new Set();
  let anyTransparent = false;
  for (const frame of frames) anyTransparent = collectColors(frame.rgba, all, 256) || anyTransparent;
  const spare = anyTransparent ? 1 : 0;

  // Global colour table: the caller's palette, else all colours when they fit.
  let globalColors = null;
  if (opts.palette && opts.palette.length / 3 + spare <= 256) globalColors = Uint8Array.from(opts.palette);
  else if (all.size + spare <= 256) globalColors = keysToTriplets(Array.from(all));

  const sink = new ByteSink();
  sink.ascii('GIF89a');
  sink.u16(width * scale);
  sink.u16(height * scale);
  if (globalColors) {
    const entries = globalColors.length / 3 + spare;
    const bits = tableBits(entries);
    sink.byte(0x80 | 0x70 | (bits - 1));
    sink.byte(anyTransparent ? globalColors.length / 3 : 0);
    sink.byte(0);
    writeColorTable(sink, globalColors, bits);
  } else {
    sink.byte(0x70);
    sink.byte(0);
    sink.byte(0);
  }
  if (frames.length > 1 && loop >= 0) {
    sink.write([0x21, 0xff, 11]);
    sink.ascii('NETSCAPE2.0');
    sink.write([3, 1]);
    sink.u16(loop);
    sink.byte(0);
  }

  let elapsedMs = 0;
  let writtenCs = 0;
  for (const frame of frames) {
    let colors = globalColors;
    if (!colors) {
      const own = new Set();
      collectColors(frame.rgba, own, 256);
      colors = own.size + spare <= 256 ? keysToTriplets(Array.from(own)) : buildPalette([frame], 256 - spare);
    }
    const colorCount = colors.length / 3;
    const bits = tableBits(colorCount + spare);

    const delayMs = Number.isFinite(frame.delayMs) ? frame.delayMs : defaultDelay;
    elapsedMs += Math.max(0, delayMs);
    const delayCs = Math.max(2, Math.round(elapsedMs / 10) - writtenCs);
    writtenCs += delayCs;

    // Graphic control extension: disposal, delay, transparent index.
    sink.write([0x21, 0xf9, 4, anyTransparent ? (2 << 2) | 1 : 1 << 2]);
    sink.u16(Math.min(65535, delayCs));
    sink.byte(anyTransparent ? colorCount : 0);
    sink.byte(0);

    sink.byte(0x2c);
    sink.u16(0);
    sink.u16(0);
    sink.u16(width * scale);
    sink.u16(height * scale);
    if (globalColors) {
      sink.byte(0);
    } else {
      sink.byte(0x80 | (bits - 1));
      writeColorTable(sink, colors, bits);
    }
    writeLzw(sink, indexFrame(frame, colors, colorCount, scale), Math.max(2, bits));
  }
  sink.byte(0x3b);
  return sink.bytes.slice(0, sink.length);
}
