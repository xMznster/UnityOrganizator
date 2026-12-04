import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createGBuffer, rasterize } from '../src/core/raster.js';

// View where 1 world unit = 1 pixel and world (x, y) maps to pixel (x + w/2, h/2 - y).
function pixelView(width, height, extra = {}) {
  return { yaw: 0, pitch: 0, center: [0, 0, 0], worldHeight: height, width, height, ...extra };
}

// tris: [[x,y,z, x,y,z, x,y,z], ...]; options per triangle index
function makeSoup(tris, o = {}) {
  const n = tris.length;
  const positions = new Float32Array(n * 9);
  const normals = new Float32Array(n * 9);
  const indices = new Uint32Array(n * 3);
  tris.forEach((t, i) => {
    positions.set(t, i * 9);
    const ux = t[3] - t[0], uy = t[4] - t[1], uz = t[5] - t[2];
    const vx = t[6] - t[0], vy = t[7] - t[1], vz = t[8] - t[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const l = Math.hypot(nx, ny, nz) || 1;
    nx /= l; ny /= l; nz /= l;
    for (let k = 0; k < 3; k++) {
      normals.set([nx, ny, nz], i * 9 + k * 3);
      indices[i * 3 + k] = i * 3 + k;
    }
  });
  return {
    positions, normals,
    uvs: o.uvs ? new Float32Array(o.uvs) : null,
    colors: o.colors ? new Float32Array(o.colors) : null,
    indices,
    triMaterial: new Uint16Array(o.triMaterial || n),
    triObject: new Uint16Array(o.triObject || n),
    vertexCount: n * 3, triangleCount: n,
  };
}

const MAT = (o = {}) => ({
  name: 'm', color: [1, 1, 1], opacity: 1, map: null, emissive: [0, 0, 0], doubleSided: false,
  alphaTest: 0, transparent: false, unlit: false, useVertexColors: false, ...o,
});

function covered(g) {
  const out = [];
  for (let i = 0; i < g.width * g.height; i++) if (g.albedo[i * 4 + 3]) out.push(i);
  return out;
}

// counter-clockwise (front-facing) quad as two triangles sharing the diagonal
function quad(x0, y0, x1, y1, z = 0) {
  return [
    [x0, y0, z, x1, y0, z, x1, y1, z],
    [x0, y0, z, x1, y1, z, x0, y1, z],
  ];
}

test('a pixel-aligned quad covers exactly its pixels', () => {
  const g = createGBuffer();
  rasterize(makeSoup(quad(-4, -2, 4, 2)), [MAT()], pixelView(16, 16), g, 1);
  const hits = covered(g);
  assert.equal(hits.length, 8 * 4);
  for (const i of hits) {
    const x = i % 16, y = Math.floor(i / 16);
    assert.ok(x >= 4 && x < 12 && y >= 6 && y < 10, `pixel ${x},${y} outside the quad`);
  }
  assert.equal(g.width, 16);
  assert.equal(g.height, 16);
});

test('supersampling multiplies the buffer size', () => {
  const g = createGBuffer();
  rasterize(makeSoup(quad(-4, -2, 4, 2)), [MAT()], pixelView(16, 16), g, 3);
  assert.equal(g.width, 48);
  assert.equal(covered(g).length, 8 * 4 * 9);
});

test('fill rule: triangles sharing an edge leave no gap and never both hit a pixel', () => {
  // awkward, non-aligned coordinates; a fan of 4 triangles around an inner point
  const P = [[-9.3, -7.1], [8.7, -5.45], [10.2, 9.9], [-6.6, 7.35]];
  const C = [0.37, 1.21];
  const tris = [];
  for (let i = 0; i < 4; i++) {
    const a = P[i], b = P[(i + 1) % 4];
    tris.push([C[0], C[1], 0, a[0], a[1], 0, b[0], b[1], 0]);
  }
  const view = pixelView(32, 32);
  const all = createGBuffer();
  rasterize(makeSoup(tris), [MAT()], view, all, 1);
  const union = new Set(covered(all));
  let sum = 0;
  const counts = new Uint8Array(32 * 32);
  for (const t of tris) {
    const g = createGBuffer();
    rasterize(makeSoup([t]), [MAT()], view, g, 1);
    for (const i of covered(g)) { counts[i]++; sum++; }
  }
  assert.equal(sum, union.size, 'some pixel is claimed by two triangles');
  assert.ok(counts.every((c) => c <= 1));
  // no gap: every pixel whose centre is inside the convex outline is covered
  const inside = (x, y) => P.every((a, i) => {
    const b = P[(i + 1) % 4];
    return (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) > 1e-9;
  });
  let expected = 0;
  for (let py = 0; py < 32; py++) {
    for (let px = 0; px < 32; px++) {
      if (inside(px + 0.5 - 16, 16 - (py + 0.5))) {
        expected++;
        assert.ok(union.has(py * 32 + px), `gap at ${px},${py}`);
      }
    }
  }
  assert.ok(expected > 200);
  assert.ok(union.size - expected <= 2, 'only pixel centres exactly on the outline may differ');
});

test('fill rule: an edge through pixel centres is owned by exactly one triangle', () => {
  // the shared diagonal of this quad passes exactly through pixel centres
  const view = pixelView(8, 8);
  const [a, b] = quad(-3.5, -3.5, 3.5, 3.5);
  const ga = createGBuffer(), gb = createGBuffer(), gab = createGBuffer();
  rasterize(makeSoup([a]), [MAT()], view, ga, 1);
  rasterize(makeSoup([b]), [MAT()], view, gb, 1);
  rasterize(makeSoup([a, b]), [MAT()], view, gab, 1);
  const sa = new Set(covered(ga));
  for (const i of covered(gb)) assert.ok(!sa.has(i), 'double hit on the diagonal');
  assert.equal(covered(ga).length + covered(gb).length, covered(gab).length);
  // centres from -3.5 to 3.5: left/bottom edges (through centres) follow top-left ownership
  assert.equal(covered(gab).length, 49);
});

test('depth: the nearer triangle wins whatever the draw order', () => {
  const near = quad(-4, -4, 4, 4, 2);
  const far = quad(-4, -4, 4, 4, -2);
  const mats = [MAT({ color: [1, 0, 0] }), MAT({ color: [0, 0, 1] })];
  for (const order of [[near, far, [0, 0, 1, 1]], [far, near, [1, 1, 0, 0]]]) {
    const g = createGBuffer();
    rasterize(makeSoup([...order[0], ...order[1]], { triMaterial: order[2], triObject: order[2] }), mats, pixelView(8, 8), g, 1);
    const i = 4 * 8 + 4;
    assert.deepEqual(Array.from(g.albedo.subarray(i * 4, i * 4 + 4)), [255, 0, 0, 255]);
    assert.equal(g.materialId[i], 0);
    assert.equal(g.objectId[i], 0);
    assert.equal(g.depth[i], 2);
  }
});

test('back faces are culled unless the material is double sided', () => {
  const cw = [[-4, -4, 0, 4, 4, 0, 4, -4, 0]]; // clockwise seen from the camera
  const g = createGBuffer();
  rasterize(makeSoup(cw), [MAT()], pixelView(8, 8), g, 1);
  assert.equal(covered(g).length, 0);
  rasterize(makeSoup(cw), [MAT({ doubleSided: true })], pixelView(8, 8), g, 1);
  const hits = covered(g);
  assert.ok(hits.length > 20);
  // the normal is flipped to face the camera
  assert.ok(g.normal[hits[0] * 3 + 2] > 0.99);
  // seen from behind (yaw 180) the same triangle is a front face
  rasterize(makeSoup(cw), [MAT()], pixelView(8, 8, { yaw: 180 }), g, 1);
  assert.ok(covered(g).length > 20);
  assert.ok(g.normal[covered(g)[0] * 3 + 2] > 0.99);
});

test('normals are stored in view space', () => {
  const g = createGBuffer();
  const soup = makeSoup(quad(-4, -4, 4, 4)); // faces +Z
  rasterize(soup, [MAT()], pixelView(8, 8), g, 1);
  let i = covered(g)[0];
  assert.deepEqual(Array.from(g.normal.subarray(i * 3, i * 3 + 3)), [0, 0, 1]);
  rasterize(soup, [MAT()], pixelView(8, 8, { pitch: 30 }), g, 1);
  i = covered(g)[0];
  assert.ok(Math.abs(g.normal[i * 3]) < 1e-6);
  assert.ok(Math.abs(g.normal[i * 3 + 1] - -0.5) < 1e-6); // tilted away: points down-screen
  assert.ok(Math.abs(g.normal[i * 3 + 2] - Math.sqrt(3) / 2) < 1e-6);
});

const TEX = { width: 2, height: 2, data: new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 255, 0, 0]) };
// uv with v = 0 at the top of the quad
const QUAD_UV = (s = 1) => [0, s, s, s, s, 0, 0, s, s, 0, 0, 0];

