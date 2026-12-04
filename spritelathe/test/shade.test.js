import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderFrame, resolveStyle, createScratch, STYLE_DEFAULTS, groundFromSoup } from '../src/core/render.js';
import { bandLevel, lightDirectionView, parseColor, colorMatrix } from '../src/core/shade.js';

function pixelView(width, height, extra = {}) {
  return { yaw: 0, pitch: 0, center: [0, 0, 0], worldHeight: height, width, height, ...extra };
}

function soupFrom(positions, normals, indices, triObject) {
  const n = indices.length / 3;
  return {
    positions: new Float32Array(positions), normals: new Float32Array(normals), uvs: null, colors: null,
    indices: new Uint32Array(indices), triMaterial: new Uint16Array(n), triObject: new Uint16Array(triObject || n),
    vertexCount: positions.length / 3, triangleCount: n,
  };
}

// axis-aligned rectangles facing the camera: [x0, y0, x1, y1, z, objectId]
function rects(list) {
  const positions = [], normals = [], indices = [], objects = [];
  list.forEach(([x0, y0, x1, y1, z, id]) => {
    const b = positions.length / 3;
    positions.push(x0, y0, z, x1, y0, z, x1, y1, z, x0, y1, z);
    for (let i = 0; i < 4; i++) normals.push(0, 0, 1);
    indices.push(b, b + 1, b + 2, b, b + 2, b + 3);
    objects.push(id || 0, id || 0);
  });
  return soupFrom(positions, normals, indices, objects);
}

// UV sphere with smooth normals
function sphere(radius, segments = 24) {
  const positions = [], normals = [], indices = [];
  for (let i = 0; i <= segments; i++) {
    const phi = (Math.PI * i) / segments;
    for (let j = 0; j <= segments; j++) {
      const theta = (2 * Math.PI * j) / segments;
      const n = [Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)];
      normals.push(...n);
      positions.push(n[0] * radius, n[1] * radius, n[2] * radius);
    }
  }
  const row = segments + 1;
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < segments; j++) {
      const a = i * row + j, b = a + row;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
    }
  }
  return soupFrom(positions, normals, indices);
}

const MAT = (o = {}) => ({
  name: 'm', color: [1, 1, 1], opacity: 1, map: null, emissive: [0, 0, 0], doubleSided: false,
  alphaTest: 0, transparent: false, unlit: false, useVertexColors: false, ...o,
});
const PLAIN = { outline: 'none', innerLines: false, cleanup: false, hueShift: 0, supersample: 1 };
const px = (f, x, y) => Array.from(f.rgba.subarray((y * f.width + x) * 4, (y * f.width + x) * 4 + 4));
const colours = (f) => {
  const set = new Set();
  for (let i = 0; i < f.rgba.length; i += 4) if (f.rgba[i + 3] === 255) set.add((f.rgba[i] << 16) | (f.rgba[i + 1] << 8) | f.rgba[i + 2]);
  return set;
};
const hash = (bytes) => {
  let h = 2166136261;
  for (let i = 0; i < bytes.length; i++) h = Math.imul(h ^ bytes[i], 16777619) >>> 0;
  return h;
};

