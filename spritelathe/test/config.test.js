import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  CAMERA_PRESETS, CONFIG_VERSION, GROUPS, SCHEMA, STYLE_PRESETS, TIERS, applyCameraPreset, applyStylePreset, applyTier,
  configFromStyle, configJsonSchema, defaultConfig, describeSchema, getOption, mergeConfig, setOption, styleFromConfig,
  validateConfig,
} from '../src/core/config.js';
import { PITCH_PRESETS } from '../src/core/camera.js';
import { getPalette } from '../src/core/palettes-data.js';
import { STYLE_DEFAULTS, resolveStyle } from '../src/core/render.js';
import { ROOT } from './helpers.js';

test('defaultConfig is complete, versioned and valid', () => {
  const config = defaultConfig();
  assert.equal(config.version, 1);
  assert.equal(CONFIG_VERSION, 1);
  assert.deepEqual(Object.keys(config), ['version', 'frame', 'camera', 'animation', 'light', 'outline', 'color', 'palette', 'shadow', 'render', 'sheet', 'export']);
  assert.deepEqual(GROUPS.map((g) => g.id), Object.keys(config).slice(1));
  const checked = validateConfig(config);
  assert.deepEqual(checked.errors, []);
  assert.deepEqual(checked.config, config);
  assert.deepEqual(validateConfig().config, config);
  assert.deepEqual(validateConfig({}).config, config);
  // a fresh object every time
  defaultConfig().animation.clips.push('x');
  assert.deepEqual(defaultConfig().animation.clips, []);
});

test('every style option of the renderer is in the schema under its own name', () => {
  for (const key of Object.keys(STYLE_DEFAULTS)) {
    const spec = STYLE_DEFAULTS[key];
    const option = getOption(`${spec.group}.${key}`);
    assert.ok(option, `${spec.group}.${key} missing`);
    assert.equal(option.style, true);
    assert.equal(option.type, spec.type);
    assert.equal(option.default, spec.default);
    assert.equal(option.label, spec.label);
    assert.equal(option.help, spec.doc);
    if (spec.type === 'int' || spec.type === 'number') assert.deepEqual([option.min, option.max, option.step], [spec.min, spec.max, spec.step]);
    if (spec.type === 'enum') assert.deepEqual(option.values.map((v) => v.value), spec.values);
  }
  const style = styleFromConfig(defaultConfig());
  assert.deepEqual(Object.keys(style).sort(), Object.keys(STYLE_DEFAULTS).sort());
  assert.deepEqual({ ...resolveStyle(style) }, { ...resolveStyle({}) });
});

test('schema entries are well formed', () => {
  const paths = new Set();
  for (const o of SCHEMA) {
    assert.ok(!paths.has(o.path), `duplicate ${o.path}`);
    paths.add(o.path);
    assert.equal(o.path, `${o.group}.${o.key}`);
    assert.ok(o.label && o.help, `${o.path} needs a label and help`);
    assert.ok(typeof o.tiers === 'object');
    if (o.type === 'int' || o.type === 'number') {
      assert.ok(o.min <= o.default && o.default <= o.max, `${o.path} default out of range`);
      assert.ok(o.step > 0);
    }
    if (o.type === 'enum') {
      assert.ok(o.values.some((v) => v.value === o.default), `${o.path} default not in values`);
      for (const v of o.values) assert.ok(typeof v.label === 'string' && v.label.length > 0);
    }
  }
  assert.ok(Object.isFrozen(SCHEMA) && Object.isFrozen(SCHEMA[0]));
  for (const id of getOption('palette.preset').values) assert.ok(getPalette(id.value));
});

