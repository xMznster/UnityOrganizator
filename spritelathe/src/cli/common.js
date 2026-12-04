// Shared by the command-line tool (spritelathe.js) and the MCP server (mcp.js):
// loading models from disk, turning shortcuts into config, running a job, writing its
// files and drawing the contact sheet an agent can look at.

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { format } from 'node:util';
import {
  CAMERA_PRESETS, PALETTES, SCHEMA, STYLE_PRESETS, TOOL_VERSION,
  applyCameraPreset, applyStylePreset, decodePng, defaultConfig, describeSchema, encodePng, getOption, mergeConfig,
  paletteFromImage, paletteToHexList, parsePalette, renderJob, setOption, validateConfig,
} from '../core/index.js';
import { MODEL_EXTENSIONS, loadModel } from '../three/loaders.js';
import { createSceneAdapter } from '../three/scene-adapter.js';

export { TOOL_VERSION, MODEL_EXTENSIONS };

/** Exit codes of the command-line tool. */
export const EXIT = { ok: 0, failure: 1, usage: 2 };

/** An error with a message meant for the user. `usage` = the request itself is wrong (exit code 2). */
export class ToolError extends Error {
  constructor(message, usage = false) {
    super(message);
    this.name = 'ToolError';
    this.usage = usage;
    this.exitCode = usage ? EXIT.usage : EXIT.failure;
  }
}

/**
 * Send console.log / info / debug to stderr. stdout belongs to the result (--json) or to
 * the MCP protocol, and libraries must not be able to write into it.
 */
export function consoleToStderr() {
  const write = (...args) => process.stderr.write(`${format(...args)}\n`);
  console.log = write;
  console.info = write;
  console.debug = write;
}

export const usageError = (message) => new ToolError(message, true);
export const failure = (message) => new ToolError(message, false);

// ---------------------------------------------------------------------------
// Names: closest match and "did you mean"
// ---------------------------------------------------------------------------

function editDistance(a, b) {
  let row = [];
  for (let j = 0; j <= b.length; j++) row.push(j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next.push(Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)));
    }
    row = next;
  }
  return row[b.length];
}

const squash = (text) => String(text).toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * The candidates most like `name`, best first (at most `limit`). Matching ignores case
 * and punctuation; a candidate that contains the name (or the other way round) counts
 * as close, then small edit distances.
 */
export function closest(name, candidates, limit = 3) {
  const want = squash(name);
  if (want === '') return [];
  const scored = [];
  for (const candidate of candidates) {
    const have = squash(candidate);
    if (have === '') continue;
    let score;
    if (have === want) score = 0;
    else if (have.indexOf(want) >= 0 || want.indexOf(have) >= 0) score = 1 + Math.abs(have.length - want.length) / 100;
    else {
      const d = editDistance(want, have);
      if (d > Math.max(2, Math.floor(Math.max(want.length, have.length) / 3))) continue;
      score = 2 + d;
    }
    scored.push({ candidate, score });
  }
  scored.sort((a, b) => a.score - b.score);
  return scored.slice(0, limit).map((s) => s.candidate);
}

/** '; did you mean "a" or "b"?' or ''. */
export function didYouMean(name, candidates) {
  const hits = closest(name, candidates);
  return hits.length ? `; did you mean ${hits.map((h) => `"${h}"`).join(' or ')}?` : '';
}

/** The candidate that equals `name` when case and punctuation are ignored, if exactly one does. */
function looseMatch(name, candidates) {
  if (candidates.indexOf(name) >= 0) return name;
  const want = squash(name);
  const hits = candidates.filter((c) => squash(c) === want);
  return hits.length === 1 ? hits[0] : null;
}

// ---------------------------------------------------------------------------
// Models
// ---------------------------------------------------------------------------

const RESOURCE_EXTENSIONS = ['bin', 'mtl', 'png', 'jpg', 'jpeg'];
const extensionOf = (path) => extname(path).slice(1).toLowerCase();

export const isModelFile = (path) => MODEL_EXTENSIONS.indexOf(extensionOf(path)) >= 0;
export const stemOf = (path) => basename(path).replace(/\.[^.]+$/, '');

function readBytes(path) {
  let stat;
  try {
    stat = statSync(path);
  } catch {
    throw failure(`File not found: ${path}`);
  }
  if (!stat.isFile()) throw failure(`Not a file: ${path}`);
  try {
    return new Uint8Array(readFileSync(path));
  } catch (error) {
    throw failure(`Cannot read ${path}: ${error.message}`);
  }
}

/**
 * Load a model from disk.
 * @param {string[]} paths  the model first, then anything it needs (textures, .bin, .mtl) or
 *                          animation packs. For formats that refer to other files (.gltf,
 *                          .obj, .fbx) the .bin / .mtl / .png / .jpg files next to the model
 *                          are picked up automatically.
 * @param {string} [cwd]    relative paths are resolved against it
 * @returns {Promise<{ adapter, path: string, files: string[], format: string, warnings: string[], reset(): void }>}
 */