test('STYLE_DEFAULTS describes every option; resolveStyle fills, clamps and validates', () => {
  for (const [key, spec] of Object.entries(STYLE_DEFAULTS)) {
    assert.ok(['render', 'light', 'color', 'outline', 'shadow'].includes(spec.group), key);
    assert.ok(typeof spec.label === 'string' && typeof spec.doc === 'string' && spec.doc.length > 10, key);
    assert.notEqual(spec.default, undefined, key);
    if (spec.type === 'int' || spec.type === 'number') {
      assert.ok(spec.min <= spec.default && spec.default <= spec.max && spec.step > 0, key);
    } else if (spec.type === 'enum') {
      assert.ok(spec.values.includes(spec.default), key);
    } else {
      assert.ok(spec.type === 'boolean' || spec.type === 'color', key);
    }
  }
  const s = resolveStyle();
  assert.deepEqual(Object.keys(s).sort(), Object.keys(STYLE_DEFAULTS).sort());
  assert.equal(s.supersample, 3);
  assert.equal(s.downsample, 'dominant');
  assert.equal(s.coverage, 0.5);
  assert.equal(resolveStyle(s), s);
  assert.equal(resolveStyle({ supersample: 9 }).supersample, 4);
  assert.equal(resolveStyle({ bands: 2.6 }).bands, 3);
  assert.equal(resolveStyle({ ambient: -3 }).ambient, 0);
  assert.throws(() => resolveStyle({ nope: 1 }), /Unknown style option "nope"/);
  assert.throws(() => resolveStyle({ outline: 'thick' }), /must be one of/);
  assert.throws(() => resolveStyle({ outlineColor: 'red' }), /Invalid colour/);
  assert.throws(() => resolveStyle({ shadowColor: 'auto' }), /Invalid colour/);
  assert.throws(() => resolveStyle({ cleanup: 1 }), /true or false/);
  assert.throws(() => resolveStyle({ bands: '3' }), /must be a number/);
  assert.deepEqual(parseColor('#f80'), [255, 136, 0]);
  assert.deepEqual(parseColor('1a1C2c'), [26, 28, 44]);
});

test('band quantisation', () => {
  assert.equal(bandLevel(0.49, 2), 0);
  assert.equal(bandLevel(0.5, 2), 1);
  assert.equal(bandLevel(1, 2), 1);
  assert.deepEqual([0, 0.2, 0.34, 0.6, 0.67, 1].map((v) => bandLevel(v, 3)), [0, 0, 0.5, 0.5, 1, 1]);
  assert.equal(bandLevel(0.1, 1), 1);
  assert.equal(bandLevel(0.37, 0), 0.37);
  assert.equal(bandLevel(-1, 4), 0);
});

test('a lit sphere has exactly `bands` colours, with the documented multipliers', () => {
  const soup = sphere(28);
  const view = pixelView(64, 64);
  for (const bands of [1, 2, 3, 4, 5]) {
    const f = renderFrame(soup, [MAT({ color: [0.8, 0.6, 0.4] })], view, { ...PLAIN, bands, shadowDarkness: 0.6, ambient: 0, lightIntensity: 1 });
    const set = colours(f);
    assert.equal(set.size, bands, `bands ${bands}`);
    const reds = [...set].map((c) => c >> 16).sort((a, b) => a - b);
    const expected = [];
    for (let i = 0; i < bands; i++) {
      const q = bands === 1 ? 1 : i / (bands - 1);
      expected.push(Math.floor(204 * (1 - 0.6 * (1 - q)) + 0.5));
    }
    assert.deepEqual(reds, expected);
  }
  const smooth = renderFrame(soup, [MAT()], view, { ...PLAIN, bands: 0 });
  assert.ok(colours(smooth).size > 20);
});

test('light: camera-relative by default, world-fixed on request', () => {
  const s = resolveStyle({ lightAzimuth: -90, lightElevation: 0 });
  for (const yaw of [0, 90, 215]) {
    const l = lightDirectionView(pixelView(8, 8, { yaw }), s);
    assert.ok(Math.abs(l[0] + 1) < 1e-12 && Math.abs(l[1]) < 1e-12 && Math.abs(l[2]) < 1e-12, 'always from screen left');
  }
  const w = resolveStyle({ lightAzimuth: 0, lightElevation: 0, lightSpace: 'world' });
  assert.ok(Math.abs(lightDirectionView(pixelView(8, 8), w)[2] - 1) < 1e-12);
  assert.ok(Math.abs(lightDirectionView(pixelView(8, 8, { yaw: 90 }), w)[0] + 1) < 1e-12);
  const top = lightDirectionView(pixelView(8, 8, { pitch: 90 }), resolveStyle({ lightElevation: 90 }));
  assert.ok(Math.abs(top[2] - 1) < 1e-12, 'light from above points at a top-down camera');
  // the lit side of a sphere is on the left
  const f = renderFrame(sphere(12), [MAT()], pixelView(32, 32), { ...PLAIN, bands: 2, lightAzimuth: -90, lightElevation: 0, ambient: 0 });
  assert.ok(px(f, 6, 16)[0] > px(f, 25, 16)[0]);
});

