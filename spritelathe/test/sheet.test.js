import test from 'node:test';
import assert from 'node:assert/strict';
import {
  layoutSheet, composeSheet, trimBounds, cropFrames, toNativeJson, toAsepriteJson, directionNames,
} from '../src/core/sheet.js';
import { encodePng, decodePng } from '../src/core/codecs/png.js';

/** Frames whose every pixel encodes (clipIndex, direction, frame, pixel number). */
function makeFrames(clips, directions, width = 4, height = 3) {
  const frames = [];
  clips.forEach(([name, count], clipIndex) => {
    for (let frame = 0; frame < count; frame++) {
      for (let direction = 0; direction < directions; direction++) {
        const rgba = new Uint8ClampedArray(width * height * 4);
        const normal = new Uint8ClampedArray(width * height * 4);
        for (let p = 0; p < width * height; p++) {
          rgba.set([clipIndex * 40 + 10, direction * 20 + 5, frame * 10 + 1, 255 - p], p * 4);
          normal.set([p, frame, direction, 255], p * 4);
        }
        frames.push({ width, height, rgba, normal, depth: null, clip: name, clipIndex, direction, frame, time: frame / 12 });
      }
    }
  });
  return frames;
}

function cellPixels(image, cell) {
  const out = new Uint8ClampedArray(cell.w * cell.h * 4);
  for (let y = 0; y < cell.h; y++) {
    const from = ((cell.y + y) * image.width + cell.x) * 4;
    out.set(image.rgba.subarray(from, from + cell.w * 4), y * cell.w * 4);
  }
  return out;
}

function checkComposition(frames, layout, images, channel = 'rgba') {
  let covered = 0;
  for (const frame of frames) {
    const cell = layout.sheets.flatMap((s) => s.cells).find((c) => c.clipIndex === frame.clipIndex && c.direction === frame.direction && c.frame === frame.frame);
    assert.ok(cell);
    assert.deepEqual(Array.from(cellPixels(images[cell.sheet], cell)), Array.from(frame[channel]), cell.name);
    covered += cell.w * cell.h;
  }
  // everything outside the cells is transparent black
  let used = 0;
  for (const img of images) for (let i = 0; i < img.rgba.length; i += 4) if (img.rgba[i] || img.rgba[i + 1] || img.rgba[i + 2] || img.rgba[i + 3]) used++;
  assert.ok(used <= covered);
}

function noOverlap(sheet) {
  const seen = new Set();
  for (const c of sheet.cells) {
    assert.ok(c.x >= 0 && c.y >= 0 && c.x + c.w <= sheet.width && c.y + c.h <= sheet.height, `${c.name} inside the sheet`);
    const key = `${c.x},${c.y}`;
    assert.ok(!seen.has(key), `${c.name} overlaps`);
    seen.add(key);
  }
}

const CLIPS = [['idle', 2], ['walk', 5]];

test('directionNames: compass points for regular steps, numbered otherwise', () => {
  assert.deepEqual(directionNames([0]), ['S']);
  assert.deepEqual(directionNames([0, 90, 180, 270]), ['S', 'W', 'N', 'E']);
  assert.deepEqual(directionNames([0, 45, 90, 135, 180, 225, 270, 315]), ['S', 'SW', 'W', 'NW', 'N', 'NE', 'E', 'SE']);
  assert.equal(new Set(directionNames(Array.from({ length: 16 }, (u, i) => i * 22.5))).size, 16);
  assert.deepEqual(directionNames([-90, 360]), ['E', 'S']);
  assert.deepEqual(directionNames([0, 120, 240]), ['D00', 'D01', 'D02']);
  const names32 = directionNames(Array.from({ length: 32 }, (u, i) => i * 11.25));
  assert.equal(names32[31], 'D31');
});

