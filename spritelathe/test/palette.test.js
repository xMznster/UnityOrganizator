import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hexToRgb, rgbToHex, paletteFromHexList, paletteToHexList, srgbToOklab, oklabToSrgb,
  buildPalette, applyPalette, nearestPaletteIndex, parsePalette, paletteFromImage, serializePalette,
} from '../src/core/palette.js';
import { PALETTES, getPalette } from '../src/core/palettes-data.js';

function lcg(seed) {
  let s = seed >>> 0;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}

function image(width, height, fn) {
  const rgba = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) rgba.set(fn(x, y), (y * width + x) * 4);
  return { width, height, rgba };
}

const hexes = (palette) => paletteToHexList(palette);
const close = (a, b, eps, msg) => assert.ok(Math.abs(a - b) <= eps, `${msg ?? ''} ${a} vs ${b}`);

// ---------------------------------------------------------------------------
// hex / rgb
// ---------------------------------------------------------------------------

test('hexToRgb reads the usual spellings', () => {
  assert.deepEqual(hexToRgb('#ff8000'), [255, 128, 0]);
  assert.deepEqual(hexToRgb('FF8000'), [255, 128, 0]);
  assert.deepEqual(hexToRgb('0xff8000'), [255, 128, 0]);
  assert.deepEqual(hexToRgb('#f80'), [255, 136, 0]);
  assert.deepEqual(hexToRgb('  #000000 '), [0, 0, 0]);
  assert.deepEqual(hexToRgb('#11223344'), [0x11, 0x22, 0x33]);
  for (const bad of ['', '#ff80', 'red', '#gggggg', '#1234567']) assert.throws(() => hexToRgb(bad), /not a hex colour/);
  assert.throws(() => hexToRgb(0xff8000), /expected a string/);
});

test('rgbToHex pads, rounds and clamps', () => {
  assert.equal(rgbToHex(255, 128, 0), '#ff8000');
  assert.equal(rgbToHex(0, 0, 1), '#000001');
  assert.equal(rgbToHex(-5, 300, 127.6), '#00ff80');
  assert.equal(rgbToHex(NaN, 0, 0), '#000000');
  for (const hex of ['#000000', '#ffffff', '#1d2b53', '#0a0b0c']) assert.equal(rgbToHex(...hexToRgb(hex)), hex);
});

test('hex list <-> triplets', () => {
  const palette = paletteFromHexList(['#000000', '#fff', 'ab5236']);
  assert.ok(palette instanceof Uint8Array);
  assert.deepEqual(Array.from(palette), [0, 0, 0, 255, 255, 255, 0xab, 0x52, 0x36]);
  assert.deepEqual(paletteToHexList(palette), ['#000000', '#ffffff', '#ab5236']);
  assert.deepEqual(paletteToHexList(new Uint8Array(0)), []);
  assert.throws(() => paletteToHexList(new Uint8Array(4)), /triplets/);
});

// ---------------------------------------------------------------------------
// OKLab
// ---------------------------------------------------------------------------

test('srgbToOklab matches published reference values', () => {
  const cases = [
    [[255, 255, 255], [1, 0, 0]],
    [[0, 0, 0], [0, 0, 0]],
    [[255, 0, 0], [0.62796, 0.22486, 0.12585]],
    [[0, 255, 0], [0.86644, -0.23389, 0.1795]],
    [[0, 0, 255], [0.45201, -0.03246, -0.31153]],
  ];
  for (const [rgb, lab] of cases) {
    const got = srgbToOklab(...rgb);
    for (let i = 0; i < 3; i++) close(got[i], lab[i], 2e-4, `${rgb} component ${i}`);
  }
  // greys are neutral
  for (let v = 0; v < 256; v += 5) {
    const [, a, b] = srgbToOklab(v, v, v);
    close(a, 0, 1e-4);
    close(b, 0, 1e-4);
  }
  // lightness rises with grey level
  let last = -1;
  for (let v = 0; v < 256; v++) {
    const L = srgbToOklab(v, v, v)[0];
    assert.ok(L > last);
    last = L;
  }
});

