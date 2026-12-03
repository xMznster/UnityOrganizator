#!/usr/bin/env node
// Makes small sample models: keeps only the named animations, drops unwanted
// accessory meshes, and packs a .gltf + .bin + textures into one .glb.
// Used once to prepare the CC0 samples in samples/; kept so the step is repeatable.
//
//   node tools/slim-glb.mjs <in.glb|in.gltf> <out.glb> [--keep-anims A,B] [--drop-nodes X,Y]

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error('usage: slim-glb.mjs <in.glb|in.gltf> <out.glb> [--keep-anims A,B] [--drop-nodes X,Y]');
  process.exit(2);
}
const [inPath, outPath] = args;
const flag = (name) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1].split(',').map((s) => s.trim()).filter(Boolean) : null;
};
const keepAnims = flag('--keep-anims');
const dropNodes = flag('--drop-nodes');

// ---- read: one JSON document plus a list of source buffers ----
let json;
let buffers = [];
const input = readFileSync(inPath);
if (input.readUInt32LE(0) === 0x46546c67) {
  let offset = 12;
  while (offset < input.length) {
    const length = input.readUInt32LE(offset);
    const type = input.readUInt32LE(offset + 4);
    const chunk = input.subarray(offset + 8, offset + 8 + length);
    if (type === 0x4e4f534a) json = JSON.parse(chunk.toString('utf8'));
    else if (type === 0x004e4942) buffers.push(chunk);
    offset += 8 + length;
  }
} else {
  json = JSON.parse(input.toString('utf8'));
  buffers = (json.buffers || []).map((b) => readUri(b.uri));
}

function readUri(uri) {
  if (uri.startsWith('data:')) return Buffer.from(uri.slice(uri.indexOf(',') + 1), 'base64');
  return readFileSync(join(dirname(inPath), decodeURIComponent(uri)));
}

// ---- external images become buffer views so the result is a single file ----
const extraViews = [];
for (const image of json.images || []) {
  if (image.uri === undefined) continue;
  const bytes = readUri(image.uri);
  const ext = extname(image.uri).toLowerCase();
  image.mimeType = image.mimeType || (ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png');
  image.name = image.name || image.uri.replace(/\.[^.]+$/, '');
  delete image.uri;
  image.bufferView = (json.bufferViews || (json.bufferViews = [])).length;
  json.bufferViews.push({ buffer: -1, byteOffset: 0, byteLength: bytes.length });
  extraViews[image.bufferView] = bytes;
}

// ---- filter ----
if (keepAnims && json.animations) {
  const missing = keepAnims.filter((n) => !json.animations.some((a) => a.name === n));
  if (missing.length) throw new Error(`animations not found: ${missing.join(', ')}`);
  json.animations = keepAnims.map((n) => json.animations.find((a) => a.name === n));
}
if (dropNodes) {
  const missing = dropNodes.filter((n) => !json.nodes.some((node) => node.name === n));
  if (missing.length) throw new Error(`nodes not found: ${missing.join(', ')}`);
  for (const node of json.nodes) {
    if (dropNodes.includes(node.name)) { delete node.mesh; delete node.skin; }
  }
  // Meshes that are no longer referenced are removed so their geometry is not kept.
  const usedMeshes = [...new Set(json.nodes.filter((n) => n.mesh !== undefined).map((n) => n.mesh))].sort((a, b) => a - b);
  const meshMap = new Map(usedMeshes.map((old, i) => [old, i]));
  json.meshes = usedMeshes.map((i) => json.meshes[i]);
  for (const node of json.nodes) if (node.mesh !== undefined) node.mesh = meshMap.get(node.mesh);
}

// ---- collect the accessors that are still referenced ----
const used = new Set();
for (const mesh of json.meshes || []) {
  for (const prim of mesh.primitives) {
    Object.values(prim.attributes).forEach((i) => used.add(i));
    if (prim.indices !== undefined) used.add(prim.indices);
    for (const target of prim.targets || []) Object.values(target).forEach((i) => used.add(i));
  }
}
for (const skin of json.skins || []) if (skin.inverseBindMatrices !== undefined) used.add(skin.inverseBindMatrices);
for (const anim of json.animations || []) for (const s of anim.samplers) { used.add(s.input); used.add(s.output); }

const accessorOrder = [...used].sort((a, b) => a - b);
const accessorMap = new Map(accessorOrder.map((old, i) => [old, i]));
const accessors = accessorOrder.map((i) => ({ ...json.accessors[i] }));
if (accessors.some((a) => a.sparse)) throw new Error('sparse accessors are not supported by this tool');

// ---- rebuild the binary with only the views in use ----
const viewMap = new Map();
const views = [];
const parts = [];
let length = 0;
function addView(oldIndex) {
  if (viewMap.has(oldIndex)) return viewMap.get(oldIndex);
  const view = json.bufferViews[oldIndex];
  const bytes = view.buffer === -1
    ? extraViews[oldIndex]
    : buffers[view.buffer].subarray(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength);
  const pad = (4 - (length % 4)) % 4;
  if (pad) { parts.push(Buffer.alloc(pad)); length += pad; }
  const out = { ...view, buffer: 0, byteOffset: length, byteLength: bytes.length };
  parts.push(bytes);
  length += bytes.length;
  views.push(out);
  viewMap.set(oldIndex, views.length - 1);
  return views.length - 1;
}
for (const accessor of accessors) if (accessor.bufferView !== undefined) accessor.bufferView = addView(accessor.bufferView);
for (const image of json.images || []) if (image.bufferView !== undefined) image.bufferView = addView(image.bufferView);

// ---- remap accessor indices ----
const remap = (i) => accessorMap.get(i);
for (const mesh of json.meshes || []) {
  for (const prim of mesh.primitives) {
    for (const key of Object.keys(prim.attributes)) prim.attributes[key] = remap(prim.attributes[key]);
    if (prim.indices !== undefined) prim.indices = remap(prim.indices);
    for (const target of prim.targets || []) for (const key of Object.keys(target)) target[key] = remap(target[key]);
  }
}
for (const skin of json.skins || []) if (skin.inverseBindMatrices !== undefined) skin.inverseBindMatrices = remap(skin.inverseBindMatrices);
for (const anim of json.animations || []) for (const s of anim.samplers) { s.input = remap(s.input); s.output = remap(s.output); }

json.accessors = accessors;
json.bufferViews = views;
const binPad = (4 - (length % 4)) % 4;
if (binPad) { parts.push(Buffer.alloc(binPad)); length += binPad; }
json.buffers = [{ byteLength: length }];

// ---- write GLB ----
let jsonBytes = Buffer.from(JSON.stringify(json), 'utf8');
const jsonPad = (4 - (jsonBytes.length % 4)) % 4;
if (jsonPad) jsonBytes = Buffer.concat([jsonBytes, Buffer.alloc(jsonPad, 0x20)]);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonBytes.length + 8 + length, 8);
const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(jsonBytes.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4);
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(length, 0);
binHeader.writeUInt32LE(0x004e4942, 4);
writeFileSync(outPath, Buffer.concat([header, jsonHeader, jsonBytes, binHeader, ...parts]));
console.log(`${outPath}: ${(12 + 8 + jsonBytes.length + 8 + length).toLocaleString('en')} bytes, ${(json.animations || []).length} animations, ${(json.meshes || []).length} meshes`);