test("default layout: one row per direction, one column per frame, clips side by side", () => {
  const frames = makeFrames(CLIPS, 4);
  const layout = layoutSheet({ frames });
  assert.equal(layout.mode, 'directions-rows');
  assert.equal(layout.sheets.length, 1);
  const sheet = layout.sheets[0];
  assert.deepEqual([sheet.columns, sheet.rows, sheet.width, sheet.height], [7, 4, 28, 12]);
  assert.equal(sheet.cells.length, 28);
  noOverlap(sheet);
  const byName = Object.fromEntries(sheet.cells.map((c) => [c.name, c]));
  assert.deepEqual([byName.idle_S_00.x, byName.idle_S_00.y], [0, 0]);
  assert.deepEqual([byName.idle_W_01.x, byName.idle_W_01.y], [4, 3]);
  assert.deepEqual([byName.walk_S_00.x, byName.walk_S_00.y], [8, 0]);
  assert.deepEqual([byName.walk_E_04.x, byName.walk_E_04.y], [24, 9]);
  assert.deepEqual([byName.walk_E_04.column, byName.walk_E_04.row], [6, 3]);
  // listed in clip, direction, frame order
  assert.deepEqual(sheet.cells.slice(0, 3).map((c) => c.name), ['idle_S_00', 'idle_S_01', 'idle_W_00']);
  checkComposition(frames, layout, composeSheet(frames, layout));
});

test('perClip gives one sheet per clip', () => {
  const frames = makeFrames(CLIPS, 8);
  const layout = layoutSheet({ frames, name: 'robot' }, { perClip: true });
  assert.deepEqual(layout.sheets.map((s) => [s.name, s.clipIndex, s.columns, s.rows, s.width, s.height]), [
    ['robot_idle', 0, 2, 8, 8, 24], ['robot_walk', 1, 5, 8, 20, 24],
  ]);
  assert.deepEqual([layout.sheets[1].cells[0].x, layout.sheets[1].cells[0].sheet], [0, 1]);
  layout.sheets.forEach(noOverlap);
  const images = composeSheet(frames, layout);
  assert.equal(images.length, 2);
  assert.deepEqual(images.map((i) => [i.name, i.width, i.height]), [['robot_idle', 8, 24], ['robot_walk', 20, 24]]);
  checkComposition(frames, layout, images);
});

test('padding, margin and powerOfTwo', () => {
  const frames = makeFrames(CLIPS, 4);
  const layout = layoutSheet({ frames }, { padding: 2, margin: 3 });
  const sheet = layout.sheets[0];
  assert.equal(sheet.width, 3 * 2 + 7 * 4 + 6 * 2);
  assert.equal(sheet.height, 3 * 2 + 4 * 3 + 3 * 2);
  assert.deepEqual([sheet.cells[0].x, sheet.cells[0].y], [3, 3]);
  const last = sheet.cells[sheet.cells.length - 1];
  assert.deepEqual([last.x, last.y], [3 + 6 * 6, 3 + 3 * 5]);
  noOverlap(sheet);
  checkComposition(frames, layout, composeSheet(frames, layout));

  const pot = layoutSheet({ frames }, { padding: 2, margin: 3, powerOfTwo: true });
  assert.deepEqual([pot.sheets[0].width, pot.sheets[0].height], [64, 32]);
  assert.deepEqual(pot.sheets[0].cells.map((c) => [c.x, c.y]), sheet.cells.map((c) => [c.x, c.y]));
  checkComposition(frames, pot, composeSheet(frames, pot));
  // already a power of two: unchanged
  const exact = layoutSheet({ frameWidth: 16, frameHeight: 16, directions: 4, clips: [{ name: 'a', frameCount: 8 }] }, { powerOfTwo: true });
  assert.deepEqual([exact.sheets[0].width, exact.sheets[0].height], [128, 64]);
});

