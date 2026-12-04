import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { encodeGif } from '../src/core/codecs/gif.js';

const TMP = fileURLToPath(new URL('../.tmp/test/gif/', import.meta.url));
mkdirSync(TMP, { recursive: true });
const HAS_IM = ['convert', 'identify'].every((tool) => spawnSync(tool, ['-version']).status === 0);
const im = HAS_IM ? {} : { skip: 'ImageMagick is not installed' };

function lcg(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

/** Independent GIF reader (written from the GIF89a spec) used to check the encoder. */
function readGif(bytes) {
  const text = (a, b) => String.fromCharCode(...bytes.subarray(a, b));
  assert.equal(text(0, 6), 'GIF89a');
  const u16 = (at) => bytes[at] | (bytes[at + 1] << 8);
  const out = { width: u16(6), height: u16(8), loop: null, frames: [], globalTable: null, background: bytes[11] };
  let at = 13;
  if (bytes[10] & 0x80) {
    const size = 3 << ((bytes[10] & 7) + 1);
    out.globalTable = bytes.subarray(at, at + size);
    at += size;
  }
  const subBlocks = () => {
    const parts = [];
    while (bytes[at] !== 0) {
      assert.ok(at + 1 + bytes[at] <= bytes.length, 'sub-block inside the file');
      parts.push(bytes.subarray(at + 1, at + 1 + bytes[at]));
      at += 1 + bytes[at];
    }
    at++;
    return Buffer.concat(parts);
  };
  let gce = null;
  for (;;) {
    const marker = bytes[at++];
    if (marker === 0x3b) break;
    if (marker === 0x21) {
      const kind = bytes[at++];
      if (kind === 0xf9) {
        assert.equal(bytes[at], 4);
        gce = { disposal: (bytes[at + 1] >> 2) & 7, transparent: bytes[at + 1] & 1 ? bytes[at + 4] : -1, delayCs: u16(at + 2) };
        at += 5;
        assert.equal(bytes[at++], 0);
      } else if (kind === 0xff) {
        assert.equal(bytes[at], 11);
        const app = text(at + 1, at + 12);
        at += 12;
        const data = subBlocks();
        if (app === 'NETSCAPE2.0') out.loop = data[1] | (data[2] << 8);
      } else {
        subBlocks();
      }
      continue;
    }
    assert.equal(marker, 0x2c, `unexpected block ${marker} at ${at - 1}`);
    const frame = { x: u16(at), y: u16(at + 2), width: u16(at + 4), height: u16(at + 6), ...gce };
    const flags = bytes[at + 8];
    at += 9;
    assert.equal(flags & 0x40, 0, 'not interlaced');
    let table = out.globalTable;
    frame.localTable = false;
    if (flags & 0x80) {
      const size = 3 << ((flags & 7) + 1);
      table = bytes.subarray(at, at + size);
      at += size;
      frame.localTable = true;
    }
    assert.ok(table, 'frame has a colour table');
    frame.tableSize = table.length / 3;
    const minCode = bytes[at++];
    const data = subBlocks();
    // LZW
    const clear = 1 << minCode;
    const end = clear + 1;
    const prefix = new Int32Array(4096);
    const suffix = new Uint8Array(4096);
    const indices = new Uint8Array(frame.width * frame.height);
    const stack = [];
    let n = 0;
    let codeSize = minCode + 1;
    let next = end + 1;
    let prev = -1;
    let first = 0;
    let bits = 0;
    let bitCount = 0;
    let pos = 0;
    let ended = false;
    while (!ended) {
      while (bitCount < codeSize) {
        assert.ok(pos < data.length, 'LZW data ends with an end code');
        bits |= data[pos++] << bitCount;
        bitCount += 8;
      }
      let code = bits & ((1 << codeSize) - 1);
      bits >>>= codeSize;
      bitCount -= codeSize;
      if (code === clear) {
        codeSize = minCode + 1;
        next = end + 1;
        prev = -1;
        continue;
      }
      if (code === end) {
        ended = true;
        break;
      }
      const incoming = code;
      if (prev === -1) {
        assert.ok(code < clear, 'first code after clear is a literal');
        indices[n++] = code;
        first = code;
        prev = code;
        continue;
      }
      assert.ok(code <= next, `code ${code} is known (next ${next})`);
      if (code === next) {
        stack.push(first);
        code = prev;
      }
      while (code >= clear) {
        stack.push(suffix[code]);
        code = prefix[code];
      }
      first = code;
      stack.push(code);
      while (stack.length > 0) indices[n++] = stack.pop();
      if (next < 4096) {
        prefix[next] = prev;
        suffix[next] = first;
        next++;
        if (next === 1 << codeSize && codeSize < 12) codeSize++;
      }
      prev = incoming;
    }
    assert.equal(pos, data.length, 'no bytes after the end code');
    assert.equal(n, indices.length, 'LZW produced exactly width x height pixels');
    frame.indices = indices;
    frame.rgba = new Uint8Array(n * 4);
    for (let i = 0; i < n; i++) {
      const c = indices[i];
      assert.ok(c < frame.tableSize, 'index inside the colour table');
      if (c === frame.transparent) continue;
      frame.rgba.set([table[c * 3], table[c * 3 + 1], table[c * 3 + 2], 255], i * 4);
    }
    out.frames.push(frame);
    gce = null;
  }
  assert.equal(at, bytes.length, 'trailer is the last byte');
  return out;
}

/** What the encoder should show: alpha < 128 -> transparent black, otherwise opaque. */
function expected(frame) {
  const out = new Uint8Array(frame.rgba.length);
  for (let i = 0; i < out.length; i += 4) {
    if (frame.rgba[i + 3] < 128) continue;
    out.set([frame.rgba[i], frame.rgba[i + 1], frame.rgba[i + 2], 255], i);
  }
  return out;
}

function sprite(width, height, seed, colors = 6, transparent = true) {
  const rnd = lcg(seed);
  const pal = Array.from({ length: colors }, (unused, i) => [(i * 53 + seed * 9) & 255, (i * 97) & 255, (255 - i * 31) & 255]);
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const dx = x - width / 2;
      const dy = y - height / 2;
      if (transparent && dx * dx + dy * dy > (width * height) / 5) continue;
      const c = pal[Math.floor(rnd() * rnd() * colors)];
      rgba.set([c[0], c[1], c[2], 255], i);
    }
  }
  return { width, height, rgba, delayMs: 100 };
}

