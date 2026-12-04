import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadModel } from '../src/three/loaders.js';
import { createSceneAdapter } from '../src/three/scene-adapter.js';
import { decodeImage } from '../src/three/node-image.js';
import { renderFrame } from '../src/core/render.js';
import { frameBounds } from '../src/core/camera.js';
import { encodePng } from '../src/core/codecs/png.js';
import jpeg from 'jpeg-js';

const sample = (name) => new Uint8Array(readFileSync(fileURLToPath(new URL(`../samples/${name}`, import.meta.url))));
const manifest = JSON.parse(readFileSync(fileURLToPath(new URL('../samples/manifest.json', import.meta.url)), 'utf8'));
const enc = new TextEncoder();
const cache = new Map();
async function load(name) {
  if (!cache.has(name)) {
    const model = await loadModel([{ name, data: sample(name) }]);
    cache.set(name, { model, adapter: createSceneAdapter(model.object3d, model.clips) });
  }
  return cache.get(name);
}
const copy = (soup) => ({ positions: soup.positions.slice(), normals: soup.normals.slice(), indices: soup.indices.slice(), vertexCount: soup.vertexCount, triangleCount: soup.triangleCount });
const maxDiff = (a, b) => { let m = 0; for (let i = 0; i < a.length; i++) m = Math.max(m, Math.abs(a[i] - b[i])); return m; };
const PNG_2X2 = encodePng({ width: 2, height: 2, rgba: new Uint8ClampedArray([255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 255, 0, 128]) });

test('every sample in the manifest loads, with its clips, and renders something', async () => {
  for (const entry of manifest.samples) {
    const { model, adapter } = await load(entry.file);
    assert.deepEqual(model.warnings, [], entry.file);
    assert.deepEqual(adapter.warnings, [], entry.file);
    assert.ok(adapter.stats.triangles > 50 && adapter.stats.meshes >= 1, entry.file);
    const names = adapter.clips.map((c) => c.name);
    if (entry.clips) assert.deepEqual(names, entry.clips, entry.file);
    if (entry.defaultClip) assert.ok(names.includes(entry.defaultClip), entry.file);
    assert.equal(adapter.stats.skinned, entry.kind === 'character', entry.file);
    for (const c of adapter.clips) assert.ok(c.duration > 0.1 && c.duration < 20, `${entry.file} ${c.name}`);
    const soup = adapter.sample(entry.defaultClip || null, 0.1);
    assert.equal(soup.positions.length, soup.vertexCount * 3);
    assert.equal(soup.indices.length, soup.triangleCount * 3);
    assert.equal(soup.triMaterial.length, soup.triangleCount);
    for (let i = 0; i < soup.positions.length; i++) assert.ok(Number.isFinite(soup.positions[i]), entry.file);
    for (let i = 0; i < soup.indices.length; i++) assert.ok(soup.indices[i] < soup.vertexCount);
    for (let i = 0; i < soup.vertexCount; i++) {
      const l = Math.hypot(soup.normals[i * 3], soup.normals[i * 3 + 1], soup.normals[i * 3 + 2]);
      assert.ok(Math.abs(l - 1) < 1e-4, `${entry.file} normal length ${l}`);
    }
    const b = adapter.bounds({ clips: entry.defaultClip ? [entry.defaultClip] : [], samples: 4 });
    assert.ok(b.max[1] - b.min[1] > 0.1 && b.max[1] - b.min[1] < 20, `${entry.file} height`);
    assert.ok(b.min[1] > -0.5, `${entry.file} stands on the floor`);
    const f = frameBounds(b, 30, [0, 90], 48, 48);
    const frame = renderFrame(soup, adapter.materials, { yaw: 0, pitch: 30, center: f.center, worldHeight: f.worldHeight, width: 48, height: 48 }, {});
    let opaque = 0;
    for (let i = 3; i < frame.rgba.length; i += 4) if (frame.rgba[i]) opaque++;
    assert.ok(opaque > 100, `${entry.file} renders ${opaque} px`);
    for (let x = 0; x < 48; x++) assert.equal(frame.rgba[x * 4 + 3], 0, `${entry.file} top row empty`);
  }
});

test('knight: textures are decoded and readable by the core', async () => {
  const { adapter } = await load('knight.glb');
  const mapped = adapter.materials.filter((m) => m.map);
  assert.ok(mapped.length >= 1);
  for (const m of mapped) {
    assert.ok(m.map.width >= 16 && m.map.height >= 16);
    assert.equal(m.map.data.length, m.map.width * m.map.height * 4);
    assert.ok(m.map.data instanceof Uint8ClampedArray);
    const seen = new Set();
    for (let i = 0; i < m.map.data.length; i += 4 * 97) seen.add((m.map.data[i] << 16) | (m.map.data[i + 1] << 8) | m.map.data[i + 2]);
    assert.ok(seen.size > 8, 'the texture has real content');
  }
  const soup = adapter.sample(null, 0);
  assert.ok(soup.uvs && soup.uvs.length === soup.vertexCount * 2);
  for (const m of adapter.materials) {
    assert.equal(m.color.length, 3);
    assert.equal(typeof m.doubleSided, 'boolean');
    assert.ok(m.opacity > 0);
  }
});

