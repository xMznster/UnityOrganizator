// The command-line tool, run as a real process: source (src/cli/spritelathe.js) and bundle.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { SCHEMA, TOOL_VERSION, configJsonSchema, decodePng } from '../src/core/index.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CLI = join(ROOT, 'src/cli/spritelathe.js');
const SAMPLES = join(ROOT, 'samples');
const WORK = join(ROOT, '.tmp/test/cli');
const knight = join(SAMPLES, 'knight.glb');

function run(script, args, opts = {}) {
  const done = spawnSync(process.execPath, [script, ...args], { cwd: opts.cwd || ROOT, encoding: 'utf8', timeout: 180000, env: opts.env || process.env });
  assert.equal(done.error, undefined, String(done.error));
  return { code: done.status, stdout: done.stdout, stderr: done.stderr };
}

const cli = (...args) => run(CLI, args);

/** Run with --json; the exit code must be 0 and stdout must be exactly one JSON document. */
function renderJson(args, script = CLI, opts = {}) {
  const done = run(script, [...args, '--json'], opts);
  assert.equal(done.code, 0, done.stderr);
  return JSON.parse(done.stdout);
}

const png = (path) => decodePng(new Uint8Array(readFileSync(path)));
let counter = 0;
const outDir = (label) => join(WORK, `${label}-${counter++}`);

function listFiles(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) for (const inner of listFiles(join(dir, entry.name))) out.push(`${entry.name}/${inner}`);
    else out.push(entry.name);
  }
  return out.sort();
}

before(() => {
  rmSync(WORK, { recursive: true, force: true });
  mkdirSync(WORK, { recursive: true });
});

