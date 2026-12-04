import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DIRECTION_COUNTS, PITCH_PRESETS, directionYaws, directionNames, directions, yawName, frameBounds, groundFromBounds,
} from '../src/core/camera.js';
import { viewBasis } from '../src/core/math.js';

test('yaw lists for 1 / 4 / 8 / 16 / 32 directions', () => {
  assert.deepEqual(DIRECTION_COUNTS, [1, 4, 8, 16, 32]);
  assert.deepEqual(directionYaws(1), [0]);
  assert.deepEqual(directionYaws(4), [0, 90, 180, 270]);
  assert.deepEqual(directionYaws(8), [0, 45, 90, 135, 180, 225, 270, 315]);
  assert.equal(directionYaws(16).length, 16);
  assert.equal(directionYaws(16)[1], 22.5);
  assert.equal(directionYaws(32)[31], 348.75);
  for (const n of DIRECTION_COUNTS) assert.equal(new Set(directionYaws(n)).size, n);
});

test('start angle and counter-clockwise order', () => {
  assert.deepEqual(directionYaws(4, { startAngle: 45 }), [45, 135, 225, 315]);
  assert.deepEqual(directionYaws(4, { clockwise: false }), [0, 270, 180, 90]);
  assert.deepEqual(directionYaws(4, { startAngle: -90 }), [270, 0, 90, 180]);
  assert.deepEqual(directionYaws(2, { startAngle: 720 }), [0, 180]);
  assert.throws(() => directionYaws(0));
});

test('direction names', () => {
  assert.deepEqual(directionNames(1), ['S']);
  assert.deepEqual(directionNames(4), ['S', 'W', 'N', 'E']);
  assert.deepEqual(directionNames(8), ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE']);
  assert.deepEqual(directionNames(8, { clockwise: false }), ['S', 'SE', 'E', 'NE', 'N', 'NW', 'W', 'SW']);
  assert.deepEqual(directionNames(4, { startAngle: 45 }), ['SW', 'NW', 'NE', 'SE']);
  assert.deepEqual(directionNames(16).slice(0, 5), ['S', 'SSW', 'SW', 'WSW', 'W']);
  const names32 = directionNames(32);
  assert.equal(new Set(names32).size, 32);
  assert.equal(names32[1], 'SbW');
  assert.equal(names32[8], 'W');
  assert.equal(yawName(10), 'deg010');
  assert.deepEqual(directions(4)[1], { index: 1, yaw: 90, name: 'W' });
});

test('names match what the camera shows: at yaw 90 the model front points to screen left', () => {
  const { right } = viewBasis(90, 0);
  const front = [0, 0, 1];
  assert.ok(right[0] * front[0] + right[2] * front[2] < -0.99);
});

test('pitch presets', () => {
  assert.equal(PITCH_PRESETS.side.pitch, 0);
  assert.equal(PITCH_PRESETS.topdown30.pitch, 30);
  assert.equal(PITCH_PRESETS.topdown45.pitch, 45);
  assert.equal(PITCH_PRESETS.isometric.pitch, 35.264);
  assert.equal(PITCH_PRESETS.isometric30.pitch, 30);
  assert.equal(PITCH_PRESETS.top.pitch, 90);
  assert.equal(PITCH_PRESETS.isometric.startAngle, 45);
  for (const p of Object.values(PITCH_PRESETS)) assert.equal(typeof p.label, 'string');
});

function project(point, yaw, pitch, framing, w, h) {
  const { right, up } = viewBasis(yaw, pitch);
  const d = point.map((v, i) => v - framing.center[i]);
  const s = h / framing.worldHeight;
  return [w / 2 + (right[0] * d[0] + right[1] * d[1] + right[2] * d[2]) * s, h / 2 - (up[0] * d[0] + up[1] * d[1] + up[2] * d[2]) * s];
}

function corners(b) {
  const out = [];
  for (let i = 0; i < 8; i++) out.push([i & 1 ? b.max[0] : b.min[0], i & 2 ? b.max[1] : b.min[1], i & 4 ? b.max[2] : b.min[2]]);
  return out;
}

const BOX = { min: [-0.4, 0, -1.3], max: [0.9, 1.8, 0.2] };

test('frameBounds: the box fits for every yaw and pitch with the padding kept free', () => {
  for (const [w, h] of [[64, 64], [48, 96], [128, 64]]) {
    for (const pitch of [0, 30, 35.264, 45, 90]) {
      for (const padding of [0, 2, 5]) {
        const yaws = directionYaws(16);
        const f = frameBounds(BOX, pitch, yaws, w, h, { padding });
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const yaw of yaws) {
          for (const c of corners(BOX)) {
            const [x, y] = project(c, yaw, pitch, f, w, h);
            minX = Math.min(minX, x); maxX = Math.max(maxX, x);
            minY = Math.min(minY, y); maxY = Math.max(maxY, y);
          }
        }
        const slack = padding === 0 ? 0.5 + 1e-6 : 0.5 + 1e-6; // ground snapping may move the image by up to half a pixel
        assert.ok(minX >= padding - 1e-6 && maxX <= w - padding + 1e-6, `x ${minX}..${maxX} pitch ${pitch} ${w}x${h} pad ${padding}`);
        assert.ok(minY >= padding - slack && maxY <= h - padding + slack, `y ${minY}..${maxY} pitch ${pitch} ${w}x${h} pad ${padding}`);
        // and it is not needlessly small: one of the two axes is filled
        const fillX = (maxX - minX) / (w - 2 * padding);
        const fillY = (maxY - minY) / (h - 2 * padding);
        assert.ok(Math.max(fillX, fillY) > 0.999, `fill ${fillX} ${fillY}`);
      }
    }
  }
});

