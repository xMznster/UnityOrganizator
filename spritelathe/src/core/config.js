// Config: the single source of truth for every option of a Spritelathe job.
//
// A config is one JSON object:
//
//   { version: 1, frame: {...}, camera: {...}, animation: {...}, light: {...}, outline: {...},
//     color: {...}, palette: {...}, shadow: {...}, render: {...}, sheet: {...}, export: {...} }
//
// The renderer's style options (STYLE_DEFAULTS in render.js) keep their names: the flat
// style key `bands` lives at `light.bands`, `outline` at `outline.outline`, and so on.
// Everything else (frame size, camera, animation, palette, sheet, export) is defined here.
//
// The app builds its controls, the CLI its flags and help, and the MCP server its JSON
// schema from describeSchema() / configJsonSchema(). Pure module: no DOM, no Node.

import { DIRECTION_COUNTS, PITCH_PRESETS } from './camera.js';
import { PALETTES, getPalette } from './palettes-data.js';
import { STYLE_DEFAULTS } from './render.js';

export const CONFIG_VERSION = 1;

/** Config groups in display order. */
export const GROUPS = [
  { id: 'frame', label: 'Frame', doc: 'Size of one sprite frame and how the model fits in it.' },
  { id: 'camera', label: 'Camera', doc: 'View angle and the directions to render.' },
  { id: 'animation', label: 'Animation', doc: 'Which clips to render and how many frames.' },
  { id: 'light', label: 'Light and shading', doc: 'Light direction, cel bands and shading colours.' },
  { id: 'outline', label: 'Outline', doc: 'Outer outline and inner lines.' },
  { id: 'color', label: 'Colour', doc: 'Colour adjustments before palette reduction.' },
  { id: 'palette', label: 'Palette', doc: 'Palette reduction and dithering, applied to all frames together.' },
  { id: 'shadow', label: 'Ground shadow', doc: 'Flat ellipse under the model.' },
  { id: 'render', label: 'Rendering', doc: 'Sampling quality and extra maps.' },
  { id: 'sheet', label: 'Sheet layout', doc: 'How frames are arranged in the sprite sheet.' },
  { id: 'export', label: 'Export', doc: 'Which files a job writes.' },
];

const GROUP_IDS = GROUPS.map((g) => g.id);

// Labels for enum values, by option path. Values without an entry are labelled by their text.
const ENUM_LABELS = {
  'render.downsample': { dominant: 'Dominant colour (crisp)', average: 'Average (soft)', center: 'Centre sample (sharp)' },
  'light.lightSpace': { camera: 'Camera (same screen side in every direction)', world: 'Model (fixed to the model)' },
  'outline.outline': { outside: 'Outside (sprite grows by 1 px)', inside: 'Inside (on the sprite edge)', none: 'None' },
  'outline.outlineNeighbors': { 4: 'Thin (diagonal steps)', 8: 'Heavy (corners filled)' },
  'camera.directions': { 1: '1 direction', 4: '4 directions', 8: '8 directions', 16: '16 directions', 32: '32 directions' },
  'animation.loop': {
    auto: 'Auto (loop when the clip ends where it starts)', always: 'Always loop', never: 'Never loop (keep the last pose)',
  },
  'palette.mode': {
    auto: 'Auto (best colours for this model)', preset: 'Preset palette', custom: 'Custom colour list', none: 'Off (truecolour)',
  },
  'palette.dither': { none: 'None', bayer2: 'Bayer 2x2 (coarse)', bayer4: 'Bayer 4x4', bayer8: 'Bayer 8x8 (fine)' },
  'sheet.layout': {
    auto: 'Auto (rows per direction; a strip for static models)', 'directions-rows': 'One row per direction',
    grid: 'Square grid', strip: 'Single row',
  },
  'export.asepriteJson': { none: 'Off', hash: 'Hash (Phaser, PixiJS)', array: 'Array' },
  'export.paletteFile': { none: 'Off', hex: 'Lospec .hex', gpl: 'GIMP .gpl', pal: 'JASC .pal' },
};

const cameraPresetValues = Object.keys(PITCH_PRESETS).concat('custom');
ENUM_LABELS['camera.preset'] = { custom: 'Custom angle' };
for (const id of Object.keys(PITCH_PRESETS)) ENUM_LABELS['camera.preset'][id] = PITCH_PRESETS[id].label;
ENUM_LABELS['palette.preset'] = {};
for (const p of PALETTES) ENUM_LABELS['palette.preset'][p.id] = `${p.name} (${p.colors.length})`;

