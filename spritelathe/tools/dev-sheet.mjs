#!/usr/bin/env node
// Developer tool: run the whole pipeline on a model and write every output file.
//
//   node tools/dev-sheet.mjs <model> [config.json | preset] [more presets / JSON / key=value ...] [--out dir]
//
//     <model>        path to a .glb / .gltf / .fbx / .obj (extra files such as textures may follow)
//     config.json    a (partial) config file
//     preset         a style preset (clean, gameboy, ...) or a camera preset (side, isometric30, ...)
//     group.key=v    one option, e.g. frame.width=96 animation.clips=Walking_A,Idle
//     --out dir      output folder (default .tmp/sheets/<model>)
//     --contact f.png  also write an upscaled contact sheet of the colour sheet(s) on a grey background
//     --scale n      upscale factor of the contact sheet (default 4)
//
//   node tools/dev-sheet.mjs --suite     the standard review set -> .tmp/preview/
//   node tools/dev-sheet.mjs --bench     timing of a full job (knight, 8 directions, 5 clips, 8 fps, 64 px)

import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  CAMERA_PRESETS, STYLE_PRESETS, applyCameraPreset, applyStylePreset, defaultConfig, encodePng, getOption, mergeConfig,
  renderJob, setOption, validateConfig,
} from '../src/core/index.js';
import { loadModel } from '../src/three/loaders.js';
import { createSceneAdapter } from '../src/three/scene-adapter.js';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export async function loadAdapter(paths) {
  const files = paths.map((p) => ({ name: basename(p), data: new Uint8Array(readFileSync(p)) }));
  const model = await loadModel(files);
  const adapter = createSceneAdapter(model.object3d, model.clips);
  return { adapter, warnings: model.warnings.concat(adapter.warnings) };
}

function parseOptionValue(option, text) {
  switch (option.type) {
    case 'int':
    case 'number': return Number(text);
    case 'boolean': return text === 'true' || text === '1' || text === 'on';
    case 'enum': {
      const hit = option.values.find((e) => String(e.value) === text);
      return hit ? hit.value : text;
    }
    case 'stringList':
    case 'colorList': return text === '' ? [] : text.split(',');
    default: return text;
  }
}

/** Build a config from command-line words: JSON files, preset names and group.key=value pairs, applied in order. */
export function configFromArgs(words) {
  let config = defaultConfig();
  for (const word of words) {
    const eq = word.indexOf('=');
    if (eq > 0 && getOption(word.slice(0, eq))) {
      const option = getOption(word.slice(0, eq));
      config = setOption(config, option.path, parseOptionValue(option, word.slice(eq + 1)));
    } else if (STYLE_PRESETS[word]) {
      config = applyStylePreset(config, word);
    } else if (CAMERA_PRESETS[word]) {
      config = applyCameraPreset(config, word);
    } else if (existsSync(word)) {
      config = mergeConfig(config, JSON.parse(readFileSync(word, 'utf8')));
    } else {
      throw new Error(`"${word}" is not a config file, a preset (${Object.keys(STYLE_PRESETS).concat(Object.keys(CAMERA_PRESETS)).join(', ')}) or group.key=value`);
    }
  }
  const checked = validateConfig(config);
  for (const message of checked.errors) console.warn(`config: ${message}`);
  return config;
}

/** Sheets stacked on a flat background, upscaled by an integer factor: the picture a reviewer looks at. */
export function contactSheet(sheets, o = {}) {
  const scale = o.scale || 4;
  const bg = o.bg || [91, 103, 119];
  const gap = 2;
  const width = Math.max(...sheets.map((s) => s.width)) + gap * 2;
  let height = gap;
  for (const s of sheets) height += s.height + gap;
  const small = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    small[i * 4] = bg[0]; small[i * 4 + 1] = bg[1]; small[i * 4 + 2] = bg[2]; small[i * 4 + 3] = 255;
  }
  let oy = gap;
  for (const s of sheets) {
    for (let y = 0; y < s.height; y++) {
      for (let x = 0; x < s.width; x++) {
        const from = (y * s.width + x) * 4;
        const to = ((oy + y) * width + gap + x) * 4;
        const a = s.rgba[from + 3] / 255;
        for (let c = 0; c < 3; c++) small[to + c] = s.rgba[from + c] * a + bg[c] * (1 - a);
      }
    }
    oy += s.height + gap;
  }
  const W = width * scale;
  const H = height * scale;
  const big = new Uint8ClampedArray(W * H * 4);
  for (let y = 0; y < H; y++) {
    const row = Math.floor(y / scale) * width;
    for (let x = 0; x < W; x++) {
      const from = (row + Math.floor(x / scale)) * 4;
      const to = (y * W + x) * 4;
      big[to] = small[from]; big[to + 1] = small[from + 1]; big[to + 2] = small[from + 2]; big[to + 3] = 255;
    }
  }
  return { width: W, height: H, rgba: big };
}

function writeFile(path, data) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, data);
}