describe('spritelathe render', () => {
  test('writes a sheet whose size and frame count match the JSON result', () => {
    const out = outDir('walk');
    const r = renderJson(['render', knight, '--clips', 'Walking_A', '--directions', '4', '--size', '32', '--out', out]);
    assert.equal(r.ok, true);
    assert.equal(r.name, 'knight');
    assert.equal(r.out, out);
    assert.deepEqual(r.clips.map((c) => c.name), ['Walking_A']);
    assert.deepEqual(r.directions, ['S', 'W', 'N', 'E']);
    assert.equal(r.directionCount, 4);
    assert.ok(r.framesPerDirection >= 4, 'a one-second walk at 8 fps has several frames');
    assert.equal(r.frameCount, 4 * r.framesPerDirection);
    assert.deepEqual(r.frame, { width: 32, height: 32 });
    assert.deepEqual(r.sheet, { width: 32 * r.framesPerDirection, height: 32 * 4 });
    const image = png(join(out, 'knight.png'));
    assert.equal(image.width, r.sheet.width);
    assert.equal(image.height, r.sheet.height);
    for (const file of r.files) {
      assert.ok(existsSync(file.path), file.path);
      assert.equal(readFileSync(file.path).length, file.bytes);
    }
    assert.deepEqual(r.files.map((f) => f.name).sort(), ['knight.aseprite.json', 'knight.gif', 'knight.json', 'knight.png']);
    const meta = JSON.parse(readFileSync(join(out, 'knight.json'), 'utf8'));
    assert.equal(typeof meta, 'object');
  });

  test('non-square size, several clips in order, fps, name', () => {
    const out = outDir('multi');
    const r = renderJson(['render', knight, '--size', '48x40', '--directions', '8', '--fps', '4', '--clips', 'Running_A,Idle', '--name', 'hero', '--out', out]);
    assert.deepEqual(r.clips.map((c) => c.name), ['Running_A', 'Idle']);
    assert.equal(r.name, 'hero');
    const perDirection = r.clips.reduce((sum, c) => sum + c.frames, 0);
    assert.equal(r.framesPerDirection, perDirection);
    assert.equal(r.frameCount, perDirection * 8);
    const image = png(join(out, 'hero.png'));
    assert.equal(image.width, perDirection * 48);
    assert.equal(image.height, 8 * 40);
    // 4 fps gives fewer frames than the default 8 fps
    const dense = renderJson(['render', knight, '--directions', '1', '--clips', 'Idle', '--size', '16', '--out', outDir('dense')]);
    const idle = r.clips.find((c) => c.name === 'Idle');
    assert.ok(idle.frames < dense.clips[0].frames, `${idle.frames} < ${dense.clips[0].frames}`);
  });

  test('a clip name is matched without regard to case', () => {
    const r = renderJson(['render', knight, '--clips', 'walking_a', '--directions', '1', '--size', '16', '--out', outDir('case')]);
    assert.deepEqual(r.clips.map((c) => c.name), ['Walking_A']);
  });

  test('style preset, palette preset, palette file and colour count', () => {
    const base = ['render', knight, '--clips', 'Idle', '--directions', '1', '--size', '32'];
    const pico = renderJson([...base, '--preset', 'pico8', '--out', outDir('pico')]);
    assert.equal(pico.colors, 16);
    const gb = renderJson([...base, '--palette', 'nintendo-gameboy-bgb', '--out', outDir('gb')]);
    assert.equal(gb.colors, 4);
    const loose = renderJson([...base, '--palette', 'pico8', '--out', outDir('loose')]);
    assert.equal(loose.colors, 16);

    const hex = join(WORK, 'three.hex');
    writeFileSync(hex, 'ff0000\n00ff00\n0000ff\n');
    const out = outDir('hex');
    const custom = renderJson([...base, '--palette', hex, '--set', 'outline.outline=none', '--out', out]);
    assert.equal(custom.colors, 3);
    const image = png(join(out, 'knight.png'));
    const allowed = new Set(['255,0,0', '0,255,0', '0,0,255']);
    for (let i = 0; i < image.rgba.length; i += 4) {
      if (image.rgba[i + 3] === 0) continue;
      assert.ok(allowed.has(`${image.rgba[i]},${image.rgba[i + 1]},${image.rgba[i + 2]}`), 'only palette colours');
    }

    const few = renderJson([...base, '--colors', '6', '--out', outDir('few')]);
    assert.ok(few.colors <= 6 && few.colors >= 2, `colours ${few.colors}`);
    // later flags win: an automatic palette after a preset palette
    const later = renderJson([...base, '--palette', 'pico-8', '--colors', '5', '--out', outDir('later')]);
    assert.ok(later.colors <= 5);
  });

  test('--hide leaves meshes out', () => {
    const base = ['render', knight, '--clips', 'Idle', '--directions', '1', '--size', '48', '--set', 'animation.frameCount=1'];
    const a = outDir('all');
    const b = outDir('hidden');
    renderJson([...base, '--out', a]);
    const r = renderJson([...base, '--hide', 'Round_Shield,1h_sword', '--out', b]);
    assert.deepEqual(r.hidden, ['Round_Shield', '1H_Sword']);
    assert.notDeepEqual(png(join(a, 'knight.png')).rgba, png(join(b, 'knight.png')).rgba);
  });

  test('a model without animation becomes a turntable strip', () => {
    const out = outDir('chest');
    const r = renderJson(['render', join(SAMPLES, 'chest.glb'), '--preset', 'isoprop', '--directions', '8', '--out', out]);
    assert.deepEqual(r.clips.map((c) => c.name), ['turntable']);
    assert.equal(r.frameCount, 8);
    assert.equal(r.camera.preset, 'isometric30');
    const image = png(join(out, 'chest.png'));
    assert.deepEqual([image.width, image.height], [8 * 64, 64]);
  });

  test('--contact writes an enlarged preview under 1 MB', () => {
    const out = outDir('contact');
    const r = renderJson(['render', knight, '--clips', 'Walking_A,Idle', '--size', '32', '--contact', '--out', out]);
    assert.ok(r.contact && r.contact.scale >= 2);
    const bytes = readFileSync(r.contact.path);
    assert.ok(bytes.length < 1000000);
    const image = png(r.contact.path);
    assert.deepEqual([image.width, image.height], [r.contact.width, r.contact.height]);
    assert.ok(image.width <= 1600 && image.height <= 1600);
  });

  test('human output names the files; --quiet prints nothing', () => {
    const out = outDir('human');
    const done = cli('render', knight, '--clips', 'Idle', '--directions', '1', '--size', '16', '--out', out);
    assert.equal(done.code, 0, done.stderr);
    assert.match(done.stdout, /knight\.png/);
    assert.match(done.stdout, /1 direction x \d+ frames/);
    const quiet = cli('render', knight, '--clips', 'Idle', '--directions', '1', '--size', '16', '--quiet', '--out', out);
    assert.equal(quiet.code, 0);
    assert.equal(quiet.stdout, '');
  });

  test('"spritelathe model.glb ..." is a render, and --flag=value works', () => {
    const r = renderJson([knight, '--clips=Idle', '--directions=1', '--size=16', `--out=${outDir('implicit')}`]);
    assert.equal(r.frame.width, 16);
  });
});