test('unlit and emissive materials; hue shift tints shadows cool and light warm', () => {
  const quad = rects([[-4, -4, 4, 4, 0]]);
  const dark = { ...PLAIN, bands: 2, lightAzimuth: 180, lightElevation: 0, ambient: 0, shadowDarkness: 0.5 };
  assert.deepEqual(px(renderFrame(quad, [MAT({ color: [1, 0.5, 0] })], pixelView(8, 8), dark), 4, 4), [128, 64, 0, 255]);
  assert.deepEqual(px(renderFrame(quad, [MAT({ color: [1, 0.5, 0], unlit: true })], pixelView(8, 8), dark), 4, 4), [255, 128, 0, 255]);
  assert.deepEqual(px(renderFrame(quad, [MAT({ color: [0, 0, 0], emissive: [0, 1, 0.2] })], pixelView(8, 8), dark), 4, 4), [0, 255, 51, 255]);
  const grey = [MAT({ color: [0.5, 0.5, 0.5] })];
  const shade = px(renderFrame(quad, grey, pixelView(8, 8), { ...dark, hueShift: 1 }), 4, 4);
  assert.ok(shade[2] > shade[0], 'shadow is bluish');
  const lit = px(renderFrame(quad, grey, pixelView(8, 8), { ...dark, lightAzimuth: 0, hueShift: 1 }), 4, 4);
  assert.ok(lit[0] > lit[2], 'light is warm');
  const rim = px(renderFrame(sphere(12), grey, pixelView(32, 32), { ...PLAIN, bands: 1, rim: 1, rimWidth: 0.5, lightAzimuth: -90, lightElevation: 0 }), 5, 16);
  assert.deepEqual(rim, [255, 255, 255, 255]);
});

test('downsampling: coverage threshold and binary alpha', () => {
  // the rectangle covers 2 of 4 sub-columns of pixel column 4 (x from -4 to 0.5 at 4x)
  const soup = rects([[-4, -4, 0.5, 4, 0]]);
  const base = { ...PLAIN, supersample: 4, bands: 1 };
  let f = renderFrame(soup, [MAT()], pixelView(8, 8), { ...base, coverage: 0.5 });
  assert.equal(px(f, 4, 4)[3], 255);
  f = renderFrame(soup, [MAT()], pixelView(8, 8), { ...base, coverage: 0.55 });
  assert.equal(px(f, 4, 4)[3], 0);
  assert.equal(px(f, 3, 4)[3], 255);
  for (let i = 3; i < f.rgba.length; i += 4) assert.ok(f.rgba[i] === 0 || f.rgba[i] === 255);
  for (let i = 0; i < f.rgba.length; i += 4) if (f.rgba[i + 3] === 0) assert.equal(f.rgba[i] + f.rgba[i + 1] + f.rgba[i + 2], 0);
});

test('downsampling modes: dominant keeps an existing colour, average mixes, center picks the middle', () => {
  // pixel (4,4) at 3x: left sub-column red (in front), the other two blue
  const soup = rects([[-4, -4, 4, 4, 0, 0], [0, -4, 0.34, 4, 1, 1]]);
  soup.triMaterial.set([0, 0, 1, 1]);
  const mats = [MAT({ color: [0, 0, 1] }), MAT({ color: [1, 0, 0] })];
  const base = { ...PLAIN, supersample: 3, bands: 1 };
  assert.deepEqual(px(renderFrame(soup, mats, pixelView(8, 8), { ...base, downsample: 'dominant' }), 4, 4), [0, 0, 255, 255]);
  assert.deepEqual(px(renderFrame(soup, mats, pixelView(8, 8), { ...base, downsample: 'average' }), 4, 4), [85, 0, 170, 255]);
  assert.deepEqual(px(renderFrame(soup, mats, pixelView(8, 8), { ...base, downsample: 'center' }), 4, 4), [0, 0, 255, 255]);
  // 2 of 3 sub-columns red -> dominant flips, center still sees blue... (centre sub-column is red now)
  const wide = rects([[-4, -4, 4, 4, 0, 0], [0, -4, 0.67, 4, 1, 1]]);
  wide.triMaterial.set([0, 0, 1, 1]);
  assert.deepEqual(px(renderFrame(wide, mats, pixelView(8, 8), { ...base, downsample: 'dominant' }), 4, 4), [255, 0, 0, 255]);
});