test('grid and strip modes', () => {
  const frames = makeFrames(CLIPS, 4);
  const grid = layoutSheet({ frames }, { mode: 'grid' });
  const g = grid.sheets[0];
  assert.equal(g.cells.length, 28);
  assert.ok(g.columns * g.rows >= 28 && g.columns * (g.rows - 1) < 28);
  // near square in pixels: 4x3 cells -> 5 columns x 6 rows = 20x18
  assert.deepEqual([g.columns, g.rows, g.width, g.height], [5, 6, 20, 18]);
  assert.deepEqual(g.cells.slice(0, 7).map((c) => [c.column, c.row]), [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [0, 1], [1, 1]]);
  noOverlap(g);
  checkComposition(frames, grid, composeSheet(frames, grid));

  const fixed = layoutSheet({ frames }, { mode: 'grid', columns: 10, padding: 1 });
  assert.deepEqual([fixed.sheets[0].columns, fixed.sheets[0].rows], [10, 3]);
  checkComposition(frames, fixed, composeSheet(frames, fixed));
  assert.equal(layoutSheet({ frames }, { mode: 'grid', columns: 500 }).sheets[0].columns, 28);

  const strip = layoutSheet({ frames }, { mode: 'strip', margin: 1 });
  const s = strip.sheets[0];
  assert.deepEqual([s.columns, s.rows, s.width, s.height], [28, 1, 114, 5]);
  assert.ok(s.cells.every((c, i) => c.x === 1 + i * 4 && c.y === 1));
  checkComposition(frames, strip, composeSheet(frames, strip));

  const perClipStrip = layoutSheet({ frames }, { mode: 'strip', perClip: true });
  assert.deepEqual(perClipStrip.sheets.map((x) => x.columns), [8, 20]);
});

test('single frame, single direction, static pose without a clip', () => {
  const rgba = Uint8ClampedArray.from([1, 2, 3, 255]);
  const frames = [{ width: 1, height: 1, rgba, clip: null, clipIndex: 0, direction: 0, frame: 0 }];
  for (const mode of ['directions-rows', 'grid', 'strip']) {
    const layout = layoutSheet({ frames }, { mode });
    assert.deepEqual([layout.sheets[0].width, layout.sheets[0].height], [1, 1]);
    assert.equal(layout.sheets[0].cells[0].name, 'pose_S_00');
    assert.equal(layout.sheets[0].cells[0].clip, null);
    assert.deepEqual(Array.from(composeSheet(frames, layout)[0].rgba), [1, 2, 3, 255]);
  }
});

test('frame names are stable, readable and unique', () => {
  const job = {
    frameWidth: 8, frameHeight: 8,
    directions: [{ yaw: 0, name: 'front' }, { yaw: 180, name: 'back view!' }, { yaw: 90 }],
    clips: [{ name: 'Walk Cycle', frameCount: 12 }, { name: 'Walk/Cycle', frameCount: 1 }, { name: 'Armature|Run', frameCount: 120 }, { name: '', frameCount: 1 }],
  };
  const names = layoutSheet(job).sheets[0].cells.map((c) => c.name);
  assert.equal(new Set(names).size, names.length);
  assert.ok(names.includes('Walk_Cycle_front_003'));
  assert.ok(names.includes('Walk_Cycle_2_back_view_000'));
  assert.ok(names.includes('Armature_Run_W_007'), 'digits widen for the whole job when a clip has 100+ frames');
  assert.ok(names.includes('Armature_Run_W_119'));
  assert.ok(names.includes('pose_front_000'));
  assert.ok(names.every((n) => /^[A-Za-z0-9_-]+$/.test(n)));
  assert.deepEqual(names, layoutSheet(job).sheets[0].cells.map((c) => c.name));
});