test('robot: no textures, coloured materials, morph targets present', async () => {
  const { adapter, model } = await load('RobotExpressive.glb');
  assert.ok(adapter.materials.every((m) => m.map === null));
  assert.ok(new Set(adapter.materials.map((m) => m.color.join())).size >= 3);
  assert.equal(adapter.sample(null, 0).uvs, null);
  assert.equal(adapter.clips.length, 14);
  // morph targets move vertices
  const faces = [];
  model.object3d.traverse((o) => { if (o.isMesh && o.morphTargetInfluences && o.morphTargetInfluences.length) faces.push(o); });
  assert.equal(faces.length, 3);
  const before = copy(adapter.sample(null, 0));
  for (const face of faces) face.morphTargetInfluences[1] = 1;
  const after = copy(adapter.sample(null, 0));
  for (const face of faces) face.morphTargetInfluences[1] = 0;
  const height = adapter.bounds().max[1];
  assert.ok(maxDiff(before.positions, after.positions) > height * 0.005, `morph moved ${maxDiff(before.positions, after.positions)} of ${height}`);
  assert.equal(maxDiff(before.positions, adapter.sample(null, 0).positions), 0);
});

test('animation: pose differs between times, is exact for a repeated time, and independent of history', async () => {
  for (const [file, clip, other] of [['RobotExpressive.glb', 'Walking', 'Dance'], ['knight.glb', 'Walking_A', 'Cheer']]) {
    const { adapter } = await load(file);
    const rest = copy(adapter.sample(null, 0));
    const a = copy(adapter.sample(clip, 0.2));
    const b = copy(adapter.sample(clip, 0.5));
    assert.ok(maxDiff(a.positions, b.positions) > 0.05, `${file} moves`);
    assert.ok(maxDiff(a.normals, b.normals) > 0.05, `${file} normals follow the pose`);
    adapter.sample(other, 0.7);
    adapter.sample(clip, 0.9);
    const a2 = copy(adapter.sample(clip, 0.2));
    assert.equal(maxDiff(a.positions, a2.positions), 0, `${file} repeatable`);
    assert.equal(maxDiff(a.normals, a2.normals), 0);
    assert.deepEqual(a.indices, a2.indices);
    assert.equal(maxDiff(rest.positions, adapter.sample(null, 0).positions), 0, `${file} rest pose restored`);
    // time is clamped to the clip
    const d = adapter.clips.find((c) => c.name === clip).duration;
    const end = copy(adapter.sample(clip, d));
    assert.equal(maxDiff(end.positions, adapter.sample(clip, d + 5).positions), 0);
    assert.equal(maxDiff(copy(adapter.sample(clip, 0)).positions, adapter.sample(clip, -1).positions), 0);
    assert.throws(() => adapter.sample('NoSuchClip', 0), /Unknown animation clip "NoSuchClip"/);
  }
});

test('buffers are reused between samples', async () => {
  const { adapter } = await load('knight.glb');
  const a = adapter.sample('Idle', 0);
  const buffer = a.positions.buffer;
  const b = adapter.sample('Idle', 0.3);
  assert.equal(b.positions.buffer, buffer);
  assert.equal(a, b);
});

test('visibility is checked at every sample', async () => {
  const { adapter, model } = await load('knight.glb');
  const full = copy(adapter.sample('Idle', 0));
  assert.deepEqual(adapter.meshes.map((m) => m.name), ['Knight_ArmLeft', 'Knight_ArmRight', 'Knight_Body', 'Knight_Head', 'Knight_LegLeft', 'Knight_LegRight', 'Round_Shield', '1H_Sword', 'Knight_Helmet', 'Knight_Cape']);
  assert.equal(adapter.meshes.reduce((n, m) => n + m.triangles, 0), adapter.stats.triangles);
  const sword = adapter.meshes.find((m) => m.name === '1H_Sword');
  adapter.setMeshVisible(sword.id, false);
  assert.equal(sword.visible, false);
  let soup = adapter.sample('Idle', 0);
  assert.equal(soup.triangleCount, full.triangleCount - sword.triangles);
  assert.equal(soup.vertexCount, full.vertexCount - sword.vertices);
  assert.equal(soup.indices.length, soup.triangleCount * 3);
  assert.ok(!Array.from(soup.triObject).includes(sword.id));
  for (let i = 0; i < soup.indices.length; i++) assert.ok(soup.indices[i] < soup.vertexCount);
  // object ids of the remaining meshes are unchanged
  assert.ok(Array.from(soup.triObject).includes(adapter.meshes.length - 1));
  adapter.setMeshVisible(sword.id, true);
  // toggling the three.js object works too (the app can flip object.visible)
  let cape = null;
  model.object3d.traverse((o) => { if (o.name === 'Knight_Cape' && o.isMesh) cape = o; });
  cape.visible = false;
  soup = adapter.sample('Idle', 0);
  assert.equal(soup.triangleCount, full.triangleCount - 84);
  cape.visible = true;
  soup = adapter.sample('Idle', 0);
  assert.equal(soup.triangleCount, full.triangleCount);
  assert.equal(maxDiff(soup.positions, full.positions), 0);
  assert.deepEqual(soup.indices, full.indices);
  assert.throws(() => adapter.setMeshVisible(99, true));
});

