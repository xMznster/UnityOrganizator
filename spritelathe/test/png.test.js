import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { zlibSync } from 'fflate';
import { encodePng, decodePng, crc32 } from '../src/core/codecs/png.js';

const TMP = fileURLToPath(new URL('../.tmp/test/png/', import.meta.url));
mkdirSync(TMP, { recursive: true });
const HAS_IM = ['convert', 'identify', 'compare'].every((tool) => spawnSync(tool, ['-version']).status === 0);
const im = HAS_IM ? {} : { skip: 'ImageMagick is not installed' };

function lcg(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

/** Noisy truecolour image with opaque, transparent and translucent pixels. */
function noise(width, height, seed = 7) {
  const rnd = lcg(seed);
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    rgba[i * 4] = rnd() * 256;
    rgba[i * 4 + 1] = ((i % width) * 6) & 255;
    rgba[i * 4 + 2] = (Math.floor(i / width) * 10) & 255;
    rgba[i * 4 + 3] = rnd() < 0.2 ? 0 : rnd() < 0.5 ? 255 : rnd() * 256;
  }
  return { width, height, rgba };
}

/** Image using exactly `count` colours; colour 0 is transparent when `transparent`. */
function flat(width, height, count, transparent = false) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const c = (i * 7 + Math.floor(i / width)) % count;
    if (i < count) rgba.set([i * 3 & 255, 255 - i, (i * 11) & 255, 255], i * 4);
    else rgba.set([c * 3 & 255, 255 - c, (c * 11) & 255, 255], i * 4);
    if (transparent && rgba[i * 4] === 0 && rgba[i * 4 + 1] === 255) rgba.set([0, 0, 0, 0], i * 4);
  }
  return { width, height, rgba };
}

function same(a, b) {
  return Buffer.compare(Buffer.from(a.buffer, a.byteOffset, a.byteLength), Buffer.from(b.buffer, b.byteOffset, b.byteLength)) === 0;
}

function chunks(png) {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  const out = [];
  for (let at = 8; at < png.length;) {
    const length = view.getUint32(at);
    out.push({ type: String.fromCharCode(...png.subarray(at + 4, at + 8)), data: png.subarray(at + 8, at + 8 + length), at });
    at += 12 + length;
  }
  return out;
}

function rawChunk(type, data) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

function buildPng(ihdr, body, extra = []) {
  const parts = [Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]), rawChunk('IHDR', Uint8Array.from(ihdr)), ...extra,
    rawChunk('IDAT', zlibSync(Uint8Array.from(body))), rawChunk('IEND', new Uint8Array(0))];
  return Buffer.concat(parts);
}

test('crc32 matches the standard check value and can be continued', () => {
  const bytes = new TextEncoder().encode('123456789');
  assert.equal(crc32(bytes), 0xcbf43926);
  assert.equal(crc32(bytes.subarray(4), crc32(bytes.subarray(0, 4))), 0xcbf43926);
  assert.equal(crc32(new Uint8Array(0)), 0);
});

test('RGBA round trip is lossless, including hidden rgb of transparent pixels', () => {
  for (const [w, h] of [[1, 1], [1, 17], [17, 1], [37, 23], [64, 64]]) {
    const image = noise(w, h, w * 31 + h);
    const png = encodePng(image);
    const back = decodePng(png);
    assert.equal(back.width, w);
    assert.equal(back.height, h);
    assert.equal(back.colorType, 6);
    assert.equal(back.bitDepth, 8);
    assert.ok(back.rgba instanceof Uint8ClampedArray);
    assert.ok(same(back.rgba, image.rgba), `${w}x${h}`);
  }
});

test('1x1 images: opaque, transparent, indexed', () => {
  const opaque = { width: 1, height: 1, rgba: Uint8ClampedArray.from([10, 20, 30, 255]) };
  const clear = { width: 1, height: 1, rgba: Uint8ClampedArray.from([0, 0, 0, 0]) };
  assert.deepEqual(Array.from(decodePng(encodePng(opaque)).rgba), [10, 20, 30, 255]);
  assert.deepEqual(Array.from(decodePng(encodePng(clear)).rgba), [0, 0, 0, 0]);
  const indexed = decodePng(encodePng(opaque, { indexed: 'auto' }));
  assert.equal(indexed.colorType, 3);
  assert.equal(indexed.bitDepth, 1);
  assert.deepEqual(Array.from(indexed.rgba), [10, 20, 30, 255]);
  const clearIndexed = decodePng(encodePng(clear, { indexed: true }));
  assert.equal(clearIndexed.colorType, 3);
  assert.deepEqual(Array.from(clearIndexed.rgba), [0, 0, 0, 0]);
});