test('flat style <-> grouped config', () => {
  const patch = configFromStyle({ bands: 4, outline: 'none', shadow: true, saturation: 1.2, supersample: 2 });
  assert.deepEqual(patch, { light: { bands: 4 }, outline: { outline: 'none' }, shadow: { shadow: true }, color: { saturation: 1.2 }, render: { supersample: 2 } });
  const config = validateConfig(mergeConfig(defaultConfig(), patch)).config;
  const style = styleFromConfig(config);
  assert.equal(style.bands, 4);
  assert.equal(style.outline, 'none');
  assert.equal(style.shadow, true);
  assert.throws(() => configFromStyle({ nope: 1 }), /Unknown style option "nope"/);
});

test('unknown groups and keys are rejected with a readable message', () => {
  const a = validateConfig({ lighting: { bands: 2 } });
  assert.equal(a.errors.length, 1);
  assert.match(a.errors[0], /Unknown config group "lighting"/);
  assert.match(a.errors[0], /groups: frame, camera/);
  const b = validateConfig({ light: { band: 2 }, bands: 3, frame: { Width: 32 } });
  assert.equal(b.errors.length, 3);
  assert.match(b.errors[0], /Unknown option "band" in light/);
  assert.match(b.errors[1], /Unknown config group "bands"; did you mean light\.bands\?/);
  assert.match(b.errors[2], /Unknown option "Width" in frame; did you mean frame\.width\?/);
  assert.deepEqual(b.issues.map((i) => i.kind), ['unknown', 'unknown', 'unknown']);
  assert.deepEqual(b.config, defaultConfig());
  assert.match(validateConfig({ version: 2 }).errors[0], /Unsupported config version 2/);
  assert.match(validateConfig('fast').errors[0], /must be an object/);
  assert.match(validateConfig({ light: 3 }).errors[0], /light must be an object/);
});

test('numbers are clamped and reported, wrong types fall back to the default', () => {
  const { config, errors, issues } = validateConfig({
    frame: { width: 4000, height: 2, zoom: 'big' },
    light: { bands: 2.6, ambient: -1 },
    animation: { fps: 0 },
  });
  assert.equal(config.frame.width, 512);
  assert.equal(config.frame.height, 8);
  assert.equal(config.frame.zoom, 1);
  assert.equal(config.light.bands, 3);
  assert.equal(config.light.ambient, 0);
  assert.equal(config.animation.fps, 1);
  assert.equal(errors.length, 6);
  assert.match(errors[0], /frame\.width was lowered from 4000 to its maximum 512/);
  assert.match(errors[1], /frame\.height was raised from 2 to its minimum 8/);
  assert.match(errors[2], /frame\.zoom must be a number \(got "big"\)/);
  assert.match(errors[3], /light\.bands must be a whole number: 2\.6 was rounded to 3/);
  assert.deepEqual(issues.map((i) => i.kind), ['clamped', 'clamped', 'type', 'clamped', 'clamped', 'clamped']);
  assert.equal(validateConfig({ frame: { width: NaN } }).issues[0].kind, 'type');
});

test('enums, booleans, colours and lists', () => {
  const bad = validateConfig({
    camera: { directions: 5 }, outline: { outline: 'thick', innerLines: 'yes', outlineColor: 'red' },
    palette: { custom: ['#12', '#000000'] }, animation: { clips: [1] },
  });
  assert.equal(bad.errors.length, 6);
  assert.match(bad.errors[0], /camera\.directions must be one of 1, 4, 8, 16, 32 \(got 5\)/);
  assert.match(bad.errors[3], /outline\.outlineColor must be a colour like "#1a1c2c" or "auto" \(got "red"\)/);
  assert.deepEqual(bad.config, defaultConfig());

  const good = validateConfig({
    camera: { directions: '16' },
    outline: { outlineColor: '#ABC', innerColor: 'AUTO', outlineNeighbors: 8 },
    palette: { mode: 'custom', custom: ['#FF0000', '#00f', '#ff0000'] },
    animation: { clips: 'Idle' },
    export: { gifBackground: '5B6777', name: 'x'.repeat(80) },
  });
  assert.equal(good.config.camera.directions, 16);
  assert.equal(good.config.outline.outlineColor, '#aabbcc');
  assert.equal(good.config.outline.innerColor, 'auto');
  assert.deepEqual(good.config.palette.custom, ['#ff0000', '#0000ff']);
  assert.deepEqual(good.config.animation.clips, ['Idle']);
  assert.equal(good.config.export.gifBackground, '#5b6777');
  assert.equal(good.config.export.name.length, 64);
  assert.deepEqual(good.issues.map((i) => i.kind), ['clamped']);

  const empty = validateConfig({ palette: { mode: 'custom' } });
  assert.equal(empty.config.palette.mode, 'auto');
  assert.match(empty.errors[0], /palette\.custom is empty/);
});