// A cube that walks 4 units along +Z in 1 s while bobbing sideways.
function travellingBox() {
  const root = new THREE.Group();
  const hips = new THREE.Group();
  hips.name = 'Hips';
  root.add(hips);
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 2, 1), new THREE.MeshStandardMaterial({ color: 0x808080 }));
  box.name = 'Body';
  box.position.y = 1;
  hips.add(box);
  const clip = new THREE.AnimationClip('Walk', 1, [
    new THREE.VectorKeyframeTrack('Hips.position', [0, 0.25, 0.5, 0.75, 1], [0, 0, 0, 0.5, 0.2, 1, 0, 0, 2, -0.5, 0.2, 3, 0, 0, 4]),
  ]);
  const still = new THREE.AnimationClip('Bob', 1, [new THREE.VectorKeyframeTrack('Hips.position', [0, 0.5, 1], [0, 0, 0, 0, 0.3, 0, 0, 0, 0])]);
  return { root, clips: [clip, still] };
}

test('lockRoot removes the horizontal travel but keeps sway and bounce', () => {
  const { root, clips } = travellingBox();
  const adapter = createSceneAdapter(root, clips);
  const centre = (s) => {
    const c = [0, 0, 0];
    for (let i = 0; i < s.vertexCount; i++) for (let k = 0; k < 3; k++) c[k] += s.positions[i * 3 + k] / s.vertexCount;
    return c;
  };
  const close = (a, b) => a.every((v, i) => Math.abs(v - b[i]) < 1e-6);
  assert.ok(close(centre(adapter.sample('Walk', 0.5)), [0, 1, 2]));
  assert.ok(close(centre(adapter.sample('Walk', 0.5, { lockRoot: true })), [0, 1, 0]));
  assert.ok(close(centre(adapter.sample('Walk', 0.25, { lockRoot: true })), [0.5, 1.2, 0]), 'sway (x) and bounce (y) kept');
  assert.ok(close(centre(adapter.sample('Walk', 1, { lockRoot: true })), [0, 1, 0]));
  assert.ok(close(centre(adapter.sample('Walk', 1)), [0, 1, 4]), 'lockRoot does not stick');
  assert.ok(close(centre(adapter.sample('Bob', 0.5, { lockRoot: true })), [0, 1.3, 0]), 'clips without travel are untouched');
  const free = adapter.bounds({ clips: ['Walk'], samples: 5 });
  const locked = adapter.bounds({ clips: ['Walk'], samples: 5, lockRoot: true });
  assert.ok(Math.abs(free.max[2] - 4.5) < 1e-6 && Math.abs(free.min[2] + 0.5) < 1e-6);
  assert.ok(Math.abs(locked.max[2] - 0.5) < 1e-6 && Math.abs(locked.min[2] + 0.5) < 1e-6);
  assert.ok(Math.abs(locked.max[0] - 1) < 1e-6 && Math.abs(locked.max[1] - 2.2) < 1e-6);
  const rest = adapter.bounds();
  assert.deepEqual(rest.min.map((v) => Math.round(v * 1e6) / 1e6), [-0.5, 0, -0.5]);
  assert.equal(rest.extents.min.length, 16);
  assert.ok(Math.abs(rest.extents.max[4] - Math.SQRT1_2) < 1e-6, 'diagonal extent of a unit square');
  const pitched = adapter.bounds({ pitch: 30 });
  assert.equal(pitched.extents.pitch, 30);
  assert.equal(pitched.extents.vMin.length, 32);
  assert.ok(Math.abs(pitched.extents.vMax[0] - (Math.cos(Math.PI / 6) * 2 + 0.25)) < 1e-6);
  assert.throws(() => adapter.bounds({ clips: ['Nope'] }));
});

test('sample models keep their feet in place with lockRoot (walk cycles are already in place)', async () => {
  const { adapter } = await load('knight.glb');
  const a = adapter.bounds({ clips: ['Walking_A'], samples: 8 });
  const b = adapter.bounds({ clips: ['Walking_A'], samples: 8, lockRoot: true });
  for (let k = 0; k < 3; k++) {
    assert.ok(Math.abs(a.min[k] - b.min[k]) < 0.05 && Math.abs(a.max[k] - b.max[k]) < 0.05);
  }
});