test('accepts plain Uint8Array and writes the same file as for Uint8ClampedArray', () => {
  const image = noise(9, 9);
  const a = encodePng(image);
  const b = encodePng({ width: 9, height: 9, rgba: new Uint8Array(image.rgba) });
  assert.ok(same(a, b));
});

test("indexed 'auto' picks the smallest bit depth and round trips", () => {
  for (const [count, depth] of [[1, 1], [2, 1], [3, 2], [4, 2], [5, 4], [16, 4], [17, 8], [256, 8]]) {
    const image = flat(40, 13, count);
    const png = encodePng(image, { indexed: 'auto' });
    const back = decodePng(png);
    assert.equal(back.colorType, 3, `${count} colours`);
    assert.equal(back.bitDepth, depth, `${count} colours`);
    assert.equal(back.palette.length, count * 3);
    assert.ok(same(back.rgba, image.rgba), `${count} colours`);
    assert.ok(!chunks(png).some((c) => c.type === 'tRNS'));
  }
});

test('indexed files carry transparency in a tRNS chunk that is as short as possible', () => {
  const image = flat(31, 9, 12, true);
  // two translucent colours as well
  image.rgba.set([200, 10, 10, 128], 4 * 40);
  image.rgba.set([10, 200, 10, 7], 4 * 41);
  const png = encodePng(image, { indexed: 'auto' });
  const trns = chunks(png).find((c) => c.type === 'tRNS');
  assert.ok(trns);
  assert.equal(trns.data.length, 3);
  assert.deepEqual(Array.from(trns.data).sort((a, b) => a - b), [0, 7, 128]);
  const back = decodePng(png);
  assert.equal(back.colorType, 3);
  assert.ok(same(back.rgba, image.rgba));
});

test('hidden rgb of fully transparent pixels is dropped in indexed files only', () => {
  const rgba = Uint8ClampedArray.from([9, 9, 9, 0, 50, 60, 70, 0, 1, 2, 3, 255, 1, 2, 3, 255]);
  const back = decodePng(encodePng({ width: 2, height: 2, rgba }, { indexed: 'auto' }));
  assert.deepEqual(Array.from(back.rgba), [0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 255, 1, 2, 3, 255]);
  assert.equal(back.palette.length, 6);
});

test('more than 256 colours: auto falls back to RGBA, indexed:true throws', () => {
  const image = noise(40, 40);
  const back = decodePng(encodePng(image, { indexed: 'auto' }));
  assert.equal(back.colorType, 6);
  assert.ok(same(back.rgba, image.rgba));
  assert.throws(() => encodePng(image, { indexed: true }), /more than 256/);
  // 256 opaque colours + transparency = 257 entries
  const tight = flat(40, 13, 256);
  tight.rgba.set([0, 0, 0, 0], 4 * 300);
  assert.equal(decodePng(encodePng(tight, { indexed: 'auto' })).colorType, 6);
});

test('opts.palette fixes the palette order; colours outside it are appended', () => {
  const palette = Uint8Array.from([255, 0, 0, 0, 255, 0, 0, 0, 255, 9, 9, 9]);
  const rgba = Uint8ClampedArray.from([0, 0, 255, 255, 255, 0, 0, 255, 0, 0, 0, 0, 77, 77, 77, 255]);
  const png = encodePng({ width: 4, height: 1, rgba }, { palette });
  const back = decodePng(png);
  assert.equal(back.colorType, 3);
  assert.deepEqual(Array.from(back.palette.subarray(0, 12)), Array.from(palette));
  assert.deepEqual(Array.from(back.palette.subarray(15, 18)), [77, 77, 77]);
  assert.ok(same(back.rgba, rgba));
  assert.throws(() => encodePng({ width: 4, height: 1, rgba }, { palette: Uint8Array.from([1, 2]) }), /triplets/);
  // indexed: false wins over a palette
  assert.equal(decodePng(encodePng({ width: 4, height: 1, rgba }, { palette, indexed: false })).colorType, 6);
});