test('mergeConfig merges groups key by key without touching its inputs', () => {
  const base = defaultConfig();
  const snapshot = JSON.stringify(base);
  const patch = { frame: { width: 32 }, animation: { clips: ['Idle', 'Run'] }, light: { bands: undefined } };
  const merged = mergeConfig(base, patch);
  assert.equal(JSON.stringify(base), snapshot);
  assert.equal(merged.frame.width, 32);
  assert.equal(merged.frame.height, 64);
  assert.equal(merged.light.bands, 3);
  assert.deepEqual(merged.animation.clips, ['Idle', 'Run']);
  merged.animation.clips.push('x');
  assert.deepEqual(patch.animation.clips, ['Idle', 'Run']);
  assert.deepEqual(validateConfig(mergeConfig(base, { nope: { a: 1 } })).issues.map((i) => i.kind), ['unknown']);
  assert.deepEqual(mergeConfig(base, null), base);
  assert.equal(setOption(base, 'light.bands', 5).light.bands, 5);
  assert.throws(() => setOption(base, 'light.band', 5), /Unknown option "light\.band"/);
});

test('camera preset, pitch and start angle stay consistent', () => {
  const iso = validateConfig({ camera: { preset: 'isometric30' } }).config.camera;
  assert.deepEqual([iso.preset, iso.pitch, iso.startAngle], ['isometric30', 30, 45]);
  const custom = validateConfig({ camera: { pitch: 20 } }).config.camera;
  assert.deepEqual([custom.preset, custom.pitch, custom.startAngle], ['custom', 20, 0]);
  const both = validateConfig({ camera: { preset: 'side', pitch: 10 } }).config.camera;
  assert.deepEqual([both.preset, both.pitch], ['custom', 10]);

  let config = defaultConfig();
  config = mergeConfig(config, { camera: { preset: 'isometric' } });
  assert.deepEqual([config.camera.pitch, config.camera.startAngle], [35.264, 45]);
  assert.deepEqual(validateConfig(config).errors, []);
  assert.equal(validateConfig(config).config.camera.preset, 'isometric');
  config = mergeConfig(config, { camera: { pitch: 50 } });
  assert.equal(config.camera.preset, 'custom');
  assert.equal(config.camera.startAngle, 45);
  config = mergeConfig(config, { camera: { preset: 'side' } });
  assert.deepEqual([config.camera.preset, config.camera.pitch, config.camera.startAngle], ['side', 0, 0]);

  assert.deepEqual(Object.keys(CAMERA_PRESETS), Object.keys(PITCH_PRESETS));
  for (const id of Object.keys(CAMERA_PRESETS)) {
    const camera = validateConfig(applyCameraPreset(defaultConfig(), id)).config.camera;
    assert.equal(camera.preset, id);
    assert.equal(camera.pitch, PITCH_PRESETS[id].pitch);
    assert.equal(camera.startAngle, PITCH_PRESETS[id].startAngle);
  }
  assert.throws(() => applyCameraPreset(defaultConfig(), 'nope'), /Unknown camera preset/);
});