test('geometry kinds: non-indexed, groups with a material array, vertex colours, negative scale', () => {
  const root = new THREE.Group();
  // 1) indexed box with 6 groups and a material array
  const mats = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff].map((c, i) => new THREE.MeshBasicMaterial({ color: c, name: `m${i}` }));
  const box = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), mats);
  box.name = 'box';
  root.add(box);
  // 2) non-indexed triangle with vertex colours, no normals
  const tri = new THREE.BufferGeometry();
  tri.setAttribute('position', new THREE.Float32BufferAttribute([3, 0, 0, 4, 0, 0, 3, 1, 0], 3));
  tri.setAttribute('color', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1], 3));
  const triMesh = new THREE.Mesh(tri, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.8, alphaTest: 0.3, emissive: 0xffffff, emissiveIntensity: 0 }));
  triMesh.name = 'tri';
  root.add(triMesh);
  // 3) the same triangle mirrored
  const mirrored = new THREE.Mesh(tri, triMesh.material);
  mirrored.name = 'mirrored';
  mirrored.scale.x = -1;
  root.add(mirrored);
  // things that are not meshes are ignored
  root.add(new THREE.Line(tri), new THREE.Points(tri), new THREE.Group());

  const adapter = createSceneAdapter(root);
  assert.deepEqual(adapter.clips, []);
  assert.deepEqual(adapter.stats, { vertices: 24 + 3 + 3, triangles: 12 + 1 + 1, meshes: 3, skinned: false });
  assert.deepEqual(adapter.meshes.map((m) => m.name), ['box', 'tri', 'mirrored']);
  assert.equal(adapter.materials.length, 7);
  assert.deepEqual(adapter.materials[0].color, [1, 0, 0]);
  assert.equal(adapter.materials[0].unlit, true);
  assert.equal(adapter.materials[0].name, 'm0');
  const m = adapter.materials[6];
  assert.deepEqual([m.useVertexColors, m.doubleSided, m.transparent, m.opacity, m.alphaTest, m.unlit], [true, true, true, 0.8, 0.3, false]);
  assert.deepEqual(m.emissive, [0, 0, 0]);

  const soup = adapter.sample(null, 0);
  assert.deepEqual(Array.from(soup.triMaterial), [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6]);
  assert.deepEqual(Array.from(soup.triObject), [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2]);
  assert.equal(soup.uvs.length, 30 * 2);
  // vertex colours: sRGB, alpha 1, white for meshes without colours
  assert.deepEqual(Array.from(soup.colors.subarray(0, 4)), [1, 1, 1, 1]);
  assert.deepEqual(Array.from(soup.colors.subarray(24 * 4, 24 * 4 + 12)), [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 1]);
  // box normals point outwards (hard edges kept)
  for (let i = 0; i < 24; i++) {
    const p = soup.positions.subarray(i * 3, i * 3 + 3), n = soup.normals.subarray(i * 3, i * 3 + 3);
    assert.ok(p[0] * n[0] + p[1] * n[1] + p[2] * n[2] > 0.49);
    assert.ok(Math.max(Math.abs(n[0]), Math.abs(n[1]), Math.abs(n[2])) > 0.999, 'axis aligned: faces are not smoothed together');
  }
  // triangle: counter-clockwise seen from +Z, normal +Z; the mirrored copy has its winding flipped so it still faces +Z
  assert.deepEqual(Array.from(soup.indices.subarray(36, 39)), [24, 25, 26]);
  assert.deepEqual(Array.from(soup.indices.subarray(39, 42)), [27, 29, 28]);
  assert.deepEqual(Array.from(soup.normals.subarray(24 * 3, 24 * 3 + 3)), [0, 0, 1]);
  assert.deepEqual(Array.from(soup.normals.subarray(27 * 3, 27 * 3 + 3)), [0, 0, 1]);
  assert.equal(soup.positions[27 * 3], -3);
});

test('skinning: a bone rotation moves the weighted vertices', () => {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 1, 0, 0, 0, 2, 0, 1, 2, 0], 3));
  geometry.setIndex([0, 1, 2, 1, 3, 2]);
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute([0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute([1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0], 4));
  const rootBone = new THREE.Bone();
  const tip = new THREE.Bone();
  tip.name = 'Tip';
  tip.position.y = 1;
  rootBone.add(tip);
  const mesh = new THREE.SkinnedMesh(geometry, new THREE.MeshStandardMaterial());
  mesh.add(rootBone);
  mesh.bind(new THREE.Skeleton([rootBone, tip]));
  const scene = new THREE.Group();
  scene.add(mesh);
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
  const clip = new THREE.AnimationClip('Bend', 1, [new THREE.QuaternionKeyframeTrack('Tip.quaternion', [0, 1], [0, 0, 0, 1, q.x, q.y, q.z, q.w])]);
  const adapter = createSceneAdapter(scene, [clip]);
  assert.equal(adapter.stats.skinned, true);
  const rest = Array.from(adapter.sample(null, 0).positions);
  assert.deepEqual(rest, [0, 0, 0, 1, 0, 0, 0, 2, 0, 1, 2, 0]);
  const bent = Array.from(adapter.sample('Bend', 1).positions).map((v) => Math.round(v * 1e6) / 1e6);
  // the top two vertices rotate 90 degrees around (0, 1, 0)
  assert.deepEqual(bent, [0, 0, 0, 1, 0, 0, -1, 1, 0, -1, 2, 0]);
});