test('every filter mode and compression level decodes to the same pixels', () => {
  const image = noise(33, 21);
  const sizes = {};
  for (const filter of ['auto', 'none', 'adaptive']) {
    const png = encodePng(image, { filter });
    sizes[filter] = png.length;
    assert.ok(same(decodePng(png).rgba, image.rgba), filter);
  }
  assert.ok(sizes.auto <= Math.min(sizes.none, sizes.adaptive));
  assert.ok(same(decodePng(encodePng(image, { level: 0 })).rgba, image.rgba));
  assert.throws(() => encodePng(image, { filter: 'paeth' }), /unknown filter/);
  assert.throws(() => encodePng(image, { level: 12 }), /level/);
});

test('adaptive filtering really uses several filter types and helps on gradients', () => {
  const width = 64;
  const height = 64;
  const rgba = new Uint8ClampedArray(width * height * 4);
  const rnd = lcg(3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      rgba.set([x * 3 + y, y * 3 + (rnd() < 0.1 ? 1 : 0), (x + y) * 2, 255], (y * width + x) * 4);
    }
  }
  const adaptive = encodePng({ width, height, rgba }, { filter: 'adaptive' });
  const none = encodePng({ width, height, rgba }, { filter: 'none' });
  assert.ok(adaptive.length < none.length, `${adaptive.length} < ${none.length}`);
  assert.ok(same(decodePng(adaptive).rgba, rgba));
});

test('encoding is deterministic', () => {
  const image = noise(50, 30);
  assert.ok(same(encodePng(image), encodePng(image)));
  assert.ok(same(encodePng(flat(20, 20, 9), { indexed: 'auto' }), encodePng(flat(20, 20, 9), { indexed: 'auto' })));
});

test('encoder rejects bad input', () => {
  assert.throws(() => encodePng({ width: 0, height: 1, rgba: new Uint8Array(0) }), /positive integers/);
  assert.throws(() => encodePng({ width: 2, height: 2, rgba: new Uint8Array(15) }), /expected 16 bytes/);
  assert.throws(() => encodePng({ width: 1.5, height: 2, rgba: new Uint8Array(12) }), /positive integers/);
  assert.throws(() => encodePng(null), /positive integers/);
});

test('decoder checks signature, CRC, truncation and structure', () => {
  const png = encodePng(noise(8, 8));
  assert.throws(() => decodePng(new Uint8Array([1, 2, 3])), /not a PNG/);
  assert.throws(() => decodePng('nope'), /Uint8Array/);
  const corrupt = png.slice();
  corrupt[chunks(png).find((c) => c.type === 'IDAT').at + 12] ^= 0x40;
  assert.throws(() => decodePng(corrupt), /CRC mismatch in IDAT/);
  assert.throws(() => decodePng(png.subarray(0, png.length - 5)), /truncated/);
  assert.throws(() => decodePng(png.subarray(0, 40)), /truncated/);
  // valid CRCs but too little pixel data
  assert.throws(() => decodePng(buildPng([0, 0, 0, 4, 0, 0, 0, 4, 8, 6, 0, 0, 0], [0, 1, 2, 3])), /too short/);
  // bad depth for the colour type
  assert.throws(() => decodePng(buildPng([0, 0, 0, 1, 0, 0, 0, 1, 4, 2, 0, 0, 0], [0, 0])), /unsupported colour type/);
  // indexed without PLTE, and index out of range
  assert.throws(() => decodePng(buildPng([0, 0, 0, 1, 0, 0, 0, 1, 8, 3, 0, 0, 0], [0, 0])), /without a palette/);
  assert.throws(
    () => decodePng(buildPng([0, 0, 0, 1, 0, 0, 0, 1, 8, 3, 0, 0, 0], [0, 5], [rawChunk('PLTE', Uint8Array.from([1, 2, 3]))])),
    /out of range/,
  );
  assert.throws(() => decodePng(buildPng([0, 0, 0, 1, 0, 0, 0, 1, 8, 0, 0, 0, 0], [9, 0])), /unknown row filter/);
  assert.throws(
    () => decodePng(buildPng([0, 0, 0, 1, 0, 0, 0, 1, 8, 0, 0, 0, 0], [0, 0], [rawChunk('ABCD', new Uint8Array(1))])),
    /unknown critical chunk/,
  );
});