test('oklabToSrgb inverts srgbToOklab for every tested colour and clips out-of-gamut input', () => {
  for (let r = 0; r < 256; r += 15) {
    for (let g = 0; g < 256; g += 15) {
      for (let b = 0; b < 256; b += 15) {
        assert.deepEqual(oklabToSrgb(...srgbToOklab(r, g, b)), [r, g, b]);
      }
    }
  }
  for (let v = 0; v < 256; v++) assert.deepEqual(oklabToSrgb(...srgbToOklab(v, v, v)), [v, v, v]);
  assert.deepEqual(oklabToSrgb(2, 0, 0), [255, 255, 255]);
  assert.deepEqual(oklabToSrgb(-1, 0, 0), [0, 0, 0]);
  const vivid = oklabToSrgb(0.6, 0.5, 0);
  assert.ok(vivid.every((v) => v >= 0 && v <= 255 && Number.isInteger(v)));
});

// ---------------------------------------------------------------------------
// buildPalette
// ---------------------------------------------------------------------------

test('buildPalette keeps every colour when they fit, sorted dark to light', () => {
  const frame = image(4, 1, (x) => [[255, 255, 255, 255], [0, 0, 0, 255], [200, 30, 30, 255], [0, 0, 0, 255]][x]);
  assert.deepEqual(hexes(buildPalette([frame], 16)), ['#000000', '#c81e1e', '#ffffff']);
  assert.deepEqual(hexes(buildPalette([frame], 3)), ['#000000', '#c81e1e', '#ffffff']);
  // bare RGBA buffers are accepted too
  assert.deepEqual(hexes(buildPalette([frame.rgba], 16)), ['#000000', '#c81e1e', '#ffffff']);
});

test('buildPalette edge cases: 1x1, single colour, fully transparent, no frames', () => {
  assert.deepEqual(hexes(buildPalette([image(1, 1, () => [7, 8, 9, 255])], 4)), ['#070809']);
  assert.deepEqual(hexes(buildPalette([image(9, 9, () => [7, 8, 9, 255])], 1)), ['#070809']);
  assert.equal(buildPalette([image(5, 5, () => [200, 0, 0, 0])], 8).length, 0);
  assert.equal(buildPalette([], 8).length, 0);
  // translucent pixels below the threshold are ignored, the threshold is configurable
  const soft = image(2, 1, (x) => (x ? [10, 10, 10, 255] : [250, 0, 0, 100]));
  assert.deepEqual(hexes(buildPalette([soft], 8)), ['#0a0a0a']);
  assert.deepEqual(hexes(buildPalette([soft], 8, { alphaThreshold: 50 })), ['#0a0a0a', '#fa0000']);
});

test('buildPalette validates its arguments', () => {
  const frame = image(1, 1, () => [1, 2, 3, 255]);
  assert.throws(() => buildPalette(frame, 8), /frames must be an array/);
  for (const n of [0, 257, 2.5, NaN, '8']) assert.throws(() => buildPalette([frame], n), /maxColors/);
  assert.throws(() => buildPalette([{ rgba: new Uint8Array(5) }], 8), /RGBA/);
  assert.throws(() => buildPalette([frame], 1, { reserve: ['#000000', '#ffffff'] }), /do not fit/);
});

test('buildPalette reduces to maxColors and uses all frames together', () => {
  const a = image(16, 16, (x, y) => [x * 16, y * 16, 0, 255]);
  const b = image(16, 16, (x, y) => [0, x * 16, y * 16, 255]);
  for (const n of [1, 2, 5, 16, 64, 256]) {
    const palette = buildPalette([a, b], n);
    assert.equal(palette.length, n * 3, `${n} colours`);
    assert.equal(new Set(hexes(palette)).size, n, 'no duplicates');
  }
  const both = hexes(buildPalette([a, b], 16));
  // colours from the second frame (blue-ish) are represented as well as the first (red-ish)
  assert.ok(both.some((h) => hexToRgb(h)[2] > 120), both.join(' '));
  assert.ok(both.some((h) => hexToRgb(h)[0] > 120), both.join(' '));
});

