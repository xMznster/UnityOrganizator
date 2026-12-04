// A very small orthographic box rasterizer. It exists ONLY to draw the concept
// illustration used as the landing-page hero placeholder and the social card.
// It is not the Spritelathe renderer and its output must never be presented as
// product output (see web/spritelathe/assets/gallery/README.md).
import zlib from 'node:zlib';

const rad = (d) => (d * Math.PI) / 180;

// ---- tiny affine maths: m = [r00,r01,r02, r10,r11,r12, r20,r21,r22, tx,ty,tz] ----
const I = [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0];
const mul = (a, b) => {
  const o = new Array(12);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) o[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
    o[9 + r] = a[r * 3] * b[9] + a[r * 3 + 1] * b[10] + a[r * 3 + 2] * b[11] + a[9 + r];
  }
  return o;
};
const T = (x, y, z) => [1, 0, 0, 0, 1, 0, 0, 0, 1, x, y, z];
const RX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c, 0, 0, 0]; };
const RY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c, 0, 0, 0]; };
const pt = (m, p) => [
  m[0] * p[0] + m[1] * p[1] + m[2] * p[2] + m[9],
  m[3] * p[0] + m[4] * p[1] + m[5] * p[2] + m[10],
  m[6] * p[0] + m[7] * p[1] + m[8] * p[2] + m[11],
];
const dir = (m, p) => [
  m[0] * p[0] + m[1] * p[1] + m[2] * p[2],
  m[3] * p[0] + m[4] * p[1] + m[5] * p[2],
  m[6] * p[0] + m[7] * p[1] + m[8] * p[2],
];

export const COLORS = {
  bone: [244, 239, 228], steel: [167, 176, 192], slate: [112, 124, 146], dark: [62, 72, 92],
  amber: [255, 178, 56], amberDark: [184, 112, 15], coolant: [92, 200, 255],
};

/** A small box robot. phase 0..1 = walk cycle position. Front faces +Z, Y is up. */
export function robot(phase = 0) {
  const s = Math.sin(phase * 2 * Math.PI);
  const bob = 0.03 * Math.abs(Math.cos(phase * 2 * Math.PI));
  const root = T(0, bob, 0);
  const parts = [];
  const box = (m, min, max, color) => parts.push({ m, min, max, color, id: parts.length + 1 });
  const C = COLORS;
  // legs (pivot at the hip)
  for (const side of [-1, 1]) {
    const hip = mul(root, mul(T(side * 0.17, 0.58, 0), RX(side * s * 0.62)));
    box(hip, [-0.11, -0.5, -0.12], [0.11, 0, 0.12], C.slate);
    box(hip, [-0.13, -0.58, -0.13], [0.13, -0.46, 0.22], C.dark);
  }
  // torso, backpack
  box(root, [-0.31, 0.56, -0.19], [0.31, 1.08, 0.19], C.steel);
  box(root, [-0.2, 0.66, -0.31], [0.2, 1.0, -0.19], C.amber);
  box(root, [-0.12, 0.7, 0.19], [0.12, 0.88, 0.215], C.amberDark);
  // arms (pivot at the shoulder)
  for (const side of [-1, 1]) {
    const sh = mul(root, mul(T(side * 0.4, 1.02, 0), RX(-side * s * 0.55)));
    box(sh, [-0.085, -0.44, -0.1], [0.085, 0.04, 0.1], C.slate);
    box(sh, [-0.1, -0.56, -0.11], [0.1, -0.42, 0.11], C.amber);
  }
  // head, visor, eyes, antenna
  box(root, [-0.37, 1.12, -0.29], [0.37, 1.66, 0.29], C.bone);
  box(root, [-0.29, 1.24, 0.29], [0.29, 1.54, 0.315], C.dark);
  box(root, [-0.2, 1.33, 0.315], [-0.08, 1.45, 0.335], C.amber);
  box(root, [0.08, 1.33, 0.315], [0.2, 1.45, 0.335], C.amber);
  box(root, [-0.03, 1.66, -0.03], [0.03, 1.84, 0.03], C.slate);
  box(root, [-0.075, 1.82, -0.075], [0.075, 1.97, 0.075], C.amber);
  return parts;
}

const FACES = [ // corner indices (bit 0 = x max, bit 1 = y max, bit 2 = z max) and normal
  { n: [1, 0, 0], v: [1, 3, 7, 5] }, { n: [-1, 0, 0], v: [0, 4, 6, 2] },
  { n: [0, 1, 0], v: [2, 6, 7, 3] }, { n: [0, -1, 0], v: [0, 1, 5, 4] },
  { n: [0, 0, 1], v: [4, 5, 7, 6] }, { n: [0, 0, -1], v: [0, 2, 3, 1] },
];
const LIGHT = (() => { const l = [-0.45, 0.75, 0.55]; const k = Math.hypot(...l); return l.map((v) => v / k); })();

/**
 * Render parts to RGBA.
 * opts: width, height, yaw (deg, 0 = front), pitch (deg above the horizon), scale (px per unit),
 *       originX, originY (screen position of the world origin), mode 'pixel' | 'smooth', ss (supersample)
 */