test("outline 'outside': a 1 px ring around the sprite, 4- and 8-neighbourhood", () => {
  const soup = rects([[-2, -2, 2, 2, 0]]); // pixels 6..9 of a 16 px frame
  const base = { ...PLAIN, bands: 1, outline: 'outside', outlineColor: '#102030' };
  for (const neighbours of [4, 8]) {
    const f = renderFrame(soup, [MAT()], pixelView(16, 16), { ...base, outlineNeighbors: neighbours });
    for (let y = 0; y < 16; y++) {
      for (let x = 0; x < 16; x++) {
        const inSprite = x >= 6 && x <= 9 && y >= 6 && y <= 9;
        const inRing = !inSprite && x >= 5 && x <= 10 && y >= 5 && y <= 10;
        const corner = (x === 5 || x === 10) && (y === 5 || y === 10);
        const expected = inSprite ? [255, 255, 255, 255] : inRing && (neighbours === 8 || !corner) ? [16, 32, 48, 255] : [0, 0, 0, 0];
        assert.deepEqual(px(f, x, y), expected, `${x},${y} n${neighbours}`);
      }
    }
  }
});

test("outline 'inside' recolours the edge pixels; 'auto' darkens the underlying colour; 'none' leaves the sprite alone", () => {
  const soup = rects([[-3, -3, 3, 3, 0]]); // pixels 5..10
  const mats = [MAT({ color: [1, 0.5, 0.25] })];
  const f = renderFrame(soup, mats, pixelView(16, 16), { ...PLAIN, bands: 1, outline: 'inside', outlineColor: '#000000' });
  let opaque = 0;
  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const p = px(f, x, y);
      if (p[3]) opaque++;
      const inside = x >= 5 && x <= 10 && y >= 5 && y <= 10;
      const edge = inside && (x === 5 || x === 10 || y === 5 || y === 10);
      assert.deepEqual(p, edge ? [0, 0, 0, 255] : inside ? [255, 128, 64, 255] : [0, 0, 0, 0], `${x},${y}`);
    }
  }
  assert.equal(opaque, 36, 'the silhouette does not grow');
  const auto = renderFrame(soup, mats, pixelView(16, 16), { ...PLAIN, bands: 1, outline: 'outside', outlineColor: 'auto', outlineDarken: 0.6 });
  const line = px(auto, 4, 8);
  assert.equal(line[3], 255);
  assert.ok(line[0] < 255 * 0.45 && line[0] > 60, 'darkened, not black');
  assert.ok(line[0] > line[1] && line[1] > line[2], 'keeps the hue order of the sprite colour');
  assert.ok(line[2] / 64 > line[0] / 255, 'shifted slightly towards blue');
  const none = renderFrame(soup, mats, pixelView(16, 16), { ...PLAIN, bands: 1 });
  assert.equal(colours(none).size, 1);
});