test('buildPalette is deterministic and independent of frame order', () => {
  const rnd = lcg(42);
  const frames = [0, 1, 2].map(() => image(40, 40, () => [rnd() * 256, rnd() * 256, rnd() * 256, rnd() < 0.2 ? 0 : 255]));
  const first = buildPalette(frames, 24);
  assert.deepEqual(Array.from(buildPalette(frames, 24)), Array.from(first));
  assert.deepEqual(Array.from(buildPalette([frames[2], frames[0], frames[1]], 24)), Array.from(first));
  // sorted dark to light
  let last = -1;
  for (let i = 0; i < first.length; i += 3) {
    const L = srgbToOklab(first[i], first[i + 1], first[i + 2])[0];
    assert.ok(L >= last - 1e-12);
    last = L;
  }
});

test('dark outline colours and small saturated accents survive heavy reduction', () => {
  const rnd = lcg(8);
  // 96x96 sprite: noisy grey-blue body (thousands of shades), 1px dark outline, 5x5 red eye,
  // 3x3 yellow highlight
  const outline = [26, 18, 38];
  const eye = [230, 30, 40];
  const spark = [255, 220, 60];
  const frame = image(96, 96, (x, y) => {
    const dx = x - 48;
    const dy = y - 48;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > 40) return [0, 0, 0, 0];
    if (d > 39) return [...outline, 255];
    if (Math.abs(x - 60) <= 2 && Math.abs(y - 40) <= 2) return [...eye, 255];
    if (Math.abs(x - 30) <= 1 && Math.abs(y - 30) <= 1) return [...spark, 255];
    const shade = 90 + dx + dy * 0.5 + rnd() * 20;
    return [shade * 0.8, shade * 0.9, shade + 20, 255];
  });
  for (const n of [6, 8, 16, 32]) {
    const list = hexes(buildPalette([frame], n));
    assert.equal(list.length, n);
    assert.ok(list.includes(rgbToHex(...outline)), `outline in ${n}: ${list.join(' ')}`);
    assert.ok(list.includes(rgbToHex(...eye)), `eye in ${n}: ${list.join(' ')}`);
    assert.ok(list.includes(rgbToHex(...spark)), `highlight in ${n}: ${list.join(' ')}`);
  }
});

test('flat cel-shaded bands come out as the exact rendered colours', () => {
  // four flat bands with a few anti-aliased in-between pixels
  const bands = [[40, 30, 60], [90, 70, 120], [160, 130, 180], [230, 220, 240]];
  const frame = image(64, 64, (x, y) => {
    const band = Math.floor(x / 16);
    if (x % 16 === 15 && band < 3 && y % 4 === 0) {
      return [(bands[band][0] + bands[band + 1][0]) >> 1, (bands[band][1] + bands[band + 1][1]) >> 1, (bands[band][2] + bands[band + 1][2]) >> 1, 255];
    }
    return [...bands[band], 255];
  });
  assert.deepEqual(hexes(buildPalette([frame], 4)), bands.map((c) => rgbToHex(...c)));
});

test('opts.reserve colours are in the palette exactly and count toward maxColors', () => {
  const rnd = lcg(3);
  const frame = image(64, 64, () => [rnd() * 256, rnd() * 256, rnd() * 256, 255]);
  const reserve = ['#ff00ff', '#010203'];
  for (const n of [2, 3, 8, 32]) {
    const list = hexes(buildPalette([frame], n, { reserve }));
    assert.equal(list.length, n);
    for (const c of reserve) assert.ok(list.includes(c), `${c} in ${n}`);
  }
  // as triplets, with duplicates, and when the frame has few colours
  const triplets = Uint8Array.from([255, 0, 255, 255, 0, 255]);
  const small = image(2, 1, (x) => (x ? [0, 0, 0, 255] : [255, 0, 255, 255]));
  assert.deepEqual(hexes(buildPalette([small], 8, { reserve: triplets })), ['#000000', '#ff00ff']);
  assert.deepEqual(hexes(buildPalette([], 8, { reserve: '#123456' })), ['#123456']);
});

test('more than 256 and more than 4096 distinct colours', () => {
  const rnd = lcg(77);
  const big = image(200, 200, () => [rnd() * 256, rnd() * 256, rnd() * 256, 255]);
  const p256 = buildPalette([big], 256);
  assert.equal(p256.length, 768);
  assert.equal(new Set(hexes(p256)).size, 256);
  const p16 = buildPalette([big], 16);
  assert.equal(p16.length, 48);
  // the 16 colours spread over the cube: mean error is far below that of a single colour
  const mapped = big.rgba.slice();
  applyPalette(mapped, 200, 200, p16);
  let error = 0;
  for (let i = 0; i < mapped.length; i++) error += Math.abs(mapped[i] - big.rgba[i]);
  assert.ok(error / (200 * 200 * 3) < 45, `mean channel error ${error / (200 * 200 * 3)}`);
  assert.deepEqual(Array.from(buildPalette([big], 16)), Array.from(p16));
});