test('layoutSheet accepts explicit job fields and rejects bad input', () => {
  const layout = layoutSheet({ frameWidth: 32, frameHeight: 48, directions: 8, clips: [{ name: 'run', frameCount: 6 }] });
  assert.deepEqual([layout.sheets[0].width, layout.sheets[0].height, layout.frameWidth, layout.frameHeight], [192, 384, 32, 48]);
  assert.equal(layout.sheets[0].cells[7].name, 'run_SW_01');
  const yaws = layoutSheet({ frameWidth: 2, frameHeight: 2, directions: [0, 180], clips: [{ name: 'a', frameCount: 1 }] });
  assert.deepEqual(yaws.sheets[0].cells.map((c) => c.name), ['a_S_00', 'a_N_00']);
  assert.throws(() => layoutSheet(null), /job object/);
  assert.throws(() => layoutSheet({}), /frameWidth and frameHeight/);
  assert.throws(() => layoutSheet({ frames: [] }), /frameWidth and frameHeight/);
  assert.throws(() => layoutSheet({ frameWidth: 2, frameHeight: 2 }), /needs directions/);
  assert.throws(() => layoutSheet({ frameWidth: 2, frameHeight: 2, directions: 4 }), /needs clips/);
  assert.throws(() => layoutSheet({ frameWidth: 2, frameHeight: 2, directions: 0, clips: [{ name: 'a', frameCount: 1 }] }), /directions/);
  assert.throws(() => layoutSheet({ frameWidth: 2, frameHeight: 2, directions: 4, clips: [{ name: 'a', frameCount: 0 }] }), /frameCount/);
  assert.throws(() => layoutSheet({ frameWidth: 2, frameHeight: 2, directions: 4, clips: [] }), /clips/);
  const ok = { frameWidth: 2, frameHeight: 2, directions: 4, clips: [{ name: 'a', frameCount: 1 }] };
  assert.throws(() => layoutSheet(ok, { mode: 'spiral' }), /unknown mode/);
  assert.throws(() => layoutSheet(ok, { padding: -1 }), /padding/);
  assert.throws(() => layoutSheet(ok, { margin: 0.5 }), /margin/);
  assert.throws(() => layoutSheet(ok, { mode: 'grid', columns: 0 }), /columns/);
  assert.throws(() => layoutSheet({ frameWidth: 512, frameHeight: 512, directions: 32, clips: [{ name: 'a', frameCount: 64 }] }), /limit is 16384/);
});

test('composeSheet: channels, missing or foreign frames, wrong sizes', () => {
  const frames = makeFrames(CLIPS, 2);
  const layout = layoutSheet({ frames });
  checkComposition(frames, layout, composeSheet(frames, layout, 'normal'), 'normal');
  assert.throws(() => composeSheet(frames, layout, 'depth'), /no depth buffer/);
  assert.throws(() => composeSheet(frames, layout, 'albedo'), /unknown channel/);
  assert.throws(() => composeSheet(frames, {}), /layout from layoutSheet/);
  assert.throws(() => composeSheet({}, layout), /frames must be an array/);
  assert.throws(() => composeSheet([...frames, { ...frames[0], clipIndex: 9 }], layout), /no cell in the layout/);
  assert.throws(() => composeSheet([...frames, frames[0]], layout), /two frames claim/);
  assert.throws(() => composeSheet([{ ...frames[0], width: 5 }], layout), /5x3 but the layout cells are 4x3/);
  // a subset of frames leaves the other cells transparent
  const partial = composeSheet(frames.slice(0, 1), layout)[0];
  let filled = 0;
  for (let i = 3; i < partial.rgba.length; i += 4) if (partial.rgba[i]) filled++;
  assert.equal(filled, 12);
  // plain arrays work as pixel buffers
  const plain = [{ width: 1, height: 1, rgba: [5, 6, 7, 8], clipIndex: 0, direction: 0, frame: 0, clip: 'a' }];
  assert.deepEqual(Array.from(composeSheet(plain, layoutSheet({ frames: plain }))[0].rgba), [5, 6, 7, 8]);
});

test('compose is deterministic and survives a PNG round trip', () => {
  const frames = makeFrames(CLIPS, 4);
  const layout = layoutSheet({ frames }, { padding: 1, margin: 1 });
  const a = composeSheet(frames, layout)[0];
  const b = composeSheet(frames.slice().reverse(), layout)[0];
  assert.deepEqual(Array.from(a.rgba), Array.from(b.rgba));
  const back = decodePng(encodePng(a));
  assert.equal(back.width, layout.sheets[0].width);
  checkComposition(frames, layout, [back]);
  assert.equal(JSON.stringify(layoutSheet({ frames }, { padding: 1, margin: 1 })), JSON.stringify(layout));
});