// Options that are not renderer style. `tiers` lists the restriction per tier:
//   { max: n }       numbers above n are lowered to n
//   { values: [..] } only these enum values (the nearest lower one is used)
//   { fixed: v }     the option is forced to v
const OWN_OPTIONS = {
  frame: {
    width: {
      type: 'int', default: 64, min: 8, max: 512, step: 1, label: 'Frame width',
      doc: 'Width of one frame in pixels.', tiers: { free: { max: 96 } },
    },
    height: {
      type: 'int', default: 64, min: 8, max: 512, step: 1, label: 'Frame height',
      doc: 'Height of one frame in pixels.', tiers: { free: { max: 96 } },
    },
    padding: {
      type: 'int', default: 2, min: 0, max: 64, step: 1, label: 'Padding',
      doc: 'Empty pixels kept around the model on every side. An outside outline always gets at least 1.',
    },
    zoom: {
      type: 'number', default: 1, min: 0.25, max: 4, step: 0.05, label: 'Zoom',
      doc: 'Above 1 enlarges the model in the frame (it may be cut off), below 1 shrinks it.',
    },
  },
  camera: {
    preset: {
      type: 'enum', default: 'topdown30', values: cameraPresetValues, label: 'View',
      doc: "Camera angle preset. Choosing one sets pitch and start angle; changing those by hand switches this to 'custom'.",
    },
    pitch: {
      type: 'number', default: 30, min: 0, max: 90, step: 1, label: 'Pitch',
      doc: 'Camera tilt in degrees. 0 = side view, 90 = straight down.',
    },
    startAngle: {
      type: 'number', default: 0, min: 0, max: 359.99, step: 1, label: 'Start angle',
      doc: 'Yaw of the first direction in degrees. 0 = the model faces the viewer; isometric views use 45.',
    },
    directions: {
      type: 'enum', default: 8, values: DIRECTION_COUNTS.slice(), label: 'Directions',
      doc: 'Number of evenly spaced view directions. Each one becomes a row of the sheet.',
      tiers: { free: { values: [1, 4, 8] } },
    },
    clockwise: {
      type: 'boolean', default: true, label: 'Clockwise order',
      doc: 'On: directions run S, SW, W, NW, N, NE, E, SE (the facing turns clockwise on screen). Off: S, SE, E, ...',
    },
  },
  animation: {
    clips: {
      type: 'stringList', default: [], label: 'Clips',
      doc: 'Names of the animation clips to render, in sheet order. Empty = every clip of the model. Models without animation are rendered as a turntable.',
    },
    maxClips: {
      type: 'int', default: 0, min: 0, max: 256, step: 1, label: 'Clip limit',
      doc: 'Render at most this many of the selected clips. 0 = no limit.', tiers: { free: { fixed: 1 } },
    },
    static: {
      type: 'boolean', default: false, label: 'Ignore animation',
      doc: 'Render the rest pose as a turntable even when the model has animation clips.',
    },
    fps: {
      type: 'number', default: 8, min: 1, max: 60, step: 1, label: 'Frames per second',
      doc: 'Sampling rate of the animation, and the playback speed written to the metadata.',
    },
    frameCount: {
      type: 'int', default: 0, min: 0, max: 256, step: 1, label: 'Frames per clip',
      doc: 'Fixed number of frames for every clip, spread evenly over its length. 0 = derive from frames per second.',
    },
    maxFrames: {
      type: 'int', default: 64, min: 1, max: 256, step: 1, label: 'Frame limit per clip',
      doc: 'Long clips are sampled more coarsely so they never exceed this many frames.',
    },
    loop: {
      type: 'enum', default: 'auto', values: ['auto', 'always', 'never'], label: 'Looping',
      doc: 'Looping clips do not repeat their first pose at the end; non-looping clips include their final pose.',
    },
    lockRoot: {
      type: 'boolean', default: true, label: 'Walk in place',
      doc: 'Remove the forward travel of walk and run cycles so the sprite stays in its cell.',
    },
  },
  palette: {
    mode: {
      type: 'enum', default: 'auto', values: ['auto', 'preset', 'custom', 'none'], label: 'Palette',
      doc: "'auto' picks the best colours for all frames together, 'preset' uses a named palette, 'custom' your own colour list, 'none' keeps truecolour.",
    },
    colors: {
      type: 'int', default: 24, min: 2, max: 256, step: 1, label: 'Colours',
      doc: "Maximum number of colours in 'auto' mode. Fixed outline colours count towards it.",
    },
    preset: {
      type: 'enum', default: 'endesga-32', values: PALETTES.map((p) => p.id), label: 'Preset palette',
      doc: "Palette used in 'preset' mode.",
    },
    custom: {
      type: 'colorList', default: [], label: 'Custom colours',
      doc: "Colours used in 'custom' mode, as #rrggbb values (1 to 256).",
    },
    dither: {
      type: 'enum', default: 'none', values: ['none', 'bayer2', 'bayer4', 'bayer8'], label: 'Dithering',
      doc: 'Ordered dithering between palette colours. The pattern is fixed to the pixel grid, so it does not crawl during animation. Outlines are never dithered.',
    },
    ditherStrength: {
      type: 'number', default: 0.5, min: 0, max: 1, step: 0.05, label: 'Dither strength',
      doc: 'Width of the dithered band between two colours. 1 = dither everywhere, 0 = off.',
    },
  },
  sheet: {
    layout: {
      type: 'enum', default: 'auto', values: ['auto', 'directions-rows', 'grid', 'strip'], label: 'Layout',
      doc: "'directions-rows' = one row per direction, one column per frame. 'grid' = near-square block. 'strip' = one row. 'auto' = rows for animations, strip for static models.",
    },
    perClip: {
      type: 'boolean', default: false, label: 'One sheet per clip',
      doc: 'Write every clip to its own sheet instead of placing all clips side by side.',
    },
    padding: {
      type: 'int', default: 0, min: 0, max: 32, step: 1, label: 'Cell spacing',
      doc: 'Empty pixels between cells.',
    },
    margin: {
      type: 'int', default: 0, min: 0, max: 32, step: 1, label: 'Sheet margin',
      doc: 'Empty pixels around the whole sheet.',
    },
    powerOfTwo: {
      type: 'boolean', default: false, label: 'Power-of-two size',
      doc: 'Grow the sheet to the next power of two on each side (cells stay where they are).',
    },
    columns: {
      type: 'int', default: 0, min: 0, max: 512, step: 1, label: 'Grid columns',
      doc: "Number of columns in 'grid' layout. 0 = as square as possible.",
    },
    trim: {
      type: 'boolean', default: false, label: 'Trim empty border',
      doc: 'Crop all frames by the same amount to the smallest cell that holds every frame. Cells stay uniform; the offset is written to the metadata.',
    },
  },
  export: {
    name: {
      type: 'string', default: 'sprite', maxLength: 64, label: 'Base name',
      doc: 'Base name of the written files. Letters, digits, - and _ are kept; anything else becomes _.',
    },
    indexedPng: {
      type: 'boolean', default: true, label: 'Indexed PNG',
      doc: 'Write palette-indexed PNG files when the sheet has 256 colours or fewer (smaller, same pixels).',
    },
    nativeJson: {
      type: 'boolean', default: true, label: 'Spritelathe JSON',
      doc: 'Write <name>.json: frames, clips, directions, pivot, palette and the config used.',
    },
    asepriteJson: {
      type: 'enum', default: 'hash', values: ['none', 'hash', 'array'], label: 'Aseprite-style JSON',
      doc: 'Write <sheet>.aseprite.json in the format of Aseprite\'s JSON export, read by Phaser, PixiJS and others.',
      tiers: { free: { fixed: 'none' } },
    },
    gif: {
      type: 'boolean', default: true, label: 'GIF preview',
      doc: 'Write an animated GIF that plays every clip with all directions side by side.',
    },
    gifScale: {
      type: 'int', default: 2, min: 1, max: 8, step: 1, label: 'GIF scale',
      doc: 'Integer upscale of the GIF preview.',
    },
    gifBackground: {
      type: 'color', keywords: ['transparent'], default: 'transparent', label: 'GIF background',
      doc: "'transparent' or a colour such as #5b6777. GIF has no partial transparency: on a transparent background a see-through ground shadow is drawn as a 2x2 stipple.",
    },
    framesZip: {
      type: 'boolean', default: false, label: 'Frames as ZIP',
      doc: 'Write every frame as its own PNG in <name>_frames.zip.', tiers: { free: { fixed: false } },
    },
    paletteFile: {
      type: 'enum', default: 'none', values: ['none', 'hex', 'gpl', 'pal'], label: 'Palette file',
      doc: 'Also write the palette that was used, for your pixel editor.',
    },
  },
};

