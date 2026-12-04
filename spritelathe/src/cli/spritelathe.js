#!/usr/bin/env node
// Spritelathe command-line tool: bake 3D models into pixel-art sprite sheets, headlessly.
// Run `spritelathe --help` for the commands.

import { basename, join, relative, resolve } from 'node:path';
import { configJsonSchema, describeSchema } from '../core/index.js';
import {
  EXIT, MODEL_EXTENSIONS, TOOL_VERSION, ToolError,
  applySetText, applyShortcut, checkConfig, closest, consoleToStderr, defaultConfig, describeModel, findModels, mergeConfig, modelText,
  openModel, optionsText, palettesText, presetsText, readConfigFile, runJob, stemOf, summaryText, usageError,
} from './common.js';

const USAGE = `Spritelathe ${TOOL_VERSION}: 3D models to pixel-art sprite sheets.

Usage:
  spritelathe render <model> [more files...] [options]
  spritelathe batch <folder or models...> [options]
  spritelathe info <model> [--json]
  spritelathe presets | palettes | options [group] | schema
  spritelathe --help | --version

Commands:
  render     Render one model (${MODEL_EXTENSIONS.map((e) => `.${e}`).join(', ')}) and write the sprite sheet, metadata and preview.
             Extra files are textures, .bin / .mtl files or animation packs (one FBX per animation).
  batch      Render every model in the folders (or the listed files) with the same settings,
             one sub-folder per model. A model that fails is reported and the rest still run.
  info       Show a model's animation clips, meshes, triangle and vertex counts and bounds.
  presets    List the style presets and camera presets.
  palettes   List the built-in palettes.
  options    List every option with type, default, range and help (optionally one group).
  schema     Print the JSON Schema of the config file.

Options for render and batch (later flags override earlier ones and the config file):
  -o, --out <dir>         Output folder (default ./sprites)
  -c, --config <file>     Config file (JSON, may be partial; see "spritelathe schema")
  -p, --preset <id>       Style preset: ${describeSchema().stylePresets.map((p) => p.id).join(', ')}
      --camera <id>       Camera preset: ${describeSchema().cameraPresets.map((p) => p.id).join(', ')}
  -s, --size <n|WxH>      Frame size in pixels, e.g. 64 or 48x64 (8 to 512)
  -d, --directions <n>    Number of directions: 1, 4, 8, 16 or 32
      --clips <a,b,c>     Animation clips to render, in sheet order (default: all)
      --fps <n>           Frames per second sampled from the animation
      --palette <id|file> Palette preset, or a .hex / .gpl / .pal / .png palette file
      --colors <n>        Automatic palette with at most n colours
      --hide <mesh,mesh>  Leave these meshes out (names from "spritelathe info")
      --set <group.key=value>   Set any option; repeatable (see "spritelathe options")
      --name <base name>  Base name of the written files (default: the model's file name; render only)
      --contact           Also write <name>.contact.png, an enlarged labelled preview to look at
      --recursive         batch: also search sub-folders
      --json              Print the result as JSON on stdout
  -q, --quiet             Print nothing but errors

Examples:
  spritelathe render knight.glb --camera topdown30 --directions 8 --size 64 --clips Walking_A --palette pico-8 --out sprites/
  spritelathe render house.glb --preset isoprop --size 96 --out sprites/house
  spritelathe render knight.glb --set light.bands=4 --set outline.outlineColor=#000000 --json
  spritelathe batch models/ --preset soft16 --directions 4 --out sprites/
  spritelathe info knight.glb

Exit codes: 0 success, 1 the job failed (missing or unreadable file, a model in a batch failed), 2 wrong usage
(unknown command, flag, option, preset or clip, invalid value or config).`;