describe('--set and --config precedence', () => {
  const configFile = join(WORK, 'job.json');
  const base = ['render', knight];
  before(() => {
    mkdirSync(WORK, { recursive: true });
    writeFileSync(configFile, JSON.stringify({
      version: 1,
      frame: { width: 40, height: 40 },
      camera: { directions: 4 },
      animation: { clips: ['Idle'], frameCount: 2 },
      export: { gif: false, asepriteJson: 'none' },
    }));
  });

  test('the config file is used', () => {
    const r = renderJson([...base, '--config', configFile, '--out', outDir('cfg')]);
    assert.deepEqual(r.frame, { width: 40, height: 40 });
    assert.equal(r.directionCount, 4);
    assert.equal(r.frameCount, 8);
    assert.deepEqual(r.sheet, { width: 80, height: 160 });
    assert.deepEqual(r.files.map((f) => f.name).sort(), ['knight.json', 'knight.png']);
  });

  test('flags override the config file wherever the --config flag stands', () => {
    const a = renderJson([...base, '--config', configFile, '--size', '24', '--directions', '8', '--out', outDir('cfg')]);
    assert.deepEqual(a.frame, { width: 24, height: 24 });
    assert.equal(a.directionCount, 8);
    const b = renderJson([...base, '--size', '24', '--set', 'animation.frameCount=3', '--config', configFile, '--out', outDir('cfg')]);
    assert.deepEqual(b.frame, { width: 24, height: 24 });
    assert.equal(b.framesPerDirection, 3);
    assert.equal(b.directionCount, 4, 'what no flag sets still comes from the file');
  });

  test('later flags override earlier ones', () => {
    const a = renderJson([...base, '--config', configFile, '--size', '24', '--set', 'frame.width=56', '--out', outDir('order')]);
    assert.deepEqual(a.frame, { width: 56, height: 24 });
    const b = renderJson([...base, '--config', configFile, '--set', 'frame.width=56', '--size', '24', '--out', outDir('order')]);
    assert.deepEqual(b.frame, { width: 24, height: 24 });
    const c = renderJson([...base, '--config', configFile, '--directions', '8', '--set', 'camera.directions=1', '--out', outDir('order')]);
    assert.equal(c.directionCount, 1);
    const d = renderJson([...base, '--config', configFile, '--set', 'camera.directions=1', '--directions', '8', '--out', outDir('order')]);
    assert.equal(d.directionCount, 8);
  });

  test('--set reaches any option, by full path or unique key, and the engine clamps', () => {
    const out = outDir('set');
    const r = renderJson([...base, '--config', configFile, '--set', 'sheet.margin=3', '--set', 'powerOfTwo=true', '--set', 'frame.width=9999', '--set', 'export.name=sir', '--out', out]);
    assert.equal(r.name, 'sir');
    assert.equal(r.frame.width, 512);
    assert.ok(r.warnings.some((w) => /frame\.width/.test(w)), r.warnings.join('|'));
    const image = png(join(out, 'sir.png'));
    assert.equal(image.width & (image.width - 1), 0, 'power of two');
    assert.equal(image.width, 2048);
  });

  test('export.name from the config file is kept', () => {
    const named = join(WORK, 'named.json');
    writeFileSync(named, JSON.stringify({ export: { name: 'from_file' }, animation: { clips: ['Idle'], frameCount: 1 }, camera: { directions: 1 }, frame: { width: 16, height: 16 } }));
    const r = renderJson([...base, '--config', named, '--out', outDir('named')]);
    assert.equal(r.name, 'from_file');
  });
});