const STYLE_TIERS = {
  normalMap: { free: { fixed: false } },
  depthMap: { free: { fixed: false } },
};

function freezeDeep(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value);
    for (const key of Object.keys(value)) freezeDeep(value[key]);
  }
  return value;
}

function buildSchema() {
  const list = [];
  for (const group of GROUP_IDS) {
    const own = OWN_OPTIONS[group] || {};
    const entries = [];
    for (const key of Object.keys(own)) entries.push([key, own[key], false]);
    for (const key of Object.keys(STYLE_DEFAULTS)) {
      if (STYLE_DEFAULTS[key].group === group) entries.push([key, STYLE_DEFAULTS[key], true]);
    }
    for (const [key, spec, style] of entries) {
      const path = `${group}.${key}`;
      const option = { path, group, key, type: spec.type, default: spec.default, label: spec.label, help: spec.doc, style };
      if (spec.type === 'int' || spec.type === 'number') {
        option.min = spec.min;
        option.max = spec.max;
        option.step = spec.step;
      } else if (spec.type === 'enum') {
        const labels = ENUM_LABELS[path] || {};
        option.values = spec.values.map((value) => ({ value, label: labels[value] || String(value) }));
      } else if (spec.type === 'color') {
        option.keywords = spec.keywords ? spec.keywords.slice() : spec.auto ? ['auto'] : [];
      } else if (spec.type === 'string') {
        option.maxLength = spec.maxLength;
      }
      const tiers = style ? STYLE_TIERS[key] : spec.tiers;
      option.tiers = tiers ? JSON.parse(JSON.stringify(tiers)) : {};
      list.push(option);
    }
  }
  return freezeDeep(list);
}

/**
 * Every option, in display order. Each entry:
 *   { path: 'light.bands', group, key, type, default, label, help, style: boolean, tiers: { free?: restriction } }
 *   type 'int' | 'number': min, max, step
 *   type 'enum':           values: [{ value, label }]
 *   type 'color':          '#rrggbb'; keywords: other accepted strings ('auto', 'transparent')
 *   type 'string':         maxLength
 *   type 'stringList' | 'colorList': arrays of strings / '#rrggbb' strings
 *   type 'boolean'
 * `style` is true for options that are passed to the renderer (STYLE_DEFAULTS).
 */
export const SCHEMA = buildSchema();

