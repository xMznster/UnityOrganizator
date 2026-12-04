// Builds every brand asset from the pixel maps in this file.
//
//   node brand/tools/build-brand.mjs            (run from the spritelathe/ folder)
//
// Writes: brand/logo/*.svg, brand/icon/*, the copies the website uses under
// web/spritelathe/assets/ and web/spritelathe/css/theme.css (a copy of src/app/theme.css).
// Needs Playwright (Chromium) only for the PNG files. Pass --no-png to skip them.
//
// The hero, social card and gallery images of the landing page are real renders made by
// tools/make-store-assets.mjs. This script does not touch them. The old schematic
// placeholders are only drawn with --placeholders, and then only into brand/placeholders/
// (SVG and PNG); they are never written into the website.
import { mkdirSync, writeFileSync, copyFileSync, existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { textSvg, layout, runs } from './pixelfont.mjs';
import { robot, render, blit, canvas, dataUri } from './minirender.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(here, '..', '..');                    // spritelathe/
const BRAND = join(ROOT, 'brand');
const WEB = resolve(ROOT, '..', 'web', 'spritelathe');
const args = new Set(process.argv.slice(2));

// ---------------------------------------------------------------- colours
export const C = {
  ink: '#0D0F13', tile: '#14181F', surface2: '#1B2029', surface3: '#242A35',
  border: '#2B323E', borderStrong: '#3D4655',
  bone: '#F4EFE4', text: '#ECEAE4', muted: '#A9B0BD', faint: '#8A93A3',
  amber: '#FFB238', amberLight: '#FFD98A', amberDark: '#B8700F',
  steel: '#8792A6', steelLight: '#A7B0C0', plate: '#2C3442', coolant: '#5CC8FF',
};

// ---------------------------------------------------------------- helpers
const out = (file, data) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, data); };
const svgDoc = (w, h, body, { vb = `0 0 ${w} ${h}`, crisp = true, title = '' } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}"${crisp ? ' shape-rendering="crispEdges"' : ''}>` +
  (title ? `<title>${title}</title>` : '') + body + '</svg>\n';