export async function openModel(paths, cwd = process.cwd()) {
  if (!paths || paths.length === 0) throw usageError('No model file given.');
  const absolute = paths.map((p) => resolve(cwd, String(p)));
  const main = absolute[0];
  if (existsSync(main) && statSync(main).isFile() && !isModelFile(main)) {
    throw usageError(`${paths[0]} is not a model file (supported: ${MODEL_EXTENSIONS.map((e) => `.${e}`).join(', ')}).`);
  }
  const files = absolute.map((path) => ({ path, name: basename(path), data: readBytes(path) }));
  if (extensionOf(main) !== 'glb') {
    const taken = new Set(files.map((f) => f.name.toLowerCase()));
    let siblings = [];
    try {
      siblings = readdirSync(dirname(main)).sort();
    } catch {
      siblings = [];
    }
    let added = 0;
    for (const name of siblings) {
      if (added >= 256) break;
      if (RESOURCE_EXTENSIONS.indexOf(extensionOf(name)) < 0 || taken.has(name.toLowerCase())) continue;
      const path = join(dirname(main), name);
      try {
        if (!statSync(path).isFile()) continue;
        files.push({ path, name, data: new Uint8Array(readFileSync(path)) });
        added++;
      } catch {
        // an unreadable neighbour is not our problem unless the model needs it; the loader reports that
      }
    }
  }
  let model;
  try {
    model = await loadModel(files.map((f) => ({ name: f.name, data: f.data })), { main: basename(main) });
  } catch (error) {
    throw failure(`Cannot load ${basename(main)}: ${error.message}`);
  }
  let adapter;
  try {
    adapter = createSceneAdapter(model.object3d, model.clips);
  } catch (error) {
    throw failure(`Cannot use ${basename(main)}: ${error.message}`);
  }
  const initial = adapter.meshes.map((m) => m.visible);
  return {
    adapter,
    path: main,
    files: absolute,
    format: model.format,
    warnings: model.warnings.concat(adapter.warnings),
    /** Undo every setMeshVisible call. */
    reset() {
      adapter.meshes.forEach((m, i) => adapter.setMeshVisible(m.id, initial[i]));
    },
  };
}

const round = (v, digits = 4) => {
  const f = 10 ** digits;
  return Math.round(v * f) / f;
};

/** What `info` and inspect_model report. Plain JSON. */
export function describeModel(model) {
  const { adapter } = model;
  const box = adapter.bounds({ clips: [], samples: 1, lockRoot: true });
  const min = Array.from(box.min, (v) => round(v));
  const max = Array.from(box.max, (v) => round(v));
  return {
    model: model.path,
    format: model.format,
    animated: adapter.clips.length > 0,
    clips: adapter.clips.map((c) => ({ name: c.name, duration: round(c.duration) })),
    meshes: adapter.meshes.map((m) => ({ name: m.name, vertices: m.vertices, triangles: m.triangles, skinned: m.skinned, visible: m.visible })),
    stats: {
      vertices: adapter.stats.vertices,
      triangles: adapter.stats.triangles,
      meshes: adapter.stats.meshes,
      materials: adapter.materials.length,
      skinned: adapter.stats.skinned,
    },
    bounds: { min, max, size: min.map((v, i) => round(max[i] - v)) },
    warnings: model.warnings.slice(),
  };
}