// ---------------------------------------------------------------------------
// applyPalette
// ---------------------------------------------------------------------------

const BW = Uint8Array.from([0, 0, 0, 255, 255, 255]);

test('applyPalette maps to the nearest colour in place and never touches alpha', () => {
  const palette = paletteFromHexList(['#000000', '#ffffff', '#ff0000', '#0000ff']);
  const rgba = Uint8ClampedArray.from([
    250, 10, 5, 255, 10, 20, 240, 200, 30, 30, 30, 1, 240, 250, 245, 128, 77, 88, 99, 0,
  ]);
  const out = applyPalette(rgba, 5, 1, palette);
  assert.equal(out, rgba, 'returns the same buffer');
  assert.deepEqual(Array.from(rgba), [
    255, 0, 0, 255, 0, 0, 255, 200, 0, 0, 0, 1, 255, 255, 255, 128,
    77, 88, 99, 0, // alpha 0: left alone, hidden rgb included
  ]);
});

test('applyPalette leaves palette colours unchanged, with and without dithering', () => {
  const pico = paletteFromHexList(getPalette('pico-8').colors);
  for (const dither of ['none', 'bayer2', 'bayer4', 'bayer8']) {
    const frame = image(16, 16, (x, y) => [...pico.subarray(((x + y) % 16) * 3, ((x + y) % 16) * 3 + 3), 255]);
    const before = frame.rgba.slice();
    applyPalette(frame.rgba, 16, 16, pico, { dither });
    assert.deepEqual(Array.from(frame.rgba), Array.from(before), dither);
  }
});

test('applyPalette output only contains palette colours', () => {
  const rnd = lcg(5);
  const palette = paletteFromHexList(getPalette('sweetie-16').colors);
  const allowed = new Set(hexes(palette));
  for (const dither of ['none', 'bayer2', 'bayer4', 'bayer8']) {
    const frame = image(64, 64, () => [rnd() * 256, rnd() * 256, rnd() * 256, 255]);
    applyPalette(frame.rgba, 64, 64, palette, { dither, strength: 1 });
    for (let i = 0; i < frame.rgba.length; i += 4) {
      assert.ok(allowed.has(rgbToHex(frame.rgba[i], frame.rgba[i + 1], frame.rgba[i + 2])));
    }
  }
});

test('nearest colour is judged perceptually (OKLab), not in raw RGB', () => {
  // mid grey 119 is perceptually halfway between black and white; RGB distance would call
  // everything below 128 "black"
  assert.equal(nearestPaletteIndex(BW, 100, 100, 100), 0);
  assert.equal(nearestPaletteIndex(BW, 125, 125, 125), 1);
  // a dark saturated blue is nearer to black than to mid blue-grey in lightness terms
  const palette = paletteFromHexList(['#000000', '#7f7f7f', '#0000ff']);
  assert.equal(nearestPaletteIndex(palette, 0, 0, 200), 2);
  assert.equal(nearestPaletteIndex(palette, 20, 20, 30), 0);
  // exact matches, first of duplicates
  assert.equal(nearestPaletteIndex(Uint8Array.from([5, 5, 5, 9, 9, 9, 9, 9, 9]), 9, 9, 9), 1);
});

