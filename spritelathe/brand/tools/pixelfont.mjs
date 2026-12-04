// Spritelathe pixel face: a small bitmap font drawn by hand for this project.
// Not derived from any font file. Used only inside SVG artwork (wordmark, labels in
// rendered images). The website and the app use the system font stack for real text.
//
// Each glyph is a list of rows, top to bottom. '#' = pixel on. Rows 0-6 are the cap /
// ascender box (baseline under row 6), rows 7-8 hold descenders. Missing rows are empty.

const G = {};
const def = (ch, rows) => { G[ch] = rows.trim().split('\n').map((r) => r.trim()); };

// ---- lowercase (x-height 5: rows 2-6) ----
def('a', `....\n....\n.##.\n...#\n.###\n#..#\n.###`);
def('b', `#...\n#...\n###.\n#..#\n#..#\n#..#\n###.`);
def('c', `....\n....\n.###\n#...\n#...\n#...\n.###`);
def('d', `...#\n...#\n.###\n#..#\n#..#\n#..#\n.###`);
def('e', `....\n....\n.##.\n#..#\n####\n#...\n.###`);
def('f', `.##\n#..\n###\n#..\n#..\n#..\n#..`);
def('g', `....\n....\n.###\n#..#\n#..#\n#..#\n.###\n...#\n.##.`);
def('h', `#...\n#...\n###.\n#..#\n#..#\n#..#\n#..#`);
def('i', `#\n.\n#\n#\n#\n#\n#`);
def('j', `.#\n..\n.#\n.#\n.#\n.#\n.#\n.#\n#.`);
def('k', `#...\n#...\n#..#\n#.#.\n##..\n#.#.\n#..#`);
def('l', `#.\n#.\n#.\n#.\n#.\n#.\n.#`);
def('m', `.....\n.....\n##.#.\n#.#.#\n#.#.#\n#.#.#\n#.#.#`);
def('n', `....\n....\n###.\n#..#\n#..#\n#..#\n#..#`);
def('o', `....\n....\n.##.\n#..#\n#..#\n#..#\n.##.`);
def('p', `....\n....\n###.\n#..#\n#..#\n#..#\n###.\n#...\n#...`);
def('q', `....\n....\n.###\n#..#\n#..#\n#..#\n.###\n...#\n...#`);
def('r', `....\n....\n#.##\n##..\n#...\n#...\n#...`);
def('s', `....\n....\n.###\n#...\n.##.\n...#\n###.`);
def('t', `.#.\n.#.\n###\n.#.\n.#.\n.#.\n.##`);
def('u', `....\n....\n#..#\n#..#\n#..#\n#..#\n.###`);
def('v', `.....\n.....\n#...#\n#...#\n.#.#.\n.#.#.\n..#..`);
def('w', `.....\n.....\n#.#.#\n#.#.#\n#.#.#\n#.#.#\n.#.#.`);
def('x', `.....\n.....\n#...#\n.#.#.\n..#..\n.#.#.\n#...#`);
def('y', `....\n....\n#..#\n#..#\n#..#\n#..#\n.###\n...#\n.##.`);
def('z', `....\n....\n####\n...#\n.##.\n#...\n####`);