test('style presets: at least eight, all valid, all different', () => {
  const ids = Object.keys(STYLE_PRESETS);
  assert.ok(ids.length >= 8);
  for (const id of ['clean', 'gameboy', 'pico8', 'soft16', 'bold', 'flat', 'gritty', 'isoprop']) assert.ok(STYLE_PRESETS[id], id);
  const seen = new Map();
  for (const id of ids) {
    const preset = STYLE_PRESETS[id];
    assert.ok(preset.label && preset.description);
    const checked = validateConfig(applyStylePreset(defaultConfig(), id));
    assert.deepEqual(checked.errors, [], id);
    resolveStyle(styleFromConfig(checked.config));
    const look = JSON.stringify([checked.config.light, checked.config.outline, checked.config.color, checked.config.palette, checked.config.shadow]);
    assert.ok(!seen.has(look), `${id} looks the same as ${seen.get(look)}`);
    seen.set(look, id);
  }
  assert.deepEqual(validateConfig(applyStylePreset(defaultConfig(), 'clean')).config, defaultConfig());
  assert.throws(() => applyStylePreset(defaultConfig(), 'nope'), /Unknown style preset "nope"/);
});

test('switching presets leaves nothing of the previous one behind and keeps the job settings', () => {
  let config = mergeConfig(defaultConfig(), { frame: { width: 96 }, animation: { clips: ['Idle'] }, export: { name: 'hero' } });
  config = applyStylePreset(config, 'gameboy');
  assert.equal(config.palette.mode, 'preset');
  assert.equal(config.color.saturation, 0);
  config = applyStylePreset(config, 'clean');
  const fresh = defaultConfig();
  for (const group of ['light', 'outline', 'color', 'palette', 'shadow']) assert.deepEqual(config[group], fresh[group]);
  assert.equal(config.frame.width, 96);
  assert.deepEqual(config.animation.clips, ['Idle']);
  assert.equal(config.export.name, 'hero');
  const iso = applyStylePreset(config, 'isoprop');
  assert.deepEqual([iso.camera.preset, iso.camera.pitch, iso.camera.startAngle, iso.camera.directions], ['isometric30', 30, 45, 4]);
  assert.equal(iso.shadow.shadow, true);
});

test('applyTier: free limits per the tier table', () => {
  const wanted = mergeConfig(defaultConfig(), {
    frame: { width: 128, height: 200 }, camera: { directions: 16 }, animation: { clips: ['Idle', 'Walk'] },
    render: { normalMap: true, depthMap: true }, export: { framesZip: true, asepriteJson: 'array' },
  });
  const { config, limited } = applyTier(wanted, 'free');
  assert.equal(config.frame.width, 96);
  assert.equal(config.frame.height, 96);
  assert.equal(config.camera.directions, 8);
  assert.equal(config.animation.maxClips, 1);
  assert.equal(config.render.normalMap, false);
  assert.equal(config.render.depthMap, false);
  assert.equal(config.export.framesZip, false);
  assert.equal(config.export.asepriteJson, 'none');
  assert.equal(limited.length, 8);
  assert.match(limited[0], /Frame width 128 px is a Pro feature; the free version renders up to 96 px/);
  assert.match(limited.join('\n'), /16 directions is a Pro feature; using 8 directions/);
  assert.match(limited.join('\n'), /one clip at a time/);
  assert.equal(applyTier({ camera: { directions: 32 } }, 'free').config.camera.directions, 8);
  assert.deepEqual(validateConfig(config).errors, []);

  // a config that is already within the limits: only the silent defaults change
  const modest = applyTier({ animation: { clips: ['Idle'] }, export: { asepriteJson: 'none' } }, 'free');
  assert.deepEqual(modest.limited, []);
  assert.equal(modest.config.animation.maxClips, 1);
  assert.equal(modest.config.frame.width, 64);
});