/** Pixel map -> one <path> per colour. legend: char -> fill (or { fill, opacity }). */
function mapPaths(map, legend, { s = 1, ox = 0, oy = 0 } = {}) {
  const rows = map.trim().split('\n').map((r) => r.trim());
  const by = new Map();
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.') continue;
      if (!(ch in legend)) throw new Error(`no legend entry for "${ch}"`);
      if (!by.has(ch)) by.set(ch, []);
      by.get(ch).push([x, y]);
    }
  });
  let o = '';
  for (const [ch, cells] of by) {
    const l = typeof legend[ch] === 'string' ? { fill: legend[ch] } : legend[ch];
    const d = runs(cells).map(([x, y, w]) => `M${ox + x * s} ${oy + y * s}h${w * s}v${s}h${-w * s}z`).join('');
    o += `<path fill="${l.fill}"${l.opacity != null ? ` fill-opacity="${l.opacity}"` : ''} d="${d}"/>`;
  }
  return o;
}
/** Cells (x, y, fill) -> paths grouped by fill. */
function cellPaths(cells, { s = 1, ox = 0, oy = 0 } = {}) {
  const by = new Map();
  for (const [x, y, fill] of cells) { if (!by.has(fill)) by.set(fill, []); by.get(fill).push([x, y]); }
  let o = '';
  for (const [fill, list] of by) {
    o += `<path fill="${fill}" d="${runs(list).map(([x, y, w]) => `M${ox + x * s} ${oy + y * s}h${w * s}v${s}h${-w * s}z`).join('')}"/>`;
  }
  return o;
}
const rect = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${extra ? ' ' + extra : ''}/>`;

// ---------------------------------------------------------------- the mark (16 x 16)
// A workpiece on a turntable. The right side comes off as pixels.
const MARK = `
.............P..
.....tttt.......
...tttttttt..P..
.hhtttttttt.p...
.llhhtttthh...P.
.llllhhhhrr.r...
.lllllerrrrr..p.
.lllllerrrr.r...
.lllllerrrrrr...
.lllllerrrrrr...
.lllllerrrrrr...
DDDlllerrrrDDD..
DDDDDlerrDDDDD..
WDDDDDDDDDDDDW..
.WWWDDDDDDWWW...
....WWWWWW......`;
const MARK_DARK = { t: C.amberLight, h: '#FFEFC4', l: C.amber, e: '#FFC764', r: C.amberDark, P: C.amber, p: C.amberLight, D: C.plate, W: C.bone };
const MARK_LIGHT = { ...MARK_DARK, D: C.borderStrong, W: C.tile, p: C.amber };
const MARK_MONO = { t: { fill: 'currentColor', opacity: 0.9 }, h: { fill: 'currentColor' }, e: { fill: 'currentColor', opacity: 0.86 }, l: { fill: 'currentColor', opacity: 0.78 }, r: { fill: 'currentColor', opacity: 0.5 },
  P: { fill: 'currentColor' }, p: { fill: 'currentColor' }, D: { fill: 'currentColor', opacity: 0.26 }, W: { fill: 'currentColor' } };

// ---------------------------------------------------------------- wordmark
const WM = { bold: true, tracking: 1 };
function wordmark(fillA, fillB, { x = 0, y = 0, scale = 1 } = {}) {
  const a = layout('sprite', WM).width;
  return {
    svg: textSvg('sprite', { x, y, scale, fill: fillA, ...WM }) + textSvg('lathe', { x: x + (a + WM.tracking) * scale, y, scale, fill: fillB, ...WM }),
    width: (a + WM.tracking + layout('lathe', WM).width) * scale,
  };
}

function buildLogos() {
  const title = 'Spritelathe';
  out(join(BRAND, 'logo/mark.svg'), svgDoc(64, 64, mapPaths(MARK, MARK_DARK), { vb: '0 0 16 16', title }));
  out(join(BRAND, 'logo/mark-on-light.svg'), svgDoc(64, 64, mapPaths(MARK, MARK_LIGHT), { vb: '0 0 16 16', title }));
  out(join(BRAND, 'logo/mark-mono.svg'), svgDoc(64, 64, mapPaths(MARK, MARK_MONO), { vb: '0 0 16 16', title }));

  const wmD = wordmark(C.bone, C.amber), wmL = wordmark(C.tile, C.amberDark);
  out(join(BRAND, 'logo/wordmark.svg'), svgDoc(wmD.width * 4, 36, wmD.svg, { vb: `0 0 ${wmD.width} 9`, title }));
  out(join(BRAND, 'logo/wordmark-on-light.svg'), svgDoc(wmL.width * 4, 36, wmL.svg, { vb: `0 0 ${wmL.width} 9`, title }));

  // horizontal lockup: mark (16 cells) + 3 cells gap + wordmark, all on one pixel grid
  for (const [name, legend, a, b] of [['lockup', MARK_DARK, C.bone, C.amber], ['lockup-on-light', MARK_LIGHT, C.tile, C.amberDark]]) {
    const wm = wordmark(a, b, { x: 19, y: 5 });
    const w = 19 + wm.width;
    out(join(BRAND, `logo/${name}.svg`), svgDoc(w * 2, 32, mapPaths(MARK, legend) + wm.svg, { vb: `0 0 ${w} 16`, title }));
  }
}

// ---------------------------------------------------------------- icons (favicon, app icon)
function iconSvg(size, { cell, radius, bg = C.tile, grid = false }) {
  const art = cell * 16, o = (size - art) / 2;
  let body = radius != null ? `<rect width="${size}" height="${size}" rx="${radius}" fill="${bg}" shape-rendering="geometricPrecision"/>` : '';
  if (grid) {
    let d = '';
    for (let p = o % cell; p < size; p += cell) d += `M${p} 0v${size}M0 ${p}h${size}`;
    body += `<path d="${d}" stroke="#FFFFFF" stroke-opacity="0.035" stroke-width="1" fill="none"/>`;
  }
  // the artwork is 15 cells wide: nudge it half a cell to the right so it sits centred
  body += mapPaths(MARK, MARK_DARK, { s: cell, ox: o + (radius != null ? cell / 2 : 0), oy: o });
  return svgDoc(size, size, body, { title: 'Spritelathe' });
}
function buildIcons() {
  out(join(BRAND, 'icon/favicon.svg'), svgDoc(32, 32, mapPaths(MARK, MARK_DARK), { vb: '0 0 16 16', title: 'Spritelathe' }));
  out(join(BRAND, 'icon/app-icon.svg'), iconSvg(512, { cell: 24, radius: 104, grid: true }));
  out(join(BRAND, 'icon/apple-touch-icon.svg'), iconSvg(180, { cell: 9, radius: 0 }));
  out(join(BRAND, 'icon/maskable-icon.svg'), iconSvg(512, { cell: 20, radius: 0, grid: true }));
}

// ---------------------------------------------------------------- UI pixel icons (16 x 16)
const UI = { A: C.amber, a: C.amberLight, d: C.amberDark, W: C.bone, S: C.steel, s: C.borderStrong, D: C.plate, C: C.coolant };
const ICONS = {
  // how it works
  'step-drop': `