describe('spritelathe batch', () => {
  const folder = join(WORK, 'models');
  before(() => {
    mkdirSync(join(folder, 'deeper'), { recursive: true });
    cpSync(join(SAMPLES, 'chest.glb'), join(folder, 'chest.glb'));
    cpSync(join(SAMPLES, 'streetlight.glb'), join(folder, 'streetlight.glb'));
    cpSync(join(SAMPLES, 'chest_gold.glb'), join(folder, 'deeper', 'chest_gold.glb'));
    writeFileSync(join(folder, 'broken.glb'), 'this is not a glb file');
    writeFileSync(join(folder, 'notes.txt'), 'not a model');
  });

  test('renders every model, reports the broken one and exits with 1', () => {
    const out = outDir('batch');
    const done = run(CLI, ['batch', folder, '--directions', '4', '--size', '32', '--out', out, '--json']);
    assert.equal(done.code, 1);
    const r = JSON.parse(done.stdout);
    assert.equal(r.ok, false);
    assert.equal(r.total, 3);
    assert.equal(r.succeeded, 2);
    assert.equal(r.failed, 1);
    assert.deepEqual(r.models.map((m) => m.ok), [false, true, true]);
    assert.match(r.models[0].model, /broken\.glb$/);
    assert.match(r.models[0].error, /broken\.glb/);
    assert.match(done.stderr, /FAILED .*broken\.glb/);
    for (const name of ['chest', 'streetlight']) {
      const image = png(join(out, name, `${name}.png`));
      assert.deepEqual([image.width, image.height], [4 * 32, 32]);
    }
    assert.ok(!existsSync(join(out, 'broken')) || listFiles(join(out, 'broken')).length === 0);
  });

  test('explicit files and --recursive; exit 0 when everything works', () => {
    const out = outDir('batch');
    const done = run(CLI, ['batch', join(folder, 'chest.glb'), join(folder, 'deeper'), '--size', '16', '--directions', '1', '--out', out]);
    assert.equal(done.code, 0, done.stderr);
    assert.match(done.stdout, /2 of 2 models rendered/);
    assert.ok(existsSync(join(out, 'chest', 'chest.png')));
    assert.ok(existsSync(join(out, 'chest_gold', 'chest_gold.png')));
    const deep = run(CLI, ['batch', folder, '--recursive', '--size', '16', '--directions', '1', '--out', outDir('batch'), '--json']);
    assert.equal(deep.code, 1);
    assert.equal(JSON.parse(deep.stdout).total, 4);
  });

  test('a folder without models fails', () => {
    const empty = join(WORK, 'empty');
    mkdirSync(empty, { recursive: true });
    const done = cli('batch', empty);
    assert.equal(done.code, 1);
    assert.match(done.stderr, /No model files/);
  });
});

describe('spritelathe info', () => {
  test('--json lists clips, meshes, counts and bounds', () => {
    const done = cli('info', knight, '--json');
    assert.equal(done.code, 0, done.stderr);
    const info = JSON.parse(done.stdout);
    assert.equal(info.format, 'glb');
    assert.equal(info.clips.length, 8);
    const walk = info.clips.find((c) => c.name === 'Walking_A');
    assert.ok(walk && Math.abs(walk.duration - 1.0667) < 0.001, JSON.stringify(walk));
    assert.equal(info.meshes.length, 10);
    assert.ok(info.meshes.some((m) => m.name === 'Knight_Cape' && m.triangles === 84 && m.vertices === 56));
    assert.deepEqual(info.stats, { vertices: 4957, triangles: 5296, meshes: 10, materials: 1, skinned: true });
    assert.equal(info.bounds.min.length, 3);
    for (let i = 0; i < 3; i++) assert.ok(Math.abs(info.bounds.size[i] - (info.bounds.max[i] - info.bounds.min[i])) < 0.001);
    assert.ok(info.bounds.size[1] > 2 && info.bounds.size[1] < 3, 'the knight is about 2.5 units tall');
    assert.ok(Array.isArray(info.warnings));
  });

  test('text output for a static model', () => {
    const done = cli('info', join(SAMPLES, 'chest.glb'));
    assert.equal(done.code, 0);
    assert.match(done.stdout, /728 triangles, 1204 vertices, 2 meshes/);
    assert.match(done.stdout, /clips\s+none/);
    assert.match(done.stdout, /chest_lid/);
  });
});