test('texture: nearest sampling, v = 0 is the first row, multiplied by the material colour', () => {
  const g = createGBuffer();
  rasterize(makeSoup(quad(-4, -4, 4, 4), { uvs: QUAD_UV() }), [MAT({ map: TEX, color: [1, 0.5, 1] })], pixelView(8, 8), g, 1);
  const at = (x, y) => Array.from(g.albedo.subarray((y * 8 + x) * 4, (y * 8 + x) * 4 + 3));
  assert.deepEqual(at(1, 1), [255, 0, 0]); //  top-left texel: red
  assert.deepEqual(at(6, 1), [0, 128, 0]); //  top-right: green * 0.5
  assert.deepEqual(at(1, 6), [0, 0, 255]); //  bottom-left: blue
  assert.deepEqual(at(6, 6), [255, 128, 0]); // bottom-right: yellow
  assert.equal(covered(g).length, 64, 'no alpha test without alphaTest / transparent');
});

test('texture: repeat wrapping', () => {
  const g = createGBuffer();
  rasterize(makeSoup(quad(-4, -4, 4, 4), { uvs: QUAD_UV(2) }), [MAT({ map: TEX })], pixelView(8, 8), g, 1);
  const at = (x, y) => Array.from(g.albedo.subarray((y * 8 + x) * 4, (y * 8 + x) * 4 + 3));
  assert.deepEqual(at(0, 0), [255, 0, 0]);
  assert.deepEqual(at(2, 0), [0, 255, 0]);
  assert.deepEqual(at(4, 0), [255, 0, 0]);
  assert.deepEqual(at(6, 2), [255, 255, 0]);
  assert.deepEqual(at(4, 6), [0, 0, 255]);
});