test('single-colour palette, empty palette, bad arguments', () => {
  const frame = image(3, 3, (x, y) => [x * 100, y * 100, 50, 255]);
  applyPalette(frame.rgba, 3, 3, Uint8Array.from([1, 2, 3]), { dither: 'bayer4' });
  for (let i = 0; i < frame.rgba.length; i += 4) assert.deepEqual(Array.from(frame.rgba.subarray(i, i + 4)), [1, 2, 3, 255]);
  assert.throws(() => applyPalette(frame.rgba, 3, 3, new Uint8Array(0)), /palette is empty/);
  assert.throws(() => applyPalette(frame.rgba, 3, 3, new Uint8Array(257 * 3)), /limit is 256/);
  assert.throws(() => applyPalette(frame.rgba, 3, 3, new Uint8Array(5)), /triplets/);
  assert.throws(() => applyPalette(frame.rgba, 3, 3, BW, { dither: 'floyd' }), /unknown dither/);
  assert.throws(() => applyPalette(frame.rgba, 2, 3, BW), /expected 24 bytes/);
  assert.throws(() => nearestPaletteIndex(new Uint8Array(0), 1, 2, 3), /empty/);
  // zero-sized image is a no-op
  assert.equal(applyPalette(new Uint8ClampedArray(0), 0, 0, BW).length, 0);
});

function whiteShare(grey, dither, strength = 1, size = 16) {
  const frame = image(size, size, () => [grey, grey, grey, 255]);
  applyPalette(frame.rgba, size, size, BW, { dither, strength });
  let white = 0;
  for (let i = 0; i < frame.rgba.length; i += 4) if (frame.rgba[i] === 255) white++;
  return white / (size * size);
}

test('ordered dithering mixes two colours in proportion and follows a gradient monotonically', () => {
  for (const dither of ['bayer2', 'bayer4', 'bayer8']) {
    assert.equal(whiteShare(0, dither), 0);
    assert.equal(whiteShare(255, dither), 1);
    let last = 0;
    let steps = 0;
    for (let grey = 0; grey < 256; grey++) {
      const share = whiteShare(grey, dither);
      assert.ok(share >= last, `${dither}: share falls at grey ${grey}`);
      if (share > last) steps++;
      last = share;
    }
    assert.equal(steps, { bayer2: 4, bayer4: 16, bayer8: 64 }[dither], `${dither} has that many levels`);
  }
  // perceptual mid grey gives an even mix
  const mid = whiteShare(119, 'bayer4');
  assert.ok(mid >= 0.4 && mid <= 0.6, `share at mid grey: ${mid}`);
});

test('dither pattern is anchored to pixel coordinates', () => {
  // same colour everywhere: pixel (x, y) must not depend on the image it sits in
  const full = image(16, 16, () => [119, 119, 119, 255]);
  applyPalette(full.rgba, 16, 16, BW, { dither: 'bayer4' });
  const at = (x, y) => full.rgba[(y * 16 + x) * 4];
  // period 4 in both directions
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) assert.equal(at(x, y), at(x % 4, y % 4));
  // a sparse frame (sprite moved, other pixels transparent) gets the same values at the same coordinates
  const sparse = image(16, 16, (x, y) => ((x * 7 + y * 3) % 5 === 0 ? [119, 119, 119, 255] : [0, 0, 0, 0]));
  applyPalette(sparse.rgba, 16, 16, BW, { dither: 'bayer4' });
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const i = (y * 16 + x) * 4;
      if (sparse.rgba[i + 3] === 255) assert.equal(sparse.rgba[i], at(x, y));
    }
  }
  // bayer2 at an even mix is a checkerboard
  const checker = image(4, 4, () => [119, 119, 119, 255]);
  applyPalette(checker.rgba, 4, 4, BW, { dither: 'bayer2' });
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) assert.equal(checker.rgba[(y * 4 + x) * 4], checker.rgba[0] === 255 ? ((x + y) % 2 ? 0 : 255) : ((x + y) % 2 ? 255 : 0));
});