describe('reference commands', () => {
  test('--version and --help', () => {
    assert.equal(cli('--version').stdout.trim(), TOOL_VERSION);
    const help = cli('--help');
    assert.equal(help.code, 0);
    for (const word of ['render', 'batch', 'info', 'presets', 'palettes', 'options', 'schema', '--set', '--config', '--palette', '--hide', '--json', '--quiet', 'Exit codes']) {
      assert.ok(help.stdout.includes(word), word);
    }
    assert.equal(cli('render', '--help').code, 0);
  });

  test('options lists every schema option with its default', () => {
    const done = cli('options');
    assert.equal(done.code, 0);
    for (const option of SCHEMA) assert.ok(done.stdout.includes(`  ${option.path}  (`), option.path);
    assert.match(done.stdout, /light\.bands {2}\(.*\)\n\s+type int, default 3, values: whole number 0\.\.\d+/);
    const one = cli('options', 'palette');
    assert.ok(one.stdout.includes('palette.dither') && !one.stdout.includes('light.bands'));
    const json = JSON.parse(cli('options', '--json').stdout);
    assert.equal(json.groups.reduce((n, g) => n + g.options.length, 0), SCHEMA.length);
    assert.equal(cli('options', 'nope').code, 2);
  });

  test('schema prints the engine JSON Schema', () => {
    assert.deepEqual(JSON.parse(cli('schema').stdout), JSON.parse(JSON.stringify(configJsonSchema())));
  });

  test('presets and palettes', () => {
    const presets = cli('presets');
    for (const id of ['clean', 'pico8', 'isoprop', 'topdown30', 'isometric30', 'side']) assert.ok(presets.stdout.includes(id), id);
    const palettes = cli('palettes');
    assert.match(palettes.stdout, /pico-8\s+16 colours/);
    assert.ok(JSON.parse(cli('palettes', '--json').stdout).palettes.length > 10);
  });
});