const OPTION_BY_PATH = new Map(SCHEMA.map((o) => [o.path, o]));
const OPTIONS_BY_GROUP = {};
for (const id of GROUP_IDS) OPTIONS_BY_GROUP[id] = SCHEMA.filter((o) => o.group === id);

/** Schema entry for 'group.key', or null. */
export function getOption(path) {
  return OPTION_BY_PATH.get(path) || null;
}

function cloneValue(value) {
  return Array.isArray(value) ? value.slice() : value;
}

/** A complete config with every option at its default. */
export function defaultConfig() {
  const config = { version: CONFIG_VERSION };
  for (const id of GROUP_IDS) {
    config[id] = {};
    for (const o of OPTIONS_BY_GROUP[id]) config[id][o.key] = cloneValue(o.default);
  }
  return config;
}

function isPlainObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

const HEX6 = /^#[0-9a-fA-F]{6}$/;
const HEX3 = /^#[0-9a-fA-F]{3}$/;

function normalizeColor(value) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (HEX6.test(text)) return text.toLowerCase();
  if (HEX3.test(text)) return ('#' + text[1] + text[1] + text[2] + text[2] + text[3] + text[3]).toLowerCase();
  if (/^[0-9a-fA-F]{6}$/.test(text)) return '#' + text.toLowerCase();
  return null;
}

function show(value) {
  const text = typeof value === 'string' ? `"${value}"` : JSON.stringify(value);
  return text === undefined ? String(value) : text.length > 60 ? text.slice(0, 57) + '...' : text;
}

// Check one value. Returns the accepted value, or undefined when it has to fall back to
// the default; `report(kind, message)` collects what was wrong or adjusted.
function checkValue(option, value, report) {
  const path = option.path;
  switch (option.type) {
    case 'int':
    case 'number': {
      if (typeof value !== 'number' || value !== value || value === Infinity || value === -Infinity) {
        report('type', `${path} must be a number (got ${show(value)})`);
        return undefined;
      }
      let v = value;
      if (option.type === 'int' && v !== Math.round(v)) {
        v = Math.round(v);
        report('clamped', `${path} must be a whole number: ${value} was rounded to ${v}`);
      }
      if (v < option.min) {
        report('clamped', `${path} was raised from ${v} to its minimum ${option.min}`);
        v = option.min;
      } else if (v > option.max) {
        report('clamped', `${path} was lowered from ${v} to its maximum ${option.max}`);
        v = option.max;
      }
      return v;
    }
    case 'boolean':
      if (typeof value !== 'boolean') {
        report('type', `${path} must be true or false (got ${show(value)})`);
        return undefined;
      }
      return value;
    case 'enum': {
      for (const entry of option.values) if (entry.value === value) return value;
      // "8" for 8 and the like: accept the text form of a numeric value
      for (const entry of option.values) if (typeof value === 'string' && String(entry.value) === value) return entry.value;
      report('enum', `${path} must be one of ${option.values.map((e) => e.value).join(', ')} (got ${show(value)})`);
      return undefined;
    }
    case 'color': {
      if (typeof value === 'string' && option.keywords.indexOf(value.trim().toLowerCase()) >= 0) return value.trim().toLowerCase();
      const color = normalizeColor(value);
      if (color === null) {
        const extra = option.keywords.length ? ` or ${option.keywords.map((k) => `"${k}"`).join(' / ')}` : '';
        report('type', `${path} must be a colour like "#1a1c2c"${extra} (got ${show(value)})`);
        return undefined;
      }
      return color;
    }
    case 'string': {
      if (typeof value !== 'string') {
        report('type', `${path} must be text (got ${show(value)})`);
        return undefined;
      }
      if (value.length > option.maxLength) {
        report('clamped', `${path} was shortened to ${option.maxLength} characters`);
        return value.slice(0, option.maxLength);
      }
      return value;
    }
    case 'stringList': {
      if (typeof value === 'string') return [value];
      if (!Array.isArray(value) || value.some((v) => typeof v !== 'string')) {
        report('type', `${path} must be a list of names (got ${show(value)})`);
        return undefined;
      }
      return value.slice();
    }
    case 'colorList': {
      if (!Array.isArray(value)) {
        report('type', `${path} must be a list of colours like "#1a1c2c" (got ${show(value)})`);
        return undefined;
      }
      const out = [];
      for (const item of value) {
        const color = normalizeColor(item);
        if (color === null) {
          report('type', `${path} holds ${show(item)}, which is not a colour like "#1a1c2c"`);
          return undefined;
        }
        if (out.indexOf(color) < 0) out.push(color);
      }
      if (out.length > 256) {
        report('clamped', `${path} has ${out.length} colours; only the first 256 are used`);
        out.length = 256;
      }
      return out;
    }
    default:
      throw new Error(`config.js: unknown option type "${option.type}"`);
  }
}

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

// "; did you mean light.bands?" for a key that exists elsewhere or is nearly right.
function suggest(key, group) {
  const lower = String(key).toLowerCase();
  let hits = SCHEMA.filter((o) => o.key.toLowerCase() === lower);
  if (hits.length === 0) {
    const pool = group ? SCHEMA.filter((o) => o.group === group) : SCHEMA;
    const limit = lower.length <= 4 ? 1 : 2;
    hits = pool.filter((o) => editDistance(o.key.toLowerCase(), lower) <= limit);
    if (hits.length > 3) hits = [];
  }
  return hits.length ? `; did you mean ${hits.map((o) => o.path).join(' or ')}?` : '';
}

