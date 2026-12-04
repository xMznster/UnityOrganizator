// Model files -> three.js scene + animation clips. Works in the browser and in Node.
//
// Textures never go through the DOM image pipeline: every texture is decoded to RGBA
// bytes and wrapped in a THREE.DataTexture, so scene-adapter.js can read the pixels
// and the browser app, the CLI and the MCP server see identical data.

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { MTLLoader } from 'three/examples/jsm/loaders/MTLLoader.js';
import { decodeImage as decodeImageJs, sniffImageType } from './node-image.js';

export const MODEL_EXTENSIONS = ['glb', 'gltf', 'fbx', 'obj'];

const GENERIC_CLIP_NAME = /^(?:|(?:armature\|)?mixamo\.com(?:\|layer\d+)?|take[ _]?\d+|default[ _]take|unreal[ _]take|animation|anim|untitled|scene|layer\d*|animstack::.*)$/i;

function toBytes(data) {
  if (data instanceof Uint8Array) return data;
  if (data instanceof ArrayBuffer) return new Uint8Array(data);
  if (ArrayBuffer.isView(data)) return new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
  throw new Error('File data must be an ArrayBuffer or Uint8Array');
}

function toArrayBuffer(bytes) {
  if (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength && bytes.buffer instanceof ArrayBuffer) return bytes.buffer;
  return bytes.slice().buffer;
}