export function render(parts, opts) {
  const { width, height, yaw = 0, pitch = 30, scale, originX, originY, mode = 'pixel', shadow = true } = opts;
  const ss = mode === 'smooth' ? (opts.ss || 3) : 1;
  const W = width * ss, H = height * ss, S = scale * ss, ox = originX * ss, oy = originY * ss;
  const view = mul(RX(rad(pitch)), RY(rad(-yaw)));
  const col = new Float32Array(W * H * 3), depth = new Float32Array(W * H).fill(-1e9);
  const ids = new Uint16Array(W * H), shade = new Float32Array(W * H);

  for (const part of parts) {
    const m = mul(view, part.m);
    const corners = [];
    for (let i = 0; i < 8; i++) {
      const p = pt(m, [i & 1 ? part.max[0] : part.min[0], i & 2 ? part.max[1] : part.min[1], i & 4 ? part.max[2] : part.min[2]]);
      corners.push([ox + p[0] * S, oy - p[1] * S, p[2]]);
    }
    for (const f of FACES) {
      const n = dir(m, f.n);
      if (n[2] <= 0.001) continue; // faces away from the camera
      const lit = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
      const q = f.v.map((i) => corners[i]);
      for (const tri of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
        const [a, b, c] = tri;
        const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
        if (Math.abs(area) < 1e-9) continue;
        const x0 = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
        const y0 = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
        for (let y = y0; y <= y1; y++) {
          for (let x = x0; x <= x1; x++) {
            const px = x + 0.5, py = y + 0.5;
            const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area;
            const w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area;
            const w2 = 1 - w0 - w1;
            if (w0 < 0 || w1 < 0 || w2 < 0) continue;
            const z = w0 * a[2] + w1 * b[2] + w2 * c[2];
            const k = y * W + x;
            if (z <= depth[k]) continue;
            depth[k] = z; ids[k] = part.id; shade[k] = lit;
            col[k * 3] = part.color[0]; col[k * 3 + 1] = part.color[1]; col[k * 3 + 2] = part.color[2];
          }
        }
      }
    }
  }

  const out = new Uint8ClampedArray(width * height * 4);
  const band = (l) => (l > 0.72 ? 1 : l > 0.34 ? 0.78 : 0.55);
  const OUT = [20, 24, 31];

  // ground shadow first
  if (shadow) {
    const rx = 0.5 * scale, ry = rx * Math.sin(rad(pitch));
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const dx = (x + 0.5 - originX) / rx, dy = (y + 0.5 - originY) / ry;
      if (dx * dx + dy * dy <= 1) { const k = (y * width + x) * 4; out[k] = 8; out[k + 1] = 10; out[k + 2] = 14; out[k + 3] = mode === 'pixel' ? 150 : 110; }
    }
  }

  if (mode === 'pixel') {
    const solid = (x, y) => x >= 0 && y >= 0 && x < W && y < H && ids[y * W + x] !== 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const k = y * W + x;
      if (!ids[k]) continue;
      let f = band(shade[k]);
      let r = col[k * 3] * f, g = col[k * 3 + 1] * f, b = col[k * 3 + 2] * f;
      const edge = !solid(x - 1, y) || !solid(x + 1, y) || !solid(x, y - 1) || !solid(x, y + 1);
      let inner = false;
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
        if (!solid(x + dx, y + dy)) continue;
        const j = (y + dy) * W + x + dx;
        if (ids[j] !== ids[k] && depth[j] - depth[k] > 0.09) inner = true; // we are behind a nearer part
      }
      if (edge) { r = OUT[0]; g = OUT[1]; b = OUT[2]; }
      else if (inner) { r *= 0.5; g *= 0.5; b *= 0.55; }
      const o = k * 4; out[o] = r; out[o + 1] = g; out[o + 2] = b; out[o + 3] = 255;
    }
  } else {
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
        const k = (y * ss + sy) * W + x * ss + sx;
        if (!ids[k]) continue;
        const f = 0.5 + 0.5 * shade[k];
        r += col[k * 3] * f; g += col[k * 3 + 1] * f; b += col[k * 3 + 2] * f; a++;
      }
      if (!a) continue;
      const o = (y * width + x) * 4, cov = a / (ss * ss), under = out[o + 3] / 255;
      out[o] = (r / a) * cov + out[o] * (1 - cov);
      out[o + 1] = (g / a) * cov + out[o + 1] * (1 - cov);
      out[o + 2] = (b / a) * cov + out[o + 2] * (1 - cov);
      out[o + 3] = 255 * (cov + under * (1 - cov));
    }
  }
  return { width, height, rgba: out };
}

/** Copy `src` into `dst` at (x, y), nearest-neighbour upscaled by `k`. */
export function blit(dst, src, x, y, k = 1) {
  for (let sy = 0; sy < src.height; sy++) for (let sx = 0; sx < src.width; sx++) {
    const s = (sy * src.width + sx) * 4;
    if (!src.rgba[s + 3]) continue;
    for (let dy = 0; dy < k; dy++) for (let dx = 0; dx < k; dx++) {
      const X = x + sx * k + dx, Y = y + sy * k + dy;
      if (X < 0 || Y < 0 || X >= dst.width || Y >= dst.height) continue;
      const d = (Y * dst.width + X) * 4;
      dst.rgba[d] = src.rgba[s]; dst.rgba[d + 1] = src.rgba[s + 1]; dst.rgba[d + 2] = src.rgba[s + 2]; dst.rgba[d + 3] = src.rgba[s + 3];
    }
  }
}
export const canvas = (width, height) => ({ width, height, rgba: new Uint8ClampedArray(width * height * 4) });

// ---- PNG (RGBA, 8 bit) ----
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
export function encodePng({ width, height, rgba }) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) Buffer.from(rgba.buffer, y * width * 4, width * 4).copy(raw, y * (width * 4 + 1) + 1);
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}
export const dataUri = (img) => `data:image/png;base64,${encodePng(img).toString('base64')}`;