// flag -> { key, value: takes a value }
const FLAGS = {
  '--out': { key: 'out', value: true },
  '--config': { key: 'config', value: true },
  '--preset': { key: 'preset', value: true },
  '--camera': { key: 'camera', value: true },
  '--size': { key: 'size', value: true },
  '--directions': { key: 'directions', value: true },
  '--clips': { key: 'clips', value: true },
  '--fps': { key: 'fps', value: true },
  '--palette': { key: 'palette', value: true },
  '--colors': { key: 'colors', value: true },
  '--hide': { key: 'hide', value: true },
  '--set': { key: 'set', value: true },
  '--name': { key: 'name', value: true },
  '--contact': { key: 'contact', value: false },
  '--recursive': { key: 'recursive', value: false },
  '--json': { key: 'json', value: false },
  '--quiet': { key: 'quiet', value: false },
  '--help': { key: 'help', value: false },
  '--version': { key: 'version', value: false },
};
const SHORT = { '-o': '--out', '-c': '--config', '-p': '--preset', '-s': '--size', '-d': '--directions', '-q': '--quiet', '-h': '--help', '-V': '--version', '-v': '--version' };
const ALIASES = { '--colours': '--colors', '--dirs': '--directions', '--output': '--out' };
const COMMANDS = ['render', 'batch', 'info', 'presets', 'palettes', 'options', 'schema', 'help', 'version'];
const RENDER_KEYS = ['out', 'config', 'preset', 'camera', 'size', 'directions', 'clips', 'fps', 'palette', 'colors', 'hide', 'set', 'name', 'contact', 'json', 'quiet'];
const ALLOWED = {
  render: RENDER_KEYS,
  batch: RENDER_KEYS.filter((k) => k !== 'name').concat('recursive'),
  info: ['json', 'quiet'],
  presets: ['json'],
  palettes: ['json'],
  options: ['json'],
  schema: ['json'],
};

/** Split the words after the command into positionals and an ordered list of flags. */
function parseArgs(words) {
  const positionals = [];
  const flags = []; // { key, value } in the order given
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (word === '--') {
      positionals.push(...words.slice(i + 1));
      break;
    }
    if (!word.startsWith('-') || word === '-' || /^-\d/.test(word)) {
      positionals.push(word);
      continue;
    }
    let inline;
    const eq = word.indexOf('=');
    if (word.startsWith('--') && eq > 0) {
      inline = word.slice(eq + 1);
      word = word.slice(0, eq);
    }
    const name = SHORT[word] || ALIASES[word] || word;
    const flag = FLAGS[name];
    if (!flag) {
      const hits = closest(word, Object.keys(FLAGS), 2);
      throw usageError(`Unknown flag "${word}"${hits.length ? `; did you mean ${hits.join(' or ')}?` : ''}`);
    }
    if (flag.value) {
      let value = inline;
      if (value === undefined) {
        if (i + 1 >= words.length) throw usageError(`${name} needs a value.`);
        value = words[++i];
      }
      flags.push({ key: flag.key, value, name });
    } else {
      if (inline !== undefined) throw usageError(`${name} takes no value.`);
      flags.push({ key: flag.key, value: true, name });
    }
  }
  return { positionals, flags };
}

const has = (flags, key) => flags.some((f) => f.key === key);
const last = (flags, key) => {
  const hits = flags.filter((f) => f.key === key);
  return hits.length ? hits[hits.length - 1].value : undefined;
};

/** Config files first, then every flag in the order it was given. */
function buildConfig(flags, cwd) {
  let config = defaultConfig();
  let named = false;
  for (const flag of flags) {
    if (flag.key !== 'config') continue;
    const data = readConfigFile(resolve(cwd, flag.value));
    if (data.export && typeof data.export.name === 'string') named = true;
    config = mergeConfig(config, data);
  }
  const hide = [];
  for (const flag of flags) {
    switch (flag.key) {
      case 'set':
        config = applySetText(config, flag.value);
        if (/^\s*(export\.)?name\s*=/i.test(flag.value)) named = true;
        break;
      case 'hide':
        for (const name of String(flag.value).split(',')) if (name.trim() !== '') hide.push(name.trim());
        break;
      case 'name':
        named = true;
        config = applyShortcut(config, 'name', flag.value, cwd);
        break;
      case 'preset': case 'camera': case 'size': case 'directions': case 'clips': case 'fps': case 'palette': case 'colors':
        config = applyShortcut(config, flag.key, flag.value, cwd);
        break;
      default:
        break;
    }
  }
  checkConfig(config);
  return { config, hide, named };
}