function baseName(path) {
  const clean = String(path).replace(/[?#].*$/, '');
  return clean.split(/[\\/]/).pop();
}

function stem(name) {
  const base = baseName(name);
  const dot = base.lastIndexOf('.');
  return dot > 0 ? base.slice(0, dot) : base;
}

function extension(name) {
  const base = baseName(name);
  const dot = base.lastIndexOf('.');
  return dot >= 0 ? base.slice(dot + 1).toLowerCase() : '';
}

function decodeText(bytes) {
  return new TextDecoder('utf-8').decode(bytes);
}

function decodeDataUri(uri) {
  const comma = uri.indexOf(',');
  if (comma < 0) throw new Error('Malformed data URI');
  const header = uri.slice(5, comma);
  const body = uri.slice(comma + 1);
  if (/;base64/i.test(header)) {
    const binary = atob(body.replace(/\s+/g, ''));
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }
  return new TextEncoder().encode(decodeURIComponent(body));
}

function safeDecodeURI(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

/** Shared state for one loadModel call. */
class LoadContext {
  constructor(files, opts) {
    this.files = files;
    this.warnings = [];
    this.byName = new Map();
    for (const f of files) {
      const key = baseName(f.name).toLowerCase();
      if (!this.byName.has(key)) this.byName.set(key, f);
    }
    this.customDecode = opts.decodeImage || null;
    this.imageCache = new Map();
  }

  warn(message) {
    if (this.warnings.indexOf(message) < 0) this.warnings.push(message);
  }

  /** Find a companion file by the path a model refers to it with (only the base name is compared). */
  find(reference) {
    const direct = this.byName.get(baseName(reference).toLowerCase());
    if (direct) return direct;
    return this.byName.get(baseName(safeDecodeURI(reference)).toLowerCase()) || null;
  }

  /** bytes -> { width, height, data } */
  async decode(bytes, label) {
    if (this.customDecode) return this.customDecode(bytes, label);
    const type = sniffImageType(bytes);
    if (type === 'png' || type === 'jpeg') return decodeImageJs(bytes);
    if (typeof createImageBitmap === 'function' && (typeof OffscreenCanvas !== 'undefined' || typeof document !== 'undefined')) {
      return decodeImageBrowser(bytes);
    }
    return decodeImageJs(bytes); // throws a readable "cannot be decoded" error
  }
}

/** Browser fallback for formats the JavaScript decoders do not cover (WebP, GIF, BMP, AVIF). */
async function decodeImageBrowser(bytes) {
  const bitmap = await createImageBitmap(new Blob([bytes]), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  const width = bitmap.width;
  const height = bitmap.height;
  let canvas;
  if (typeof OffscreenCanvas !== 'undefined') {
    canvas = new OffscreenCanvas(width, height);
  } else {
    canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
  }
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(bitmap, 0, 0);
  if (bitmap.close) bitmap.close();
  return { width, height, data: context.getImageData(0, 0, width, height).data };
}

function makeTexture(image, flipY) {
  const texture = new THREE.DataTexture(image.data, image.width, image.height, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.flipY = flipY;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

function whiteImage() {
  return { width: 1, height: 1, data: new Uint8ClampedArray([255, 255, 255, 255]) };
}

// ---------------------------------------------------------------------------------
// glTF / GLB
// ---------------------------------------------------------------------------------

function readGltfJson(bytes, name) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let text;
  if (bytes.length >= 12 && view.getUint32(0, true) === 0x46546c67) {
    const version = view.getUint32(4, true);
    if (version !== 2) throw new Error(`${name}: GLB version ${version} is not supported (only glTF 2.0).`);
    const chunkLength = view.getUint32(12, true);
    const chunkType = view.getUint32(16, true);
    if (chunkType !== 0x4e4f534a || 20 + chunkLength > bytes.length) throw new Error(`${name}: the GLB file is damaged (no JSON chunk).`);
    text = decodeText(bytes.subarray(20, 20 + chunkLength));
  } else {
    text = decodeText(bytes);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${name}: not a valid glTF file (the JSON part cannot be parsed).`);
  }
}

const UNSUPPORTED_GLTF = {
  KHR_draco_mesh_compression: 'Draco mesh compression',
  EXT_meshopt_compression: 'Meshopt compression',
};

async function loadGltf(file, ctx) {
  const json = readGltfJson(file.bytes, file.name);
  const used = [].concat(json.extensionsRequired || [], json.extensionsUsed || []);
  for (const key of Object.keys(UNSUPPORTED_GLTF)) {
    if (used.indexOf(key) >= 0) {
      throw new Error(`${file.name} uses ${UNSUPPORTED_GLTF[key]} (${key}), which Spritelathe cannot read. `
        + 'Export the model again with compression switched off, then load it again.');
    }
  }
  if (!json.asset || !(parseFloat(json.asset.version) >= 2)) {
    throw new Error(`${file.name}: only glTF 2.0 files are supported.`);
  }
  for (const buffer of json.buffers || []) {
    if (buffer.uri && buffer.uri.slice(0, 5) !== 'data:' && !ctx.find(buffer.uri)) {
      throw new Error(`${file.name} needs the file "${baseName(safeDecodeURI(buffer.uri))}". Add it together with the .gltf file.`);
    }
  }

  const loader = new GLTFLoader(new THREE.LoadingManager());
  // First in the list, so that it wins over the built-in WebP / AVIF / KTX2 texture
  // plugins (those need a DOM).
  loader.pluginCallbacks.unshift((parser) => createTexturePlugin(parser, ctx, file));

  const gltf = await new Promise((resolve, reject) => {
    const data = file.ext === 'glb' ? toArrayBuffer(file.bytes) : decodeText(file.bytes);
    try {
      loader.parse(data, '', resolve, (error) => reject(error instanceof Error ? error : new Error(String(error && error.message ? error.message : error))));
    } catch (error) {
      reject(error);
    }
  }).catch((error) => {
    throw new Error(`${file.name} could not be loaded: ${error.message}`);
  });

  const object3d = gltf.scene || (gltf.scenes && gltf.scenes[0]);
  if (!object3d) throw new Error(`${file.name} contains no scene.`);
  if (gltf.scenes && gltf.scenes.length > 1) ctx.warn(`${file.name} has ${gltf.scenes.length} scenes; only the default scene is used.`);
  return { object3d, clips: gltf.animations || [] };
}

function createTexturePlugin(parser, ctx, file) {
  const json = parser.json;

  // External and data-URI buffers come from the file list, not from the network.
  const originalLoadBuffer = parser.loadBuffer.bind(parser);
  parser.loadBuffer = (index) => {
    const def = json.buffers[index];
    if (!def || def.uri === undefined) return originalLoadBuffer(index);
    try {
      if (def.uri.slice(0, 5) === 'data:') return Promise.resolve(toArrayBuffer(decodeDataUri(def.uri)));
      const found = ctx.find(def.uri);
      if (!found) throw new Error(`missing file "${def.uri}"`);
      return Promise.resolve(toArrayBuffer(found.bytes));
    } catch (error) {
      return Promise.reject(error);
    }
  };

  const images = new Map();

  async function imageBytes(sourceIndex) {
    const def = json.images[sourceIndex];
    if (def.bufferView !== undefined) return new Uint8Array(await parser.getDependency('bufferView', def.bufferView));
    if (typeof def.uri === 'string') {
      if (def.uri.slice(0, 5) === 'data:') return decodeDataUri(def.uri);
      const found = ctx.find(def.uri);
      if (!found) throw new Error(`the file "${baseName(safeDecodeURI(def.uri))}" was not provided`);
      return found.bytes;
    }
    throw new Error('the image has no data');
  }

  function loadImage(sourceIndex, label) {
    if (!images.has(sourceIndex)) {
      images.set(sourceIndex, imageBytes(sourceIndex).then((bytes) => ctx.decode(bytes, label)));
    }
    return images.get(sourceIndex);
  }

  return {
    name: 'SPRITELATHE_pixel_textures',
    async loadTexture(textureIndex) {
      const def = json.textures[textureIndex];
      const ext = def.extensions || {};
      const candidates = [];
      if (def.source !== undefined) candidates.push(def.source);
      for (const key of ['EXT_texture_webp', 'EXT_texture_avif', 'KHR_texture_basisu']) {
        if (ext[key] && ext[key].source !== undefined) candidates.push(ext[key].source);
      }
      let image = null;
      let reason = 'the texture has no image';
      for (const sourceIndex of candidates) {
        const imageDef = (json.images || [])[sourceIndex];
        if (!imageDef) continue;
        const label = imageDef.name || (imageDef.uri && imageDef.uri.slice(0, 5) !== 'data:' ? baseName(imageDef.uri) : `image ${sourceIndex}`);
        try {
          image = await loadImage(sourceIndex, label);
          break;
        } catch (error) {
          reason = `${label}: ${error.message}`;
        }
      }
      if (!image) {
        ctx.warn(`${file.name}: texture ${def.name || textureIndex} could not be read (${reason}); it is replaced by plain white.`);
        image = whiteImage();
      }
      const texture = makeTexture(image, false);
      texture.name = def.name || '';
      const sampler = (json.samplers || [])[def.sampler] || {};
      const wrap = { 33071: THREE.ClampToEdgeWrapping, 33648: THREE.MirroredRepeatWrapping, 10497: THREE.RepeatWrapping };
      texture.wrapS = wrap[sampler.wrapS] || THREE.RepeatWrapping;
      texture.wrapT = wrap[sampler.wrapT] || THREE.RepeatWrapping;
      parser.associations.set(texture, { textures: textureIndex });
      return texture;
    },
  };
}

// ---------------------------------------------------------------------------------
// FBX and OBJ: textures are requested through TextureLoader-style `load(url)` calls
// ---------------------------------------------------------------------------------

/**
 * Returns `load(url, onLoad)` that hands back a DataTexture immediately (white until the
 * pixels arrive) and a list of promises to wait for.
 */
function createPixelTextureSource(ctx, file, blobs) {
  const pending = [];
  const cache = new Map();

  async function bytesFor(url) {
    if (url.slice(0, 5) === 'data:') return decodeDataUri(url);
    if (url.slice(0, 5) === 'blob:') {
      if (blobs && blobs.has(url)) return new Uint8Array(await blobs.get(url).arrayBuffer());
      const response = await fetch(url);
      return new Uint8Array(await response.arrayBuffer());
    }
    const found = ctx.find(url);
    if (!found) throw new Error('the file was not provided');
    return found.bytes;
  }

  function load(url, onLoad) {
    const texture = makeTexture(whiteImage(), true);
    const label = url.slice(0, 5) === 'data:' || url.slice(0, 5) === 'blob:' ? 'embedded texture' : baseName(safeDecodeURI(url));
    texture.name = label;
    if (!cache.has(url)) cache.set(url, bytesFor(url).then((bytes) => ctx.decode(bytes, label)));
    pending.push(cache.get(url).then((image) => {
      texture.image = image;
      texture.needsUpdate = true;
      if (onLoad) onLoad(texture);
    }, (error) => {
      ctx.warn(`${file.name}: texture "${label}" could not be read (${error.message}); it is replaced by plain white.`);
    }));
    return texture;
  }

  return { load, pending };
}

async function loadFbx(file, ctx) {
  const blobs = new Map();
  const source = createPixelTextureSource(ctx, file, blobs);
  const originalLoad = THREE.TextureLoader.prototype.load;
  const hadWindow = typeof window !== 'undefined';
  let object3d;
  // FBXLoader.parse is synchronous, so these two temporary patches cannot leak into
  // other code: (1) texture requests are routed to our pixel decoder, (2) without a DOM,
  // `window.URL.createObjectURL` (used for embedded textures) gets a stand-in.
  THREE.TextureLoader.prototype.load = function load(url, onLoad) {
    return source.load(String(url), onLoad);
  };
  if (!hadWindow) {
    globalThis.window = {
      URL: {
        createObjectURL(blob) {
          const url = `blob:spritelathe/${blobs.size}`;
          blobs.set(url, blob);
          return url;
        },
      },
    };
  }
  const warn = console.warn;
  console.warn = (...args) => ctx.warn(`${file.name}: ${args.map(String).join(' ').replace(/^THREE\.FBXLoader:\s*|^FBXLoader:\s*/, '')}`);
  try {
    object3d = new FBXLoader(new THREE.LoadingManager()).parse(toArrayBuffer(file.bytes), '');
  } catch (error) {
    throw new Error(`${file.name} could not be loaded: ${String(error && error.message ? error.message : error).replace(/^THREE\.FBXLoader:\s*/, '')}`);
  } finally {
    THREE.TextureLoader.prototype.load = originalLoad;
    if (!hadWindow) delete globalThis.window;
    console.warn = warn;
  }
  await Promise.all(source.pending);
  return { object3d, clips: object3d.animations || [] };
}

async function loadObj(file, ctx) {
  const text = decodeText(file.bytes);
  const source = createPixelTextureSource(ctx, file, null);
  const manager = new THREE.LoadingManager();
  manager.addHandler(/[\s\S]*/, { load: source.load, setCrossOrigin() {}, setPath() {} });

  let mtlFile = null;
  const references = [];
  const pattern = /^[ \t]*mtllib[ \t]+(.+?)[ \t]*$/gm;
  for (let match = pattern.exec(text); match; match = pattern.exec(text)) references.push(match[1]);
  for (const reference of references) {
    mtlFile = ctx.find(reference);
    if (mtlFile) break;
  }
  if (!mtlFile) {
    const all = ctx.files.filter((f) => f.ext === 'mtl');
    const sameName = all.find((f) => stem(f.name).toLowerCase() === stem(file.name).toLowerCase());
    mtlFile = sameName || (all.length === 1 ? all[0] : null);
    if (!mtlFile && references.length) {
      ctx.warn(`${file.name} refers to the material file "${references[0]}", which was not provided; the model is loaded without materials.`);
    }
  }

  const loader = new OBJLoader(manager);
  try {
    if (mtlFile) {
      const creator = new MTLLoader(manager).parse(decodeText(mtlFile.bytes), '');
      creator.preload();
      loader.setMaterials(creator);
    }
    const object3d = loader.parse(text);
    await Promise.all(source.pending);
    return { object3d, clips: [] };
  } catch (error) {
    throw new Error(`${file.name} could not be loaded: ${error.message}`);
  }
}

// ---------------------------------------------------------------------------------

function countMeshes(object3d) {
  let count = 0;
  object3d.traverse((o) => {
    if (o.isMesh && o.geometry && o.geometry.attributes.position && o.geometry.attributes.position.count > 0) count++;
  });
  return count;
}

function nameClips(clips, file, taken, renameSingle) {
  const out = [];
  clips.forEach((clip, index) => {
    let name = String(clip.name || '').trim();
    if (GENERIC_CLIP_NAME.test(name) || (renameSingle && clips.length === 1 && /mixamo/i.test(name))) {
      name = clips.length > 1 ? `${stem(file.name)}_${index + 1}` : stem(file.name);
    }
    let unique = name;
    for (let n = 2; taken.has(unique); n++) unique = `${name}_${n}`;
    taken.add(unique);
    clip.name = unique;
    out.push(clip);
  });
  return out;
}

/**
 * Load a model from in-memory files.
 *
 * @param {{ name: string, data: ArrayBuffer | Uint8Array }[]} files
 *   The model file (.glb, .gltf, .fbx, .obj) plus everything it refers to (.bin, .mtl,
 *   textures), matched by file name without folders, case-insensitive. Further model
 *   files are treated as animation packs (Mixamo: one FBX per animation): their clips
 *   are added to the main model, their geometry is ignored.
 * @param {object} [opts]
 * @param {string} [opts.main]   name of the file to use as the main model (default: the
 *                               first model file that contains geometry)
 * @param {(bytes: Uint8Array, label: string) => ({width, height, data} | Promise)} [opts.decodeImage]
 *                               replaces the built-in texture decoder
 * @returns {Promise<{ object3d: THREE.Object3D, clips: THREE.AnimationClip[], warnings: string[],
 *                     format: string, mainFile: string }>}
 * Throws an Error with a user-readable message when nothing usable can be loaded.
 */
export async function loadModel(files, opts = {}) {
  if (!Array.isArray(files) || files.length === 0) throw new Error('No files given.');
  const list = files.map((f) => {
    if (!f || typeof f.name !== 'string') throw new Error('Every file needs a name.');
    return { name: f.name, ext: extension(f.name), bytes: toBytes(f.data) };
  });
  const ctx = new LoadContext(list, opts);
  let models = list.filter((f) => MODEL_EXTENSIONS.indexOf(f.ext) >= 0);
  if (models.length === 0) {
    throw new Error(`No model file found. Supported formats: ${MODEL_EXTENSIONS.map((e) => `.${e}`).join(', ')}.`);
  }
  if (opts.main) {
    const wanted = baseName(opts.main).toLowerCase();
    const main = models.find((f) => baseName(f.name).toLowerCase() === wanted);
    if (!main) throw new Error(`Main file "${opts.main}" is not among the model files.`);
    models = [main].concat(models.filter((f) => f !== main));
  }

  const loaded = [];
  for (const file of models) {
    let result;
    if (file.ext === 'glb' || file.ext === 'gltf') result = await loadGltf(file, ctx);
    else if (file.ext === 'fbx') result = await loadFbx(file, ctx);
    else result = await loadObj(file, ctx);
    loaded.push({ file, object3d: result.object3d, clips: result.clips, meshes: countMeshes(result.object3d) });
  }

  const main = opts.main ? loaded[0] : loaded.find((entry) => entry.meshes > 0) || null;
  if (!main || main.meshes === 0) {
    throw new Error(models.length === 1
      ? `${models[0].name} contains no geometry (it may be an animation-only file; load it together with the model).`
      : 'None of the files contains geometry.');
  }

  const taken = new Set();
  let clips = nameClips(main.clips, main.file, taken, false);
  for (const entry of loaded) {
    if (entry === main) continue;
    if (entry.clips.length === 0) {
      ctx.warn(`${entry.file.name} contains no animation and was ignored (the model comes from ${main.file.name}).`);
      continue;
    }
    clips = clips.concat(nameClips(entry.clips, entry.file, taken, true));
  }
  // Clips without any keyframes (an FBX exported in T-pose) would only confuse the UI.
  clips = clips.filter((clip) => clip.tracks.length > 0 && clip.duration >= 0);

  main.object3d.updateMatrixWorld(true);
  return { object3d: main.object3d, clips, warnings: ctx.warnings, format: main.file.ext, mainFile: main.file.name };
}