// Keep camera.preset, camera.pitch and camera.startAngle telling the same story.
// `given` = the camera keys the caller actually supplied.
function settleCamera(camera, given) {
  const preset = PITCH_PRESETS[camera.preset];
  if (!preset) return;
  const wantPitch = preset.pitch;
  const wantStart = preset.startAngle;
  if (given.preset && !given.pitch) camera.pitch = wantPitch;
  if (given.preset && !given.startAngle) camera.startAngle = wantStart;
  if (camera.pitch !== wantPitch || camera.startAngle !== wantStart) camera.preset = 'custom';
}

/**
 * Complete and check a (partial) config.
 *
 * Missing groups and options get their defaults. Unknown groups or keys, wrong types and
 * invalid enum values are reported and the default is used instead; numbers outside
 * their range are clamped and reported. The returned config is always complete and
 * safe to render.
 *
 * Camera: a `camera.preset` given without pitch / startAngle sets both from the preset;
 * pitch or startAngle that disagree with the preset turn it into 'custom'.
 *
 * @param {object} [partial]
 * @returns {{ config: object, errors: string[], issues: Array<{ path: string, kind: 'unknown'|'type'|'enum'|'clamped'|'version'|'invalid', message: string }> }}
 *   errors = issues.map(i => i.message). Kinds 'clamped' are adjustments; the others
 *   mean something in the input was not understood.
 */
export function validateConfig(partial) {
  const issues = [];
  const add = (path, kind, message) => issues.push({ path, kind, message });
  const config = defaultConfig();
  const input = partial === undefined || partial === null ? {} : partial;
  if (!isPlainObject(input)) {
    add('', 'type', `The config must be an object (got ${show(input)})`);
    return { config, errors: issues.map((i) => i.message), issues };
  }
  const givenCamera = {};
  for (const name of Object.keys(input)) {
    if (name === 'version') {
      if (input.version !== CONFIG_VERSION) {
        add('version', 'version', `Unsupported config version ${show(input.version)}; this build reads version ${CONFIG_VERSION}`);
      }
      continue;
    }
    if (GROUP_IDS.indexOf(name) < 0) {
      add(name, 'unknown', `Unknown config group "${name}"${suggest(name)} (groups: ${GROUP_IDS.join(', ')})`);
      continue;
    }
    const group = input[name];
    if (group === undefined || group === null) continue;
    if (!isPlainObject(group)) {
      add(name, 'type', `${name} must be an object of options (got ${show(group)})`);
      continue;
    }
    for (const key of Object.keys(group)) {
      const option = OPTION_BY_PATH.get(`${name}.${key}`);
      if (!option) {
        add(`${name}.${key}`, 'unknown', `Unknown option "${key}" in ${name}${suggest(key, name)}`);
        continue;
      }
      const value = group[key];
      if (value === undefined || value === null) continue;
      const accepted = checkValue(option, value, (kind, message) => add(option.path, kind, message));
      if (accepted !== undefined) {
        config[name][key] = accepted;
        if (name === 'camera') givenCamera[key] = true;
      }
    }
  }
  settleCamera(config.camera, givenCamera);
  if (config.palette.mode === 'custom' && config.palette.custom.length === 0) {
    add('palette.custom', 'invalid', "palette.mode is 'custom' but palette.custom is empty; using 'auto' instead");
    config.palette.mode = 'auto';
  }
  return { config, errors: issues.map((i) => i.message), issues };
}

/**
 * Lay `patch` over `base` and return a new object (neither input is changed). Groups
 * are merged key by key; lists are replaced as a whole. Nothing is validated here: pass
 * the result to validateConfig. A patch that sets camera.preset without pitch /
 * startAngle takes both from the preset; a patch that sets pitch or startAngle without
 * a preset switches the preset to 'custom'.
 * @param {object} base
 * @param {object} patch
 * @returns {object}
 */
export function mergeConfig(base, patch) {
  const out = {};
  const a = isPlainObject(base) ? base : {};
  const b = isPlainObject(patch) ? patch : {};
  for (const key of Object.keys(a)) out[key] = isPlainObject(a[key]) ? { ...a[key] } : cloneValue(a[key]);
  for (const key of Object.keys(b)) {
    const value = b[key];
    if (value === undefined) continue;
    if (isPlainObject(value)) {
      const target = isPlainObject(out[key]) ? out[key] : {};
      for (const k of Object.keys(value)) if (value[k] !== undefined) target[k] = cloneValue(value[k]);
      out[key] = target;
    } else {
      out[key] = cloneValue(value);
    }
  }
  if (isPlainObject(b.camera) && isPlainObject(out.camera)) {
    const p = b.camera;
    const preset = typeof p.preset === 'string' ? PITCH_PRESETS[p.preset] : null;
    if (preset) {
      if (p.pitch === undefined) out.camera.pitch = preset.pitch;
      if (p.startAngle === undefined) out.camera.startAngle = preset.startAngle;
    } else if (p.preset === undefined && (p.pitch !== undefined || p.startAngle !== undefined)) {
      out.camera.preset = 'custom';
    }
  }
  return out;
}