test('applyTier: pro changes nothing, unknown tiers throw', () => {
  const wanted = validateConfig({
    frame: { width: 512, height: 512 }, camera: { directions: 32 }, render: { normalMap: true, depthMap: true },
    export: { framesZip: true },
  }).config;
  const { config, limited } = applyTier(wanted, 'pro');
  assert.deepEqual(config, wanted);
  assert.deepEqual(limited, []);
  assert.throws(() => applyTier(wanted, 'gold'), /Unknown tier "gold"/);
  assert.equal(TIERS.free.maxFrameSize, 96);
  assert.equal(TIERS.pro.maxFrameSize, 512);
  assert.deepEqual(TIERS.free.directions, [1, 4, 8]);
  assert.deepEqual(TIERS.pro.directions, [1, 4, 8, 16, 32]);
  assert.equal(TIERS.free.batch, false);
  assert.equal(TIERS.pro.mcp, true);
  // the schema carries the same limits
  assert.deepEqual(getOption('frame.width').tiers.free, { max: TIERS.free.maxFrameSize });
  assert.deepEqual(getOption('camera.directions').tiers.free, { values: TIERS.free.directions });
  assert.equal(getOption('frame.width').max, TIERS.pro.maxFrameSize);
});

test('describeSchema is plain JSON that covers every option', () => {
  const schema = describeSchema();
  assert.deepEqual(JSON.parse(JSON.stringify(schema)), schema);
  assert.equal(schema.version, 1);
  assert.deepEqual(schema.groups.map((g) => g.id), GROUPS.map((g) => g.id));
  let count = 0;
  const defaults = { version: 1 };
  for (const group of schema.groups) {
    defaults[group.id] = {};
    for (const option of group.options) {
      count++;
      defaults[group.id][option.key] = option.default;
    }
  }
  assert.equal(count, SCHEMA.length);
  assert.deepEqual(defaults, defaultConfig());
  assert.deepEqual(schema.stylePresets.map((p) => p.id), Object.keys(STYLE_PRESETS));
  assert.deepEqual(schema.cameraPresets.map((p) => p.id), Object.keys(CAMERA_PRESETS));
  assert.ok(schema.palettes.length >= 10 && schema.palettes.every((p) => p.count === p.colors.length));
  assert.deepEqual(schema.tiers, JSON.parse(JSON.stringify(TIERS)));
  // changing the description does not change the schema
  schema.groups[0].options[0].default = 1;
  assert.equal(describeSchema().groups[0].options[0].default, 64);
});

test('configJsonSchema mirrors the option table', () => {
  const schema = configJsonSchema();
  assert.deepEqual(JSON.parse(JSON.stringify(schema)), schema);
  assert.equal(schema.additionalProperties, false);
  assert.deepEqual(Object.keys(schema.properties), Object.keys(defaultConfig()));
  for (const o of SCHEMA) {
    const p = schema.properties[o.group].properties[o.key];
    assert.ok(p && p.description.length > 0, o.path);
    assert.deepEqual(p.default, o.default);
  }
  assert.deepEqual(schema.properties.light.properties.bands, { description: schema.properties.light.properties.bands.description, default: 3, type: 'integer', minimum: 0, maximum: 8 });
  assert.deepEqual(schema.properties.camera.properties.directions.enum, [1, 4, 8, 16, 32]);
  assert.equal(schema.properties.outline.properties.outlineColor.pattern, '^(#[0-9a-fA-F]{6}|auto)$');
});

test('src/core stays pure: no Node, DOM, three.js, randomness or clocks', () => {
  const dirs = [join(ROOT, 'src/core'), join(ROOT, 'src/core/codecs')];
  let files = 0;
  for (const dir of dirs) {
    for (const name of readdirSync(dir)) {
      if (!name.endsWith('.js')) continue;
      files++;
      const code = readFileSync(join(dir, name), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
      for (const line of code.split('\n')) {
        const from = /\bfrom\s+['"]([^'"]+)['"]/.exec(line) || /\bimport\s*\(\s*['"]([^'"]+)['"]/.exec(line);
        if (from) assert.ok(from[1].startsWith('.') || from[1] === 'fflate', `${name} imports ${from[1]}`);
      }
      assert.doesNotMatch(code, /Math\.random|\bDate\b|performance\.now|\bdocument\.|\bwindow\.|\bprocess\.|require\(/, name);
    }
  }
  assert.ok(files >= 13);
});