....aaaa........
..aaaaaaaa......
..AAaaaadd......
..AAAAdddd......
..AAAAdddd......
....AAdd........
................
......W.........
......W.........
....W.W.W.......
.....WWW........
......W.........
.S............S.
.S............S.
.SSSSSSSSSSSSSS.
................`,
  'step-tune': `
................
.........AAA....
.SSSSSSSSAAASSS.
.........AAA....
................
................
...AAA..........
.SSAAASSSSSSSSS.
...AAA..........
................
................
......AAA.......
.SSSSSAAASSSSSS.
......AAA.......
................
................`,
  'step-export': `
................
.SSSS.SSSS.AAAA.
.SSSS.SSSS.AAAA.
.SSSS.SSSS.AAAA.
.SSSS.SSSS.AAAA.
................
.SSSS.AAAA.SSSS.
.SSSS.AAAA.SSSS.
.SSSS.AAAA.SSSS.
.SSSS.AAAA.SSSS.
................
.AAAA.SSSS.SSSS.
.AAAA.SSSS.SSSS.
.AAAA.SSSS.SSSS.
.AAAA.SSSS.SSSS.
................`,
  // features
  'feat-directions': `
.......AA.......
.......AA.......
..SS........SS..
..SS........SS..
................
................
................
AA.....WW.....AA
AA.....WW.....AA
................
................
................
..SS........SS..
..SS........SS..
.......AA.......
.......AA.......`,
  'feat-camera': `
................
................
.......aa.......
.....aaaaaa.....
...aaaaaaaaaa...
.aaaaaaaaaaaaaa.
.AAaaaaaaaaaadd.
.AAAAaaaaaadddd.
.AAAAAAaaaddddd.
.AAAAAAAdddddd..
...AAAAAdddd....
.....AAAdd......
.......Ad.......
................
................
................`,
  'feat-clips': `
................
...AA...........
...AAAA.........
...AAAAAA.......
...AAAAAAAA.....
...AAAAAAAAAA...
...AAAAAAAA.....
...AAAAAA.......
...AAAA.........
...AA...........
................
................
SS.SS.WW.SS.SS..
SS.SS.WW.SS.SS..
................
................`,
  'feat-sheet': `
................
.SSSS.SSSS.SSSS.
.S..S.S..S.S..S.
.S..S.S..S.S..S.
.SSSS.SSSS.SSSS.
................
.SSSS.AAAA.SSSS.
.S..S.AAAA.S..S.
.S..S.AAAA.S..S.
.SSSS.AAAA.SSSS.
................
.SSSS.SSSS.SSSS.
.S..S.S..S.S..S.
.S..S.S..S.S..S.
.SSSS.SSSS.SSSS.
................`,
  'feat-same': `
................
................
................
AAAAAA....AAAAAA
AaaaaA....AaaaaA
AaddaA.WW.AaddaA
AaddaA....AaddaA
AaaaaA.WW.AaaaaA
AAAAAA....AAAAAA
................
................
................
................
................
................
................`,
  'feat-local': `
................
.....WWWWWW.....
....WW....WW....
....WW....WW....
....WW....WW....
..AAAAAAAAAAAA..
..AAAAAAAAAAAA..
..AAAAAddAAAAA..
..AAAAAddAAAAA..
..AAAAAAdAAAAA..
..AAAAAAdAAAAA..
..AAAAAAAAAAAA..
..AAAAAAAAAAAA..
................
................
................`,
  'feat-cli': `
