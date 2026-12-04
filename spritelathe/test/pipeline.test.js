import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { unzipSync } from 'fflate';
import {
  applyStylePreset, applyTier, decodePng, defaultConfig, getPalette, mergeConfig, planJob, preparePalette, renderJob,
  renderPreviewFrame, validateConfig,
} from '../src/core/index.js';
import { FAST, ROOT, cubeAdapter, hashSheets, sampleAdapter, sha256 } from './helpers.js';

const text = (file) => new TextDecoder().decode(file.data);
const fileNamed = (result, name) => {
  const file = result.files.find((f) => f.name === name);
  assert.ok(file, `no file ${name} in ${result.files.map((f) => f.name).join(', ')}`);
  return file;
};

function colorsOf(frames) {
  const set = new Set();
  for (const f of frames) {
    for (let i = 0; i < f.rgba.length; i += 4) {
      if (f.rgba[i + 3] > 0) set.add('#' + ((1 << 24) | (f.rgba[i] << 16) | (f.rgba[i + 1] << 8) | f.rgba[i + 2]).toString(16).slice(1));
    }
  }
  return set;
}

function cell(sheet, rect) {
  const out = new Uint8ClampedArray(rect.w * rect.h * 4);
  for (let y = 0; y < rect.h; y++) {
    const from = ((rect.y + y) * sheet.width + rect.x) * 4;
    out.set(sheet.rgba.subarray(from, from + rect.w * 4), y * rect.w * 4);
  }
  return out;
}

// ---------------------------------------------------------------------------
// planJob
// ---------------------------------------------------------------------------