test('decoder reads hand-built files: grey depths, tRNS colour key, 16 bit, split IDAT, ArrayBuffer input', () => {
  // 1-bit grey, 3x1: bits 1 0 1
  let d = decodePng(buildPng([0, 0, 0, 3, 0, 0, 0, 1, 1, 0, 0, 0, 0], [0, 0b10100000]));
  assert.deepEqual(Array.from(d.rgba), [255, 255, 255, 255, 0, 0, 0, 255, 255, 255, 255, 255]);
  // 2-bit grey, 4x1: 0 1 2 3 -> 0 85 170 255, colour key 1 transparent
  d = decodePng(buildPng([0, 0, 0, 4, 0, 0, 0, 1, 2, 0, 0, 0, 0], [0, 0b00011011], [rawChunk('tRNS', Uint8Array.from([0, 1]))]));
  assert.deepEqual(Array.from(d.rgba), [0, 0, 0, 255, 85, 85, 85, 0, 170, 170, 170, 255, 255, 255, 255, 255]);
  // 16-bit RGB, 2x1 with colour key equal to the first pixel; high byte is kept
  d = decodePng(buildPng([0, 0, 0, 2, 0, 0, 0, 1, 16, 2, 0, 0, 0],
    [0, 0x12, 0x34, 0x56, 0x78, 0x9a, 0xbc, 0x12, 0x34, 0x56, 0x78, 0x9a, 0xbd],
    [rawChunk('tRNS', Uint8Array.from([0x12, 0x34, 0x56, 0x78, 0x9a, 0xbc]))]));
  assert.deepEqual(Array.from(d.rgba), [0x12, 0x56, 0x9a, 0, 0x12, 0x56, 0x9a, 255]);
  assert.equal(d.bitDepth, 16);
  // 16-bit grey + alpha
  d = decodePng(buildPng([0, 0, 0, 1, 0, 0, 0, 1, 16, 4, 0, 0, 0], [0, 0x80, 0xff, 0x40, 0x01]));
  assert.deepEqual(Array.from(d.rgba), [0x80, 0x80, 0x80, 0x40]);
  // every filter type on 8-bit grey, 3x5 (rows chosen so each filter has work to do)
  const rows = [[0, 10, 20, 30], [1, 5, 5, 5], [2, 1, 1, 1], [3, 4, 4, 4], [4, 1, 2, 3]];
  d = decodePng(buildPng([0, 0, 0, 3, 0, 0, 0, 5, 8, 0, 0, 0, 0], rows.flat()));
  const grey = Array.from({ length: 15 }, (unused, i) => d.rgba[i * 4]);
  assert.deepEqual(grey, [10, 20, 30, 5, 10, 15, 6, 11, 16, 7, 13, 18, 8, 15, 21]);

  // IDAT split over several chunks, and ArrayBuffer input
  const image = noise(12, 12);
  const png = encodePng(image);
  const list = chunks(png);
  const idat = list.find((c) => c.type === 'IDAT');
  const cut = Math.floor(idat.data.length / 3);
  const split = Buffer.concat([
    png.subarray(0, idat.at),
    rawChunk('IDAT', idat.data.subarray(0, cut)), rawChunk('IDAT', idat.data.subarray(cut, cut * 2)),
    rawChunk('IDAT', idat.data.subarray(cut * 2)), rawChunk('tEXt', new TextEncoder().encode('k\0v')),
    rawChunk('IEND', new Uint8Array(0)),
  ]);
  assert.ok(same(decodePng(split).rgba, image.rgba));
  const ab = png.buffer.slice(png.byteOffset, png.byteOffset + png.byteLength);
  assert.ok(same(decodePng(ab).rgba, image.rgba));
});

// ---------------------------------------------------------------------------
// ImageMagick interoperability
// ---------------------------------------------------------------------------