function truecolour(width, height, seed) {
  const rnd = lcg(seed);
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) rgba.set([rnd() * 256, rnd() * 256, rnd() * 256, rnd() < 0.1 ? 0 : 255], i * 4);
  return { width, height, rgba, delayMs: 50 };
}

const same = (a, b) => Buffer.compare(Buffer.from(a), Buffer.from(b)) === 0;

test('animated sprite: global palette, transparency, disposal 2, loop, exact pixels', () => {
  const frames = [1, 2, 3, 4].map((s) => sprite(24, 20, s));
  const gif = encodeGif(frames, { loop: 0 });
  const g = readGif(gif);
  assert.equal(g.width, 24);
  assert.equal(g.height, 20);
  assert.equal(g.loop, 0);
  assert.equal(g.frames.length, 4);
  assert.ok(g.globalTable);
  const transparentIndices = new Set();
  g.frames.forEach((frame, i) => {
    assert.equal(frame.localTable, false);
    assert.equal(frame.disposal, 2);
    assert.equal(frame.delayCs, 10);
    assert.ok(frame.transparent >= 0);
    transparentIndices.add(frame.transparent);
    assert.deepEqual([frame.x, frame.y, frame.width, frame.height], [0, 0, 24, 20]);
    assert.ok(same(frame.rgba, expected(frames[i])), `frame ${i}`);
  });
  assert.equal(transparentIndices.size, 1, 'one transparent index for the whole file');
});