/** The flat renderer style ({ bands, outline, ... }) of a config; missing options are left out. */
export function styleFromConfig(config) {
  const style = {};
  for (const o of SCHEMA) {
    if (!o.style) continue;
    const group = config && config[o.group];
    if (group && group[o.key] !== undefined && group[o.key] !== null) style[o.key] = group[o.key];
  }
  return style;
}

/** The opposite: a flat style as a grouped partial config ({ light: { bands: 3 }, ... }). Unknown keys throw. */
export function configFromStyle(style) {
  const out = {};
  for (const key of Object.keys(style || {})) {
    const spec = STYLE_DEFAULTS[key];
    if (!spec) throw new Error(`Unknown style option "${key}"`);
    if (!out[spec.group]) out[spec.group] = {};
    out[spec.group][key] = style[key];
  }
  return out;
}

/** New config with one option changed: setOption(config, 'light.bands', 4). Unknown paths throw. */
export function setOption(config, path, value) {
  const option = OPTION_BY_PATH.get(path);
  if (!option) throw new Error(`Unknown option "${path}"${suggest(String(path).split('.').pop())}`);
  return mergeConfig(config, { [option.group]: { [option.key]: value } });
}

// ---------------------------------------------------------------------------
// Presets
// ---------------------------------------------------------------------------

// Groups a style preset owns: applyStylePreset resets them before applying the preset,
// so switching presets never leaves settings of the previous one behind.
const STYLE_PRESET_GROUPS = ['light', 'outline', 'color', 'palette', 'shadow'];
const STYLE_PRESET_RENDER_KEYS = ['downsample', 'coverage', 'cleanup'];

/**
 * Named looks. Each is { label, description, config } where config is a partial config
 * touching the light, outline, color, palette, shadow (and sometimes render / camera)
 * groups. Apply one with applyStylePreset(config, id).
 */
export const STYLE_PRESETS = freezeDeep({
  clean: {
    label: 'Clean 3-band',
    description: 'Three cel bands, thin dark outline, 24 automatic colours. The all-round default.',
    config: {},
  },
  soft16: {
    label: 'Soft 16-bit',
    description: 'Four bands with a gentle rim light and a 32-colour palette, like a 16-bit console RPG.',
    config: {
      light: { bands: 4, shadowDarkness: 0.5, hueShift: 0.5, rim: 0.25, ambient: 0.3 },
      outline: { outlineDarken: 0.6, innerDarken: 0.35 },
      color: { saturation: 1.1 },
      palette: { mode: 'auto', colors: 32 },
    },
  },
  bold: {
    label: 'Bold outline',
    description: 'Heavy near-black outline with filled corners and strong two-band shading. Reads well on busy backgrounds.',
    config: {
      light: { bands: 2, shadowDarkness: 0.5, hueShift: 0.5 },
      outline: { outlineNeighbors: 8, outlineColor: '#1a1c2c', innerColor: '#1a1c2c', innerDepth: 0.05 },
      color: { saturation: 1.2, contrast: 1.1 },
      palette: { mode: 'auto', colors: 16 },
    },
  },
  flat: {
    label: 'Flat, no outline',
    description: 'Two soft bands, no lines at all. For minimalist and mobile styles.',
    config: {
      light: { bands: 2, shadowDarkness: 0.4, hueShift: 0.4, ambient: 0.3 },
      outline: { outline: 'none', innerLines: false },
      color: { saturation: 1.1 },
      palette: { mode: 'auto', colors: 16 },
    },
  },
  gameboy: {
    label: 'Game Boy',
    description: 'Four shades of green with a fine dither and the darkest shade as outline.',
    config: {
      light: { bands: 3, shadowDarkness: 0.75, hueShift: 0, ambient: 0.2 },
      outline: { outlineColor: '#081820', innerColor: '#081820' },
      color: { saturation: 0, contrast: 1.25, brightness: 0.05 },
      palette: { mode: 'preset', preset: 'nintendo-gameboy-bgb', dither: 'bayer2', ditherStrength: 0.35 },
    },
  },
  pico8: {
    label: 'PICO-8',
    description: 'The 16 PICO-8 colours with punchy saturation and a black outline.',
    config: {
      light: { bands: 2, shadowDarkness: 0.5, hueShift: 0.2 },
      outline: { outlineColor: '#000000', innerColor: '#000000', innerDepth: 0.08 },
      color: { saturation: 1.1, contrast: 1.15 },
      palette: { mode: 'preset', preset: 'pico-8' },
    },
  },
  gritty: {
    label: 'Gritty dither',
    description: 'Dark and desaturated: smooth shading squeezed into 12 colours with a 4x4 dither between them.',
    config: {
      light: { bands: 0, shadowDarkness: 0.75, hueShift: 0.5, ambient: 0.15, lightIntensity: 1.1 },
      outline: { outlineColor: '#140c1c', innerColor: '#140c1c' },
      color: { saturation: 0.8, contrast: 1.15 },
      palette: { mode: 'auto', colors: 12, dither: 'bayer4', ditherStrength: 0.8 },
    },
  },
  isoprop: {
    label: 'Isometric prop',
    description: 'Isometric 2:1 view from four corners with a ground shadow, light fixed to the scene.',
    config: {
      camera: { preset: 'isometric30', directions: 4 },
      light: { bands: 3, lightSpace: 'camera', lightAzimuth: -50, lightElevation: 45, shadowDarkness: 0.5 },
      outline: { innerNormal: 50 },
      shadow: { shadow: true, shadowOpacity: 0.3 },
      palette: { mode: 'auto', colors: 24 },
    },
  },
  retro8: {
    label: 'Retro 8-bit',
    description: 'One flat tone per material plus a single shadow band on the Sweetie 16 palette.',
    config: {
      light: { bands: 2, shadowDarkness: 0.45, hueShift: 0.2 },
      outline: { outlineColor: '#1a1c2c', innerColor: '#1a1c2c' },
      color: { saturation: 1.2 },
      palette: { mode: 'preset', preset: 'sweetie-16' },
    },
  },
  mono: {
    label: '1-bit ink',
    description: 'Black and white: lit surfaces white, shadows black, a 2x2 dither in between.',
    config: {
      light: { bands: 3, shadowDarkness: 0.85, hueShift: 0, ambient: 0.2, lightIntensity: 1.3 },
      outline: { outlineColor: '#000000', innerColor: '#000000' },
      color: { saturation: 0, contrast: 1.6, brightness: 0.25 },
      palette: { mode: 'preset', preset: '1bit-black-and-white', dither: 'bayer2', ditherStrength: 0.5 },
    },
  },
});