test('the outline of a real shape is closed: every sprite pixel on the silhouette touches a line pixel', () => {
  const f = renderFrame(sphere(11), [MAT()], pixelView(32, 32), { supersample: 3, outlineColor: '#000000', innerLines: false });
  const isLine = (x, y) => { const p = px(f, x, y); return p[3] === 255 && p[0] + p[1] + p[2] === 0; };
  const isSprite = (x, y) => px(f, x, y)[3] === 255 && !isLine(x, y);
  let lines = 0;
  for (let y = 1; y < 31; y++) {
    for (let x = 1; x < 31; x++) {
      if (isLine(x, y)) {
        lines++;
        // 1 px wide: a line pixel always touches the sprite directly
        assert.ok(isSprite(x - 1, y) || isSprite(x + 1, y) || isSprite(x, y - 1) || isSprite(x, y + 1), `floating line pixel ${x},${y}`);
      } else if (isSprite(x, y)) {
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          assert.ok(px(f, x + dx, y + dy)[3] === 255, `gap in the outline next to ${x},${y}`);
        }
      }
    }
  }
  assert.ok(lines > 50);
});

test('inner lines: drawn on the far side of a depth step and between objects, not on flat surfaces', () => {
  // near slab on the left half, far slab on the right half
  const soup = rects([[-6, -6, 0, 6, 3, 0], [0, -6, 6, 6, -3, 0]]);
  const base = { ...PLAIN, bands: 1, innerLines: true, innerObject: false, innerDepth: 0.1, innerColor: '#ff0000' };
  let f = renderFrame(soup, [MAT()], pixelView(16, 16), base);
  for (let y = 3; y < 13; y++) {
    assert.deepEqual(px(f, 7, y), [255, 255, 255, 255], 'near pixel keeps its colour');
    assert.deepEqual(px(f, 8, y), [255, 0, 0, 255], 'far pixel becomes the line');
    assert.deepEqual(px(f, 9, y), [255, 255, 255, 255]);
  }
  // depth step below the threshold: no line
  f = renderFrame(soup, [MAT()], pixelView(16, 16), { ...base, innerDepth: 0.5 });
  assert.equal(colours(f).size, 1);
  // different objects with a small gap: line only with innerObject
  const parts = rects([[-6, -6, 0, 6, 0.5, 1], [0, -6, 6, 6, 0, 2]]);
  f = renderFrame(parts, [MAT()], pixelView(16, 16), { ...base, innerDepth: 0.5 });
  assert.equal(colours(f).size, 1);
  f = renderFrame(parts, [MAT()], pixelView(16, 16), { ...base, innerDepth: 0.5, innerObject: true, innerObjectDepth: 0.01 });
  assert.deepEqual(px(f, 8, 8), [255, 0, 0, 255]);
  f = renderFrame(parts, [MAT()], pixelView(16, 16), { ...base, innerDepth: 0.5, innerObject: true, innerObjectDepth: 0.2 });
  assert.equal(colours(f).size, 1, 'parts closer than innerObjectDepth are not separated');
  // crease: two faces at 90 degrees, same depth at the seam
  const crease = soupFrom(
    [-6, -6, -6, 0, -6, 0, 0, 6, 0, -6, 6, -6, 0, -6, 0, 6, -6, -6, 6, 6, -6, 0, 6, 0],
    [-0.7071, 0, 0.7071, -0.7071, 0, 0.7071, -0.7071, 0, 0.7071, -0.7071, 0, 0.7071, 0.7071, 0, 0.7071, 0.7071, 0, 0.7071, 0.7071, 0, 0.7071, 0.7071, 0, 0.7071],
    [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  f = renderFrame(crease, [MAT()], pixelView(16, 16), { ...base, innerDepth: 0, innerNormal: 60 });
  let red = 0;
  for (let y = 3; y < 13; y++) for (let x = 0; x < 16; x++) if (px(f, x, y)[1] === 0 && px(f, x, y)[3]) { red++; assert.ok(x === 7 || x === 8); }
  assert.equal(red, 10);
  f = renderFrame(crease, [MAT()], pixelView(16, 16), { ...base, innerDepth: 0, innerNormal: 120 });
  assert.equal(colours(f).size, 1);
});

test('clean-up removes isolated pixels and single-pixel speckles', () => {
  const soup = rects([[-6, -6, 0, 6, 0, 0], [3, 3, 4, 4, 0, 0], [-4, -1, -3, 0, 1, 1]]);
  soup.triMaterial.set([0, 0, 0, 0, 1, 1]);
  const mats = [MAT(), MAT({ color: [1, 0, 0] })];
  const off = renderFrame(soup, mats, pixelView(16, 16), { ...PLAIN, bands: 1 });
  assert.equal(px(off, 11, 4)[3], 255);
  assert.deepEqual(px(off, 4, 8), [255, 0, 0, 255]);
  const on = renderFrame(soup, mats, pixelView(16, 16), { ...PLAIN, bands: 1, cleanup: true });
  assert.equal(px(on, 11, 4)[3], 0, 'orphan removed');
  assert.deepEqual(px(on, 4, 8), [255, 255, 255, 255], 'speckle recoloured');
  assert.equal(px(on, 3, 3)[3], 255);
});

test('ground shadow: flat ellipse behind the sprite with one colour and one alpha', () => {
  const soup = rects([[-2, -6, 2, 6, 0]]);
  const view = pixelView(32, 32, { ground: { x: 0, y: -6, z: 0, radius: 10 } });
  const f = renderFrame(soup, [MAT()], view, { ...PLAIN, bands: 1, shadow: true, shadowColor: '#203040', shadowOpacity: 0.5, shadowScale: 1, shadowMinRatio: 0.3 });
  let count = 0, minX = 99, maxX = -1, minY = 99, maxY = -1;
  for (let y = 0; y < 32; y++) {
    for (let x = 0; x < 32; x++) {
      const p = px(f, x, y);
      if (p[3] === 255) { assert.deepEqual(p, [255, 255, 255, 255]); continue; }
      if (p[3] === 0) continue;
      assert.deepEqual(p, [32, 48, 64, 128]);
      count++;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    }
  }
  assert.ok(count > 70 && count < 95);
  assert.deepEqual([minX, maxX], [6, 25]); // 10 px radius around x = 16
  assert.deepEqual([minY, maxY], [19, 24]); // 3 px radius around the ground line y = 22
  assert.deepEqual(px(f, 16, 21), [255, 255, 255, 255], 'the sprite stays in front');
  // from above the ellipse becomes a circle; without view.ground the footprint of the soup is used
  const g = groundFromSoup(soup);
  assert.deepEqual([g.x, g.y, g.z, g.radius], [0, -6, 0, 2]);
  const off = renderFrame(soup, [MAT()], view, { ...PLAIN, bands: 1 });
  for (let i = 3; i < off.rgba.length; i += 4) assert.ok(off.rgba[i] === 0 || off.rgba[i] === 255);
});

test('normal map and depth map', () => {
  const soup = rects([[-4, -4, 4, 4, 2]]);
  let f = renderFrame(soup, [MAT()], pixelView(16, 16), { ...PLAIN });
  assert.equal(f.normal, null);
  assert.equal(f.depth, null);
  f = renderFrame(soup, [MAT()], pixelView(16, 16), { ...PLAIN, normalMap: true, depthMap: true, outline: 'outside' });
  assert.equal(f.normal.length, 16 * 16 * 4);
  const n = (x, y) => Array.from(f.normal.subarray((y * 16 + x) * 4, (y * 16 + x) * 4 + 4));
  const d = (x, y) => Array.from(f.depth.subarray((y * 16 + x) * 4, (y * 16 + x) * 4 + 4));
  assert.deepEqual(n(8, 8), [128, 128, 255, 255]);
  assert.deepEqual(n(3, 8), [128, 128, 255, 255], 'outline pixel');
  assert.deepEqual(n(1, 1), [0, 0, 0, 0]);
  const grey = Math.round((2 / 16 + 0.5) * 255);
  assert.deepEqual(d(8, 8), [grey, grey, grey, 255]);
  assert.deepEqual(d(3, 8), [grey, grey, grey, 255]);
  assert.deepEqual(d(1, 1), [0, 0, 0, 0]);
  // a sphere: left edge points left (low red), top edge points up (high green)
  const s = renderFrame(sphere(14), [MAT()], pixelView(32, 32), { ...PLAIN, normalMap: true, depthMap: true, supersample: 2 });
  const sn = (x, y) => Array.from(s.normal.subarray((y * 32 + x) * 4, (y * 32 + x) * 4 + 3));
  assert.ok(sn(3, 16)[0] < 30 && sn(28, 16)[0] > 225);
  assert.ok(sn(16, 3)[1] > 225 && sn(16, 28)[1] < 30);
  assert.ok(sn(16, 16)[2] > 250);
  assert.ok(s.depth[(16 * 32 + 16) * 4] > s.depth[(16 * 32 + 3) * 4], 'nearer is brighter');
});

test('colour adjustments', () => {
  const soup = rects([[-4, -4, 4, 4, 0]]);
  const mats = [MAT({ color: [1, 0, 0] })];
  const at = (style) => px(renderFrame(soup, mats, pixelView(8, 8), { ...PLAIN, bands: 1, ...style }), 4, 4);
  assert.equal(colorMatrix(resolveStyle()), null);
  const grey = at({ saturation: 0 });
  assert.ok(grey[0] === grey[1] && grey[1] === grey[2] && grey[0] > 40 && grey[0] < 70);
  assert.deepEqual(at({ brightness: -1 }), [0, 0, 0, 255]);
  assert.deepEqual(at({ brightness: 1 }), [255, 255, 255, 255]);
  assert.deepEqual(at({ contrast: 0 }), [128, 128, 128, 255]);
  const green = at({ hue: 120 });
  assert.ok(green[1] > green[0] && green[1] > green[2]);
  assert.deepEqual(at({ hue: 0, saturation: 1, contrast: 1, brightness: 0 }), [255, 0, 0, 255]);
});

test('renderFrame is deterministic and independent of the scratch state', () => {
  const soup = sphere(13, 16);
  const view = pixelView(40, 48, { yaw: 37, pitch: 30 });
  const style = { shadow: true, normalMap: true, depthMap: true, innerNormal: 40 };
  const scratch = createScratch();
  const a = renderFrame(soup, [MAT({ color: [0.9, 0.4, 0.2] })], view, style, scratch);
  renderFrame(rects([[-20, -20, 20, 20, 5]]), [MAT()], pixelView(64, 64), { supersample: 4 }, scratch); // dirty the scratch
  const b = renderFrame(soup, [MAT({ color: [0.9, 0.4, 0.2] })], view, style, scratch);
  const c = renderFrame(soup, [MAT({ color: [0.9, 0.4, 0.2] })], view, style);
  assert.notEqual(a.rgba, b.rgba, 'each frame owns its pixels');
  assert.deepEqual(a.rgba, b.rgba);
  assert.deepEqual(a.rgba, c.rgba);
  assert.deepEqual(a.normal, c.normal);
  assert.deepEqual(a.depth, c.depth);
  assert.equal(a.width, 40);
  assert.equal(a.height, 48);
  assert.equal(a.rgba.length, 40 * 48 * 4);
  assert.throws(() => renderFrame(soup, [MAT()], { ...view, width: 0 }, style), /Invalid frame size/);
  assert.throws(() => renderFrame(soup, [MAT()], { ...view, worldHeight: 0 }, style), /worldHeight/);
  console.log(`# sphere frame hash ${hash(a.rgba).toString(16)}`);
});

const GOLDEN = '391b374c';
test('golden: flat-shaded quad scene has a fixed pixel hash (exact arithmetic only)', () => {
  const soup = rects([[-10, -10, 10, 10, 0, 0], [-4, -3, 7, 12, 4, 1]]);
  soup.triMaterial.set([0, 0, 1, 1]);
  const f = renderFrame(soup, [MAT({ color: [0.2, 0.6, 0.8] }), MAT({ color: [0.9, 0.3, 0.1] })], pixelView(32, 32), {});
  assert.equal(hash(f.rgba).toString(16), GOLDEN);
});