test('LZW survives long runs, dictionary resets and noisy data', () => {
  // 300x300 noise over 200 colours fills the 4096-entry dictionary many times
  const rnd = lcg(99);
  const width = 300;
  const height = 300;
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const c = Math.floor(rnd() * 200);
    rgba.set([c, (c * 7) & 255, (c * 13) & 255, 255], i * 4);
  }
  const noisy = { width, height, rgba };
  let g = readGif(encodeGif([noisy]));
  assert.ok(same(g.frames[0].rgba, expected(noisy)));
  assert.equal(g.frames[0].transparent, -1);
  // one flat colour: longest possible matches (the KwKwK case on every step)
  const flat = { width: 257, height: 131, rgba: new Uint8ClampedArray(257 * 131 * 4).fill(255) };
  g = readGif(encodeGif([flat]));
  assert.ok(same(g.frames[0].rgba, expected(flat)));
  // two-colour stripes and a 2-colour checker
  const stripes = { width: 64, height: 64, rgba: new Uint8ClampedArray(64 * 64 * 4) };
  for (let i = 0; i < 64 * 64; i++) stripes.rgba.set(i % 3 === 0 || (i >> 6) % 5 === 0 ? [255, 0, 0, 255] : [0, 0, 255, 255], i * 4);
  g = readGif(encodeGif([stripes]));
  assert.ok(same(g.frames[0].rgba, expected(stripes)));
});

test('edge cases: 1x1, fully transparent, single colour, single frame has no loop block', () => {
  let g = readGif(encodeGif([{ width: 1, height: 1, rgba: Uint8ClampedArray.from([9, 8, 7, 255]) }]));
  assert.deepEqual(Array.from(g.frames[0].rgba), [9, 8, 7, 255]);
  assert.equal(g.loop, null);
  assert.equal(g.frames[0].delayCs, 10);

  g = readGif(encodeGif([{ width: 1, height: 1, rgba: Uint8ClampedArray.from([9, 8, 7, 0]) }]));
  assert.deepEqual(Array.from(g.frames[0].rgba), [0, 0, 0, 0]);

  const clear = { width: 5, height: 4, rgba: new Uint8ClampedArray(80) };
  g = readGif(encodeGif([clear, clear]));
  assert.equal(g.frames.length, 2);
  assert.ok(g.frames.every((f) => f.rgba.every((v) => v === 0)));

  const solid = { width: 5, height: 4, rgba: new Uint8ClampedArray(80).fill(200) };
  g = readGif(encodeGif([solid]));
  assert.ok(same(g.frames[0].rgba, expected(solid)));
});

test('alpha threshold: below 128 is transparent, 128 and above opaque', () => {
  const rgba = Uint8ClampedArray.from([1, 2, 3, 127, 4, 5, 6, 128, 7, 8, 9, 255, 10, 11, 12, 0]);
  const g = readGif(encodeGif([{ width: 4, height: 1, rgba }]));
  assert.deepEqual(Array.from(g.frames[0].rgba), [0, 0, 0, 0, 4, 5, 6, 255, 7, 8, 9, 255, 0, 0, 0, 0]);
});

test('exactly 256 opaque colours fit a global table; a transparent pixel pushes to quantising', () => {
  const rgba = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) rgba.set([i, 255 - i, (i * 5) & 255, 255], i * 4);
  const full = { width: 16, height: 16, rgba };
  let g = readGif(encodeGif([full, full]));
  assert.ok(g.globalTable);
  assert.equal(g.globalTable.length, 768);
  assert.ok(same(g.frames[1].rgba, expected(full)));

  // 256 opaque colours plus one transparent pixel = 257 entries: needs a quantised local table
  const holed = { width: 257, height: 1, rgba: new Uint8ClampedArray(257 * 4) };
  holed.rgba.set(rgba, 4);
  g = readGif(encodeGif([holed]));
  assert.equal(g.frames[0].localTable, true);
  assert.equal(g.frames[0].tableSize, 256);
  assert.equal(g.frames[0].rgba[3], 0);
  let exact = 0;
  for (let i = 1; i < 257; i++) if (same(g.frames[0].rgba.subarray(i * 4, i * 4 + 4), holed.rgba.subarray(i * 4, i * 4 + 4))) exact++;
  assert.ok(exact >= 250, `${exact} of 256 colours kept exactly`);
});