// ---- uppercase (5 x 7) ----
def('A', `.###.\n#...#\n#...#\n#####\n#...#\n#...#\n#...#`);
def('B', `####.\n#...#\n#...#\n####.\n#...#\n#...#\n####.`);
def('C', `.###.\n#...#\n#....\n#....\n#....\n#...#\n.###.`);
def('D', `####.\n#...#\n#...#\n#...#\n#...#\n#...#\n####.`);
def('E', `#####\n#....\n#....\n####.\n#....\n#....\n#####`);
def('F', `#####\n#....\n#....\n####.\n#....\n#....\n#....`);
def('G', `.###.\n#...#\n#....\n#.###\n#...#\n#...#\n.###.`);
def('H', `#...#\n#...#\n#...#\n#####\n#...#\n#...#\n#...#`);
def('I', `###\n.#.\n.#.\n.#.\n.#.\n.#.\n###`);
def('J', `..##\n...#\n...#\n...#\n...#\n#..#\n.##.`);
def('K', `#...#\n#..#.\n#.#..\n##...\n#.#..\n#..#.\n#...#`);
def('L', `#...\n#...\n#...\n#...\n#...\n#...\n####`);
def('M', `#...#\n##.##\n#.#.#\n#.#.#\n#...#\n#...#\n#...#`);
def('N', `#...#\n##..#\n#.#.#\n#.#.#\n#..##\n#...#\n#...#`);
def('O', `.###.\n#...#\n#...#\n#...#\n#...#\n#...#\n.###.`);
def('P', `####.\n#...#\n#...#\n####.\n#....\n#....\n#....`);
def('Q', `.###.\n#...#\n#...#\n#...#\n#.#.#\n#..#.\n.##.#`);
def('R', `####.\n#...#\n#...#\n####.\n#.#..\n#..#.\n#...#`);
def('S', `.####\n#....\n#....\n.###.\n....#\n....#\n####.`);
def('T', `#####\n..#..\n..#..\n..#..\n..#..\n..#..\n..#..`);
def('U', `#...#\n#...#\n#...#\n#...#\n#...#\n#...#\n.###.`);
def('V', `#...#\n#...#\n#...#\n#...#\n.#.#.\n.#.#.\n..#..`);
def('W', `#...#\n#...#\n#...#\n#.#.#\n#.#.#\n##.##\n#...#`);
def('X', `#...#\n#...#\n.#.#.\n..#..\n.#.#.\n#...#\n#...#`);
def('Y', `#...#\n#...#\n.#.#.\n..#..\n..#..\n..#..\n..#..`);
def('Z', `#####\n....#\n...#.\n..#..\n.#...\n#....\n#####`);

// ---- digits ----
def('0', `.###.\n#...#\n#..##\n#.#.#\n##..#\n#...#\n.###.`);
def('1', `.#.\n##.\n.#.\n.#.\n.#.\n.#.\n###`);
def('2', `.###.\n#...#\n....#\n...#.\n..#..\n.#...\n#####`);
def('3', `####.\n....#\n....#\n.###.\n....#\n....#\n####.`);
def('4', `...#.\n..##.\n.#.#.\n#..#.\n#####\n...#.\n...#.`);
def('5', `#####\n#....\n####.\n....#\n....#\n#...#\n.###.`);
def('6', `.###.\n#....\n#....\n####.\n#...#\n#...#\n.###.`);
def('7', `#####\n....#\n...#.\n..#..\n..#..\n..#..\n..#..`);
def('8', `.###.\n#...#\n#...#\n.###.\n#...#\n#...#\n.###.`);
def('9', `.###.\n#...#\n#...#\n.####\n....#\n....#\n.###.`);

// ---- punctuation ----
def('.', `.\n.\n.\n.\n.\n.\n#`);
def(',', `..\n..\n..\n..\n..\n..\n.#\n#.`);
def(':', `.\n.\n.\n#\n.\n#\n.`);
def('-', `...\n...\n...\n...\n###\n...\n...`);
def('+', `...\n...\n...\n.#.\n###\n.#.\n...`);
def('=', `...\n...\n...\n###\n...\n###\n...`);
def('/', `..#\n..#\n.#.\n.#.\n.#.\n#..\n#..`);
def('x*', `...\n...\n...\n#.#\n.#.\n#.#\n...`); // multiplication sign, typed as '×'
def('·', `.\n.\n.\n.\n#\n.\n.`);
def('>', `.....\n.....\n..#..\n...#.\n#####\n...#.\n..#..`); // arrow, typed as '→'
def('!', `#\n#\n#\n#\n#\n.\n#`);
def('?', `.###.\n#...#\n....#\n...#.\n..#..\n.....\n..#..`);
def('(', `.#\n#.\n#.\n#.\n#.\n#.\n.#`);
def(')', `#.\n.#\n.#\n.#\n.#\n.#\n#.`);
def('%', `#...#\n#..#.\n...#.\n..#..\n.#...\n.#..#\n#...#`);
def('$', `.###.\n#.#.#\n#.#..\n.###.\n..#.#\n#.#.#\n.###.`);
def('&', `.##..\n#..#.\n#.#..\n.#...\n#.#.#\n#..#.\n.##.#`);
def("'", `#\n#\n.\n.\n.\n.\n.`);