test('planJob: frame times from fps; looping clips do not repeat their first pose', async () => {
  const knight = await sampleAdapter('knight.glb');
  const plan = planJob(knight, { animation: { clips: ['Walking_A', 'Death_A'], fps: 8 } });
  const [walk, death] = plan.clips;
  const walkLength = knight.clips.find((c) => c.name === 'Walking_A').duration;
  assert.equal(walk.loop, true);
  assert.equal(walk.frameCount, Math.round(walkLength * 8));
  assert.equal(walk.times[0], 0);
  assert.ok(Math.abs(walk.times[1] - walkLength / walk.frameCount) < 1e-12);
  assert.ok(walk.times[walk.frameCount - 1] < walkLength - 1e-6, 'the last frame of a loop is before the end');
  assert.equal(walk.fps, 8);
  // a clip that ends somewhere else keeps its final pose
  const deathLength = knight.clips.find((c) => c.name === 'Death_A').duration;
  assert.equal(death.loop, false);
  assert.equal(death.frameCount, Math.round(deathLength * 8) + 1);
  assert.equal(death.times[death.frameCount - 1], deathLength);
  assert.equal(plan.frameCount, (walk.frameCount + death.frameCount) * 8);
  assert.equal(plan.static, false);
  assert.deepEqual(plan.directions.map((d) => d.name), ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE']);
  assert.deepEqual(plan.sheets, [{ name: 'sprite', width: (walk.frameCount + death.frameCount) * 64, height: 8 * 64 }]);
});

test('planJob: fixed frame count, loop override, frame limit, clip limit', async () => {
  const knight = await sampleAdapter('knight.glb');
  const length = knight.clips.find((c) => c.name === 'Walking_A').duration;
  const fixed = planJob(knight, { animation: { clips: ['Walking_A'], frameCount: 4 } }).clips[0];
  assert.deepEqual(fixed.times, [0, length / 4, length / 2, (length * 3) / 4]);
  assert.equal(fixed.fps, Math.round((4 / length) * 1000) / 1000);
  const never = planJob(knight, { animation: { clips: ['Walking_A'], frameCount: 5, loop: 'never' } }).clips[0];
  assert.equal(never.loop, false);
  assert.deepEqual(never.times, [0, length / 4, length / 2, (length * 3) / 4, length]);
  const always = planJob(knight, { animation: { clips: ['Death_A'], loop: 'always' } }).clips[0];
  assert.equal(always.loop, true);
  assert.ok(always.times[always.frameCount - 1] < always.duration);

  const capped = planJob(knight, { animation: { clips: ['Walking_A'], fps: 60, maxFrames: 10 } });
  assert.equal(capped.clips[0].frameCount, 10);
  assert.match(capped.warnings.join('\n'), /limited to 10 frames/);

  const all = planJob(knight, {});
  assert.deepEqual(all.clips.map((c) => c.name), knight.clips.map((c) => c.name));
  const one = planJob(knight, { animation: { maxClips: 1, clips: ['idle', 'Walking_A', 'Idle'] } });
  assert.deepEqual(one.clips.map((c) => c.name), ['Idle']);
  assert.match(one.warnings.join('\n'), /Only the first 1 of 2 clips is rendered/);
  assert.throws(() => planJob(knight, { animation: { clips: ['Moonwalk'] } }), /no animation clip "Moonwalk" \(clips: Idle, Walking_A/);
});

test('planJob: invalid configs throw readable errors, clamps only warn', () => {
  const cube = cubeAdapter();
  assert.throws(() => planJob(cube, { light: { band: 2 } }), (error) => {
    assert.equal(error.code, 'INVALID_CONFIG');
    assert.match(error.message, /Unknown option "band" in light; did you mean light\.bands\?/);
    assert.equal(error.errors.length, 1);
    return true;
  });
  const plan = planJob(cube, { frame: { width: 9999 } });
  assert.equal(plan.frameWidth, 512);
  assert.match(plan.warnings[0], /frame\.width was lowered/);
  assert.throws(() => planJob({}, {}), /expected a SceneAdapter/);
});

test('planJob: one framing for everything, with room for the outline and the shadow', async () => {
  const cube = cubeAdapter();
  const plan = planJob(cube, { frame: { width: 40, height: 48, padding: 0 }, camera: { directions: 4 } });
  assert.equal(plan.config.frame.padding, 0);
  assert.equal(cube.calls.bounds, 1);
  assert.equal(plan.framing.center.length, 3);
  assert.ok(plan.framing.worldHeight > 0);
  // an outside outline still gets one pixel on every side
  const result = await renderJob(cube, { frame: { width: 40, height: 48, padding: 0 }, camera: { directions: 4 }, export: { gif: false } }, FAST);
  let touches = false;
  for (const frame of result.frames) {
    for (let y = 0; y < 48; y++) {
      for (let x = 0; x < 40; x++) {
        if (frame.rgba[(y * 40 + x) * 4 + 3] === 0) continue;
        assert.ok(x >= 0 && x < 40 && y >= 0 && y < 48);
        if (x === 0 || y === 0 || x === 39 || y === 47) touches = true;
      }
    }
  }
  assert.ok(touches, 'with padding 0 the outline reaches the frame edge');
  const withShadow = planJob(cube, { frame: { width: 40, height: 48 }, shadow: { shadow: true, shadowScale: 3 } });
  const without = planJob(cube, { frame: { width: 40, height: 48 } });
  assert.ok(withShadow.framing.worldHeight > without.framing.worldHeight, 'a large shadow makes the model smaller');
});

// ---------------------------------------------------------------------------
// Golden jobs
// ---------------------------------------------------------------------------

const GOLDEN_FILE = join(ROOT, 'test/golden/sheets.json');
const golden = existsSync(GOLDEN_FILE) ? JSON.parse(readFileSync(GOLDEN_FILE, 'utf8')) : {};
const UPDATE = process.env.UPDATE_GOLDEN === '1';

const GOLDEN_JOBS = {
  'robot-idle-4dir-48': async () => [await sampleAdapter('RobotExpressive.glb'), {
    frame: { width: 48, height: 48 }, camera: { directions: 4 }, animation: { clips: ['Idle'], frameCount: 2 },
  }],
  'knight-walk-8dir-2f': async () => [await sampleAdapter('knight.glb'), {
    camera: { directions: 8 }, animation: { clips: ['Walking_A'], frameCount: 2 },
  }],
  'cube-turntable-iso': async () => [cubeAdapter(), mergeConfig(applyStylePreset(defaultConfig(), 'isoprop'), {
    frame: { width: 32, height: 32 }, camera: { directions: 8 }, render: { normalMap: true, depthMap: true },
  })],
  'robot-walk-gameboy-dither': async () => [await sampleAdapter('RobotExpressive.glb'), mergeConfig(applyStylePreset(defaultConfig(), 'gameboy'), {
    frame: { width: 48, height: 48 }, camera: { directions: 4 }, animation: { clips: ['Walking'], frameCount: 2 },
  })],
};

for (const name of Object.keys(GOLDEN_JOBS)) {
  test(`golden: ${name} renders the same pixels twice and matches the stored hash`, async () => {
    const [adapter, config] = await GOLDEN_JOBS[name]();
    const first = await renderJob(adapter, config, FAST);
    const second = await renderJob(adapter, config, FAST);
    const hashes = {
      sheets: hashSheets(first.sheets),
      normal: first.normalSheets ? hashSheets(first.normalSheets) : null,
      depth: first.depthSheets ? hashSheets(first.depthSheets) : null,
      palette: first.paletteHex.join(''),
    };
    assert.equal(hashSheets(second.sheets), hashes.sheets, 'second run differs');
    assert.deepEqual(second.paletteHex, first.paletteHex);
    assert.deepEqual(second.files.map((f) => [f.name, sha256(f.data)]), first.files.map((f) => [f.name, sha256(f.data)]), 'file bytes differ between runs');
    if (UPDATE) {
      golden[name] = hashes;
      writeFileSync(GOLDEN_FILE, JSON.stringify(golden, null, 2) + '\n');
      return;
    }
    assert.ok(golden[name], `no golden entry for ${name}; run UPDATE_GOLDEN=1 node --test test/pipeline.test.js`);
    assert.deepEqual(hashes, golden[name]);
  });
}

// ---------------------------------------------------------------------------
// renderJob end to end
// ---------------------------------------------------------------------------

test('end to end: files, PNG pixels, metadata rectangles and tags', async () => {
  const knight = await sampleAdapter('knight.glb');
  const config = {
    camera: { directions: 4 },
    animation: { clips: ['Idle', 'Death_A'], frameCount: 3 },
    render: { normalMap: true, depthMap: true },
    export: { name: 'My Knight!', framesZip: true, paletteFile: 'hex' },
  };
  const progress = [];
  let yields = 0;
  const result = await renderJob(knight, config, {
    onProgress: (done, total, stage) => progress.push([done, total, stage]),
    yield: () => { yields++; return Promise.resolve(); },
  });

  assert.equal(result.frames.length, 2 * 3 * 4);
  assert.equal(result.stats.frames, 24);
  assert.deepEqual(result.files.map((f) => [f.name, f.mime]), [
    ['My_Knight.png', 'image/png'],
    ['My_Knight_normal.png', 'image/png'],
    ['My_Knight_depth.png', 'image/png'],
    ['My_Knight.json', 'application/json'],
    ['My_Knight.aseprite.json', 'application/json'],
    ['My_Knight.palette.hex', 'text/plain'],
    ['My_Knight.gif', 'image/gif'],
    ['My_Knight_frames.zip', 'application/zip'],
  ]);
  for (const f of result.files) assert.ok(f.data instanceof Uint8Array && f.data.length > 0, f.name);

  // progress: one step per frame, then palette and encode
  assert.deepEqual(progress[0], [0, 26, 'render']);
  assert.deepEqual(progress.map((p) => p[0]), Array.from({ length: 27 }, (unused, i) => i));
  assert.deepEqual(progress[progress.length - 1], [26, 26, 'encode']);
  assert.deepEqual(progress[25], [25, 26, 'palette']);
  assert.ok(yields >= 24, 'the job yields between frames');

  // the PNG decodes to the pixels of the raw sheet
  const sheet = result.sheets[0];
  assert.deepEqual([sheet.width, sheet.height], [6 * 64, 4 * 64]);
  const png = decodePng(fileNamed(result, 'My_Knight.png').data);
  assert.deepEqual([png.width, png.height], [sheet.width, sheet.height]);
  assert.equal(png.colorType, 3, 'a paletted job writes an indexed PNG');
  let visible = 0;
  for (let i = 0; i < sheet.rgba.length; i += 4) {
    assert.equal(png.rgba[i + 3], sheet.rgba[i + 3]);
    if (sheet.rgba[i + 3] === 0) continue;
    visible++;
    if (png.rgba[i] !== sheet.rgba[i] || png.rgba[i + 1] !== sheet.rgba[i + 1] || png.rgba[i + 2] !== sheet.rgba[i + 2]) assert.fail(`pixel ${i / 4} differs`);
  }
  assert.ok(visible > 2000);
  for (const [name, sheets] of [['My_Knight_normal.png', result.normalSheets], ['My_Knight_depth.png', result.depthSheets]]) {
    const map = decodePng(fileNamed(result, name).data);
    assert.deepEqual([map.width, map.height], [sheet.width, sheet.height]);
    assert.deepEqual(map.rgba, sheets[0].rgba);
  }

  // Aseprite JSON: rectangles tile the sheet and hold exactly the rendered frames
  const ase = JSON.parse(text(fileNamed(result, 'My_Knight.aseprite.json')));
  assert.deepEqual(ase, JSON.parse(JSON.stringify(result.metadata.aseprite[0])));
  assert.equal(ase.meta.image, 'My_Knight.png');
  assert.deepEqual(ase.meta.size, { w: sheet.width, h: sheet.height });
  const names = Object.keys(ase.frames);
  assert.equal(names.length, 24);
  const claimed = new Uint8Array(sheet.width * sheet.height);
  for (const frame of result.frames) {
    const entry = ase.frames[frame.name];
    assert.ok(entry, frame.name);
    const r = entry.frame;
    assert.deepEqual([r.w, r.h], [64, 64]);
    assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= sheet.width && r.y + r.h <= sheet.height);
    for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) claimed[y * sheet.width + x]++;
    assert.deepEqual(cell(sheet, r), frame.rgba, `${frame.name} is not at its rectangle`);
    assert.deepEqual(cell(result.normalSheets[0], r), frame.normal);
    assert.equal(entry.duration, Math.round(1000 / result.plan.clips[frame.clipIndex].fps));
  }
  assert.ok(claimed.every((c) => c === 1), 'rectangles cover the sheet exactly once');

  // frameTags: one per clip and direction, together covering every frame once, in order
  const tags = ase.meta.frameTags;
  assert.equal(tags.length, 2 * 4);
  const covered = new Uint8Array(names.length);
  for (const tag of tags) {
    assert.equal(tag.to - tag.from + 1, 3);
    for (let i = tag.from; i <= tag.to; i++) covered[i]++;
    const [clipLabel, direction] = [tag.name.slice(0, tag.name.lastIndexOf('_')), tag.name.slice(tag.name.lastIndexOf('_') + 1)];
    for (let i = tag.from; i <= tag.to; i++) assert.equal(names[i], `${clipLabel}_${direction}_0${i - tag.from}`);
    assert.deepEqual(ase.animations[tag.name], names.slice(tag.from, tag.to + 1));
  }
  assert.ok(covered.every((c) => c === 1));
  assert.deepEqual(tags.map((t) => t.name), ['Idle_S', 'Idle_W', 'Idle_N', 'Idle_E', 'Death_A_S', 'Death_A_W', 'Death_A_N', 'Death_A_E']);

  // native JSON
  const native = JSON.parse(text(fileNamed(result, 'My_Knight.json')));
  assert.equal(native.format, 'spritelathe-sheet');
  assert.equal(native.frames.length, 24);
  assert.deepEqual(native.frame, { width: 64, height: 64 });
  assert.deepEqual(native.clips.map((c) => [c.name, c.frameCount, c.loop]), [['Idle', 3, true], ['Death_A', 3, false]]);
  assert.deepEqual(native.pivot, result.pivot);
  assert.equal(native.pivot.x, 32);
  assert.equal(native.turntable, false);
  assert.deepEqual(native.maps, { normal: ['My_Knight_normal.png'], depth: ['My_Knight_depth.png'] });
  assert.deepEqual(native.palette, result.paletteHex);
  assert.deepEqual(native.config, result.config);
  assert.deepEqual(validateConfig(native.config).errors, [], 'the stored config can be fed back in');
  for (const f of native.frames) assert.deepEqual(ase.frames[f.name].frame, { x: f.x, y: f.y, w: f.w, h: f.h });

  // palette file, ZIP
  assert.equal(text(fileNamed(result, 'My_Knight.palette.hex')), result.paletteHex.map((h) => h.slice(1) + '\n').join(''));
  const zip = unzipSync(fileNamed(result, 'My_Knight_frames.zip').data);
  assert.equal(Object.keys(zip).length, 24 * 3);
  for (const frame of result.frames) {
    const image = decodePng(zip[`frames/${frame.name}.png`]);
    assert.deepEqual([image.width, image.height], [64, 64]);
    for (let i = 0; i < frame.rgba.length; i += 4) {
      if (frame.rgba[i + 3] === 0) assert.equal(image.rgba[i + 3], 0);
      else assert.deepEqual(Array.from(image.rgba.subarray(i, i + 4)), Array.from(frame.rgba.subarray(i, i + 4)));
    }
    assert.deepEqual(decodePng(zip[`normal/${frame.name}.png`]).rgba, frame.normal);
    assert.ok(zip[`depth/${frame.name}.png`]);
  }

  // GIF: header, logical size (4 directions side by side, 2x), one image per animation frame
  const gif = fileNamed(result, 'My_Knight.gif').data;
  assert.equal(new TextDecoder().decode(gif.subarray(0, 6)), 'GIF89a');
  assert.equal(gif[6] | (gif[7] << 8), 4 * 64 * 2);
  assert.equal(gif[8] | (gif[9] << 8), 64 * 2);
});