// ---- loaders -----------------------------------------------------------------------

function gltfJson({ bufferUri, imageUri, extensionsRequired, clipName = 'mixamo.com' } = {}) {
  return {
    asset: { version: '2.0' },
    ...(extensionsRequired ? { extensionsRequired, extensionsUsed: extensionsRequired } : {}),
    scene: 0,
    scenes: [{ nodes: [0] }],
    nodes: [{ name: 'Quad', mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, TEXCOORD_0: 1 }, indices: 2, material: 0 }] }],
    materials: [{ name: 'Paint', pbrMetallicRoughness: { baseColorTexture: { index: 0 }, baseColorFactor: [1, 1, 1, 1] }, alphaMode: 'MASK', alphaCutoff: 0.4, doubleSided: true }],
    textures: [{ source: 0 }],
    images: [{ uri: imageUri }],
    animations: [{ name: clipName, channels: [{ sampler: 0, target: { node: 0, path: 'translation' } }], samplers: [{ input: 3, output: 4, interpolation: 'LINEAR' }] }],
    buffers: [{ byteLength: 140, uri: bufferUri }],
    bufferViews: [
      { buffer: 0, byteOffset: 0, byteLength: 48 }, { buffer: 0, byteOffset: 48, byteLength: 32 }, { buffer: 0, byteOffset: 80, byteLength: 12 },
      { buffer: 0, byteOffset: 92, byteLength: 8 }, { buffer: 0, byteOffset: 100, byteLength: 24 },
    ],
    accessors: [
      { bufferView: 0, componentType: 5126, count: 4, type: 'VEC3', min: [0, 0, 0], max: [1, 1, 0] },
      { bufferView: 1, componentType: 5126, count: 4, type: 'VEC2' },
      { bufferView: 2, componentType: 5123, count: 6, type: 'SCALAR' },
      { bufferView: 3, componentType: 5126, count: 2, type: 'SCALAR', min: [0], max: [2] },
      { bufferView: 4, componentType: 5126, count: 2, type: 'VEC3' },
    ],
  };
}
function gltfBin() {
  const buffer = new ArrayBuffer(140);
  new Float32Array(buffer, 0, 12).set([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]);
  new Float32Array(buffer, 48, 8).set([0, 1, 1, 1, 1, 0, 0, 0]);
  new Uint16Array(buffer, 80, 6).set([0, 1, 2, 0, 2, 3]);
  new Float32Array(buffer, 92, 2).set([0, 2]);
  new Float32Array(buffer, 100, 6).set([0, 0, 0, 0, 0, 6]);
  return new Uint8Array(buffer);
}

test('.gltf with external .bin and texture from the file list; generic clip name becomes the file name', async () => {
  const json = gltfJson({ bufferUri: 'data/quad%20mesh.bin', imageUri: 'textures/Paint.PNG' });
  const model = await loadModel([
    { name: 'paint.png', data: PNG_2X2 },
    { name: 'Run Fast.gltf', data: enc.encode(JSON.stringify(json)) },
    { name: 'quad mesh.bin', data: gltfBin().buffer },
  ]);
  assert.deepEqual(model.warnings, []);
  assert.equal(model.format, 'gltf');
  assert.equal(model.mainFile, 'Run Fast.gltf');
  assert.deepEqual(model.clips.map((c) => c.name), ['Run Fast']);
  const adapter = createSceneAdapter(model.object3d, model.clips);
  const m = adapter.materials[0];
  assert.deepEqual([m.map.width, m.map.height], [2, 2]);
  assert.deepEqual(Array.from(m.map.data), [255, 0, 0, 255, 0, 255, 0, 255, 0, 0, 255, 255, 255, 255, 0, 128]);
  assert.deepEqual([m.alphaTest, m.doubleSided, m.name], [0.4, true, 'Paint']);
  const soup = adapter.sample(null, 0);
  assert.deepEqual(Array.from(soup.uvs), [0, 1, 1, 1, 1, 0, 0, 0]);
  assert.deepEqual(Array.from(adapter.sample('Run Fast', 1, {}).positions.subarray(0, 3)), [0, 0, 3]);
  assert.deepEqual(Array.from(adapter.sample('Run Fast', 1, { lockRoot: true }).positions.subarray(0, 3)), [0, 0, 0]);
  // the top-left texel (red) ends up at the top-left of the rendered quad
  const frame = renderFrame(soup, adapter.materials, { yaw: 0, pitch: 0, center: [0.5, 0.5, 0], worldHeight: 1, width: 8, height: 8 }, { outline: 'none', bands: 1, hueShift: 0, supersample: 1 });
  assert.deepEqual(Array.from(frame.rgba.subarray((1 * 8 + 1) * 4, (1 * 8 + 1) * 4 + 4)), [255, 0, 0, 255]);
  assert.deepEqual(Array.from(frame.rgba.subarray((6 * 8 + 1) * 4, (6 * 8 + 1) * 4 + 4)), [0, 0, 255, 255]);
  assert.equal(frame.rgba[(6 * 8 + 6) * 4 + 3], 255, 'alpha 128/255 passes the 0.4 cutoff');
});