// Wider drawings of m and w for the bold style (bold = every pixel doubled to the right,
// which would close the gaps of the regular 5-wide forms).
def('m+', `.......\n.......\n######.\n#..#..#\n#..#..#\n#..#..#\n#..#..#`);
def('w+', `.......\n.......\n#..#..#\n#..#..#\n#..#..#\n#..#..#\n.##.##.`);
def('M+', `#.....#\n##...##\n#.#.#.#\n#..#..#\n#.....#\n#.....#\n#.....#`);
def('W+', `#.....#\n#.....#\n#.....#\n#..#..#\n#.#.#.#\n##...##\n#.....#`);

const ALIAS = { '×': 'x*', '→': '>' };
const BOLD_ALT = { m: 'm+', w: 'w+', M: 'M+', W: 'W+' };
export const ROWS = 9;      // total cell height including descender rows
export const CAP = 7;       // cap / ascender height
export const SPACE = 3;     // width of a space, in cells

/** Lay out a string. Returns { cells: [[x, y], ...], width } in cell units. */
export function layout(text, { tracking = 1, bold = false } = {}) {
  const cells = [];
  let x = 0;
  for (const raw of text) {
    if (raw === ' ') { x += SPACE; continue; }
    const g = G[(bold && BOLD_ALT[raw]) || ALIAS[raw] || raw];
    if (!g) throw new Error(`pixelfont: no glyph for "${raw}"`);
    const w = Math.max(...g.map((r) => r.length));
    const seen = new Set();
    g.forEach((row, y) => {
      for (let i = 0; i < row.length; i++) {
        if (row[i] !== '#') continue;
        for (const dx of bold ? [0, 1] : [0]) {
          const k = `${x + i + dx},${y}`;
          if (!seen.has(k)) { seen.add(k); cells.push([x + i + dx, y]); }
        }
      }
    });
    x += w + (bold ? 1 : 0) + tracking;
  }
  return { cells, width: Math.max(0, x - tracking) };
}

/** Merge cells into horizontal runs: [[x, y, w], ...]. */
export function runs(cells) {
  const byRow = new Map();
  for (const [x, y] of cells) {
    if (!byRow.has(y)) byRow.set(y, []);
    byRow.get(y).push(x);
  }
  const out = [];
  for (const [y, xs] of [...byRow].sort((a, b) => a[0] - b[0])) {
    xs.sort((a, b) => a - b);
    let start = xs[0], prev = xs[0];
    for (let i = 1; i <= xs.length; i++) {
      if (xs[i] === prev + 1) { prev = xs[i]; continue; }
      out.push([start, y, prev - start + 1]);
      start = prev = xs[i];
    }
  }
  return out;
}

/** SVG <path> data for a string, one pixel = `scale` units, top-left at (x, y). */
export function textPath(text, { x = 0, y = 0, scale = 1, tracking = 1, bold = false } = {}) {
  const { cells, width } = layout(text, { tracking, bold });
  const d = runs(cells)
    .map(([cx, cy, w]) => `M${x + cx * scale} ${y + cy * scale}h${w * scale}v${scale}h${-w * scale}z`)
    .join('');
  return { d, width: width * scale, height: ROWS * scale };
}

/** Convenience: a filled <path> element. `anchor` = 'start' | 'middle' | 'end'. */
export function textSvg(text, { x = 0, y = 0, scale = 1, fill = '#fff', tracking = 1, bold = false, anchor = 'start', opacity } = {}) {
  const w = layout(text, { tracking, bold }).width * scale;
  const ox = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  const { d } = textPath(text, { x: Math.round(ox), y, scale, tracking, bold });
  return `<path fill="${fill}"${opacity != null ? ` opacity="${opacity}"` : ''} d="${d}"/>`;
}