/** describeModel() as readable text. */
export function modelText(info) {
  const lines = [];
  lines.push(`${info.model}`);
  lines.push(`  format     ${info.format}`);
  lines.push(`  geometry   ${info.stats.triangles} triangles, ${info.stats.vertices} vertices, ${info.stats.meshes} ${info.stats.meshes === 1 ? 'mesh' : 'meshes'}, ${info.stats.materials} ${info.stats.materials === 1 ? 'material' : 'materials'}${info.stats.skinned ? ', skinned' : ''}`);
  lines.push(`  bounds     min [${info.bounds.min.join(', ')}]  max [${info.bounds.max.join(', ')}]  size [${info.bounds.size.join(', ')}] (rest pose, Y up)`);
  if (info.clips.length === 0) {
    lines.push('  clips      none (the model is rendered as a turntable: one frame per direction)');
  } else {
    lines.push(`  clips      ${info.clips.length}`);
    const width = Math.max(...info.clips.map((c) => c.name.length));
    for (const clip of info.clips) lines.push(`    ${clip.name.padEnd(width)}  ${clip.duration.toFixed(2)} s`);
  }
  lines.push(`  meshes     ${info.meshes.length}`);
  const width = Math.max(4, ...info.meshes.map((m) => m.name.length));
  for (const mesh of info.meshes) {
    lines.push(`    ${mesh.name.padEnd(width)}  ${String(mesh.triangles).padStart(6)} tris  ${String(mesh.vertices).padStart(6)} verts${mesh.skinned ? '  skinned' : ''}${mesh.visible ? '' : '  hidden'}`);
  }
  for (const warning of info.warnings) lines.push(`  warning    ${warning}`);
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Config: shortcuts, --set values, config files
// ---------------------------------------------------------------------------

const STYLE_IDS = Object.keys(STYLE_PRESETS);
const CAMERA_IDS = Object.keys(CAMERA_PRESETS);
const PALETTE_IDS = PALETTES.map((p) => p.id);
const OPTION_PATHS = SCHEMA.map((o) => o.path);

/** Schema entry for 'group.key', or for a bare 'key' that exists in exactly one group. Throws a usage error otherwise. */
export function findOption(name) {
  const text = String(name).trim();
  const exact = getOption(text);
  if (exact) return exact;
  const lower = text.toLowerCase();
  const loose = SCHEMA.filter((o) => o.path.toLowerCase() === lower);
  if (loose.length === 1) return loose[0];
  if (text.indexOf('.') < 0) {
    const byKey = SCHEMA.filter((o) => o.key.toLowerCase() === lower);
    if (byKey.length === 1) return byKey[0];
    if (byKey.length > 1) throw usageError(`Option "${text}" exists in several groups: use ${byKey.map((o) => o.path).join(' or ')}.`);
  }
  const key = text.split('.').pop();
  const hits = closest(text, OPTION_PATHS, 3);
  for (const o of SCHEMA) if (hits.length < 3 && hits.indexOf(o.path) < 0 && closest(key, [o.key], 1).length) hits.push(o.path);
  const hint = hits.length ? `; did you mean ${hits.join(' or ')}?` : '';
  throw usageError(`Unknown option "${text}"${hint} (run "spritelathe options" for the full list).`);
}

/** Text from the command line -> a value of the option's type. Throws a usage error for text that cannot be one. */
export function parseOptionText(option, text) {
  const raw = String(text).trim();
  switch (option.type) {
    case 'int':
    case 'number': {
      const value = Number(raw);
      if (raw === '' || !Number.isFinite(value)) throw usageError(`${option.path} needs a number (got "${text}").`);
      return value;
    }
    case 'boolean': {
      const lower = raw.toLowerCase();
      if (['true', '1', 'on', 'yes'].indexOf(lower) >= 0) return true;
      if (['false', '0', 'off', 'no'].indexOf(lower) >= 0) return false;
      throw usageError(`${option.path} needs true or false (got "${text}").`);
    }
    case 'enum': {
      const values = option.values.map((e) => e.value);
      const hit = values.find((v) => String(v) === raw) ?? values.find((v) => String(v).toLowerCase() === raw.toLowerCase());
      if (hit === undefined) {
        throw usageError(`${option.path} must be one of ${values.join(', ')} (got "${text}")${didYouMean(raw, values.map(String))}.`);
      }
      return hit;
    }
    case 'stringList':
    case 'colorList':
      return raw === '' ? [] : raw.split(',').map((s) => s.trim()).filter((s) => s !== '');
    default:
      return String(text);
  }
}

/** Apply `group.key=value` (the text after --set). */
export function applySetText(config, assignment) {
  const eq = String(assignment).indexOf('=');
  if (eq <= 0) throw usageError(`--set needs group.key=value (got "${assignment}").`);
  const option = findOption(assignment.slice(0, eq));
  return setOption(config, option.path, parseOptionText(option, assignment.slice(eq + 1)));
}

/** Read a (partial) config file. Problems in it are usage errors that name the file. */
export function readConfigFile(path) {
  let text;
  try {
    text = readFileSync(path, 'utf8');
  } catch {
    throw failure(`Config file not found: ${path}`);
  }
  let data;
  try {
    data = JSON.parse(text.replace(/^﻿/, ''));
  } catch (error) {
    throw usageError(`${path} is not valid JSON: ${error.message}`);
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) throw usageError(`${path} must hold a JSON object with config groups.`);
  delete data.$schema;
  const fatal = validateConfig(data).issues.filter((i) => i.kind !== 'clamped');
  if (fatal.length) throw usageError(`${path}: ${fatal.map((i) => i.message).join('; ')}`);
  return data;
}

function paletteFromFile(path) {
  const ext = extensionOf(path);
  let palette;
  try {
    if (ext === 'png') palette = paletteFromImage(decodePng(new Uint8Array(readFileSync(path))));
    else palette = parsePalette(readFileSync(path, 'utf8'), basename(path)).palette;
  } catch (error) {
    throw failure(`Cannot read the palette ${path}: ${error.message}`);
  }
  const colors = paletteToHexList(palette);
  if (colors.length === 0) throw failure(`The palette ${path} holds no colours.`);
  return colors;
}

/** --palette: a preset id, or a .hex / .gpl / .pal / .png file. */
function applyPalette(config, value, cwd) {
  const text = String(value).trim();
  const preset = looseMatch(text, PALETTE_IDS);
  if (preset) return mergeConfig(config, { palette: { mode: 'preset', preset } });
  const path = resolve(cwd, text);
  if (text !== '' && existsSync(path) && statSync(path).isFile()) {
    return mergeConfig(config, { palette: { mode: 'custom', custom: paletteFromFile(path) } });
  }
  if (/\.(hex|gpl|pal|png|txt)$/i.test(text)) throw failure(`Palette file not found: ${path}`);
  throw usageError(`"${text}" is neither a palette preset nor a palette file${didYouMean(text, PALETTE_IDS)} (run "spritelathe palettes" for the list).`);
}

function parseSize(value) {
  if (typeof value === 'number') return [value, value];
  const text = String(value).trim().toLowerCase();
  const m = /^(\d+)(?:\s*[x*,]\s*(\d+))?$/.exec(text);
  if (!m) throw usageError(`The size must be a number of pixels such as 64, or width x height such as 48x64 (got "${value}").`);
  const w = Number(m[1]);
  return [w, m[2] === undefined ? w : Number(m[2])];
}

function wholeNumber(label, value) {
  const n = typeof value === 'number' ? value : Number(String(value).trim());
  if (String(value).trim() === '' || !Number.isFinite(n)) throw usageError(`${label} needs a number (got "${value}").`);
  return n;
}

const listOf = (value) => (Array.isArray(value) ? value.map(String) : String(value).split(',')).map((s) => s.trim()).filter((s) => s !== '');

/**
 * Apply one named shortcut (the CLI's flags and the MCP tool's arguments share them).
 * Values may be text (command line) or already typed (JSON).
 * @returns {object} new config (not validated)
 */
export function applyShortcut(config, key, value, cwd = process.cwd()) {
  switch (key) {
    case 'preset': {
      const id = looseMatch(String(value), STYLE_IDS);
      if (!id) throw usageError(`Unknown style preset "${value}"${didYouMean(value, STYLE_IDS)} (presets: ${STYLE_IDS.join(', ')}).`);
      return applyStylePreset(config, id);
    }
    case 'camera': {
      const id = looseMatch(String(value), CAMERA_IDS);
      if (!id) throw usageError(`Unknown camera preset "${value}"${didYouMean(value, CAMERA_IDS)} (presets: ${CAMERA_IDS.join(', ')}).`);
      return applyCameraPreset(config, id);
    }
    case 'size': {
      const [width, height] = parseSize(value);
      return mergeConfig(config, { frame: { width, height } });
    }
    case 'width': return mergeConfig(config, { frame: { width: wholeNumber('The width', value) } });
    case 'height': return mergeConfig(config, { frame: { height: wholeNumber('The height', value) } });
    case 'directions': {
      const option = getOption('camera.directions');
      return setOption(config, option.path, parseOptionText(option, String(value)));
    }
    case 'clips': return mergeConfig(config, { animation: { clips: listOf(value) } });
    case 'fps': return mergeConfig(config, { animation: { fps: wholeNumber('The frame rate', value) } });
    case 'palette': return applyPalette(config, value, cwd);
    case 'colors': return mergeConfig(config, { palette: { mode: 'auto', colors: wholeNumber('The colour count', value) } });
    case 'name': return mergeConfig(config, { export: { name: String(value) } });
    default:
      throw new Error(`applyShortcut: unknown shortcut "${key}"`);
  }
}

/** Throw a usage error when the config holds something the engine does not understand. */
export function checkConfig(config) {
  const fatal = validateConfig(config).issues.filter((i) => i.kind !== 'clamped');
  if (fatal.length) throw usageError(`Invalid config: ${fatal.map((i) => i.message).join('; ')}`);
}

export { defaultConfig, mergeConfig };

// ---------------------------------------------------------------------------
// Running a job
// ---------------------------------------------------------------------------

function resolveClips(adapter, config) {
  const wanted = config.animation && Array.isArray(config.animation.clips) ? config.animation.clips : [];
  if (wanted.length === 0 || adapter.clips.length === 0 || (config.animation && config.animation.static === true)) return config;
  const names = adapter.clips.map((c) => c.name);
  const resolved = wanted.map((name) => {
    if (names.indexOf(name) >= 0) return name;
    const lower = String(name).toLowerCase();
    const loose = names.filter((n) => n.toLowerCase() === lower);
    if (loose.length === 1) return loose[0];
    throw usageError(`The model has no animation clip "${name}"${didYouMean(name, names)} (clips: ${names.join(', ')}).`);
  });
  return mergeConfig(config, { animation: { clips: resolved } });
}

function hideMeshes(model, hide, strict, warnings) {
  model.reset();
  const { adapter } = model;
  const names = adapter.meshes.map((m) => m.name);
  const hidden = [];
  for (const name of hide) {
    let hits = adapter.meshes.filter((m) => m.name === name);
    if (hits.length === 0) hits = adapter.meshes.filter((m) => m.name.toLowerCase() === String(name).toLowerCase());
    if (hits.length === 0) {
      const message = `The model has no mesh "${name}"${didYouMean(name, names)} (meshes: ${names.join(', ') || 'none'}).`;
      if (strict) throw usageError(message);
      warnings.push(message);
      continue;
    }
    for (const mesh of hits) {
      adapter.setMeshVisible(mesh.id, false);
      if (hidden.indexOf(mesh.name) < 0) hidden.push(mesh.name);
    }
  }
  if (hidden.length > 0 && adapter.meshes.every((m) => !m.visible)) throw usageError('Every mesh of the model is hidden; nothing is left to render.');
  return hidden;
}

/**
 * Render a job and write its files.
 *
 * @param {object} model     from openModel
 * @param {object} config    partial or complete config
 * @param {object} o
 * @param {string} o.out            output folder (created when missing)
 * @param {string[]} [o.hide]       names of meshes to leave out
 * @param {boolean} [o.strictHide]  unknown mesh names are errors (default) instead of warnings
 * @param {boolean} [o.contact]     also write <name>.contact.png (see contactSheet)
 * @param {boolean} [o.keepResult]  return the engine's result as `result` (for the MCP preview)
 * @param {object} [o.hooks]        renderJob hooks
 * @returns {Promise<object>} the summary printed by --json (plus `result` when asked for)
 */
export async function runJob(model, config, o) {
  const started = Date.now();
  const extra = [];
  checkConfig(config);
  const cfg = resolveClips(model.adapter, config);
  const hidden = hideMeshes(model, o.hide || [], o.strictHide !== false, extra);
  let result;
  try {
    result = await renderJob(model.adapter, cfg, o.hooks || { yield: () => Promise.resolve() });
  } catch (error) {
    if (error && error.code === 'INVALID_CONFIG') throw usageError(error.message);
    if (error && error.code === 'CANCELLED') throw failure('The job was cancelled.');
    throw failure(`Rendering ${basename(model.path)} failed: ${error && error.message ? error.message : error}`);
  } finally {
    model.reset();
  }

  const out = resolve(o.out);
  const files = [];
  try {
    mkdirSync(out, { recursive: true });
    for (const file of result.files) {
      const path = join(out, file.name);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, file.data);
      files.push({ path, name: file.name, mime: file.mime, bytes: file.data.length });
    }
  } catch (error) {
    throw failure(`Cannot write to ${out}: ${error.message}`);
  }

  const plan = result.plan;
  let contact = null;
  if (o.contact) {
    const sheet = contactSheet(result);
    const path = join(out, `${plan.name}.contact.png`);
    try {
      writeFileSync(path, sheet.png);
    } catch (error) {
      throw failure(`Cannot write ${path}: ${error.message}`);
    }
    files.push({ path, name: basename(path), mime: 'image/png', bytes: sheet.png.length });
    contact = { path, width: sheet.width, height: sheet.height, scale: sheet.scale, note: sheet.note };
  }

  const sheets = result.sheets.map((s) => ({ file: `${s.name}.png`, path: join(out, `${s.name}.png`), width: s.width, height: s.height }));
  let framesPerDirection = 0;
  for (const clip of plan.clips) framesPerDirection += clip.frameCount;
  const summary = {
    ok: true,
    model: model.path,
    out,
    name: plan.name,
    files,
    sheets,
    sheet: { width: sheets[0].width, height: sheets[0].height },
    frame: { width: result.frameWidth, height: result.frameHeight },
    frameCount: result.stats.frames,
    framesPerDirection,
    clips: plan.clips.map((c) => ({ name: c.name, frames: c.frameCount, fps: round(c.fps, 3), loop: c.loop, duration: round(c.duration) })),
    directions: plan.directions.map((d) => d.name),
    directionCount: plan.directions.length,
    camera: { preset: result.config.camera.preset, pitch: result.config.camera.pitch, startAngle: result.config.camera.startAngle },
    colors: result.stats.colors,
    hidden,
    warnings: model.warnings.concat(extra, result.warnings),
    elapsedMs: Date.now() - started,
  };
  if (contact) summary.contact = contact;
  if (o.keepResult) Object.defineProperty(summary, 'result', { value: result, enumerable: false });
  return summary;
}