test('alpha test discards texels below the threshold and lets what is behind show', () => {
  const front = quad(-4, -4, 4, 4, 1);
  const back = quad(-4, -4, 4, 4, -1);
  const uvs = [...QUAD_UV(), ...QUAD_UV()];
  const soup = makeSoup([...front, ...back], { uvs, triMaterial: [0, 0, 1, 1] });
  for (const m of [MAT({ map: TEX, alphaTest: 0.5 }), MAT({ map: TEX, transparent: true })]) {
    const g = createGBuffer();
    rasterize(soup, [m, MAT({ color: [0, 0, 0] })], pixelView(8, 8), g, 1);
    assert.equal(g.materialId[1 * 8 + 1], 0);
    assert.equal(g.materialId[6 * 8 + 6], 1, 'transparent texel must not write depth');
    assert.deepEqual(Array.from(g.albedo.subarray((6 * 8 + 6) * 4, (6 * 8 + 6) * 4 + 4)), [0, 0, 0, 255]);
  }
  // a transparent material with low opacity disappears completely (no blending in pixel art)
  const g = createGBuffer();
  rasterize(makeSoup(front), [MAT({ transparent: true, opacity: 0.3 })], pixelView(8, 8), g, 1);
  assert.equal(covered(g).length, 0);
});

test('vertex colours are interpolated and only used when the material asks for them', () => {
  const tri = [[-8, -8, 0, 8, -8, 0, -8, 8, 0]];
  const colors = [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1];
  const g = createGBuffer();
  rasterize(makeSoup(tri, { colors }), [MAT({ useVertexColors: true })], pixelView(16, 16), g, 1);
  const i = covered(g)[0];
  assert.deepEqual(Array.from(g.albedo.subarray(i * 4, i * 4 + 3)), [255, 0, 0]);
  rasterize(makeSoup(tri, { colors }), [MAT()], pixelView(16, 16), g, 1);
  assert.deepEqual(Array.from(g.albedo.subarray(i * 4, i * 4 + 3)), [255, 255, 255]);
});

test('triangles outside the frame and degenerate triangles are ignored', () => {
  const g = createGBuffer();
  rasterize(makeSoup([[100, 100, 0, 120, 100, 0, 120, 120, 0], [0, 0, 0, 1, 1, 0, 2, 2, 0], [-50, -50, 0, 50, -50, 0, 50, 50, 0]]),
    [MAT()], pixelView(8, 8), g, 1);
  assert.ok(covered(g).length > 0 && covered(g).length <= 64);
});

test('rasterizing twice gives identical buffers (reused G-buffer is fully reset)', () => {
  const tris = [...quad(-5.3, -2.2, 3.1, 6.4, 1), [-7, -7, 3, 7.5, -6, -2, 0.2, 7.3, 0.5]];
  const view = pixelView(24, 24, { yaw: 33, pitch: 21 });
  const a = createGBuffer();
  rasterize(makeSoup(quad(-12, -12, 12, 12, 5)), [MAT()], view, a, 2); // dirty it first
  rasterize(makeSoup(tris), [MAT()], view, a, 2);
  const b = createGBuffer();
  rasterize(makeSoup(tris), [MAT()], view, b, 2);
  const n = 48 * 48;
  assert.deepEqual(a.albedo.subarray(0, n * 4), b.albedo.subarray(0, n * 4));
  for (const i of covered(b)) {
    assert.equal(a.depth[i], b.depth[i]);
    assert.equal(a.normal[i * 3], b.normal[i * 3]);
    assert.equal(a.objectId[i], b.objectId[i]);
  }
});