test('strength scales the dithered band; 0 equals no dithering', () => {
  const rnd = lcg(12);
  const palette = paletteFromHexList(getPalette('dawnbringer-16').colors);
  const source = image(48, 48, () => [rnd() * 256, rnd() * 256, rnd() * 256, 255]);
  const run = (opts) => {
    const copy = source.rgba.slice();
    applyPalette(copy, 48, 48, palette, opts);
    return copy;
  };
  const none = run({ dither: 'none' });
  assert.deepEqual(Array.from(run({ dither: 'bayer8', strength: 0 })), Array.from(none));
  const changed = (a) => {
    let n = 0;
    for (let i = 0; i < a.length; i += 4) if (a[i] !== none[i] || a[i + 1] !== none[i + 1] || a[i + 2] !== none[i + 2]) n++;
    return n;
  };
  const weak = changed(run({ dither: 'bayer8', strength: 0.25 }));
  const half = changed(run({ dither: 'bayer8', strength: 0.5 }));
  const full = changed(run({ dither: 'bayer8', strength: 1 }));
  assert.ok(weak > 0 && weak < half && half < full, `${weak} < ${half} < ${full}`);
  // default strength is 1; out-of-range values are clamped
  assert.deepEqual(Array.from(run({ dither: 'bayer8' })), Array.from(run({ dither: 'bayer8', strength: 1 })));
  assert.deepEqual(Array.from(run({ dither: 'bayer8', strength: 7 })), Array.from(run({ dither: 'bayer8', strength: 1 })));
  // quarter-strength: only greys near the midpoint dither
  assert.equal(whiteShare(60, 'bayer4', 0.25), 0);
  assert.equal(whiteShare(200, 'bayer4', 0.25), 1);
  const share = whiteShare(119, 'bayer4', 0.25);
  assert.ok(share > 0 && share < 1);
});

test('dithering improves the average colour of a gradient', () => {
  const palette = paletteFromHexList(['#000000', '#555555', '#aaaaaa', '#ffffff']);
  const source = image(256, 8, (x) => [x, x, x, 255]);
  const linearMean = (rgba, x0) => {
    let sum = 0;
    for (let y = 0; y < 8; y++) for (let x = x0; x < x0 + 8; x++) sum += srgbToOklab(rgba[(y * 256 + x) * 4], 0, 0)[0];
    return sum / 64;
  };
  const plain = source.rgba.slice();
  const dithered = source.rgba.slice();
  applyPalette(plain, 256, 8, palette);
  applyPalette(dithered, 256, 8, palette, { dither: 'bayer8' });
  let errPlain = 0;
  let errDithered = 0;
  for (let x0 = 0; x0 < 256; x0 += 8) {
    const want = linearMean(source.rgba, x0);
    errPlain += Math.abs(linearMean(plain, x0) - want);
    errDithered += Math.abs(linearMean(dithered, x0) - want);
  }
  assert.ok(errDithered < errPlain * 0.5, `dithered ${errDithered} vs plain ${errPlain}`);
});

test('applyPalette is deterministic, order independent and fast', () => {
  const rnd = lcg(31);
  const palette = paletteFromHexList(getPalette('endesga-32').colors);
  const source = image(512, 512, (x, y) => [x >> 1, y >> 1, rnd() * 256, 255]);
  const a = source.rgba.slice();
  const start = performance.now();
  applyPalette(a, 512, 512, palette, { dither: 'bayer4' });
  const cold = performance.now() - start;
  const b = source.rgba.slice();
  const again = performance.now();
  applyPalette(b, 512, 512, palette, { dither: 'bayer4' });
  const warm = performance.now() - again;
  assert.deepEqual(Buffer.from(a.buffer), Buffer.from(b.buffer));
  // 262144 truecolour pixels; generous limits so slow CI machines pass
  assert.ok(cold < 3000, `cold run took ${cold.toFixed(0)} ms`);
  assert.ok(warm < 500, `cached run took ${warm.toFixed(0)} ms`);
  // another palette in between must not poison the cache
  applyPalette(source.rgba.slice(), 512, 512, BW);
  const c = source.rgba.slice();
  applyPalette(c, 512, 512, palette, { dither: 'bayer4' });
  assert.deepEqual(Buffer.from(a.buffer), Buffer.from(c.buffer));
  // a palette edited in place is seen as a new palette
  const mutable = Uint8Array.from([0, 0, 0, 255, 255, 255]);
  assert.equal(nearestPaletteIndex(mutable, 250, 250, 250), 1);
  mutable.set([250, 250, 250], 0);
  assert.equal(nearestPaletteIndex(mutable, 250, 250, 250), 0);
});

// ---------------------------------------------------------------------------
// Palette files
// ---------------------------------------------------------------------------