................
SSSSSSSSSSSSSSSS
S..............S
S..............S
S..A...........S
S...A..........S
S....A.........S
S...A..........S
S..A....WWWW...S
S..............S
S..............S
S..............S
SSSSSSSSSSSSSSSS
................
................
................`,
};
const BAYER4 = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
const PICO8 = ['#000000', '#1D2B53', '#7E2553', '#008751', '#AB5236', '#5F574F', '#C2C3C7', '#FFF1E8', '#FF004D', '#FFA300', '#FFEC27', '#00E436', '#29ADFF', '#83769C', '#FF77A8', '#FFCCAA'];

function buildUiIcons() {
  const dir = join(WEB, 'assets/ui');
  for (const [name, map] of Object.entries(ICONS)) out(join(dir, `${name}.svg`), svgDoc(64, 64, mapPaths(map, UI), { vb: '0 0 16 16' }));

  // cel-shaded ball: three bands and a 1 px outline
  { const cells = [];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const dx = x - 7.5, dy = y - 7.5, r = Math.hypot(dx, dy);
      if (r > 7.6) continue;
      if (r > 6.5) { cells.push([x, y, C.tile === '#14181F' ? '#3A2706' : C.plate]); continue; }
      const l = (-dx - dy) / 9.2; // light from the upper left
      cells.push([x, y, l > 0.42 ? C.amberLight : l > -0.25 ? C.amber : C.amberDark]);
    }
    out(join(dir, 'feat-cel.svg'), svgDoc(64, 64, cellPaths(cells), { vb: '0 0 16 16' })); }

  // palette: the 16 PICO-8 colours as 3 x 3 swatches
  { let body = '';
    PICO8.forEach((c, i) => { body += rect(1 + (i % 4) * 4 - 0.5, 1 + Math.floor(i / 4) * 4 - 0.5, 3, 3, c); });
    out(join(dir, 'feat-palette.svg'), svgDoc(64, 64, `<g transform="translate(0 0)">${body}</g>`, { vb: '0 0 16 16' })); }

  // normal-map ball
  { const cells = [];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) {
      const nx = (x - 7.5) / 7.2, ny = (y - 7.5) / 7.2, rr = nx * nx + ny * ny;
      if (rr > 1) continue;
      const nz = Math.sqrt(1 - rr), q = (v) => Math.round((v * 0.5 + 0.5) * 5) / 5 * 255;
      const hex = (v) => Math.round(v).toString(16).padStart(2, '0');
      cells.push([x, y, `#${hex(q(nx))}${hex(q(-ny))}${hex(q(nz))}`.toUpperCase()]);
    }
    out(join(dir, 'feat-normal.svg'), svgDoc(64, 64, cellPaths(cells), { vb: '0 0 16 16' })); }

  // ordered-dither fade used under the hero: 8 cells wide, density rises downwards
  { const cells = [], H = 34;
    for (let y = 0; y < H; y++) for (let x = 0; x < 8; x++) {
      if ((BAYER4[y % 4][x % 4] + 0.5) / 16 < (y + 1) / H) cells.push([x, y, C.tile]);
    }
    out(join(dir, 'dither-fade.svg'), svgDoc(32, H * 4, cellPaths(cells), { vb: `0 0 8 ${H}` })); }

  // pixel digits for the step numbers
  for (const n of ['1', '2', '3']) {
    const w = layout(n, { bold: true }).width;
    out(join(dir, `num-${n}.svg`), svgDoc(w * 4, 28, textSvg(n, { fill: C.amber, bold: true }), { vb: `0 0 ${w} 7` }));
  }
}

// ---------------------------------------------------------------- placeholder artwork
const checker = (id, size, a, b) =>
  `<pattern id="${id}" width="${size * 2}" height="${size * 2}" patternUnits="userSpaceOnUse"><rect width="${size * 2}" height="${size * 2}" fill="${a}"/><rect width="${size}" height="${size}" fill="${b}"/><rect x="${size}" y="${size}" width="${size}" height="${size}" fill="${b}"/></pattern>`;