/** A job summary as the few lines a person wants to read. */
export function summaryText(summary) {
  const lines = [];
  const clips = summary.clips.map((c) => `${c.name} (${c.frames})`).join(', ');
  lines.push(`${basename(summary.model)} -> ${summary.out}`);
  lines.push(`  ${summary.frameCount} frames of ${summary.frame.width}x${summary.frame.height} px: ${summary.directionCount} ${summary.directionCount === 1 ? 'direction' : 'directions'} x ${summary.framesPerDirection} ${summary.framesPerDirection === 1 ? 'frame' : 'frames'}, ${summary.colors === null ? 'truecolour' : `${summary.colors} colours`}, camera ${summary.camera.preset} (pitch ${summary.camera.pitch})`);
  lines.push(`  clips: ${clips}`);
  lines.push(`  directions (sheet rows, top to bottom): ${summary.directions.join(', ')}`);
  for (const sheet of summary.sheets) lines.push(`  sheet: ${sheet.file} ${sheet.width}x${sheet.height} px`);
  if (summary.hidden.length) lines.push(`  hidden meshes: ${summary.hidden.join(', ')}`);
  lines.push('  files:');
  for (const file of summary.files) lines.push(`    ${file.path} (${file.bytes} bytes)`);
  for (const warning of summary.warnings) lines.push(`  warning: ${warning}`);
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Contact sheet: the picture an agent (or a person) looks at to judge a result
// ---------------------------------------------------------------------------

// 3x5 pixel font, rows top to bottom, 3 bits per row.
const GLYPHS = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
  F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010',
  K: '101101110101101', L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010',
  P: '110101110100100', Q: '010101101111011', R: '110101110101101', S: '011100010001110', T: '111010010010010',
  U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010',
  Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '110001010100111', 3: '110001010001110', 4: '101101111001001',
  5: '111100110001110', 6: '011100111101111', 7: '111001010010010', 8: '111101111101111', 9: '111101111001110',
  _: '000000000000111', '-': '000000111000000', '.': '000000000000010', ':': '000010000010000', '/': '001001010100100',
  ' ': '000000000000000',
};
const UNKNOWN_GLYPH = '111101101101111';