test('data URIs, missing companions and broken textures', async () => {
  const b64 = (bytes) => Buffer.from(bytes).toString('base64');
  const embedded = gltfJson({ bufferUri: `data:application/octet-stream;base64,${b64(gltfBin())}`, imageUri: `data:image/png;base64,${b64(PNG_2X2)}`, clipName: 'Spin' });
  const model = await loadModel([{ name: 'a.gltf', data: enc.encode(JSON.stringify(embedded)) }]);
  assert.deepEqual(model.warnings, []);
  assert.deepEqual(model.clips.map((c) => c.name), ['Spin']);
  assert.equal(createSceneAdapter(model.object3d).materials[0].map.width, 2);

  const missingBin = gltfJson({ bufferUri: 'quad.bin', imageUri: 'paint.png' });
  await assert.rejects(loadModel([{ name: 'a.gltf', data: enc.encode(JSON.stringify(missingBin)) }]), /a\.gltf needs the file "quad\.bin"/);

  const missingTexture = await loadModel([{ name: 'a.gltf', data: enc.encode(JSON.stringify(missingBin)) }, { name: 'quad.bin', data: gltfBin() }]);
  assert.equal(missingTexture.warnings.length, 1);
  assert.match(missingTexture.warnings[0], /paint\.png.*was not provided.*plain white/);
  assert.deepEqual(Array.from(createSceneAdapter(missingTexture.object3d).materials[0].map.data), [255, 255, 255, 255]);

  const broken = await loadModel([{ name: 'a.gltf', data: enc.encode(JSON.stringify(missingBin)) }, { name: 'quad.bin', data: gltfBin() }, { name: 'paint.png', data: enc.encode('not an image') }]);
  assert.match(broken.warnings[0], /could not be read/);
});

test('Draco / meshopt files and other unusable input fail with a clear message', async () => {
  for (const [ext, words] of [['KHR_draco_mesh_compression', /uses Draco mesh compression .*cannot read.*compression switched off/], ['EXT_meshopt_compression', /uses Meshopt compression/]]) {
    const json = gltfJson({ bufferUri: 'quad.bin', imageUri: 'paint.png', extensionsRequired: [ext] });
    await assert.rejects(loadModel([{ name: 'packed.gltf', data: enc.encode(JSON.stringify(json)) }, { name: 'quad.bin', data: gltfBin() }]), words);
  }
  // the same inside a GLB container
  const text = enc.encode(JSON.stringify(gltfJson({ extensionsRequired: ['KHR_draco_mesh_compression'] })));
  const padded = Math.ceil(text.length / 4) * 4;
  const glb = new Uint8Array(20 + padded).fill(0x20);
  const view = new DataView(glb.buffer);
  view.setUint32(0, 0x46546c67, true); view.setUint32(4, 2, true); view.setUint32(8, glb.length, true);
  view.setUint32(12, padded, true); view.setUint32(16, 0x4e4f534a, true);
  glb.set(text, 20);
  await assert.rejects(loadModel([{ name: 'packed.glb', data: glb }]), /packed\.glb uses Draco/);

  await assert.rejects(loadModel([]), /No files/);
  await assert.rejects(loadModel([{ name: 'readme.txt', data: enc.encode('hi') }]), /No model file found.*\.glb/);
  await assert.rejects(loadModel([{ name: 'bad.glb', data: enc.encode('garbage garbage garbage') }]), /bad\.glb/);
  await assert.rejects(loadModel([{ name: 'bad.gltf', data: enc.encode('{ nope') }]), /bad\.gltf: not a valid glTF/);
  await assert.rejects(loadModel([{ name: 'bad.fbx', data: enc.encode('garbage garbage garbage') }]), /bad\.fbx could not be loaded/);
  await assert.rejects(loadModel([{ name: 'empty.obj', data: enc.encode('# nothing\n') }]), /contains no geometry/);
  assert.equal(typeof globalThis.window, 'undefined', 'the FBX stand-in for window is removed again');
});

test('extra model files only contribute their clips', async () => {
  const model = await loadModel([{ name: 'knight.glb', data: sample('knight.glb') }, { name: 'mage.glb', data: sample('mage.glb') }]);
  assert.equal(model.mainFile, 'knight.glb');
  const names = model.clips.map((c) => c.name);
  assert.equal(names.length, 8 + 7);
  assert.equal(new Set(names).size, names.length);
  assert.ok(names.includes('Spellcast_Shoot') && names.includes('Idle') && names.includes('Idle_2'));
  const adapter = createSceneAdapter(model.object3d, model.clips);
  assert.equal(adapter.meshes[0].name, 'Knight_ArmLeft');
  // the mage's clip drives the knight's skeleton (same bone names)
  const a = copy(adapter.sample('Spellcast_Shoot', 0.1));
  const b = copy(adapter.sample('Spellcast_Shoot', 0.6));
  assert.ok(maxDiff(a.positions, b.positions) > 0.05);
  const swapped = await loadModel([{ name: 'knight.glb', data: sample('knight.glb') }, { name: 'mage.glb', data: sample('mage.glb') }], { main: 'mage.glb' });
  assert.equal(swapped.mainFile, 'mage.glb');
});