test('more than 256 colours: local palettes, quantised, close to the source', () => {
  const frames = [truecolour(48, 48, 1), truecolour(48, 48, 2), sprite(48, 48, 3)];
  const gif = encodeGif(frames);
  const g = readGif(gif);
  assert.equal(g.globalTable, null);
  assert.equal(g.frames.length, 3);
  g.frames.forEach((frame, f) => {
    assert.equal(frame.localTable, true);
    assert.ok(frame.tableSize <= 256);
    const want = expected(frames[f]);
    let error = 0;
    let count = 0;
    for (let i = 0; i < want.length; i += 4) {
      assert.equal(frame.rgba[i + 3], want[i + 3], 'transparency is exact');
      if (want[i + 3] === 0) continue;
      error += Math.abs(frame.rgba[i] - want[i]) + Math.abs(frame.rgba[i + 1] - want[i + 1]) + Math.abs(frame.rgba[i + 2] - want[i + 2]);
      count += 3;
    }
    // random RGB noise is the worst case for 255 colours; the third frame must be exact
    if (f === 2) assert.equal(error, 0);
    else assert.ok(error / count < 20, `mean channel error ${error / count}`);
  });
  assert.ok(same(gif, encodeGif(frames)), 'deterministic');
});

test('opts.palette becomes the global table and off-palette colours go to the nearest entry', () => {
  const palette = Uint8Array.from([0, 0, 0, 255, 255, 255, 255, 0, 0]);
  const rgba = Uint8ClampedArray.from([250, 10, 10, 255, 20, 20, 20, 255, 240, 240, 240, 255, 0, 0, 0, 0]);
  const g = readGif(encodeGif([{ width: 4, height: 1, rgba }], { palette }));
  assert.deepEqual(Array.from(g.globalTable.subarray(0, 9)), Array.from(palette));
  assert.deepEqual(Array.from(g.frames[0].rgba), [255, 0, 0, 255, 0, 0, 0, 255, 255, 255, 255, 255, 0, 0, 0, 0]);
  assert.equal(g.frames[0].transparent, 3);
  assert.throws(() => encodeGif([{ width: 4, height: 1, rgba }], { palette: new Uint8Array(0) }), /palette/);
  assert.throws(() => encodeGif([{ width: 4, height: 1, rgba }], { palette: new Uint8Array(4) }), /palette/);
});

test('delays: per frame, default, carried rounding, 20 ms floor', () => {
  const f = (delayMs) => ({ width: 2, height: 2, rgba: new Uint8ClampedArray(16).fill(255), delayMs });
  let g = readGif(encodeGif([f(100), f(250), f(40), f(undefined)], { delayMs: 70 }));
  assert.deepEqual(g.frames.map((x) => x.delayCs), [10, 25, 4, 7]);
  // 12 fps = 83.33 ms: 8,8,9 repeating, 12 frames = exactly 1 s
  g = readGif(encodeGif(Array.from({ length: 12 }, () => f(1000 / 12))));
  assert.equal(g.frames.reduce((sum, x) => sum + x.delayCs, 0), 100);
  assert.ok(g.frames.every((x) => x.delayCs === 8 || x.delayCs === 9));
  g = readGif(encodeGif([f(0), f(5)]));
  assert.deepEqual(g.frames.map((x) => x.delayCs), [2, 2]);
});

test('loop option', () => {
  const f = { width: 2, height: 2, rgba: new Uint8ClampedArray(16).fill(255) };
  assert.equal(readGif(encodeGif([f, f])).loop, 0);
  assert.equal(readGif(encodeGif([f, f], { loop: 3 })).loop, 3);
  assert.equal(readGif(encodeGif([f, f], { loop: -1 })).loop, null);
  assert.throws(() => encodeGif([f, f], { loop: 1.5 }), /loop/);
});

test('scale option enlarges with nearest neighbour', () => {
  const rgba = Uint8ClampedArray.from([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 0, 0, 0, 0]);
  const g = readGif(encodeGif([{ width: 2, height: 2, rgba }], { scale: 3 }));
  assert.equal(g.width, 6);
  assert.equal(g.height, 6);
  const px = (x, y) => Array.from(g.frames[0].rgba.subarray((y * 6 + x) * 4, (y * 6 + x) * 4 + 4));
  assert.deepEqual(px(0, 0), [255, 0, 0, 255]);
  assert.deepEqual(px(2, 2), [255, 0, 0, 255]);
  assert.deepEqual(px(3, 2), [0, 255, 0, 255]);
  assert.deepEqual(px(2, 3), [0, 0, 255, 255]);
  assert.deepEqual(px(5, 5), [0, 0, 0, 0]);
  assert.throws(() => encodeGif([{ width: 2, height: 2, rgba }], { scale: 0 }), /scale/);
});