test('trimBounds finds the common opaque box over all frames', () => {
  const blank = () => ({ width: 8, height: 6, rgba: new Uint8ClampedArray(8 * 6 * 4) });
  const dot = (frame, x, y, alpha = 255) => { frame.rgba[(y * 8 + x) * 4 + 3] = alpha; return frame; };
  const a = dot(blank(), 2, 1);
  const b = dot(dot(blank(), 5, 4), 3, 3);
  assert.deepEqual(trimBounds([a]), { x: 2, y: 1, width: 1, height: 1, sourceWidth: 8, sourceHeight: 6 });
  assert.deepEqual(trimBounds([a, b]), { x: 2, y: 1, width: 4, height: 4, sourceWidth: 8, sourceHeight: 6 });
  assert.deepEqual(trimBounds([b, a]), trimBounds([a, b]));
  // corners and a full frame
  const corners = dot(dot(blank(), 0, 0), 7, 5);
  assert.deepEqual(trimBounds([corners]), { x: 0, y: 0, width: 8, height: 6, sourceWidth: 8, sourceHeight: 6 });
  const full = blank();
  full.rgba.fill(255);
  assert.deepEqual(trimBounds([a, full, b]), { x: 0, y: 0, width: 8, height: 6, sourceWidth: 8, sourceHeight: 6 });
  // fully transparent and empty input
  assert.equal(trimBounds([blank(), blank()]), null);
  assert.equal(trimBounds([]), null);
  // faint pixels count by default; the threshold is configurable
  const faint = dot(dot(blank(), 1, 1, 3), 6, 4, 200);
  assert.deepEqual(trimBounds([faint]), { x: 1, y: 1, width: 6, height: 4, sourceWidth: 8, sourceHeight: 6 });
  assert.deepEqual(trimBounds([faint], { alphaThreshold: 128 }), { x: 6, y: 4, width: 1, height: 1, sourceWidth: 8, sourceHeight: 6 });
  // 1x1
  assert.deepEqual(trimBounds([{ width: 1, height: 1, rgba: Uint8ClampedArray.from([0, 0, 0, 9]) }]),
    { x: 0, y: 0, width: 1, height: 1, sourceWidth: 1, sourceHeight: 1 });
  assert.throws(() => trimBounds([a, { width: 4, height: 6, rgba: new Uint8ClampedArray(96) }]), /same size/);
  assert.throws(() => trimBounds([{ width: 2, height: 2, rgba: new Uint8ClampedArray(3) }]), /bytes of RGBA/);
  assert.throws(() => trimBounds(a), /array/);
});

test('trimBounds agrees with a brute-force scan on irregular shapes', () => {
  let s = 99;
  const rnd = () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let round = 0; round < 40; round++) {
    const width = 1 + Math.floor(rnd() * 20);
    const height = 1 + Math.floor(rnd() * 20);
    const frames = Array.from({ length: 1 + Math.floor(rnd() * 3) }, () => {
      const rgba = new Uint8ClampedArray(width * height * 4);
      const dots = Math.floor(rnd() * 6);
      for (let d = 0; d < dots; d++) rgba[Math.floor(rnd() * width * height) * 4 + 3] = 255;
      return { width, height, rgba };
    });
    let x0 = width, y0 = height, x1 = -1, y1 = -1;
    for (const f of frames) for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) if (f.rgba[(y * width + x) * 4 + 3]) {
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    const got = trimBounds(frames);
    if (x1 < 0) assert.equal(got, null);
    else assert.deepEqual([got.x, got.y, got.width, got.height], [x0, y0, x1 - x0 + 1, y1 - y0 + 1], `round ${round}`);
  }
});

test('cropFrames cuts every buffer and keeps the frame identity', () => {
  const frames = makeFrames([['idle', 1]], 2, 6, 5);
  const cropped = cropFrames(frames, { x: 1, y: 2, width: 3, height: 2 });
  assert.equal(cropped.length, 2);
  for (let i = 0; i < 2; i++) {
    const c = cropped[i];
    assert.deepEqual([c.width, c.height, c.clip, c.clipIndex, c.direction, c.frame], [3, 2, 'idle', 0, i, 0]);
    assert.equal(c.rgba.length, 24);
    assert.equal(c.depth, null);
    for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) {
      const p = (y + 2) * 6 + x + 1;
      assert.equal(c.rgba[(y * 3 + x) * 4 + 3], 255 - p);
      assert.equal(c.normal[(y * 3 + x) * 4], p);
    }
    assert.equal(frames[i].width, 6, 'input is not modified');
  }
  assert.throws(() => cropFrames(frames, { x: 4, y: 0, width: 3, height: 2 }), /do not fit/);
  assert.throws(() => cropFrames(frames, { x: 0, y: 0, width: 0, height: 2 }), /bounds/);
  assert.throws(() => cropFrames(frames, null), /bounds/);
});