const gridLines = (x, y, w, h, step, stroke, opacity = 1) => {
  let d = '';
  for (let p = step; p < w; p += step) d += `M${x + p} ${y}v${h}`;
  for (let p = step; p < h; p += step) d += `M${x} ${y + p}h${w}`;
  return `<path d="${d}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="1" fill="none"/>`;
};
const chip = (x, y, label, { fill = C.surface2, color = C.muted, stroke = C.border } = {}) => {
  const w = layout(label).width * 2 + 24;
  return { svg: rect(x, y, w, 30, fill, `stroke="${stroke}"`) + textSvg(label, { x: x + 12, y: y + 8, scale: 2, fill: color }), width: w };
};
const SPRITE = { width: 48, height: 48, pitch: 30, scale: 21, originX: 24, originY: 43, mode: 'pixel' };

function heroSvg() {
  const W = 1200, H = 900, cols = 6, rowsN = 8, k = 2;
  const sheet = canvas(48 * cols, 48 * rowsN);
  for (let d = 0; d < rowsN; d++) for (let f = 0; f < cols; f++) blit(sheet, render(robot(f / cols), { ...SPRITE, yaw: d * 45 }), f * 48, d * 48);
  const big = render(robot(0.1), { width: 460, height: 500, yaw: 32, pitch: 30, scale: 205, originX: 230, originY: 440, mode: 'smooth', shadow: false });

  const sx = 588, sy = 108, sw = 48 * cols * k, sh = 48 * rowsN * k;
  const cx = 258, cy = 592; // turntable centre = origin of the big render
  let b = `<defs>${checker('ck', 16, '#1D222B', '#252B36')}</defs>`;
  b += `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${C.tile}" stroke="${C.border}" shape-rendering="geometricPrecision"/>`;

  // left: the model on a turntable
  b += textSvg('3D MODEL', { x: 48, y: 44, scale: 3, fill: C.text, bold: true });
  b += textSvg('GLB · GLTF · FBX · OBJ', { x: 48, y: 82, scale: 2, fill: C.faint });
  b += `<g shape-rendering="geometricPrecision"><ellipse cx="${cx}" cy="${cy + 14}" rx="212" ry="106" fill="#0F1217"/><ellipse cx="${cx}" cy="${cy}" rx="212" ry="106" fill="${C.surface2}" stroke="${C.borderStrong}" stroke-width="2"/><ellipse cx="${cx}" cy="${cy}" rx="150" ry="75" fill="none" stroke="${C.border}" stroke-width="2" stroke-dasharray="4 8"/></g>`;
  for (let d = 0; d < 8; d++) {
    const a = (d * Math.PI) / 4, tx = Math.round(cx + 190 * Math.sin(a)), ty = Math.round(cy + 95 * Math.cos(a));
    b += rect(tx - 6, ty - 6, 12, 12, d === 0 ? C.amber : C.borderStrong);
  }
  b += `<ellipse cx="${cx}" cy="${cy}" rx="92" ry="46" fill="#0A0C10" fill-opacity="0.55" shape-rendering="geometricPrecision"/>`;
  b += `<image x="${cx - 230}" y="${cy - 440}" width="460" height="500" href="${dataUri(big)}"/>`;
  let x = 48;
  for (const label of ['THREE-QUARTER', '8 DIRECTIONS']) { const c = chip(x, 756, label); b += c.svg; x += c.width + 10; }
  x = 48;
  for (const label of ['6 FRAMES', '48 PX', '1 PX OUTLINE']) { const c = chip(x, 796, label); b += c.svg; x += c.width + 10; }

  // arrow
  b += textSvg('→', { x: 496, y: 428, scale: 10, fill: C.amber, bold: true });

  // right: the sprite sheet
  b += textSvg('SPRITE SHEET', { x: sx, y: 44, scale: 3, fill: C.text, bold: true });
  b += textSvg('8 DIRECTIONS × 6 FRAMES · PNG + JSON', { x: sx, y: 82, scale: 2, fill: C.faint });
  b += rect(sx, sy, sw, sh, 'url(#ck)');
  b += gridLines(sx, sy, sw, sh, 96, C.borderStrong, 0.7);
  b += `<image x="${sx}" y="${sy}" width="${sw}" height="${sh}" href="${dataUri(sheet)}" image-rendering="pixelated"/>`;
  b += `<rect x="${sx - 0.5}" y="${sy - 0.5}" width="${sw + 1}" height="${sh + 1}" fill="none" stroke="${C.borderStrong}"/>`;
  return svgDoc(W, H, b);
}