const FONT_SCALE = 3;
const CHAR_ADVANCE = 4 * FONT_SCALE;
const TEXT_HEIGHT = 5 * FONT_SCALE;
const textWidth = (text) => Math.max(0, text.length * CHAR_ADVANCE - FONT_SCALE);

function drawText(canvas, text, x, y, color, maxWidth) {
  let cx = x;
  for (const ch of String(text).toUpperCase()) {
    if (maxWidth !== undefined && cx + 3 * FONT_SCALE > x + maxWidth) break;
    const glyph = GLYPHS[ch] || UNKNOWN_GLYPH;
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 3; col++) {
        if (glyph[row * 3 + col] !== '1') continue;
        fillRect(canvas, cx + col * FONT_SCALE, y + row * FONT_SCALE, FONT_SCALE, FONT_SCALE, color);
      }
    }
    cx += CHAR_ADVANCE;
  }
}

function fillRect(canvas, x, y, w, h, color) {
  const x0 = Math.max(0, x), y0 = Math.max(0, y);
  const x1 = Math.min(canvas.width, x + w), y1 = Math.min(canvas.height, y + h);
  for (let py = y0; py < y1; py++) {
    let i = (py * canvas.width + x0) * 4;
    for (let px = x0; px < x1; px++, i += 4) {
      canvas.rgba[i] = color[0]; canvas.rgba[i + 1] = color[1]; canvas.rgba[i + 2] = color[2]; canvas.rgba[i + 3] = 255;
    }
  }
}