test('one palette for all frames: no colour outside it, anywhere', async () => {
  const robot = await sampleAdapter('RobotExpressive.glb');
  const result = await renderJob(robot, {
    frame: { width: 48, height: 48 }, camera: { directions: 4 }, animation: { clips: ['Walking', 'Wave'], frameCount: 3 },
    palette: { mode: 'auto', colors: 10 }, shadow: { shadow: true }, export: { gif: false },
  }, FAST);
  assert.ok(result.palette.length / 3 <= 10);
  const used = colorsOf(result.frames);
  for (const color of used) assert.ok(result.paletteHex.includes(color), `${color} is not in the palette`);
  assert.equal(result.stats.colors, result.paletteHex.length);
  // the shadow is there, see-through, and in a palette colour
  let shadow = 0;
  for (const f of result.frames) for (let i = 3; i < f.rgba.length; i += 4) if (f.rgba[i] > 0 && f.rgba[i] < 255) shadow++;
  assert.ok(shadow > 100);
});

test('a fixed outline colour survives palette reduction exactly', async () => {
  const knight = await sampleAdapter('knight.glb');
  const result = await renderJob(knight, {
    camera: { directions: 4 }, animation: { clips: ['Idle'], frameCount: 1 },
    outline: { outlineColor: '#ff00ff', innerColor: '#00ffff' }, palette: { mode: 'auto', colors: 6 }, export: { gif: false },
  }, FAST);
  assert.equal(result.paletteHex.length, 6);
  assert.ok(result.paletteHex.includes('#ff00ff'));
  assert.ok(result.paletteHex.includes('#00ffff'));
  for (const frame of result.frames) {
    let magenta = 0;
    const { width, height, rgba } = frame;
    const at = (x, y) => (x < 0 || y < 0 || x >= width || y >= height ? 0 : rgba[(y * width + x) * 4 + 3]);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (rgba[i + 3] === 0) continue;
        const edge = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1);
        const isMagenta = rgba[i] === 255 && rgba[i + 1] === 0 && rgba[i + 2] === 255;
        // every pixel on the silhouette is exactly the outline colour
        if (edge) assert.ok(isMagenta, `pixel ${x},${y}`);
        if (isMagenta) magenta++;
      }
    }
    assert.ok(magenta > 60);
  }
  // more reserved colours than the budget: the budget grows instead of dropping them
  const tiny = await renderJob(cubeAdapter(), {
    frame: { width: 24, height: 24 }, camera: { directions: 1 },
    outline: { outlineColor: '#ff00ff', innerColor: '#00ffff' }, palette: { mode: 'auto', colors: 2 }, export: { gif: false },
  }, FAST);
  assert.equal(tiny.paletteHex.length, 3);
});