function ogSvg() {
  const W = 1200, H = 630;
  let b = `<defs>${checker('ck', 16, '#1D222B', '#252B36')}</defs>` + rect(0, 0, W, H, C.ink) + gridLines(0, 0, W, H, 48, '#FFFFFF', 0.03);
  b += mapPaths(MARK, MARK_DARK, { s: 6, ox: 72, oy: 64 });
  b += wordmark(C.bone, C.amber, { x: 72 + 19 * 6, y: 64 + 5 * 6, scale: 6 }).svg;
  b += textSvg('Turn 3D models into', { x: 72, y: 214, scale: 7, fill: C.text, bold: true });
  b += textSvg('pixel-art sprite sheets.', { x: 72, y: 290, scale: 7, fill: C.text, bold: true });
  b += textSvg('RUNS IN YOUR BROWSER · NOTHING IS UPLOADED', { x: 72, y: 382, scale: 3, fill: C.amber });
  const strip = canvas(48 * 11, 48);
  for (let d = 0; d < 11; d++) blit(strip, render(robot(d / 11 + 0.05), { ...SPRITE, yaw: (d % 8) * 45 }), d * 48, 0);
  b += rect(72, 462, 1056, 96, 'url(#ck)') + gridLines(72, 462, 1056, 96, 96, C.borderStrong, 0.7);
  b += `<image x="72" y="462" width="1056" height="96" href="${dataUri(strip)}" image-rendering="pixelated"/>`;
  b += `<rect x="71.5" y="461.5" width="1057" height="97" fill="none" stroke="${C.borderStrong}"/>`;
  return svgDoc(W, H, b);
}

// Gallery placeholders are schematic on purpose: they show the layout of the image
// that belongs there and say "sample render pending". They contain no fake output.
const GALLERY = [
  { file: 'knight-walk-8dir', title: 'WALK CYCLE SHEET', sub: '8 DIRECTIONS × 8 FRAMES · 64 PX', cells: { cols: 8, rows: 8, size: 52 } },
  { file: 'taxi-isometric-8dir', title: 'ISOMETRIC DIRECTIONS', sub: '8 DIRECTIONS · ONE FRAME EACH', cells: { cols: 4, rows: 2, size: 130 } },
  { file: 'mage-palettes', title: 'ONE FRAME, SIX PALETTES', sub: 'PICO-8 · GAME BOY · DB16 · ENDESGA 32 · SWEETIE 16 · AUTO', cells: { cols: 3, rows: 2, size: 150 } },
  { file: 'knight-style-steps', title: 'STYLE STEPS', sub: 'FLAT · CEL BANDS · OUTLINE · PALETTE + DITHER', cells: { cols: 4, rows: 1, size: 180 } },
  { file: 'skeleton-normal-depth', title: 'COLOUR, NORMAL, DEPTH', sub: 'THREE SHEETS FOR 2D LIGHTING', cells: { cols: 6, rows: 3, size: 110 }, tint: ['#1D222B', '#23234A', '#22252B'] },
  { file: 'rogue-side-run', title: 'SIDE VIEW RUN CYCLE', sub: '1 DIRECTION × 8 FRAMES · 96 PX', cells: { cols: 8, rows: 1, size: 100 } },
];
function gallerySvg(g) {
  const W = 960, H = 720, { cols, rows, size } = g.cells;
  const gw = cols * size, gh = rows * size, gx = Math.round((W - gw) / 2), gy = Math.round((H - 150 - gh) / 2) + 24;
  let b = `<defs>${checker('ck', 16, '#171B22', '#1D222B')}</defs>` + rect(0, 0, W, H, C.tile);
  b += `<rect x="12.5" y="12.5" width="${W - 25}" height="${H - 25}" fill="none" stroke="${C.borderStrong}" stroke-dasharray="6 6"/>`;
  for (let r = 0; r < rows; r++) b += rect(gx, gy + r * size, gw, size, g.tint ? g.tint[r] : 'url(#ck)');
  b += gridLines(gx, gy, gw, gh, size, C.borderStrong, 0.8);
  b += `<rect x="${gx - 0.5}" y="${gy - 0.5}" width="${gw + 1}" height="${gh + 1}" fill="none" stroke="${C.borderStrong}"/>`;
  b += textSvg(g.title, { x: W / 2, y: H - 132, scale: 4, fill: C.text, bold: true, anchor: 'middle' });
  b += textSvg(g.sub, { x: W / 2, y: H - 84, scale: 2, fill: C.muted, anchor: 'middle' });
  b += textSvg('SAMPLE RENDER PENDING', { x: W / 2, y: H - 50, scale: 2, fill: C.amber, anchor: 'middle' });
  return svgDoc(W, H, b);
}

