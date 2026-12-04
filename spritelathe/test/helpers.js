// Shared helpers for the pipeline tests: sample-model adapters and a hand-made cube adapter.

import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModel } from '../src/three/loaders.js';
import { createSceneAdapter } from '../src/three/scene-adapter.js';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const cache = new Map();

/** SceneAdapter for a file in samples/ (cached per test process). */
export async function sampleAdapter(file) {
  if (!cache.has(file)) {
    const data = new Uint8Array(readFileSync(join(ROOT, 'samples', file)));
    const model = await loadModel([{ name: file, data }]);
    cache.set(file, createSceneAdapter(model.object3d, model.clips));
  }
  return cache.get(file);
}

/**
 * A SceneAdapter made by hand: a 1 x 1.5 x 0.75 box standing on the floor, one material
 * per axis. With `spin: true` it has one clip ("Spin", 1 s) that turns it around Y.
 */
export function cubeAdapter(opts = {}) {
  const hx = 0.5, hz = 0.375, h = 1.5;
  const faces = [
    { n: [1, 0, 0], m: 0, v: [[hx, 0, hz], [hx, 0, -hz], [hx, h, -hz], [hx, h, hz]] },
    { n: [-1, 0, 0], m: 0, v: [[-hx, 0, -hz], [-hx, 0, hz], [-hx, h, hz], [-hx, h, -hz]] },
    { n: [0, 1, 0], m: 1, v: [[-hx, h, hz], [hx, h, hz], [hx, h, -hz], [-hx, h, -hz]] },
    { n: [0, -1, 0], m: 1, v: [[-hx, 0, -hz], [hx, 0, -hz], [hx, 0, hz], [-hx, 0, hz]] },
    { n: [0, 0, 1], m: 2, v: [[-hx, 0, hz], [hx, 0, hz], [hx, h, hz], [-hx, h, hz]] },
    { n: [0, 0, -1], m: 2, v: [[hx, 0, -hz], [-hx, 0, -hz], [-hx, h, -hz], [hx, h, -hz]] },
  ];
  const rest = new Float32Array(72);
  const restNormals = new Float32Array(72);
  const indices = new Uint32Array(36);
  const triMaterial = new Uint16Array(12);
  faces.forEach((face, f) => {
    face.v.forEach((v, i) => {
      rest.set(v, (f * 4 + i) * 3);
      restNormals.set(face.n, (f * 4 + i) * 3);
    });
    indices.set([f * 4, f * 4 + 1, f * 4 + 2, f * 4, f * 4 + 2, f * 4 + 3], f * 6);
    triMaterial[f * 2] = face.m;
    triMaterial[f * 2 + 1] = face.m;
  });
  const material = (name, color) => ({
    name, color, opacity: 1, map: null, emissive: [0, 0, 0], doubleSided: false, alphaTest: 0,
    transparent: false, unlit: false, useVertexColors: false,
  });
  const positions = new Float32Array(72);
  const normals = new Float32Array(72);
  const soup = {
    positions, normals, uvs: null, colors: null, indices, triMaterial, triObject: new Uint16Array(12),
    vertexCount: 24, triangleCount: 12,
  };
  // quarter-turn table: exact sines and cosines, no trigonometry at run time
  const pose = (clip, time) => {
    const turn = clip ? Math.min(1, Math.max(0, time)) : 0;
    const angle = turn * 2 * Math.PI;
    const c = Math.round(Math.cos(angle) * 1e6) / 1e6;
    const s = Math.round(Math.sin(angle) * 1e6) / 1e6;
    for (let i = 0; i < 72; i += 3) {
      positions[i] = rest[i] * c + rest[i + 2] * s;
      positions[i + 1] = rest[i + 1];
      positions[i + 2] = -rest[i] * s + rest[i + 2] * c;
      normals[i] = restNormals[i] * c + restNormals[i + 2] * s;
      normals[i + 1] = restNormals[i + 1];
      normals[i + 2] = -restNormals[i] * s + restNormals[i + 2] * c;
    }
    return soup;
  };
  const calls = { sample: 0, bounds: 0 };
  return {
    clips: opts.spin ? [{ name: 'Spin', duration: 1 }] : [],
    materials: [material('side', [0.85, 0.3, 0.25]), material('top', [0.95, 0.85, 0.4]), material('front', [0.25, 0.5, 0.8])],
    stats: { vertices: 24, triangles: 12, meshes: 1, skinned: false },
    calls,
    bounds({ clips = [] } = {}) {
      calls.bounds++;
      const r = clips.length ? Math.sqrt(hx * hx + hz * hz) : 0;
      return clips.length ? { min: [-r, 0, -r], max: [r, h, r] } : { min: [-hx, 0, -hz], max: [hx, h, hz] };
    },
    sample(clip, time) {
      calls.sample++;
      return pose(clip, time || 0);
    },
  };
}

export function sha256(...buffers) {
  const hash = createHash('sha256');
  for (const b of buffers) hash.update(typeof b === 'string' ? b : new Uint8Array(b.buffer, b.byteOffset, b.byteLength));
  return hash.digest('hex');
}

/** One hash over the raw RGBA of every sheet of a job result (sizes included). */
export function hashSheets(sheets) {
  const hash = createHash('sha256');
  for (const s of sheets) {
    hash.update(`${s.width}x${s.height};`);
    hash.update(new Uint8Array(s.rgba.buffer, s.rgba.byteOffset, s.rgba.byteLength));
  }
  return hash.digest('hex');
}

/** Hooks that skip the event-loop pause, for fast tests. */
export const FAST = { yield: () => Promise.resolve() };