function imRgba(file) {
  return execFileSync('convert', [file, '-depth', '8', 'rgba:-'], { maxBuffer: 1 << 26 });
}

test('ImageMagick reads our PNGs pixel for pixel (identify, convert, compare)', im, () => {
  const cases = {
    rgba: [noise(37, 23), {}],
    rgba_adaptive: [noise(64, 48, 5), { filter: 'adaptive' }],
    one: [{ width: 1, height: 1, rgba: Uint8ClampedArray.from([1, 2, 3, 200]) }, {}],
    idx1: [flat(19, 7, 2), { indexed: 'auto' }],
    idx2: [flat(19, 7, 4), { indexed: 'auto' }],
    idx4: [flat(19, 7, 11), { indexed: 'auto' }],
    idx8: [flat(40, 13, 200), { indexed: 'auto' }],
    idx_trns: [flat(31, 9, 12, true), { indexed: 'auto' }],
  };
  for (const [name, [image, opts]] of Object.entries(cases)) {
    const file = `${TMP}ours-${name}.png`;
    writeFileSync(file, encodePng(image, opts));
    const info = execFileSync('identify', ['-format', '%m %w %h %[png:IHDR.color_type] %[png:IHDR.bit_depth]', file]).toString();
    const [fmt, w, h, type] = info.split(' ');
    assert.equal(fmt, 'PNG');
    assert.equal(Number(w), image.width);
    assert.equal(Number(h), image.height);
    assert.equal(Number(type), opts.indexed ? 3 : 6, name);
    const ref = imRgba(file);
    // ImageMagick reports rgb 0 for alpha 0 pixels in some paths; compare visible pixels exactly.
    for (let i = 0; i < ref.length; i += 4) {
      assert.equal(ref[i + 3], image.rgba[i + 3], `${name} alpha at ${i / 4}`);
      if (ref[i + 3] === 0) continue;
      assert.ok(ref[i] === image.rgba[i] && ref[i + 1] === image.rgba[i + 1] && ref[i + 2] === image.rgba[i + 2], `${name} rgb at ${i / 4}`);
    }
    // `compare` against ImageMagick's own re-encode of the same pixels: zero differing pixels.
    const again = `${TMP}im-${name}.png`;
    execFileSync('convert', [file, `png32:${again}`]);
    const cmp = spawnSync('compare', ['-metric', 'AE', file, again, 'null:']);
    assert.equal(cmp.stderr.toString().trim(), '0', name);
  }
});