function progressReporter(label, enabled) {
  if (!enabled || !process.stderr.isTTY) return { hooks: { yield: () => Promise.resolve() }, done() {} };
  let shown = -1;
  return {
    hooks: {
      yield: () => Promise.resolve(),
      onProgress(done, total) {
        const percent = Math.floor((done / total) * 100);
        if (percent !== shown) {
          shown = percent;
          process.stderr.write(`\r${label}: ${percent}%`);
        }
      },
    },
    done() {
      if (shown >= 0) process.stderr.write('\r\x1b[K');
    },
  };
}

const print = (text) => process.stdout.write(`${text}\n`);
const printJson = (value) => print(JSON.stringify(value, null, 2));

async function commandRender(positionals, flags, cwd) {
  if (positionals.length === 0) throw usageError('render needs a model file: spritelathe render <model> [options]');
  const json = has(flags, 'json');
  const quiet = has(flags, 'quiet');
  const { config, hide, named } = buildConfig(flags, cwd);
  const model = await openModel(positionals, cwd);
  const cfg = named ? config : mergeConfig(config, { export: { name: stemOf(model.path) } });
  const progress = progressReporter(basename(model.path), !quiet && !json);
  let summary;
  try {
    summary = await runJob(model, cfg, { out: resolve(cwd, last(flags, 'out') ?? 'sprites'), hide, contact: has(flags, 'contact'), hooks: progress.hooks });
  } finally {
    progress.done();
  }
  if (json) printJson(summary);
  else if (!quiet) print(summaryText(summary));
  return EXIT.ok;
}

async function commandBatch(positionals, flags, cwd) {
  if (positionals.length === 0) throw usageError('batch needs a folder or model files: spritelathe batch <folder or models...> [options]');
  const json = has(flags, 'json');
  const quiet = has(flags, 'quiet');
  const { config, hide, named } = buildConfig(flags, cwd);
  const models = findModels(positionals, cwd, has(flags, 'recursive'));
  if (models.length === 0) throw new ToolError(`No model files (${MODEL_EXTENSIONS.map((e) => `.${e}`).join(', ')}) found in ${positionals.join(', ')}.`);
  const outRoot = resolve(cwd, last(flags, 'out') ?? 'sprites');
  const taken = new Set();
  const results = [];
  let failed = 0;
  for (const path of models) {
    let folder = stemOf(path);
    for (let n = 2; taken.has(folder.toLowerCase()); n++) folder = `${stemOf(path)}-${n}`;
    taken.add(folder.toLowerCase());
    const shown = relative(cwd, path) || path;
    const progress = progressReporter(shown, !quiet && !json);
    try {
      const model = await openModel([path], cwd);
      const cfg = named ? config : mergeConfig(config, { export: { name: stemOf(path) } });
      const summary = await runJob(model, cfg, { out: join(outRoot, folder), hide, strictHide: false, contact: has(flags, 'contact'), hooks: progress.hooks });
      progress.done();
      results.push(summary);
      if (!json && !quiet) print(summaryText(summary));
    } catch (error) {
      progress.done();
      failed++;
      const message = error instanceof ToolError ? error.message : `Unexpected error: ${error && error.stack ? error.stack : error}`;
      results.push({ ok: false, model: path, error: message });
      process.stderr.write(`spritelathe: FAILED ${shown}: ${message}\n`);
    }
  }
  if (json) printJson({ ok: failed === 0, out: outRoot, total: models.length, succeeded: models.length - failed, failed, models: results });
  else if (!quiet) print(`${models.length - failed} of ${models.length} models rendered to ${outRoot}${failed ? `, ${failed} failed` : ''}.`);
  else if (failed) process.stderr.write(`spritelathe: ${failed} of ${models.length} models failed.\n`);
  return failed ? EXIT.failure : EXIT.ok;
}