/**
 * Camera presets as partial configs: { label, config: { camera: { preset, pitch, startAngle } } }.
 * Same ids as PITCH_PRESETS in camera.js.
 */
export const CAMERA_PRESETS = freezeDeep(Object.fromEntries(Object.keys(PITCH_PRESETS).map((id) => [id, {
  label: PITCH_PRESETS[id].label,
  config: { camera: { preset: id, pitch: PITCH_PRESETS[id].pitch, startAngle: PITCH_PRESETS[id].startAngle } },
}])));

/**
 * Switch a config to a style preset: the light, outline, color, palette and shadow groups
 * (and the render options a look may change) go back to their defaults, then the
 * preset is laid on top. Frame size, animation, sheet and export settings are kept;
 * the camera only changes when the preset says so (Isometric prop).
 * @returns {object} new config (not validated)
 */
export function applyStylePreset(config, id) {
  const preset = STYLE_PRESETS[id];
  if (!preset) throw new Error(`Unknown style preset "${id}" (presets: ${Object.keys(STYLE_PRESETS).join(', ')})`);
  const defaults = defaultConfig();
  const reset = {};
  for (const group of STYLE_PRESET_GROUPS) reset[group] = defaults[group];
  reset.render = {};
  for (const key of STYLE_PRESET_RENDER_KEYS) reset.render[key] = defaults.render[key];
  return mergeConfig(mergeConfig(config || defaults, reset), preset.config);
}

/** Switch a config to a camera preset. @returns {object} new config (not validated) */
export function applyCameraPreset(config, id) {
  const preset = CAMERA_PRESETS[id];
  if (!preset) throw new Error(`Unknown camera preset "${id}" (presets: ${Object.keys(CAMERA_PRESETS).join(', ')})`);
  return mergeConfig(config || defaultConfig(), preset.config);
}

// ---------------------------------------------------------------------------
// Tiers
// ---------------------------------------------------------------------------

/**
 * Limit tables. Option limits are enforced by applyTier; `batch`, `cli` and `mcp` are
 * product switches for the app and the command-line tools to read.
 */
export const TIERS = freezeDeep({
  free: {
    id: 'free',
    label: 'Free',
    maxFrameSize: 96,
    directions: [1, 4, 8],
    maxClips: 1,
    normalMap: false,
    depthMap: false,
    framesZip: false,
    asepriteJson: false,
    batch: false,
    cli: false,
    mcp: false,
  },
  pro: {
    id: 'pro',
    label: 'Pro',
    maxFrameSize: 512,
    directions: [1, 4, 8, 16, 32],
    maxClips: 0, // 0 = no limit
    normalMap: true,
    depthMap: true,
    framesZip: true,
    asepriteJson: true,
    batch: true,
    cli: true,
    mcp: true,
  },
});

const TIER_MESSAGES = {
  'frame.width': (v, to) => `Frame width ${v} px is a Pro feature; the free version renders up to ${to} px.`,
  'frame.height': (v, to) => `Frame height ${v} px is a Pro feature; the free version renders up to ${to} px.`,
  'camera.directions': (v, to) => `${v} directions is a Pro feature; using ${to} directions.`,
  'animation.maxClips': () => 'The free version exports one clip at a time; only the first selected clip is rendered. Pro exports all clips.',
  'render.normalMap': () => 'Normal maps are a Pro feature; the normal map was switched off.',
  'render.depthMap': () => 'Depth maps are a Pro feature; the depth map was switched off.',
  'export.framesZip': () => 'Frames as ZIP is a Pro feature; it was switched off.',
  'export.asepriteJson': () => 'Aseprite-style JSON is a Pro feature; it was switched off.',
};