// One frame, upscaled with nearest neighbour and blended over what is already there.
function drawFrame(canvas, frame, x, y, scale) {
  const { width, height, rgba } = frame;
  for (let fy = 0; fy < height; fy++) {
    for (let fx = 0; fx < width; fx++) {
      const from = (fy * width + fx) * 4;
      const alpha = rgba[from + 3];
      if (alpha === 0) continue;
      for (let sy = 0; sy < scale; sy++) {
        let to = ((y + fy * scale + sy) * canvas.width + x + fx * scale) * 4;
        for (let sx = 0; sx < scale; sx++, to += 4) {
          if (alpha === 255) {
            canvas.rgba[to] = rgba[from]; canvas.rgba[to + 1] = rgba[from + 1]; canvas.rgba[to + 2] = rgba[from + 2];
          } else {
            for (let c = 0; c < 3; c++) canvas.rgba[to + c] = Math.round((rgba[from + c] * alpha + canvas.rgba[to + c] * (255 - alpha)) / 255);
          }
        }
      }
    }
  }
}

// n indices out of count, evenly spread, always starting at 0.
function spread(count, n) {
  const take = Math.min(count, n);
  const out = [];
  for (let i = 0; i < take; i++) out.push(Math.floor((i * count) / take));
  return out;
}

const CONTACT_MAX_SIDE = 1600;
const CONTACT_MAX_BYTES = 1000000;
const BLOCK_GAP = 8;
const MARGIN = 6;
const HEADER = TEXT_HEIGHT + 6;

// Positions of everything for one choice of (frames per clip, directions, clips, scale).
function contactLayout(job, choice) {
  const { fw, fh, clips, directions, transposed } = job;
  const { scale } = choice;
  const dirs = spread(directions.length, choice.dirs).map((i) => directions[i]);
  const shownClips = clips.slice(0, choice.clips);
  const cw = fw * scale;
  const ch = fh * scale;
  const blocks = [];
  let width = 0;
  let height = 0;
  if (transposed) {
    // one frame per clip: the directions side by side (wrapped into rows of `wrap`), a label above each cell
    const wrap = Math.max(1, Math.min(choice.wrap || dirs.length, dirs.length));
    const cells = [];
    const labels = [];
    let y = MARGIN;
    for (const clip of shownClips) {
      labels.push({ text: clip.name, x: MARGIN, y: y + 2, max: wrap * cw });
      y += HEADER;
      for (let start = 0; start < dirs.length; start += wrap) {
        dirs.slice(start, start + wrap).forEach((dir, c) => {
          labels.push({ text: dir.name, x: MARGIN + c * cw + 2, y: y + 2, max: cw - 4 });
          cells.push({ clip, frame: 0, dir, x: MARGIN + c * cw, y: y + HEADER, shade: (c + start / wrap) % 2 });
        });
        y += HEADER + ch + 2;
      }
      y += BLOCK_GAP;
    }
    blocks.push({ cells, labels });
    width = MARGIN * 2 + wrap * cw;
    height = y - BLOCK_GAP + MARGIN;
    return { blocks, width, height, dirs, shownClips, frames: shownClips.map(() => [0]) };
  }
  const gutter = Math.max(...dirs.map((d) => textWidth(d.name))) + 6;
  const rowHeight = HEADER + dirs.length * ch;
  const frames = [];
  let x = MARGIN + gutter;
  let y = MARGIN;
  let rowLabelsAt = [y];
  for (const clip of shownClips) {
    const picks = spread(clip.frameCount, choice.frames);
    frames.push(picks);
    const bw = picks.length * cw;
    if (x > MARGIN + gutter && x + bw > CONTACT_MAX_SIDE - MARGIN) {
      x = MARGIN + gutter;
      y += rowHeight + BLOCK_GAP;
      rowLabelsAt.push(y);
    }
    const cells = [];
    dirs.forEach((dir, r) => picks.forEach((frame, c) => cells.push({ clip, frame, dir, x: x + c * cw, y: y + HEADER + r * ch, shade: (r + c) % 2 })));
    const count = picks.length === clip.frameCount ? `${clip.frameCount}` : `${picks.length}/${clip.frameCount}`;
    blocks.push({ cells, labels: [{ text: `${clip.name} ${count}`, x, y: y + 2, max: bw }] });
    width = Math.max(width, x + bw + MARGIN);
    x += bw + BLOCK_GAP;
  }
  height = y + rowHeight + MARGIN;
  const rowLabels = [];
  for (const top of rowLabelsAt) {
    dirs.forEach((dir, r) => rowLabels.push({ text: dir.name, x: MARGIN, y: top + HEADER + r * ch + Math.floor((ch - TEXT_HEIGHT) / 2), max: gutter - 4 }));
  }
  blocks.push({ cells: [], labels: rowLabels });
  return { blocks, width, height, dirs, shownClips, frames };
}