test('preset palette: every pixel, auto outline included, lands on a palette colour; lines are not dithered', async () => {
  const knight = await sampleAdapter('knight.glb');
  const base = {
    camera: { directions: 4 }, animation: { clips: ['Walking_A'], frameCount: 2 }, export: { gif: false },
    palette: { mode: 'preset', preset: 'pico-8' },
  };
  const plain = await renderJob(knight, base, FAST);
  const pico = getPalette('pico-8').colors;
  assert.deepEqual(plain.paletteHex, pico);
  assert.equal(plain.config.outline.outlineColor, 'auto');
  for (const color of colorsOf(plain.frames)) assert.ok(pico.includes(color), color);

  const dithered = await renderJob(knight, mergeConfig(base, { palette: { dither: 'bayer4', ditherStrength: 1 } }), FAST);
  for (const color of colorsOf(dithered.frames)) assert.ok(pico.includes(color), color);
  let outline = 0;
  let changed = 0;
  for (let f = 0; f < plain.frames.length; f++) {
    const a = plain.frames[f];
    const b = dithered.frames[f];
    const alpha = (x, y) => (x < 0 || y < 0 || x >= a.width || y >= a.height ? 0 : a.rgba[(y * a.width + x) * 4 + 3]);
    for (let y = 0; y < a.height; y++) {
      for (let x = 0; x < a.width; x++) {
        const i = (y * a.width + x) * 4;
        assert.equal(a.rgba[i + 3], b.rgba[i + 3]);
        if (!a.rgba[i + 3]) continue;
        const same = a.rgba[i] === b.rgba[i] && a.rgba[i + 1] === b.rgba[i + 1] && a.rgba[i + 2] === b.rgba[i + 2];
        if (!alpha(x - 1, y) || !alpha(x + 1, y) || !alpha(x, y - 1) || !alpha(x, y + 1)) {
          outline++;
          assert.ok(same, `outline pixel ${x},${y} of frame ${f} was dithered`);
        } else if (!same) changed++;
      }
    }
  }
  assert.ok(outline > 500);
  assert.ok(changed > 200, 'the surfaces are dithered');

  const warned = await renderJob(cubeAdapter(), {
    frame: { width: 24, height: 24 }, camera: { directions: 1 }, outline: { outlineColor: '#123456' },
    palette: { mode: 'preset', preset: 'pico-8' }, export: { gif: false },
  }, FAST);
  assert.match(warned.warnings.join('\n'), /line colour #123456 is not in the chosen palette/);
  for (const color of colorsOf(warned.frames)) assert.ok(pico.includes(color));

  const custom = await renderJob(cubeAdapter(), {
    frame: { width: 24, height: 24 }, camera: { directions: 1 }, palette: { mode: 'custom', custom: ['#000000', '#ffffff', '#ff0000'] }, export: { gif: false },
  }, FAST);
  assert.deepEqual(custom.paletteHex, ['#000000', '#ffffff', '#ff0000']);
  const none = await renderJob(cubeAdapter(), { frame: { width: 24, height: 24 }, camera: { directions: 1 }, palette: { mode: 'none' }, export: { gif: false, paletteFile: 'gpl' } }, FAST);
  assert.equal(none.palette, null);
  assert.equal(none.metadata.native.palette, null);
  assert.match(none.warnings.join('\n'), /No palette file/);
});

test('static models become a turntable', async () => {
  const taxi = await sampleAdapter('car_taxi.glb');
  const config = mergeConfig(applyStylePreset(defaultConfig(), 'isoprop'), { camera: { directions: 8 }, frame: { width: 48, height: 48 }, export: { name: 'taxi' } });
  const result = await renderJob(taxi, config, FAST);
  assert.equal(result.plan.static, true);
  assert.deepEqual(result.plan.clips.map((c) => [c.name, c.source, c.frameCount]), [['turntable', null, 1]]);
  assert.equal(result.frames.length, 8);
  assert.deepEqual(result.frames.map((f) => f.yaw), [45, 90, 135, 180, 225, 270, 315, 0]);
  assert.deepEqual([result.sheets[0].width, result.sheets[0].height], [8 * 48, 48], 'one strip, a cell per direction');
  assert.deepEqual(result.frames.map((f) => f.name), ['SW', 'W', 'NW', 'N', 'NE', 'E', 'SE', 'S'].map((d) => `turntable_${d}_00`));
  const ase = result.metadata.aseprite[0];
  const spin = ase.meta.frameTags.find((t) => t.name === 'turntable');
  assert.deepEqual(spin, { name: 'turntable', from: 0, to: 7, direction: 'forward' });
  assert.equal(ase.animations.turntable.length, 8);
  assert.equal(ase.meta.frameTags.length, 9);
  assert.equal(result.metadata.native.turntable, true);
  // the GIF spins: one cell, 8 images
  const gif = fileNamed(result, 'taxi.gif').data;
  assert.equal(gif[6] | (gif[7] << 8), 48 * 2);
  assert.equal(gif[8] | (gif[9] << 8), 48 * 2);
  // all eight views differ
  assert.equal(new Set(result.frames.map((f) => sha256(f.rgba))).size, 8);

  // an animated model can be forced to its rest pose
  const forced = planJob(cubeAdapter({ spin: true }), { animation: { static: true } });
  assert.equal(forced.static, true);
  assert.equal(planJob(cubeAdapter({ spin: true }), {}).static, false);
  const note = planJob(cubeAdapter(), { animation: { clips: ['Walk'] } });
  assert.match(note.warnings.join('\n'), /no animation; it is rendered as a turntable/);
});

function lowestRow(frame) {
  for (let y = frame.height - 1; y >= 0; y--) {
    for (let x = 0; x < frame.width; x++) if (frame.rgba[(y * frame.width + x) * 4 + 3]) return y;
  }
  return -1;
}

test('no jitter: ground contact stays on the same pixel row', async () => {
  const knight = await sampleAdapter('knight.glb');
  // side view: the floor is one pixel row for every direction and every frame
  const side = await renderJob(knight, { camera: { preset: 'side' }, animation: { clips: ['Idle'], fps: 6 }, export: { gif: false } }, FAST);
  assert.ok(side.frames.length >= 40);
  assert.ok(Number.isInteger(side.pivot.y));
  // sprite rows end just above the ground line; the 1 px outline sits on the row below it
  assert.deepEqual(Array.from(new Set(side.frames.map(lowestRow))), [side.pivot.y]);
  assert.equal(side.pivot.x, 32);

  // tilted view: parts nearer the camera sit lower, but each direction keeps its row through the animation
  const tilted = await renderJob(knight, { animation: { clips: ['Idle'], fps: 6 }, export: { gif: false } }, FAST);
  for (let d = 0; d < 8; d++) {
    const rows = tilted.frames.filter((f) => f.direction === d).map(lowestRow);
    // (the knight's cape and shield sway by a pixel while he breathes)
    assert.ok(Math.max(...rows) - Math.min(...rows) <= 1, `direction ${d}: lowest rows ${rows.join(', ')}`);
  }
  // and the same job without the outline: the feet end exactly on the ground line
  const bare = await renderJob(knight, { camera: { preset: 'side' }, outline: { outline: 'none' }, animation: { clips: ['Idle'], frameCount: 2 }, export: { gif: false } }, FAST);
  assert.deepEqual(Array.from(new Set(bare.frames.map(lowestRow))), [bare.pivot.y - 1]);
});

test('sheet options: per clip, trim, grid, power of two', async () => {
  const cube = cubeAdapter({ spin: true });
  const base = { frame: { width: 40, height: 40, padding: 6 }, camera: { directions: 4 }, animation: { frameCount: 3 }, export: { gif: false } };
  const plain = await renderJob(cube, base, FAST);
  assert.equal(plain.trim, null);

  const trimmed = await renderJob(cube, mergeConfig(base, { sheet: { trim: true } }), FAST);
  assert.ok(trimmed.trim && trimmed.frameWidth < 40 && trimmed.frameHeight < 40);
  assert.deepEqual([trimmed.trim.sourceWidth, trimmed.trim.sourceHeight], [40, 40]);
  assert.deepEqual([trimmed.sheets[0].width, trimmed.sheets[0].height], [3 * trimmed.frameWidth, 4 * trimmed.frameHeight]);
  assert.deepEqual(trimmed.pivot, { x: plain.pivot.x - trimmed.trim.x, y: plain.pivot.y - trimmed.trim.y });
  assert.deepEqual(trimmed.metadata.native.trim, { x: trimmed.trim.x, y: trimmed.trim.y, sourceWidth: 40, sourceHeight: 40 });
  const entry = trimmed.metadata.aseprite[0].frames[trimmed.frames[0].name];
  assert.equal(entry.trimmed, true);
  assert.deepEqual(entry.sourceSize, { w: 40, h: 40 });
  // cropping only removed empty pixels
  const count = (frames) => frames.reduce((n, f) => { for (let i = 3; i < f.rgba.length; i += 4) if (f.rgba[i]) n++; return n; }, 0);
  assert.equal(count(trimmed.frames), count(plain.frames));

  const knight = await sampleAdapter('knight.glb');
  const perClip = await renderJob(knight, {
    frame: { width: 32, height: 32 }, camera: { directions: 4 }, animation: { clips: ['Idle', 'Walking_A'], frameCount: 2 },
    sheet: { perClip: true, padding: 1, margin: 2, powerOfTwo: true }, export: { gif: false, name: 'k' },
  }, FAST);
  assert.deepEqual(perClip.files.map((f) => f.name), ['k_Idle.png', 'k_Walking_A.png', 'k.json', 'k_Idle.aseprite.json', 'k_Walking_A.aseprite.json']);
  assert.deepEqual(perClip.sheets.map((s) => [s.width, s.height]), [[128, 256], [128, 256]]);
  assert.equal(perClip.metadata.aseprite[1].meta.image, 'k_Walking_A.png');
  assert.equal(perClip.metadata.native.sheets[1].image, 'k_Walking_A.png');

  const grid = await renderJob(cube, mergeConfig(base, { sheet: { layout: 'grid', columns: 5 } }), FAST);
  assert.deepEqual([grid.sheets[0].width, grid.sheets[0].height], [5 * 40, 3 * 40]);
});

test('tier limits are applied before the job runs', async () => {
  const knight = await sampleAdapter('knight.glb');
  const wanted = {
    frame: { width: 128, height: 128 }, camera: { directions: 16 }, animation: { clips: ['Idle', 'Walking_A'], frameCount: 2 },
    render: { normalMap: true }, export: { framesZip: true, name: 'free' },
  };
  const { config, limited } = applyTier(wanted, 'free');
  assert.equal(limited.length, 7);
  const result = await renderJob(knight, config, FAST);
  assert.equal(result.frameWidth, 96);
  assert.equal(result.plan.directions.length, 8);
  assert.deepEqual(result.plan.clips.map((c) => c.name), ['Idle']);
  assert.equal(result.normalSheets, null);
  assert.equal(result.frames[0].normal, null);
  assert.deepEqual(result.files.map((f) => f.name), ['free.png', 'free.json', 'free.gif']);
  assert.deepEqual([result.sheets[0].width, result.sheets[0].height], [2 * 96, 8 * 96]);

  const pro = applyTier(wanted, 'pro');
  assert.deepEqual(pro.limited, []);
  const plan = planJob(knight, pro.config);
  assert.equal(plan.directions.length, 16);
  assert.equal(plan.frameWidth, 128);
  assert.equal(plan.clips.length, 2);
});

test('hooks: cancel stops the job, the default pause yields to the event loop', async () => {
  const cube = cubeAdapter({ spin: true });
  const config = { frame: { width: 24, height: 24 }, camera: { directions: 4 }, animation: { frameCount: 4 }, export: { gif: false } };
  let seen = 0;
  await assert.rejects(renderJob(cube, config, {
    onProgress: (done) => { seen = done; },
    shouldCancel: () => seen >= 5,
    yield: () => Promise.resolve(),
  }), (error) => error.code === 'CANCELLED' && error.name === 'AbortError');
  assert.equal(seen, 5);

  // with the default pause other tasks get a turn while the job runs
  let ticks = 0;
  const timer = setInterval(() => { ticks++; }, 0);
  const result = await renderJob(cube, config);
  clearInterval(timer);
  assert.equal(result.frames.length, 16);
  assert.ok(ticks >= 8, `only ${ticks} timer ticks during the job`);
  // one pose per frame time, shared by all directions (plus the loop check and nothing else)
  cube.calls.sample = 0;
  await renderJob(cube, config, FAST);
  assert.equal(cube.calls.sample, 4 + 2);
});

// ---------------------------------------------------------------------------
// Live preview
// ---------------------------------------------------------------------------

test('preview frames equal the frames of the full job', async () => {
  const robot = await sampleAdapter('RobotExpressive.glb');
  for (const config of [
    { frame: { width: 48, height: 48 }, camera: { directions: 4 }, animation: { clips: ['Walking', 'Idle'], frameCount: 3 }, export: { gif: false } },
    mergeConfig(applyStylePreset(defaultConfig(), 'gritty'), { frame: { width: 48, height: 48 }, camera: { directions: 4 }, animation: { clips: ['Walking'], frameCount: 3 }, export: { gif: false } }),
  ]) {
    const job = await renderJob(robot, config, FAST);
    const prepared = preparePalette(robot, config, { maxFrames: Infinity });
    assert.deepEqual(Array.from(prepared.palette), Array.from(job.palette));
    for (const frame of [job.frames[0], job.frames[7], job.frames[job.frames.length - 1]]) {
      const preview = renderPreviewFrame(robot, config, { clip: frame.clip, time: frame.time, direction: frame.direction, prepared });
      assert.deepEqual(preview.rgba, frame.rgba);
      assert.equal(preview.prepared, prepared);
      assert.deepEqual([preview.clip, preview.clipIndex, preview.direction, preview.yaw, preview.time], [frame.clip, frame.clipIndex, frame.direction, frame.yaw, frame.time]);
    }
  }
});

test('preview: prepared state is reused, rebuilt when the config changes, and works without it', async () => {
  const cube = cubeAdapter({ spin: true });
  const config = { frame: { width: 32, height: 32 }, camera: { directions: 8 }, animation: { fps: 12 } };
  const prepared = preparePalette(cube, config);
  assert.equal(prepared.plan.frameCount, 96);
  assert.ok(prepared.palette.length > 0);
  cube.calls.bounds = 0;
  const a = renderPreviewFrame(cube, config, { time: 0.25, direction: 3, prepared });
  assert.equal(a.prepared, prepared);
  assert.equal(cube.calls.bounds, 0, 'no re-planning with a matching prepared state');
  assert.deepEqual([a.width, a.height, a.clip, a.direction, a.frame], [32, 32, 'Spin', 3, null]);
  // the default palette comes from a spread of at most 24 frames
  const used = colorsOf([a]);
  const hex = Array.from({ length: prepared.palette.length / 3 }, (unused, i) => '#' + ((1 << 24) | (prepared.palette[i * 3] << 16) | (prepared.palette[i * 3 + 1] << 8) | prepared.palette[i * 3 + 2]).toString(16).slice(1));
  for (const color of used) assert.ok(hex.includes(color));

  const changed = mergeConfig(config, { light: { bands: 2 } });
  const b = renderPreviewFrame(cube, changed, { time: 0.25, direction: 3, prepared });
  assert.notEqual(b.prepared, prepared);
  assert.equal(b.prepared.config.light.bands, 2);
  assert.equal(cube.calls.bounds, 1);

  const c = renderPreviewFrame(cube, config, { clip: 0, direction: 1 });
  assert.ok(c.prepared && c.rgba.length === 32 * 32 * 4);
  const free = renderPreviewFrame(cube, config, { yaw: 10, prepared });
  assert.deepEqual([free.yaw, free.direction], [10, -1]);
  assert.throws(() => renderPreviewFrame(cube, config, { clip: 'Nope', prepared }), /"Nope" is not one of the job's clips \(Spin\)/);
  assert.throws(() => renderPreviewFrame(cube, config, { direction: 9, prepared }), /no direction 9/);
  const truecolour = renderPreviewFrame(cube, mergeConfig(config, { palette: { mode: 'none' } }), {});
  assert.equal(truecolour.prepared.palette, null);
});