const JOB = {
  name: 'robot',
  frameWidth: 16,
  frameHeight: 24,
  directions: 8,
  clips: [{ name: 'idle', frameCount: 2, fps: 4 }, { name: 'walk', frameCount: 6, fps: 12, loop: true }, { name: 'die', frameCount: 3, fps: 10, loop: false }],
  palette: Uint8Array.from([0, 0, 0, 255, 255, 255, 171, 82, 54]),
};

test('toNativeJson describes tool, frame, directions, clips, sheets, cells and palette', () => {
  const meta = toNativeJson(JOB);
  assert.equal(meta.tool, 'Spritelathe');
  assert.equal(meta.version, '1.0.0');
  assert.equal(meta.formatVersion, 1);
  assert.deepEqual(meta.frame, { width: 16, height: 24 });
  assert.equal(meta.trim, null);
  assert.deepEqual(meta.layout, { mode: 'directions-rows', perClip: false, padding: 0, margin: 0, powerOfTwo: false });
  assert.equal(meta.directions.length, 8);
  assert.deepEqual(meta.directions[0], { index: 0, name: 'S', yaw: 0 });
  assert.deepEqual(meta.directions[3], { index: 3, name: 'NW', yaw: 135 });
  assert.deepEqual(meta.sheets, [{ index: 0, name: 'robot', image: 'robot.png', width: 176, height: 192, columns: 11, rows: 8 }]);
  assert.equal(meta.frames.length, 88);
  assert.deepEqual(meta.palette, ['#000000', '#ffffff', '#ab5236']);

  const walk = meta.clips[1];
  assert.deepEqual({ ...walk, ranges: undefined }, {
    index: 1, name: 'walk', label: 'walk', frameCount: 6, fps: 12, loop: true, frameDurationMs: 83, sheet: 0, ranges: undefined,
  });
  assert.equal(meta.clips[2].loop, false);
  assert.equal(meta.clips[0].frameDurationMs, 250);
  assert.equal(walk.ranges.length, 8);
  // ranges index the frames list and tile it without gaps
  let expectedFrom = 0;
  for (const clip of meta.clips) {
    for (const range of clip.ranges) {
      assert.equal(range.from, expectedFrom);
      assert.equal(range.to - range.from + 1, clip.frameCount);
      for (let i = range.from; i <= range.to; i++) {
        const f = meta.frames[i];
        assert.equal(f.clip, clip.name);
        assert.equal(f.direction, range.direction);
        assert.equal(f.frame, i - range.from);
        assert.equal(f.name, `${range.name}_${String(f.frame).padStart(2, '0')}`);
      }
      expectedFrom = range.to + 1;
    }
  }
  assert.equal(expectedFrom, 88);
  const sw3 = meta.frames.find((f) => f.name === 'walk_SW_03');
  assert.deepEqual(sw3, { name: 'walk_SW_03', clip: 'walk', direction: 'SW', frame: 3, sheet: 0, x: (2 + 3) * 16, y: 24, w: 16, h: 24 });
  // plain JSON, stable
  assert.deepEqual(JSON.parse(JSON.stringify(meta)), meta);
  assert.equal(JSON.stringify(toNativeJson(JOB)), JSON.stringify(meta));
});