function fits(layout) {
  return layout.width <= CONTACT_MAX_SIDE && layout.height <= CONTACT_MAX_SIDE;
}

function drawContact(job, layout, scale) {
  const canvas = { width: layout.width, height: layout.height, rgba: new Uint8ClampedArray(layout.width * layout.height * 4) };
  fillRect(canvas, 0, 0, canvas.width, canvas.height, [38, 43, 54]);
  const shades = [[84, 95, 111], [97, 109, 126]];
  const ink = [232, 237, 244];
  for (const block of layout.blocks) {
    for (const cell of block.cells) {
      fillRect(canvas, cell.x, cell.y, job.fw * scale, job.fh * scale, shades[cell.shade]);
      const frame = job.lookup.get(`${cell.clip.index}/${cell.frame}/${cell.dir.index}`);
      if (frame) drawFrame(canvas, frame, cell.x, cell.y, scale);
    }
    for (const label of block.labels) drawText(canvas, label.text, label.x, label.y, ink, label.max);
  }
  return canvas;
}

/**
 * A labelled preview of a finished job: every clip as a block with one row per direction
 * and one column per frame (models without animation: one row, a column per direction),
 * upscaled with nearest neighbour on a neutral background with alternating cell shades so
 * cell borders and clipped sprites are easy to see. Long clips, many directions and many
 * clips are thinned out (evenly) so the picture stays at most 1600 px on a side and
 * under about 1 MB as PNG; `note` says exactly what is shown.
 *
 * @param {object} result  what renderJob returned
 * @returns {{ png: Uint8Array, width: number, height: number, scale: number, note: string }}
 */
export function contactSheet(result) {
  const plan = result.plan;
  const lookup = new Map();
  for (const frame of result.frames) lookup.set(`${frame.clipIndex}/${frame.frame}/${frame.direction}`, frame);
  const job = {
    fw: result.frameWidth,
    fh: result.frameHeight,
    clips: plan.clips,
    directions: plan.directions,
    transposed: plan.clips.every((c) => c.frameCount === 1),
    lookup,
  };
  const side = Math.max(job.fw, job.fh);
  // The largest scale (and, for turntables, the wrap) at which a choice fits; null when it never does.
  const bestFit = (choice) => {
    const count = Math.min(choice.dirs, job.directions.length);
    const wraps = job.transposed ? [count, Math.ceil(count / 2), Math.ceil(count / 4)].filter((w, i, all) => w >= 1 && all.indexOf(w) === i) : [0];
    let best = null;
    for (const wrap of wraps) {
      for (let scale = 8; scale >= 1; scale--) {
        if (!fits(contactLayout(job, { ...choice, wrap, scale }))) continue;
        if (!best || scale > best.scale) best = { ...choice, wrap, scale };
        break;
      }
    }
    return best;
  };

  // Preferred: every direction and as many frames as fit while a sprite is still shown at 64 px or more.
  const candidates = [];
  for (const dirs of job.transposed ? [32, 16, 8, 4] : [8, 4]) {
    for (const frames of job.transposed ? [1] : [8, 6, 4, 3, 2]) candidates.push({ frames, dirs, clips: job.clips.length });
  }
  const fitted = candidates.map(bestFit).filter((c) => c !== null);
  const chosen = fitted.find((c) => c.scale * side >= 64) || fitted[0] || null;
  // Fallbacks, each smaller than the one before: lower scale, fewer frames and directions, fewer clips.
  const attempts = [];
  if (chosen) {
    for (let scale = chosen.scale; scale >= 1; scale--) attempts.push({ ...chosen, scale });
  }
  const floor = { frames: 2, dirs: 4, clips: job.clips.length, scale: 1 };
  for (let clips = job.clips.length; clips >= 1; clips = clips === 1 ? 0 : Math.ceil(clips / 2)) attempts.push({ ...floor, clips });
  attempts.push({ frames: 1, dirs: 1, clips: 1, scale: 1 });

  let best = null;
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    const layout = contactLayout(job, attempt);
    const last = i === attempts.length - 1;
    if (!fits(layout) && !last) continue;
    const canvas = drawContact(job, layout, attempt.scale);
    const png = encodePng(canvas, { indexed: 'auto', level: 9 });
    best = { png, width: canvas.width, height: canvas.height, scale: attempt.scale, layout };
    if (png.length <= CONTACT_MAX_BYTES) break;
  }

  const { layout } = best;
  const parts = [`Contact sheet ${best.width}x${best.height} px, sprites enlarged ${best.scale}x (nearest neighbour), one shaded cell per frame.`];
  if (job.transposed) {
    parts.push(`One frame per direction, each labelled above its cell, in sheet order: ${layout.dirs.map((d) => d.name).join(', ')}.`);
  } else {
    parts.push(`One block per clip (label = clip name and frame count), rows are the directions, top to bottom: ${layout.dirs.map((d) => d.name).join(', ')}; columns are frames in time order.`);
    const thinned = layout.shownClips.filter((clip, i) => layout.frames[i].length < clip.frameCount);
    if (thinned.length) parts.push(`Only ${Math.max(...layout.frames.map((f) => f.length))} evenly spaced frames are shown for clips longer than that (labelled shown/total); the sheet on disk has every frame.`);
  }
  if (layout.dirs.length < job.directions.length) parts.push(`${layout.dirs.length} of ${job.directions.length} directions are shown.`);
  if (layout.shownClips.length < job.clips.length) parts.push(`Only the first ${layout.shownClips.length} of ${job.clips.length} clips are shown.`);
  return { png: best.png, width: best.width, height: best.height, scale: best.scale, note: parts.join(' ') };
}