/**
 * Apply the limits of a tier ('free' or 'pro') to a config.
 * @param {object} config  partial or complete; it is validated first
 * @param {'free'|'pro'} tier
 * @returns {{ config: object, limited: string[] }}  limited = one readable message per option that had to change
 */
export function applyTier(config, tier) {
  if (!Object.prototype.hasOwnProperty.call(TIERS, tier)) throw new Error(`Unknown tier "${tier}" (tiers: ${Object.keys(TIERS).join(', ')})`);
  const out = validateConfig(config).config;
  const limited = [];
  for (const option of SCHEMA) {
    const rule = option.tiers[tier];
    if (!rule) continue;
    const current = out[option.group][option.key];
    let next = current;
    if (rule.fixed !== undefined) {
      next = rule.fixed;
    } else if (rule.max !== undefined) {
      if (current > rule.max) next = rule.max;
    } else if (rule.values) {
      if (rule.values.indexOf(current) < 0) {
        next = rule.values[0];
        for (const v of rule.values) if (v <= current && v > next) next = v;
      }
    }
    if (next === current) continue;
    out[option.group][option.key] = next;
    // a config that names exactly one clip is already within a one-clip limit: nothing to report
    if (option.path === 'animation.maxClips' && out.animation.clips.length === 1) continue;
    const message = TIER_MESSAGES[option.path];
    limited.push(message ? message(current, next) : `${option.label} is limited in the ${TIERS[tier].label} version; using ${show(next)}.`);
  }
  return { config: out, limited };
}

// ---------------------------------------------------------------------------
// Schema description
// ---------------------------------------------------------------------------

/**
 * Everything a front end needs, as plain JSON (safe to JSON.stringify):
 * {
 *   version: 1,
 *   groups: [{ id, label, doc, options: [SCHEMA entry, ...] }],
 *   stylePresets: [{ id, label, description, config }],
 *   cameraPresets: [{ id, label, config }],
 *   palettes: [{ id, name, author, count, colors: ['#rrggbb'] }],
 *   tiers: { free: {...}, pro: {...} }
 * }
 */
export function describeSchema() {
  const copy = (v) => JSON.parse(JSON.stringify(v));
  return {
    version: CONFIG_VERSION,
    groups: GROUPS.map((g) => ({ id: g.id, label: g.label, doc: g.doc, options: copy(OPTIONS_BY_GROUP[g.id]) })),
    stylePresets: Object.keys(STYLE_PRESETS).map((id) => ({
      id, label: STYLE_PRESETS[id].label, description: STYLE_PRESETS[id].description, config: copy(STYLE_PRESETS[id].config),
    })),
    cameraPresets: Object.keys(CAMERA_PRESETS).map((id) => ({ id, label: CAMERA_PRESETS[id].label, config: copy(CAMERA_PRESETS[id].config) })),
    palettes: PALETTES.map((p) => ({ id: p.id, name: p.name, author: p.author, count: p.colors.length, colors: p.colors.slice() })),
    tiers: copy(TIERS),
  };
}

/**
 * JSON Schema (draft 2020-12 subset) for a partial config, for MCP tool inputs and
 * editors. Every property is optional; additionalProperties is false everywhere.
 */
export function configJsonSchema() {
  const properties = { version: { type: 'integer', const: CONFIG_VERSION, description: 'Config format version.' } };
  for (const g of GROUPS) {
    const props = {};
    for (const o of OPTIONS_BY_GROUP[g.id]) {
      const p = { description: `${o.label}. ${o.help}`, default: cloneValue(o.default) };
      if (o.type === 'int') Object.assign(p, { type: 'integer', minimum: o.min, maximum: o.max });
      else if (o.type === 'number') Object.assign(p, { type: 'number', minimum: o.min, maximum: o.max });
      else if (o.type === 'boolean') p.type = 'boolean';
      else if (o.type === 'enum') p.enum = o.values.map((e) => e.value);
      else if (o.type === 'color') {
        p.type = 'string';
        p.pattern = o.keywords.length ? `^(#[0-9a-fA-F]{6}|${o.keywords.join('|')})$` : '^#[0-9a-fA-F]{6}$';
      } else if (o.type === 'string') Object.assign(p, { type: 'string', maxLength: o.maxLength });
      else if (o.type === 'stringList') Object.assign(p, { type: 'array', items: { type: 'string' } });
      else if (o.type === 'colorList') Object.assign(p, { type: 'array', maxItems: 256, items: { type: 'string', pattern: '^#[0-9a-fA-F]{6}$' } });
      props[o.key] = p;
    }
    properties[g.id] = { type: 'object', description: `${g.label}. ${g.doc}`, additionalProperties: false, properties: props };
  }
  return {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    title: 'Spritelathe config',
    type: 'object',
    additionalProperties: false,
    properties,
  };
}

/** Colours of the palette a config asks for in 'preset' / 'custom' mode, as '#rrggbb' strings; null otherwise. */
export function configPaletteColors(config) {
  const p = config.palette;
  if (p.mode === 'preset') {
    const preset = getPalette(p.preset);
    return preset ? preset.colors.slice() : null;
  }
  if (p.mode === 'custom') return p.custom.slice();
  return null;
}