test('toNativeJson follows layout options, perClip sheets, custom images, trim, hex palettes', () => {
  const layout = layoutSheet(JOB, { perClip: true, padding: 1, margin: 2, powerOfTwo: true });
  const meta = toNativeJson({
    ...JOB, layout, images: ['a.png', 'b.png'], version: '2.3.4', palette: ['#FFF', '112233'],
    trim: { x: 3, y: 4, width: 16, height: 24, sourceWidth: 32, sourceHeight: 40 },
  });
  assert.equal(meta.version, '2.3.4');
  assert.deepEqual(meta.sheets.map((s) => s.image), ['a.png', 'b.png', 'robot_die.png']);
  assert.deepEqual(meta.clips.map((c) => c.sheet), [0, 1, 2]);
  assert.deepEqual(meta.layout, { mode: 'directions-rows', perClip: true, padding: 1, margin: 2, powerOfTwo: true });
  assert.deepEqual(meta.trim, { x: 3, y: 4, sourceWidth: 32, sourceHeight: 40 });
  assert.deepEqual(meta.palette, ['#ffffff', '#112233']);
  assert.equal(meta.frames.find((f) => f.name === 'walk_S_00').sheet, 1);
  assert.deepEqual([meta.frames.find((f) => f.name === 'walk_S_01').x, meta.frames.find((f) => f.name === 'walk_S_01').y], [2 + 17, 2]);
  // job.sheet options are used when no layout is given
  const viaOptions = toNativeJson({ ...JOB, sheet: { mode: 'strip' } });
  assert.equal(viaOptions.layout.mode, 'strip');
  assert.equal(viaOptions.sheets[0].rows, 1);
  assert.equal(toNativeJson({ ...JOB, palette: undefined }).palette, null);
  assert.throws(() => toNativeJson({ ...JOB, frameWidth: 8, layout }), /different frame size/);
  assert.throws(() => toNativeJson({ ...JOB, trim: { x: 1 } }), /job.trim/);
});

function checkAsepriteShape(doc, list, sheetWidth, sheetHeight) {
  assert.deepEqual(Object.keys(doc), ['frames', 'animations', 'meta']);
  for (const key of ['app', 'version', 'image', 'format', 'size', 'scale', 'frameTags']) assert.ok(key in doc.meta, key);
  assert.equal(doc.meta.format, 'RGBA8888');
  assert.equal(doc.meta.scale, '1');
  assert.deepEqual(doc.meta.size, { w: sheetWidth, h: sheetHeight });
  for (const f of list) {
    assert.deepEqual(Object.keys(f.frame), ['x', 'y', 'w', 'h']);
    assert.equal(f.rotated, false);
    assert.equal(typeof f.trimmed, 'boolean');
    assert.deepEqual(Object.keys(f.spriteSourceSize), ['x', 'y', 'w', 'h']);
    assert.deepEqual(Object.keys(f.sourceSize), ['w', 'h']);
    assert.ok(Number.isInteger(f.duration) && f.duration > 0);
    assert.ok(f.frame.x + f.frame.w <= sheetWidth && f.frame.y + f.frame.h <= sheetHeight);
  }
}

test("toAsepriteJson 'hash' has the Aseprite export shape", () => {
  const doc = toAsepriteJson(JOB, 'hash');
  assert.ok(!Array.isArray(doc.frames));
  const names = Object.keys(doc.frames);
  assert.equal(names.length, 88);
  checkAsepriteShape(doc, Object.values(doc.frames), 176, 192);
  assert.deepEqual(doc.frames.walk_SW_03, {
    frame: { x: 80, y: 24, w: 16, h: 24 },
    rotated: false,
    trimmed: false,
    spriteSourceSize: { x: 0, y: 0, w: 16, h: 24 },
    sourceSize: { w: 16, h: 24 },
    duration: 83,
  });
  assert.equal(doc.frames.idle_S_00.duration, 250);
  assert.equal(doc.frames.die_N_02.duration, 100);
  assert.equal(doc.meta.image, 'robot.png');
  assert.equal(doc.meta.app, 'Spritelathe');
  // one tag per clip and direction, indexing the key order
  assert.equal(doc.meta.frameTags.length, 24);
  for (const tag of doc.meta.frameTags) {
    assert.deepEqual(Object.keys(tag), ['name', 'from', 'to', 'direction']);
    assert.equal(tag.direction, 'forward');
    const members = names.slice(tag.from, tag.to + 1);
    assert.ok(members.length > 0 && members.every((n, i) => n === `${tag.name}_${String(i).padStart(2, '0')}`), tag.name);
    assert.deepEqual(doc.animations[tag.name], members);
  }
  assert.deepEqual(doc.meta.frameTags[9], { name: 'walk_SW', from: 22, to: 27, direction: 'forward' });
  assert.equal(toAsepriteJson(JOB).meta.frameTags.length, 24, 'hash is the default');
  assert.equal(JSON.stringify(toAsepriteJson(JOB, 'hash')), JSON.stringify(doc));
});