// ---------------------------------------------------------------------------
// Batch helpers
// ---------------------------------------------------------------------------

/** Model files named by `inputs` (files, or folders that are scanned), in a stable order without duplicates. */
export function findModels(inputs, cwd = process.cwd(), recursive = false) {
  const found = [];
  const add = (path) => {
    if (found.indexOf(path) < 0) found.push(path);
  };
  const scan = (dir) => {
    let entries;
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch (error) {
      throw failure(`Cannot read the folder ${dir}: ${error.message}`);
    }
    entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    for (const entry of entries) {
      if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (recursive) scan(path);
      } else if (isModelFile(entry.name)) add(path);
    }
  };
  for (const input of inputs) {
    const path = resolve(cwd, input);
    let stat;
    try {
      stat = statSync(path);
    } catch {
      throw failure(`File or folder not found: ${path}`);
    }
    if (stat.isDirectory()) scan(path);
    else if (isModelFile(path)) add(path);
    else throw usageError(`${input} is not a model file (supported: ${MODEL_EXTENSIONS.map((e) => `.${e}`).join(', ')}).`);
  }
  return found;
}

// ---------------------------------------------------------------------------
// Reference text generated from the engine's schema
// ---------------------------------------------------------------------------

/** Style and camera presets as text. */
export function presetsText() {
  const schema = describeSchema();
  const lines = ['Style presets (--preset):'];
  const width = Math.max(...schema.stylePresets.map((p) => p.id.length), ...schema.cameraPresets.map((p) => p.id.length));
  for (const p of schema.stylePresets) lines.push(`  ${p.id.padEnd(width)}  ${p.label}. ${p.description}`);
  lines.push('', 'Camera presets (--camera):');
  for (const p of schema.cameraPresets) {
    lines.push(`  ${p.id.padEnd(width)}  ${p.label}; pitch ${p.config.camera.pitch}, start angle ${p.config.camera.startAngle}`);
  }
  return lines.join('\n');
}

/** Palette presets as text. */
export function palettesText() {
  const schema = describeSchema();
  const lines = ['Palette presets (--palette):'];
  const width = Math.max(...schema.palettes.map((p) => p.id.length));
  for (const p of schema.palettes) lines.push(`  ${p.id.padEnd(width)}  ${String(p.count).padStart(3)} colours  ${p.name}${p.author ? ` by ${p.author}` : ''}`);
  return lines.join('\n');
}

function showDefault(option) {
  if (Array.isArray(option.default)) return option.default.length ? option.default.join(',') : '(empty)';
  return String(option.default);
}

function showRange(option) {
  switch (option.type) {
    case 'int': return `whole number ${option.min}..${option.max}`;
    case 'number': return `number ${option.min}..${option.max}`;
    case 'boolean': return 'true | false';
    case 'enum': return option.values.map((e) => e.value).join(' | ');
    case 'color': return ['#rrggbb'].concat(option.keywords).join(' | ');
    case 'string': return `text, up to ${option.maxLength} characters`;
    case 'stringList': return 'comma-separated names';
    case 'colorList': return 'comma-separated #rrggbb colours';
    default: return option.type;
  }
}

/** Every option (or the options of one group) with type, default, range and help. */
export function optionsText(groupId) {
  const schema = describeSchema();
  const groups = groupId ? schema.groups.filter((g) => g.id === groupId) : schema.groups;
  if (groups.length === 0) {
    const ids = schema.groups.map((g) => g.id);
    throw usageError(`Unknown option group "${groupId}"${didYouMean(groupId, ids)} (groups: ${ids.join(', ')}).`);
  }
  const lines = [];
  for (const group of groups) {
    if (lines.length) lines.push('');
    lines.push(`${group.id}: ${group.label}. ${group.doc}`);
    for (const option of group.options) {
      lines.push(`  ${option.path}  (${option.label})`);
      lines.push(`      type ${option.type}, default ${showDefault(option)}, values: ${showRange(option)}`);
      lines.push(`      ${option.help}`);
    }
  }
  return lines.join('\n');
}