// ---------------------------------------------------------------- PNG rendering
async function renderPngs(jobs) {
  const require = createRequire(import.meta.url);
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  for (const { svg, file, width, height, transparent = false } of jobs) {
    const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><html><body style="margin:0;background:${transparent ? 'transparent' : '#000'}">${svg}</body></html>`);
    await page.locator('svg').first().evaluate((el, [w, h]) => { el.setAttribute('width', w); el.setAttribute('height', h); el.style.display = 'block'; }, [width, height]);
    mkdirSync(dirname(file), { recursive: true });
    await page.screenshot({ path: file, omitBackground: transparent, clip: { x: 0, y: 0, width, height } });
    await page.close();
    console.log('png', file.replace(resolve(ROOT, '..') + '/', ''));
  }
  await browser.close();
}

// ---------------------------------------------------------------- main
buildLogos();
buildIcons();
buildUiIcons();

const read = (f) => readFileSync(f, 'utf8');
const jobs = [
  { svg: read(join(BRAND, 'icon/favicon.svg')), file: join(BRAND, 'icon/favicon-32.png'), width: 32, height: 32, transparent: true },
  { svg: read(join(BRAND, 'icon/apple-touch-icon.svg')), file: join(BRAND, 'icon/apple-touch-icon-180.png'), width: 180, height: 180 },
  { svg: read(join(BRAND, 'icon/app-icon.svg')), file: join(BRAND, 'icon/app-icon-512.png'), width: 512, height: 512, transparent: true },
  { svg: read(join(BRAND, 'icon/maskable-icon.svg')), file: join(BRAND, 'icon/maskable-icon-512.png'), width: 512, height: 512 },
];
if (args.has('--placeholders')) {
  const ph = join(BRAND, 'placeholders');
  out(join(ph, 'hero.svg'), heroSvg());
  out(join(ph, 'og.svg'), ogSvg());
  jobs.push({ svg: read(join(ph, 'hero.svg')), file: join(ph, 'hero.png'), width: 1200, height: 900, transparent: true });
  jobs.push({ svg: read(join(ph, 'og.svg')), file: join(ph, 'og.png'), width: 1200, height: 630 });
  for (const g of GALLERY) {
    out(join(ph, `gallery-${g.file}.svg`), gallerySvg(g));
    jobs.push({ svg: read(join(ph, `gallery-${g.file}.svg`)), file: join(ph, `gallery-${g.file}.png`), width: 960, height: 720 });
  }
}
if (!args.has('--no-png')) await renderPngs(jobs);

// copies used by the website
const copies = [
  ['logo/lockup.svg', 'assets/brand/lockup.svg'], ['logo/mark.svg', 'assets/brand/mark.svg'],
  ['icon/favicon.svg', 'assets/brand/favicon.svg'], ['icon/favicon-32.png', 'assets/brand/favicon-32.png'],
  ['icon/apple-touch-icon-180.png', 'assets/brand/apple-touch-icon.png'], ['icon/app-icon-512.png', 'assets/brand/icon-512.png'],
];
for (const [from, to] of copies) {
  if (!existsSync(join(BRAND, from))) continue;
  mkdirSync(dirname(join(WEB, to)), { recursive: true });
  copyFileSync(join(BRAND, from), join(WEB, to));
}
const theme = join(ROOT, 'src/app/theme.css');
if (existsSync(theme)) { mkdirSync(join(WEB, 'css'), { recursive: true }); copyFileSync(theme, join(WEB, 'css/theme.css')); }
console.log('brand assets built');