test("toAsepriteJson 'array' lists the same frames with filenames", () => {
  const hash = toAsepriteJson(JOB, 'hash');
  const doc = toAsepriteJson(JOB, 'array');
  assert.ok(Array.isArray(doc.frames));
  assert.equal(doc.frames.length, 88);
  checkAsepriteShape(doc, doc.frames, 176, 192);
  assert.deepEqual(Object.keys(doc.frames[0]), ['filename', 'frame', 'rotated', 'trimmed', 'spriteSourceSize', 'sourceSize', 'duration']);
  doc.frames.forEach((f, i) => {
    const { filename, ...rest } = f;
    assert.equal(filename, Object.keys(hash.frames)[i]);
    assert.deepEqual(rest, hash.frames[filename]);
  });
  assert.deepEqual(doc.meta, hash.meta);
  for (const tag of doc.meta.frameTags) assert.ok(doc.frames[tag.from].filename.startsWith(tag.name) && doc.frames[tag.to].filename.startsWith(tag.name));
});

test('toAsepriteJson: per-clip sheets, trimmed frames, errors', () => {
  const layout = layoutSheet(JOB, { perClip: true, padding: 2 });
  const job = { ...JOB, layout, trim: { x: 3, y: 4, width: 16, height: 24, sourceWidth: 32, sourceHeight: 40 } };
  const walk = toAsepriteJson(job, 'array', 1);
  assert.equal(walk.meta.image, 'robot_walk.png');
  assert.equal(walk.frames.length, 48);
  assert.deepEqual(walk.meta.size, { w: 6 * 16 + 5 * 2, h: 8 * 24 + 7 * 2 });
  assert.deepEqual(walk.meta.frameTags[0], { name: 'walk_S', from: 0, to: 5, direction: 'forward' });
  assert.equal(walk.meta.frameTags.length, 8);
  assert.deepEqual(walk.frames[7], {
    filename: 'walk_SW_01',
    frame: { x: 18, y: 26, w: 16, h: 24 },
    rotated: false,
    trimmed: true,
    spriteSourceSize: { x: 3, y: 4, w: 16, h: 24 },
    sourceSize: { w: 32, h: 40 },
    duration: 83,
  });
  assert.throws(() => toAsepriteJson(job, 'array', 3), /no sheet 3/);
  assert.throws(() => toAsepriteJson(JOB, 'xml'), /unknown format/);
});

test('metadata can be derived from rendered frames alone and matches the composed sheet', () => {
  const frames = makeFrames(CLIPS, 4);
  const job = { frames, fps: 8 };
  const layout = layoutSheet(job, { padding: 1 });
  const image = composeSheet(frames, layout)[0];
  const meta = toNativeJson({ ...job, layout });
  assert.deepEqual(meta.clips.map((c) => [c.name, c.frameCount, c.fps]), [['idle', 2, 8], ['walk', 5, 8]]);
  assert.deepEqual(meta.directions.map((d) => d.name), ['S', 'W', 'N', 'E']);
  const ase = toAsepriteJson({ ...job, layout }, 'hash');
  for (const frame of frames) {
    const name = `${frame.clip}_${meta.directions[frame.direction].name}_${String(frame.frame).padStart(2, '0')}`;
    const rect = ase.frames[name].frame;
    assert.deepEqual(Array.from(cellPixels(image, rect)), Array.from(frame.rgba), name);
    assert.equal(ase.frames[name].duration, 125);
  }
});