describe('errors and exit codes', () => {
  const cases = [
    ['no arguments', [], 2, /Usage:/],
    ['unknown command', ['rendr', 'x.glb'], 2, /Unknown command "rendr"; did you mean render\?/],
    ['unknown flag', ['render', knight, '--frame-size', '64'], 2, /Unknown flag "--frame-size"; did you mean --size\?/],
    ['flag without value', ['render', knight, '--size'], 2, /--size needs a value/],
    ['no model', ['render'], 2, /needs a model file/],
    ['not a model file', ['render', join(ROOT, 'package.json')], 2, /not a model file/],
    ['unknown clip', ['render', knight, '--clips', 'Walk'], 2, /no animation clip "Walk"; did you mean "Walking_A"\?/],
    ['unknown mesh', ['render', knight, '--hide', 'Knight_Cap'], 2, /no mesh "Knight_Cap"; did you mean "Knight_Cape"/],
    ['unknown option', ['render', knight, '--set', 'light.band=3'], 2, /Unknown option "light\.band"; did you mean light\.bands\?/],
    ['ambiguous option', ['render', knight, '--set', 'padding=3'], 2, /frame\.padding or sheet\.padding/],
    ['--set without =', ['render', knight, '--set', 'light.bands'], 2, /group\.key=value/],
    ['bad number', ['render', knight, '--set', 'light.bands=many'], 2, /light\.bands needs a number/],
    ['bad boolean', ['render', knight, '--set', 'shadow.shadow=maybe'], 2, /needs true or false/],
    ['bad enum', ['render', knight, '--directions', '5'], 2, /camera\.directions must be one of 1, 4, 8, 16, 32/],
    ['bad enum with hint', ['render', knight, '--set', 'palette.dither=bayer'], 2, /did you mean/],
    ['bad size', ['render', knight, '--size', 'big'], 2, /size must be/],
    ['unknown style preset', ['render', knight, '--preset', 'gameboi'], 2, /Unknown style preset "gameboi"; did you mean "gameboy"\?/],
    ['unknown camera preset', ['render', knight, '--camera', 'iso'], 2, /did you mean "isometric" or "isometric30"\?/],
    ['unknown palette', ['render', knight, '--palette', 'gameboy'], 2, /neither a palette preset nor a palette file; did you mean/],
    ['--name in batch', ['batch', SAMPLES, '--name', 'x'], 2, /--name cannot be used with "batch"/],
    ['missing model', ['render', join(WORK, 'nope.glb')], 1, /File not found: .*nope\.glb/],
    ['missing model for info', ['info', 'nope.glb'], 1, /File not found/],
    ['missing config', ['render', knight, '--config', join(WORK, 'nope.json')], 1, /Config file not found/],
    ['missing palette file', ['render', knight, '--palette', join(WORK, 'nope.hex')], 1, /Palette file not found/],
  ];
  for (const [label, args, code, pattern] of cases) {
    test(label, () => {
      const done = cli(...args);
      assert.equal(done.code, code, done.stderr);
      assert.match(done.stderr, pattern);
      assert.equal(done.stdout, '');
      assert.ok(!/\n\s+at /.test(done.stderr), 'no stack trace');
    });
  }

  test('broken model file', () => {
    const broken = join(WORK, 'bad.glb');
    writeFileSync(broken, 'garbage');
    const done = cli('render', broken);
    assert.equal(done.code, 1);
    assert.match(done.stderr, /Cannot load bad\.glb/);
  });

  test('config file problems are usage errors that name the file', () => {
    const bad = join(WORK, 'bad.json');
    writeFileSync(bad, '{ "frame": ');
    let done = cli('render', knight, '--config', bad);
    assert.equal(done.code, 2);
    assert.match(done.stderr, /bad\.json is not valid JSON/);
    writeFileSync(bad, JSON.stringify({ frame: { widht: 32 } }));
    done = cli('render', knight, '--config', bad);
    assert.equal(done.code, 2);
    assert.match(done.stderr, /Unknown option "widht" in frame; did you mean frame\.width\?/);
  });

  test('with --json a failure is reported as JSON on stdout too', () => {
    const done = cli('render', knight, '--clips', 'Nope', '--json');
    assert.equal(done.code, 2);
    const r = JSON.parse(done.stdout);
    assert.equal(r.ok, false);
    assert.equal(r.exitCode, 2);
    assert.match(r.error, /no animation clip "Nope"/);
  });
});

describe('determinism', () => {
  test('two runs write byte-identical files', () => {
    const a = outDir('same');
    const b = outDir('same');
    const args = ['render', knight, '--clips', 'Walking_A,Death_A', '--preset', 'gritty', '--size', '48', '--set', 'export.framesZip=true',
      '--set', 'render.normalMap=true', '--set', 'export.paletteFile=hex', '--contact'];
    const first = renderJson([...args, '--out', a]);
    renderJson([...args, '--out', b]);
    const files = listFiles(a);
    assert.deepEqual(files, listFiles(b));
    assert.ok(files.length >= 8, files.join(', '));
    assert.equal(files.length, first.files.length);
    for (const file of files) assert.ok(readFileSync(join(a, file)).equals(readFileSync(join(b, file))), `${file} differs between runs`);
  });
});