test('we read every PNG flavour ImageMagick writes', im, () => {
  const source = `${TMP}source.png`;
  // 8-bit source with smooth and noisy parts, built by our own encoder
  const base = noise(33, 21, 11);
  for (let i = 0; i < 33 * 21; i++) base.rgba[i * 4 + 3] = 255;
  writeFileSync(source, encodePng(base));
  const variants = {
    rgb8: [['-depth', '8', '-type', 'TrueColor'], 'png24:', 2, 8],
    rgba8: [['-alpha', 'on', '-channel', 'A', '-fx', 'i/w', '+channel', '-depth', '8'], 'png32:', 6, 8],
    pal8: [['-colors', '40'], 'png8:', 3, 8],
    pal4: [['-colors', '16', '-define', 'png:bit-depth=4'], 'png8:', 3, 4],
    pal2: [['-colors', '4', '-define', 'png:bit-depth=2'], 'png8:', 3, 2],
    pal1: [['-colors', '2', '-define', 'png:bit-depth=1'], 'png8:', 3, 1],
    paltrans: [['-alpha', 'on', '-channel', 'A', '-fx', 'i<w/3?0:1', '+channel', '-colors', '20'], 'png8:', 3, null],
    gray8: [['-colorspace', 'Gray', '-depth', '8', '-define', 'png:color-type=0'], 'png:', 0, 8],
    gray4: [['-colorspace', 'Gray', '-depth', '4', '-define', 'png:color-type=0', '-define', 'png:bit-depth=4'], 'png:', 0, 4],
    gray2: [['-colorspace', 'Gray', '-depth', '2', '-define', 'png:color-type=0', '-define', 'png:bit-depth=2'], 'png:', 0, 2],
    gray1: [['-colorspace', 'Gray', '-threshold', '50%', '-define', 'png:color-type=0', '-define', 'png:bit-depth=1'], 'png:', 0, 1],
    gray16: [['-colorspace', 'Gray', '-depth', '16', '-define', 'png:color-type=0', '-define', 'png:bit-depth=16'], 'png:', 0, 16],
    graya8: [['-colorspace', 'Gray', '-alpha', 'on', '-channel', 'A', '-fx', 'i/w', '+channel', '-define', 'png:color-type=4'], 'png:', 4, 8],
    graya16: [['-colorspace', 'Gray', '-alpha', 'on', '-channel', 'A', '-fx', 'i/w', '+channel', '-depth', '16', '-define', 'png:color-type=4', '-define', 'png:bit-depth=16'], 'png:', 4, 16],
    rgb16: [['-depth', '16', '-define', 'png:color-type=2', '-define', 'png:bit-depth=16'], 'png:', 2, 16],
    rgba16: [['-alpha', 'on', '-channel', 'A', '-fx', 'j/h', '+channel', '-depth', '16', '-define', 'png:color-type=6', '-define', 'png:bit-depth=16'], 'png:', 6, 16],
    adam7rgb: [['-interlace', 'PNG'], 'png24:', 2, 8],
    adam7rgba: [['-interlace', 'PNG', '-alpha', 'on', '-channel', 'A', '-fx', 'i/w', '+channel'], 'png32:', 6, 8],
    adam7pal: [['-interlace', 'PNG', '-colors', '13'], 'png8:', 3, null],
    adam7gray1: [['-interlace', 'PNG', '-colorspace', 'Gray', '-threshold', '50%', '-define', 'png:color-type=0', '-define', 'png:bit-depth=1'], 'png:', 0, 1],
    adam7tiny: [['-interlace', 'PNG', '-crop', '3x2+0+0', '+repage'], 'png24:', 2, 8],
    rgbkey: [['-fill', '#010203', '-draw', 'rectangle 0,0 9,9', '-transparent', '#010203', '-define', 'png:color-type=2'], 'png:', 2, 8],
  };
  const seen = new Set();
  for (const [name, [args, prefix, type, depth]] of Object.entries(variants)) {
    const file = `${TMP}im-variant-${name}.png`;
    execFileSync('convert', [source, ...args, prefix + file]);
    const dec = decodePng(readFileSync(file));
    const ihdr = execFileSync('identify', ['-format', '%[png:IHDR.color_type] %[png:IHDR.bit_depth] %[png:IHDR.interlace_method]', file]).toString();
    // identify prints e.g. "3 (Indexed) 8 1 (Adam7 method)"
    assert.equal(Number(ihdr.trim().split(' ')[0]), dec.colorType, `${name}: ${ihdr}`);
    assert.equal(dec.colorType, type, `${name} colour type`);
    if (depth !== null) assert.equal(dec.bitDepth, depth, `${name} bit depth`);
    assert.equal(dec.interlaced, name.startsWith('adam7'), `${name} interlace`);
    const ref = imRgba(file);
    assert.equal(ref.length, dec.rgba.length, name);
    let maxDiff = 0;
    for (let i = 0; i < ref.length; i++) maxDiff = Math.max(maxDiff, Math.abs(ref[i] - dec.rgba[i]));
    // 16-bit samples: we truncate, ImageMagick rounds; the source is 8-bit so both agree,
    // except where ImageMagick computed new 16-bit values (alpha ramps, grey conversion).
    assert.ok(maxDiff <= (dec.bitDepth === 16 ? 1 : 0), `${name}: max difference ${maxDiff}`);
    seen.add(`${dec.colorType}/${dec.bitDepth}/${dec.interlaced ? 'i' : 'n'}`);
    if (name === 'paltrans' || name === 'rgbkey') {
      let clear = 0;
      for (let i = 3; i < dec.rgba.length; i += 4) if (dec.rgba[i] === 0) clear++;
      assert.ok(clear > 0, `${name} has transparent pixels`);
    }
  }
  assert.ok(seen.size >= 16, `distinct formats covered: ${[...seen].join(' ')}`);
});