/** Run a job and write its files into `out`. Returns the job result plus the elapsed milliseconds. */
export async function runJob(adapter, config, out, o = {}) {
  const t0 = performance.now();
  const result = await renderJob(adapter, config, { yield: () => Promise.resolve() });
  const ms = performance.now() - t0;
  if (out) for (const file of result.files) writeFile(join(out, file.name), file.data);
  if (o.contact) {
    const sheets = result.sheets.concat(result.normalSheets || [], result.depthSheets || []);
    writeFile(o.contact, encodePng(contactSheet(sheets, { scale: o.scale }), { indexed: false, level: 6 }));
  }
  return { result, ms };
}

function report(label, run) {
  const { result, ms } = run;
  const sheet = result.sheets[0];
  console.log(`${label}: ${result.stats.frames} frames, ${result.stats.colors ?? 'true'} colours, sheet ${sheet.width}x${sheet.height}, ` +
    `${(ms / 1000).toFixed(2)} s; files: ${result.files.map((f) => `${f.name} (${f.data.length} B)`).join(', ')}`);
  for (const w of result.warnings) console.log(`  warning: ${w}`);
}

const sample = (name) => join(ROOT, 'samples', name);

async function suite() {
  const out = join(ROOT, '.tmp/preview');
  const knight = (await loadAdapter([sample('knight.glb')])).adapter;
  const robot = (await loadAdapter([sample('RobotExpressive.glb')])).adapter;
  for (const [name, adapter, clip] of [['knight', knight, 'Walking_A'], ['robot', robot, 'Walking']]) {
    for (const preset of Object.keys(STYLE_PRESETS)) {
      // every preset as an 8-direction walk at 64 px (the isometric preset keeps its own camera)
      let config = mergeConfig(defaultConfig(), { animation: { clips: [clip] }, export: { name: `${name}-${preset}` } });
      config = applyStylePreset(config, preset);
      if (preset !== 'isoprop') config = mergeConfig(config, { camera: { directions: 8 } });
      const run = await runJob(adapter, config, join(out, 'files', `${name}-${preset}`), { contact: join(out, `sheet-${name}-${preset}.png`), scale: 3 });
      report(`${name} ${preset}`, run);
    }
    for (const size of [48, 96]) {
      const config = mergeConfig(defaultConfig(), { frame: { width: size, height: size }, animation: { clips: [clip], frameCount: 4 }, export: { name: `${name}-${size}` } });
      report(`${name} ${size}px`, await runJob(adapter, config, null, { contact: join(out, `sheet-${name}-clean-${size}.png`), scale: size === 48 ? 4 : 2 }));
    }
  }
  for (const [name, file] of [['taxi', 'car_taxi.glb'], ['building', 'building_A.glb'], ['chest', 'chest.glb']]) {
    const adapter = (await loadAdapter([sample(file)])).adapter;
    for (const size of [64, 96]) {
      let config = applyStylePreset(defaultConfig(), 'isoprop');
      config = mergeConfig(config, { frame: { width: size, height: size }, camera: { directions: 8 }, export: { name: `${name}-iso-${size}` } });
      const run = await runJob(adapter, config, join(out, 'files', `${name}-iso-${size}`), { contact: join(out, `sheet-${name}-iso-${size}.png`), scale: 4 });
      report(`${name} isometric turntable ${size}px`, run);
    }
  }
}

async function bench() {
  const knight = (await loadAdapter([sample('knight.glb')])).adapter;
  const config = mergeConfig(defaultConfig(), {
    animation: { clips: ['Idle', 'Walking_A', 'Running_A', '1H_Melee_Attack_Slice_Diagonal', 'Death_A'], fps: 8 },
    camera: { directions: 8 },
    export: { name: 'knight-full', framesZip: true },
  });
  for (let i = 0; i < 2; i++) {
    const run = await runJob(knight, config, join(ROOT, '.tmp/preview/files/knight-full'), { contact: join(ROOT, '.tmp/preview/sheet-knight-full.png'), scale: 2 });
    report(`full job, run ${i + 1}`, run);
  }
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes('--suite')) return suite();
  if (argv.includes('--bench')) return bench();
  const flags = {};
  const words = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out' || argv[i] === '--contact' || argv[i] === '--scale') flags[argv[i].slice(2)] = argv[++i];
    else words.push(argv[i]);
  }
  const models = [];
  while (words.length && /\.(glb|gltf|fbx|obj|bin|png|jpe?g|mtl)$/i.test(words[0])) models.push(words.shift());
  if (models.length === 0) {
    console.error('usage: node tools/dev-sheet.mjs <model> [config.json | preset | group.key=value ...] [--out dir] [--contact file.png]');
    process.exit(2);
  }
  const { adapter, warnings } = await loadAdapter(models);
  for (const w of warnings) console.warn(`warning: ${w}`);
  const config = configFromArgs(words);
  const stem = basename(models[0]).replace(/\.[^.]+$/, '');
  const out = flags.out || join(ROOT, '.tmp/sheets', stem);
  const run = await runJob(adapter, config, out, { contact: flags.contact, scale: Number(flags.scale || 4) });
  report(stem, run);
  console.log(`written to ${out}`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.stack || error.message);
    process.exit(1);
  });
}