describe('bundle', () => {
  const built = join(WORK, 'bundle');
  const bundle = join(built, 'cli', 'spritelathe.mjs');
  let clean;

  before(() => {
    const done = spawnSync(process.execPath, [join(ROOT, 'tools/build-cli.mjs'), '--out', built, '--no-verify'], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(done.status, 0, done.stderr);
    // a folder outside the project with nothing but the bundle and a model
    clean = mkdtempSync(join(tmpdir(), 'spritelathe-cli-test-'));
    cpSync(bundle, join(clean, 'spritelathe.mjs'));
    cpSync(knight, join(clean, 'knight.glb'));
  });
  after(() => {
    if (clean) rmSync(clean, { recursive: true, force: true });
  });

  const bare = { PATH: process.env.PATH || '', NODE_PATH: '' };
  const inClean = (...args) => run(join(clean, 'spritelathe.mjs'), args, { cwd: clean, env: bare });

  test('is one file with a node shebang and no package imports', () => {
    const text = readFileSync(bundle, 'utf8');
    assert.ok(text.startsWith('#!/usr/bin/env node\n'));
    const imports = [...text.matchAll(/^import .* from "([^"]+)";$/gm)].map((m) => m[1]);
    assert.ok(imports.length > 0);
    for (const name of imports) assert.match(name, /^(node:)?(fs|path|util|module|os|url)$/);
  });

  test('the files in dist/pro/cli are this build', { skip: existsSync(join(ROOT, 'dist/pro/cli/spritelathe.mjs')) ? false : 'dist/pro/cli is not built (node tools/build-cli.mjs)' }, () => {
    for (const file of ['spritelathe.mjs', 'spritelathe-mcp.mjs']) {
      assert.ok(readFileSync(join(ROOT, 'dist/pro/cli', file)).equals(readFileSync(join(built, 'cli', file))), `dist/pro/cli/${file} is out of date: run node tools/build-cli.mjs`);
    }
    for (const file of ['SKILL.md', 'mcp.json.example', 'AGENTS-snippet.md']) {
      assert.ok(readFileSync(join(ROOT, 'dist/pro/agent', file)).equals(readFileSync(join(ROOT, 'agent', file))), `dist/pro/agent/${file} is out of date`);
    }
  });

  test('runs in a clean folder: version, help, info, options', () => {
    assert.deepEqual(readdirSync(clean).sort(), ['knight.glb', 'spritelathe.mjs']);
    assert.equal(inClean('--version').stdout.trim(), TOOL_VERSION);
    assert.equal(inClean('--help').stdout, cli('--help').stdout);
    assert.equal(inClean('options').stdout, cli('options').stdout);
    const info = JSON.parse(inClean('info', 'knight.glb', '--json').stdout);
    assert.equal(info.stats.triangles, 5296);
    assert.equal(info.clips.length, 8);
  });

  test('renders the same bytes as the source', () => {
    const args = ['render', 'knight.glb', '--clips', 'Walking_A', '--directions', '4', '--size', '32', '--preset', 'pico8', '--out', 'out', '--json'];
    const done = inClean(...args);
    assert.equal(done.code, 0, done.stderr);
    const r = JSON.parse(done.stdout);
    assert.equal(r.frameCount, 4 * r.framesPerDirection);
    const image = png(join(clean, 'out', 'knight.png'));
    assert.deepEqual([image.width, image.height], [r.sheet.width, r.sheet.height]);
    const reference = outDir('reference');
    renderJson(['render', knight, '--clips', 'Walking_A', '--directions', '4', '--size', '32', '--preset', 'pico8', '--out', reference]);
    const files = listFiles(reference);
    assert.deepEqual(listFiles(join(clean, 'out')), files);
    for (const file of files) assert.ok(readFileSync(join(clean, 'out', file)).equals(readFileSync(join(reference, file))), `${file} differs between bundle and source`);
    rmSync(join(clean, 'out'), { recursive: true });
  });

  test('errors and exit codes', () => {
    let done = inClean('render', 'knight.glb', '--clips', 'Walk');
    assert.equal(done.code, 2);
    assert.match(done.stderr, /did you mean "Walking_A"/);
    done = inClean('render', 'missing.glb');
    assert.equal(done.code, 1);
    done = inClean('render', 'knight.glb', '--set', 'light.band=1');
    assert.equal(done.code, 2);
    assert.deepEqual(readdirSync(clean).sort(), ['knight.glb', 'spritelathe.mjs']);
  });
});