test('parsePalette: Lospec .hex', () => {
  const p = parsePalette('1a1c2c\n5d275d\r\nB13E53\n\n', 'downloads/sweetie-16.hex');
  assert.equal(p.format, 'hex');
  assert.equal(p.name, 'sweetie-16');
  assert.deepEqual(hexes(p.palette), ['#1a1c2c', '#5d275d', '#b13e53']);
  assert.deepEqual(hexes(parsePalette('#ff0000, #00ff00 0x0000ff').palette), ['#ff0000', '#00ff00', '#0000ff']);
  assert.equal(parsePalette('ff0000').name, 'Custom palette');
});

test('parsePalette: Paint.NET .txt (AARRGGBB with ; comments)', () => {
  const p = parsePalette(';paint.net Palette File\n;Palette Name: Test\nFF1A1C2C\nFF5D275D\n', 'C:\\pal\\test.txt');
  assert.equal(p.format, 'hex');
  assert.equal(p.name, 'test');
  assert.deepEqual(hexes(p.palette), ['#1a1c2c', '#5d275d']);
});

test('parsePalette: GIMP .gpl', () => {
  const text = 'GIMP Palette\nName: My Ramp\nColumns: 4\n# comment\n  0   0   0\tBlack\n255 128   0 Orange peel\n 29  43  83\n';
  const p = parsePalette(text, 'ignored.gpl');
  assert.equal(p.format, 'gpl');
  assert.equal(p.name, 'My Ramp');
  assert.deepEqual(hexes(p.palette), ['#000000', '#ff8000', '#1d2b53']);
  assert.equal(parsePalette('GIMP Palette\n1 2 3\n', 'dir/ramp.gpl').name, 'ramp');
  assert.throws(() => parsePalette('GIMP Palette\n1 2 300\n'), /0 to 255/);
  assert.throws(() => parsePalette('GIMP Palette\nwhat is this\n'), /cannot read GIMP palette line/);
});

test('parsePalette: JASC .pal', () => {
  const p = parsePalette('JASC-PAL\r\n0100\r\n3\r\n0 0 0\r\n255 255 255\r\n171 82 54\r\n', 'pico.pal');
  assert.equal(p.format, 'pal');
  assert.equal(p.name, 'pico');
  assert.deepEqual(hexes(p.palette), ['#000000', '#ffffff', '#ab5236']);
  assert.throws(() => parsePalette('JASC-PAL\n0100\n1\n0 0\n'), /cannot read JASC palette line/);
});

test('parsePalette: free text with #rrggbb / #rgb, duplicates dropped, order kept', () => {
  const text = 'My colours: skin #ffccaa; shadow #1d2b53, again #FFCCAA and short #f00. Issue #12 is not a colour, nor #abcdefg.';
  const p = parsePalette(text, 'notes.md');
  assert.equal(p.format, 'text');
  assert.deepEqual(hexes(p.palette), ['#ffccaa', '#1d2b53', '#ff0000']);
});

test('parsePalette errors: nothing found, too many colours, wrong type', () => {
  assert.throws(() => parsePalette('no colours here'), /no colours found/);
  assert.throws(() => parsePalette(''), /no colours found/);
  assert.throws(() => parsePalette(new Uint8Array(3)), /as text/);
  const many = Array.from({ length: 257 }, (unused, i) => (i * 4099 + 1).toString(16).padStart(6, '0')).join('\n');
  assert.throws(() => parsePalette(many), /257 colours; the limit is 256/);
  const max = Array.from({ length: 256 }, (unused, i) => (i * 4099 + 1).toString(16).padStart(6, '0')).join('\n');
  assert.equal(parsePalette(max).palette.length, 768);
});

test('paletteFromImage lists colours in reading order', () => {
  const strip = image(4, 2, (x, y) => [[0, 0, 0, 255], [255, 0, 0, 255], [255, 0, 0, 255], [0, 0, 255, 255]][x].map((v, i) => (i === 3 && y === 1 && x === 0 ? 0 : v)));
  assert.deepEqual(hexes(paletteFromImage(strip.rgba)), ['#000000', '#ff0000', '#0000ff']);
  assert.deepEqual(hexes(paletteFromImage(strip)), ['#000000', '#ff0000', '#0000ff']);
  assert.equal(paletteFromImage(new Uint8Array(8)).length, 0);
  const rnd = lcg(2);
  const photo = image(40, 40, () => [rnd() * 256, rnd() * 256, rnd() * 256, 255]);
  assert.throws(() => paletteFromImage(photo.rgba), /more than 256 colours/);
  assert.throws(() => paletteFromImage(new Uint8Array(5)), /RGBA/);
});