test('frameBounds: the ground contact point is the same whole pixel for every yaw', () => {
  for (const pitch of [0, 30, 45]) {
    const yaws = directionYaws(8);
    const f = frameBounds(BOX, pitch, yaws, 64, 64);
    const ground = [(BOX.min[0] + BOX.max[0]) / 2, BOX.min[1], (BOX.min[2] + BOX.max[2]) / 2];
    for (const yaw of yaws) {
      const [x, y] = project(ground, yaw, pitch, f, 64, 64);
      assert.ok(Math.abs(x - 32) < 1e-9);
      assert.ok(Math.abs(y - f.groundPixel[1]) < 1e-9);
    }
    assert.equal(f.groundPixel[1], Math.round(f.groundPixel[1]));
    assert.equal(f.groundPixel[0], 32);
    assert.ok(Math.abs(f.scale - 64 / f.worldHeight) < 1e-12);
  }
});

test('frameBounds: zoom, defaults and degenerate input', () => {
  const a = frameBounds(BOX, 30, [0], 64, 64);
  const b = frameBounds(BOX, 30, [0], 64, 64, { zoom: 2 });
  assert.ok(Math.abs(a.worldHeight / b.worldHeight - 2) < 1e-12);
  const more = frameBounds(BOX, 30, directionYaws(8), 64, 64);
  assert.ok(more.worldHeight >= a.worldHeight, 'more directions can only need more room');
  const point = frameBounds({ min: [1, 1, 1], max: [1, 1, 1] }, 30, [0], 64, 64);
  assert.ok(point.worldHeight > 0 && Number.isFinite(point.center[1]));
  assert.deepEqual(frameBounds(BOX, 0, null, 32, 32).center.length, 3);
});

test('frameBounds: measured extents give a tighter fit than the box corners, never a looser one', () => {
  // a thin diagonal stick: its box is a square, but seen along the diagonal it is thin
  const stick = { min: [-1, 0, -1], max: [1, 0.2, 1] };
  const eMin = [], eMax = [];
  for (let k = 0; k < 16; k++) {
    const a = (k * Math.PI) / 16;
    const ends = [[-1, -1], [1, 1]].map(([x, z]) => x * Math.cos(a) - z * Math.sin(a));
    eMin.push(Math.min(...ends));
    eMax.push(Math.max(...ends));
  }
  const loose = frameBounds(stick, 0, [45], 64, 64);
  const tight = frameBounds({ ...stick, extents: { step: 11.25, min: eMin, max: eMax } }, 0, [45], 64, 64);
  // at yaw 45 right = (0.707, 0, -0.707): the stick (x = z) projects to a point horizontally
  assert.ok(tight.worldHeight < loose.worldHeight * 0.2);
  // off-grid yaw falls back to the box
  const off = frameBounds({ ...stick, extents: { step: 11.25, min: eMin, max: eMax } }, 0, [44], 64, 64);
  assert.ok(off.worldHeight > loose.worldHeight * 0.9);
});

test('frameBounds makes room for the ground shadow; groundFromBounds', () => {
  const g = groundFromBounds(BOX);
  assert.deepEqual([g.x, g.y, g.z], [0.25, 0, -0.55]);
  assert.ok(Math.abs(g.radius - 0.75) < 1e-12);
  const plain = frameBounds(BOX, 0, [0], 64, 64);
  const withShadow = frameBounds(BOX, 0, [0], 64, 64, { shadowRadius: 3 });
  assert.ok(withShadow.worldHeight > plain.worldHeight);
  // the ellipse (half width 3) fits horizontally
  assert.ok(3 * withShadow.scale <= 30 + 1e-9);
});