async function commandInfo(positionals, flags, cwd) {
  if (positionals.length === 0) throw usageError('info needs a model file: spritelathe info <model>');
  const model = await openModel(positionals, cwd);
  const info = describeModel(model);
  if (has(flags, 'json')) printJson(info);
  else print(modelText(info));
  return EXIT.ok;
}

function commandList(command, positionals, flags) {
  const schema = describeSchema();
  const json = has(flags, 'json');
  if (command === 'presets') {
    if (json) printJson({ stylePresets: schema.stylePresets, cameraPresets: schema.cameraPresets });
    else print(presetsText());
  } else if (command === 'palettes') {
    if (json) printJson({ palettes: schema.palettes });
    else print(palettesText());
  } else if (command === 'options') {
    if (positionals.length > 1) throw usageError('options takes at most one group name.');
    const text = optionsText(positionals[0]);
    if (json) printJson({ groups: positionals[0] ? schema.groups.filter((g) => g.id === positionals[0]) : schema.groups });
    else print(`${text}\n\nSet any of these with --set group.key=value or in a config file.`);
  } else {
    printJson(configJsonSchema());
  }
  return EXIT.ok;
}

export async function main(argv, cwd = process.cwd()) {
  if (argv.length === 0) {
    process.stderr.write(`${USAGE}\n`);
    return EXIT.usage;
  }
  let command = argv[0];
  let rest = argv.slice(1);
  if (command === '--help' || command === '-h' || command === 'help') {
    print(USAGE);
    return EXIT.ok;
  }
  if (command === '--version' || command === '-V' || command === '-v' || command === 'version') {
    print(TOOL_VERSION);
    return EXIT.ok;
  }
  if (COMMANDS.indexOf(command) < 0) {
    // "spritelathe knight.glb --size 64" is a render
    if (!command.startsWith('-') && new RegExp(`\\.(${MODEL_EXTENSIONS.join('|')})$`, 'i').test(command)) {
      rest = argv;
      command = 'render';
    } else {
      const hits = closest(command, COMMANDS.slice(0, 7), 2);
      throw usageError(`Unknown command "${command}"${hits.length ? `; did you mean ${hits.join(' or ')}?` : ''}`);
    }
  }
  const { positionals, flags } = parseArgs(rest);
  if (has(flags, 'help')) {
    print(USAGE);
    return EXIT.ok;
  }
  if (has(flags, 'version')) {
    print(TOOL_VERSION);
    return EXIT.ok;
  }
  for (const flag of flags) {
    if (ALLOWED[command].indexOf(flag.key) < 0) throw usageError(`${flag.name} cannot be used with "${command}".`);
  }
  switch (command) {
    case 'render': return commandRender(positionals, flags, cwd);
    case 'batch': return commandBatch(positionals, flags, cwd);
    case 'info': return commandInfo(positionals, flags, cwd);
    default: return commandList(command, positionals, flags);
  }
}

const wantsJson = process.argv.slice(2).some((w) => w === '--json');
consoleToStderr();

main(process.argv.slice(2)).then((code) => {
  process.exitCode = code;
}, (error) => {
  const known = error instanceof ToolError;
  const message = known ? error.message : `Unexpected error: ${error && error.stack ? error.stack : error}`;
  const code = known ? error.exitCode : EXIT.failure;
  if (wantsJson) process.stdout.write(`${JSON.stringify({ ok: false, error: message, exitCode: code }, null, 2)}\n`);
  process.stderr.write(`spritelathe: ${message}\n`);
  if (known && error.usage) process.stderr.write('Run "spritelathe --help" for usage.\n');
  process.exitCode = code;
});