test('serializePalette writes hex, gpl and pal that parse back to the same palette', () => {
  const palette = paletteFromHexList(getPalette('pico-8').colors);
  const hex = serializePalette(palette, 'hex');
  assert.equal(hex.split('\n')[0], '000000');
  assert.equal(hex.split('\n').length, 17);
  assert.equal(serializePalette(palette), hex, 'hex is the default');
  const gpl = serializePalette(palette, 'gpl', 'PICO-8');
  assert.ok(gpl.startsWith('GIMP Palette\nName: PICO-8\nColumns: 16\n#\n'));
  assert.ok(gpl.includes(' 29  43  83\t1d2b53\n'));
  const pal = serializePalette(palette, 'pal');
  assert.ok(pal.startsWith('JASC-PAL\r\n0100\r\n16\r\n0 0 0\r\n29 43 83\r\n'));
  for (const text of [hex, gpl, pal]) {
    assert.deepEqual(Array.from(parsePalette(text).palette), Array.from(palette));
  }
  assert.equal(parsePalette(gpl).name, 'PICO-8');
  assert.equal(serializePalette(palette, 'hex'), serializePalette(palette, 'hex'));
  assert.throws(() => serializePalette(palette, 'ase'), /unknown format/);
  assert.throws(() => serializePalette(new Uint8Array(2)), /triplets/);
});

// ---------------------------------------------------------------------------
// Preset data
// ---------------------------------------------------------------------------

test('preset palettes are well formed', () => {
  const ids = new Set();
  for (const p of PALETTES) {
    assert.match(p.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(p.id), `duplicate id ${p.id}`);
    ids.add(p.id);
    assert.ok(p.name && p.author && p.source, `${p.id} has name, author and source`);
    assert.ok(p.colors.length >= 2 && p.colors.length <= 256);
    for (const c of p.colors) assert.match(c, /^#[0-9a-f]{6}$/, `${p.id} ${c}`);
    assert.equal(new Set(p.colors).size, p.colors.length, `${p.id} has no duplicate colours`);
    assert.equal(paletteFromHexList(p.colors).length, p.colors.length * 3);
  }
  assert.equal(getPalette('nope'), null);
  const sizes = Object.fromEntries(PALETTES.map((p) => [p.id, p.colors.length]));
  for (const [id, n] of Object.entries({
    'pico-8': 16, 'dawnbringer-16': 16, 'dawnbringer-32': 32, 'sweetie-16': 16, 'endesga-32': 32,
    'nintendo-gameboy-bgb': 4, 'color-graphics-adapter': 16, '1bit-black-and-white': 2,
  })) assert.equal(sizes[id], n, id);
  assert.ok(PALETTES.some((p) => p.author === 'Spritelathe'));
});

test('preset palettes hold the well-known values', () => {
  assert.deepEqual(getPalette('pico-8').colors, [
    '#000000', '#1d2b53', '#7e2553', '#008751', '#ab5236', '#5f574f', '#c2c3c7', '#fff1e8',
    '#ff004d', '#ffa300', '#ffec27', '#00e436', '#29adff', '#83769c', '#ff77a8', '#ffccaa',
  ]);
  assert.deepEqual(getPalette('sweetie-16').colors, [
    '#1a1c2c', '#5d275d', '#b13e53', '#ef7d57', '#ffcd75', '#a7f070', '#38b764', '#257179',
    '#29366f', '#3b5dc9', '#41a6f6', '#73eff7', '#f4f4f4', '#94b0c2', '#566c86', '#333c57',
  ]);
  assert.deepEqual(getPalette('nintendo-gameboy-bgb').colors, ['#081820', '#346856', '#88c070', '#e0f8d0']);
  assert.deepEqual(getPalette('1bit-black-and-white').colors, ['#000000', '#ffffff']);
  assert.deepEqual(getPalette('dawnbringer-16').colors.slice(0, 4), ['#140c1c', '#442434', '#30346d', '#4e4a4e']);
  assert.deepEqual(getPalette('color-graphics-adapter').colors.slice(-2), ['#aa5500', '#ffff55']);
});