test('.obj with .mtl and texture; .obj alone', async () => {
  const obj = 'mtllib scene.mtl\nv 0 0 0\nv 1 0 0\nv 1 1 0\nv 0 1 0\nvt 0 0\nvt 1 0\nvt 1 1\nvt 0 1\nvn 0 0 1\nusemtl paint\nf 1/1/1 2/2/1 3/3/1 4/4/1\n';
  const mtl = 'newmtl paint\nKd 1.0 0.5 0.25\nd 1\nmap_Kd C:\\\\art\\\\Paint.png\n';
  const model = await loadModel([{ name: 'thing.obj', data: enc.encode(obj) }, { name: 'scene.mtl', data: enc.encode(mtl) }, { name: 'paint.png', data: PNG_2X2 }]);
  assert.deepEqual(model.warnings, []);
  assert.deepEqual(model.clips, []);
  const adapter = createSceneAdapter(model.object3d, model.clips);
  assert.deepEqual(adapter.stats, { vertices: 6, triangles: 2, meshes: 1, skinned: false });
  const m = adapter.materials[0];
  assert.deepEqual(m.color, [1, 128 / 255, 64 / 255]);
  assert.deepEqual([m.map.width, m.map.height], [2, 2]);
  const soup = adapter.sample(null, 0);
  // OBJ has v = 0 at the bottom: vertex (0,1) is the top-left corner and must get v = 0
  for (let i = 0; i < soup.vertexCount; i++) {
    assert.equal(soup.uvs[i * 2], soup.positions[i * 3]);
    assert.equal(soup.uvs[i * 2 + 1], 1 - soup.positions[i * 3 + 1]);
  }
  assert.deepEqual(Array.from(soup.normals.subarray(0, 3)), [0, 0, 1]);

  const bare = await loadModel([{ name: 'thing.obj', data: enc.encode(obj) }]);
  assert.match(bare.warnings[0], /material file "scene\.mtl".*not provided/);
  assert.equal(createSceneAdapter(bare.object3d).stats.triangles, 2);
});

// Minimal ASCII FBX 7.4: a textured quad on a node "Hips" that moves 4 units along Z in 1 s.
function asciiFbx({ withMesh = true, take = 'mixamo.com' } = {}) {
  const curve = (id, values) => `	AnimationCurve: ${id}, "AnimCurve::", "" {
		Default: 0
		KeyVer: 4008
		KeyTime: *2 {
			a: 0,46186158000
		}
		KeyValueFloat: *2 {
			a: ${values}
		}
	}
`;
  const mesh = `	Geometry: 1000, "Geometry::Quad", "Mesh" {
		Vertices: *12 {
			a: -1,0,0,1,0,0,1,2,0,-1,2,0
		}
		PolygonVertexIndex: *4 {
			a: 0,1,2,-4
		}
		GeometryVersion: 124
		LayerElementNormal: 0 {
			Version: 101
			Name: ""
			MappingInformationType: "ByPolygonVertex"
			ReferenceInformationType: "Direct"
			Normals: *12 {
				a: 0,0,1,0,0,1,0,0,1,0,0,1
			}
		}
		LayerElementUV: 0 {
			Version: 101
			Name: "UVMap"
			MappingInformationType: "ByPolygonVertex"
			ReferenceInformationType: "IndexToDirect"
			UV: *8 {
				a: 0,0,1,0,1,1,0,1
			}
			UVIndex: *4 {
				a: 0,1,2,3
			}
		}
		LayerElementMaterial: 0 {
			Version: 101
			Name: ""
			MappingInformationType: "AllSame"
			ReferenceInformationType: "IndexToDirect"
			Materials: *1 {
				a: 0
			}
		}
		Layer: 0 {
			Version: 100
			LayerElement:  {
				Type: "LayerElementNormal"
				TypedIndex: 0
			}
			LayerElement:  {
				Type: "LayerElementUV"
				TypedIndex: 0
			}
			LayerElement:  {
				Type: "LayerElementMaterial"
				TypedIndex: 0
			}
		}
	}
	Material: 3000, "Material::Paint", "" {
		Version: 102
		ShadingModel: "phong"
		Properties70:  {
			P: "DiffuseColor", "Color", "", "A",1,1,1
		}
	}
	Texture: 4000, "Texture::Diffuse", "" {
		Type: "TextureVideoClip"
		Version: 202
		TextureName: "Texture::Diffuse"
		FileName: "C:\\\\art\\\\Paint.png"
		RelativeFilename: "Paint.png"
	}
	Video: 5000, "Video::Diffuse", "Clip" {
		Type: "Clip"
		FileName: "C:\\\\art\\\\Paint.png"
		RelativeFilename: "Paint.png"
	}
`;
  return `; FBX 7.4.0 project file
FBXHeaderExtension:  {
	FBXHeaderVersion: 1003
	FBXVersion: 7400
}
GlobalSettings:  {
	Version: 1000
	Properties70:  {
		P: "UpAxis", "int", "Integer", "",1
		P: "UpAxisSign", "int", "Integer", "",1
		P: "FrontAxis", "int", "Integer", "",2
		P: "FrontAxisSign", "int", "Integer", "",1
		P: "CoordAxis", "int", "Integer", "",0
		P: "CoordAxisSign", "int", "Integer", "",1
		P: "UnitScaleFactor", "double", "Number", "",1
	}
}
Objects:  {
${withMesh ? mesh : ''}	Model: 2000, "Model::Hips", "${withMesh ? 'Mesh' : 'Null'}" {
		Version: 232
		Properties70:  {
			P: "Lcl Translation", "Lcl Translation", "", "A",0,0,0
		}
	}
	AnimationStack: 6000, "AnimStack::${take}", "" {
		Properties70:  {
			P: "LocalStop", "KTime", "Time", "",46186158000
		}
	}
	AnimationLayer: 6100, "AnimLayer::BaseLayer", "" {
	}
	AnimationCurveNode: 6200, "AnimCurveNode::T", "" {
		Properties70:  {
			P: "d|X", "Number", "", "A",0
			P: "d|Y", "Number", "", "A",0
			P: "d|Z", "Number", "", "A",0
		}
	}
${curve(6301, '0,0')}${curve(6302, '0,0')}${curve(6303, '0,4')}}
Connections:  {
	C: "OO",2000,0
${withMesh ? `	C: "OO",1000,2000
	C: "OO",3000,2000
	C: "OP",4000,3000, "DiffuseColor"
	C: "OO",5000,4000
` : ''}	C: "OO",6100,6000
	C: "OO",6200,6100
	C: "OP",6200,2000, "Lcl Translation"
	C: "OP",6301,6200, "d|X"
	C: "OP",6302,6200, "d|Y"
	C: "OP",6303,6200, "d|Z"
}
`;
}