test('rejects bad input', () => {
  assert.throws(() => encodeGif([]), /at least one frame/);
  assert.throws(() => encodeGif(null), /at least one frame/);
  const a = { width: 2, height: 2, rgba: new Uint8ClampedArray(16) };
  assert.throws(() => encodeGif([a, { width: 3, height: 2, rgba: new Uint8ClampedArray(24) }]), /frame 1 is 3x2/);
  assert.throws(() => encodeGif([{ width: 2, height: 2, rgba: new Uint8ClampedArray(15) }]), /16 bytes/);
  assert.throws(() => encodeGif([{ width: 0, height: 2, rgba: new Uint8ClampedArray(0) }]), /positive integers/);
});

test('output is deterministic', () => {
  const frames = [1, 2, 3].map((s) => sprite(32, 32, s, 12));
  assert.ok(same(encodeGif(frames), encodeGif(frames)));
});

test('ImageMagick agrees on frame count, size, delays, disposal, loop and pixels', im, () => {
  const frames = [1, 2, 3, 4, 5].map((s) => sprite(40, 36, s, 9));
  frames.forEach((frame, i) => { frame.delayMs = [80, 120, 500, 80, 30][i]; });
  const file = `${TMP}sprite.gif`;
  writeFileSync(file, encodeGif(frames, { loop: 0 }));
  const info = execFileSync('identify', ['-format', '%m %wx%h %T %D %n|', file]).toString().split('|').filter(Boolean);
  assert.equal(info.length, 5);
  assert.deepEqual(info.map((line) => line.split(' ')[2]), ['8', '12', '50', '8', '3']);
  for (const line of info) {
    const [fmt, size, , dispose, count] = line.split(' ');
    assert.equal(fmt, 'GIF');
    assert.equal(size, '40x36');
    assert.equal(dispose, 'Background');
    assert.equal(count, '5');
  }
  assert.match(execFileSync('identify', ['-verbose', `${file}[0]`]).toString(), /Iterations: 0/);
  frames.forEach((frame, i) => {
    const px = execFileSync('convert', [`${file}[${i}]`, '-depth', '8', 'rgba:-']);
    const want = expected(frame);
    assert.equal(px.length, want.length);
    for (let p = 0; p < want.length; p += 4) {
      assert.equal(px[p + 3], want[p + 3], `frame ${i} alpha at ${p / 4}`);
      if (want[p + 3] === 0) continue;
      assert.ok(px[p] === want[p] && px[p + 1] === want[p + 1] && px[p + 2] === want[p + 2], `frame ${i} pixel ${p / 4}`);
    }
  });

  // local palettes + big LZW streams
  const big = [truecolour(120, 90, 4), truecolour(120, 90, 5)];
  const bigFile = `${TMP}truecolour.gif`;
  const bigGif = encodeGif(big, { loop: 2 });
  writeFileSync(bigFile, bigGif);
  assert.equal(execFileSync('identify', ['-format', '%n ', bigFile]).toString().trim(), '2 2');
  // ImageMagick reports a non-zero NETSCAPE repeat count plus one (the first play-through).
  assert.match(execFileSync('identify', ['-verbose', `${bigFile}[0]`]).toString(), /Iterations: 3/);
  assert.equal(readGif(bigGif).loop, 2);
  const ours = readGif(bigGif);
  big.forEach((frame, i) => {
    const px = execFileSync('convert', [`${bigFile}[${i}]`, '-depth', '8', 'rgba:-']);
    for (let p = 0; p < px.length; p += 4) {
      assert.equal(px[p + 3], ours.frames[i].rgba[p + 3]);
      if (px[p + 3] === 0) continue;
      assert.ok(px[p] === ours.frames[i].rgba[p] && px[p + 1] === ours.frames[i].rgba[p + 1] && px[p + 2] === ours.frames[i].rgba[p + 2]);
    }
  });

  // opaque animation, scaled
  const solid = [1, 2].map((s) => sprite(16, 16, s, 5, false));
  const solidFile = `${TMP}solid.gif`;
  writeFileSync(solidFile, encodeGif(solid, { scale: 4 }));
  assert.equal(execFileSync('identify', ['-format', '%wx%h ', solidFile]).toString().trim(), '64x64 64x64');
  const px = execFileSync('convert', [`${solidFile}[1]`, '-sample', '25%', '-depth', '8', 'rgba:-']);
  assert.ok(same(px, expected(solid[1])));
});