test('FBX (ASCII): texture from the file list, one FBX per animation, generic take names renamed', async () => {
  const model = await loadModel([
    { name: 'Running.fbx', data: enc.encode(asciiFbx({ withMesh: false })) }, // animation only, listed first
    { name: 'Hero.fbx', data: enc.encode(asciiFbx()) },
    { name: 'Jump.fbx', data: enc.encode(asciiFbx({ withMesh: false, take: 'Take 001' })) },
    { name: 'paint.png', data: PNG_2X2 },
  ]);
  assert.deepEqual(model.warnings, []);
  assert.equal(model.mainFile, 'Hero.fbx');
  assert.equal(model.format, 'fbx');
  assert.deepEqual(model.clips.map((c) => c.name), ['Hero', 'Running', 'Jump']);
  const adapter = createSceneAdapter(model.object3d, model.clips);
  assert.deepEqual(adapter.stats, { vertices: 6, triangles: 2, meshes: 1, skinned: false });
  assert.deepEqual(Array.from(adapter.materials[0].map.data.subarray(0, 8)), [255, 0, 0, 255, 0, 255, 0, 255]);
  const soup = adapter.sample(null, 0);
  // FBX has v = 0 at the bottom: the top of the quad (y = 2) must sample the first image row (v = 0)
  for (let i = 0; i < soup.vertexCount; i++) assert.equal(soup.uvs[i * 2 + 1], soup.positions[i * 3 + 1] === 2 ? 0 : 1);
  assert.equal(adapter.sample('Running', 0.5).positions[2], 2);
  assert.equal(adapter.sample('Running', 0.5, { lockRoot: true }).positions[2], 0);
  await assert.rejects(loadModel([{ name: 'Running.fbx', data: enc.encode(asciiFbx({ withMesh: false })) }]), /contains no geometry.*animation-only/);
  const noTexture = await loadModel([{ name: 'Hero.fbx', data: enc.encode(asciiFbx()) }]);
  assert.match(noTexture.warnings[0], /Hero\.fbx: texture "Paint\.png" could not be read \(the file was not provided\)/);
});

test('node-image decodes PNG and JPEG and rejects other data', () => {
  const png = decodeImage(PNG_2X2);
  assert.deepEqual([png.width, png.height, png.data.length], [2, 2, 16]);
  assert.deepEqual(Array.from(png.data.subarray(12, 16)), [255, 255, 0, 128]);
  const jpg = jpeg.encode({ width: 8, height: 8, data: Buffer.alloc(8 * 8 * 4, 200) }, 90).data;
  const image = decodeImage(new Uint8Array(jpg));
  assert.deepEqual([image.width, image.height, image.data.length], [8, 8, 256]);
  assert.ok(Math.abs(image.data[0] - 200) <= 2 && image.data[3] === 255);
  assert.ok(image.data instanceof Uint8ClampedArray);
  assert.throws(() => decodeImage(enc.encode('RIFFxxxxWEBPVP8 ')), /WEBP images cannot be decoded/);
  assert.throws(() => decodeImage(enc.encode('hello')), /unknown image format/);
});
