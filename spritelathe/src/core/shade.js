// G-buffer -> shaded colour, downsampling to frame size, and the output-resolution
// passes (clean-up, colour adjustments, inner lines, outline, ground shadow, maps).
//
// All colour maths is done on sRGB bytes with plain arithmetic: light bands multiply
// the surface colour the way a pixel artist picks a darker ramp entry, and the result
// is identical on every JavaScript engine (no Math.pow / sin / cos in here).

import { sinCosDeg, viewBasis } from './math.js';

// Pixel classes in the output mask.
export const PIXEL_EMPTY = 0;
export const PIXEL_SPRITE = 1;
export const PIXEL_OUTLINE = 2;
export const PIXEL_SHADOW = 3;

// Multipliers for the darkest band (cool) and the brightest band (warm) at hueShift = 1.
const COOL = [0.72, 0.9, 1.22];
const WARM = [1.07, 1.02, 0.86];
// Tint applied to automatically darkened line colours.
const LINE_TINT = [0.94, 0.9, 1.1];

/** '#rgb' or '#rrggbb' (the '#' is optional) -> [r, g, b] bytes. Throws on anything else. */
export function parseColor(hex) {
  if (typeof hex !== 'string') throw new Error(`Invalid colour: ${hex}`);
  let s = hex.charAt(0) === '#' ? hex.slice(1) : hex;
  if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
  if (s.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(s)) throw new Error(`Invalid colour: "${hex}" (use #rrggbb)`);
  const n = parseInt(s, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Unit vector pointing from the surface towards the light, in view space
 * (x right, y up, z towards the camera).
 *
 * lightSpace 'camera': the azimuth is relative to the camera yaw, so every direction of
 *   a sheet is lit from the same side of the screen. Azimuth 0 = light behind the camera,
 *   90 = from screen right, -90 = from screen left. Elevation is measured from the
 *   world's ground plane (90 = straight above the model), whatever the camera pitch.
 * lightSpace 'world': the light is fixed to the model. Azimuth 0 = from the model's
 *   front (+Z), 90 = from +X.
 */
export function lightDirectionView(view, style) {
  const [sa, ca] = sinCosDeg(style.lightAzimuth);
  const [se, ce] = sinCosDeg(style.lightElevation);
  let wx, wz;
  if (style.lightSpace === 'world') {
    wx = sa * ce;
    wz = ca * ce;
  } else {
    const [sy, cy] = sinCosDeg(view.yaw);
    // horizontal camera axes: right = (cy, 0, -sy), towards camera = (sy, 0, cy)
    wx = sa * ce * cy + ca * ce * sy;
    wz = -sa * ce * sy + ca * ce * cy;
  }
  const wy = se;
  const { right, up, back } = viewBasis(view.yaw, view.pitch);
  return [
    right[0] * wx + right[1] * wy + right[2] * wz,
    up[0] * wx + up[1] * wy + up[2] * wz,
    back[0] * wx + back[1] * wy + back[2] * wz,
  ];
}

/**
 * Quantise a light value 0..1 into `bands` levels and return 0..1 (0 = darkest band).
 * bands 0 = smooth (no quantisation), 1 = flat (always fully lit).
 */
export function bandLevel(value, bands) {
  if (bands <= 0) return value < 0 ? 0 : value > 1 ? 1 : value;
  if (bands === 1) return 1;
  let level = Math.floor(value * bands);
  if (level > bands - 1) level = bands - 1;
  if (level < 0) level = 0;
  return level / (bands - 1);
}

/**
 * Shade every covered G-buffer pixel into `out` (RGB bytes, 3 per pixel).
 * @param {object} g          G-buffer from rasterize()
 * @param {object[]} materials
 * @param {number[]} light    from lightDirectionView()
 * @param {object} style      resolved style (render.js resolveStyle)
 * @param {Uint8Array} out    at least g.width * g.height * 3
 */
export function shadeGBuffer(g, materials, light, style, out) {
  const n = g.width * g.height;
  const albedo = g.albedo;
  const normal = g.normal;
  const materialId = g.materialId;
  const lx = light[0], ly = light[1], lz = light[2];
  const ambient = style.ambient;
  const direct = (1 - ambient) * style.lightIntensity;
  const bands = style.bands;
  const dark = style.shadowDarkness;
  const shift = style.hueShift;
  const rim = style.rim;
  const rimWidth = style.rimWidth;
  const coolR = 1 + (COOL[0] - 1) * shift, coolG = 1 + (COOL[1] - 1) * shift, coolB = 1 + (COOL[2] - 1) * shift;
  const warmR = 1 + (WARM[0] - 1) * shift, warmG = 1 + (WARM[1] - 1) * shift, warmB = 1 + (WARM[2] - 1) * shift;

  // Per-band multipliers (bands >= 1).
  const lutSize = bands >= 1 ? bands : 0;
  const lutR = new Float64Array(lutSize);
  const lutG = new Float64Array(lutSize);
  const lutB = new Float64Array(lutSize);
  for (let i = 0; i < lutSize; i++) {
    const q = bands === 1 ? 1 : i / (bands - 1);
    const m = 1 - dark * (1 - q);
    lutR[i] = m * (coolR + (warmR - coolR) * q);
    lutG[i] = m * (coolG + (warmG - coolG) * q);
    lutB[i] = m * (coolB + (warmB - coolB) * q);
  }

  let lastMaterial = -1;
  let unlit = false;
  let er = 0, eg = 0, eb = 0;

  for (let i = 0; i < n; i++) {
    const o4 = i * 4;
    if (albedo[o4 + 3] === 0) continue;
    const o3 = i * 3;
    let r = albedo[o4], gg = albedo[o4 + 1], b = albedo[o4 + 2];
    const mi = materialId[i];
    if (mi !== lastMaterial) {
      lastMaterial = mi;
      const m = materials[mi];
      unlit = !!(m && m.unlit);
      const e = m && m.emissive;
      er = e ? e[0] * 255 : 0;
      eg = e ? e[1] * 255 : 0;
      eb = e ? e[2] * 255 : 0;
    }
    if (!unlit) {
      const nz = normal[o3 + 2];
      const ndl = normal[o3] * lx + normal[o3 + 1] * ly + nz * lz;
      let value = ambient + (ndl > 0 ? ndl * direct : 0);
      if (value > 1) value = 1;
      if (bands >= 1) {
        let level = Math.floor(value * bands);
        if (level > bands - 1) level = bands - 1;
        r *= lutR[level];
        gg *= lutG[level];
        b *= lutB[level];
      } else {
        const m = 1 - dark * (1 - value);
        r *= m * (coolR + (warmR - coolR) * value);
        gg *= m * (coolG + (warmG - coolG) * value);
        b *= m * (coolB + (warmB - coolB) * value);
      }
      if (rim > 0 && nz < rimWidth && nz >= 0 && ndl > 0) {
        r += (255 - r) * rim;
        gg += (255 - gg) * rim;
        b += (255 - b) * rim;
      }
    }
    r += er;
    gg += eg;
    b += eb;
    out[o3] = r > 255 ? 255 : r + 0.5;
    out[o3 + 1] = gg > 255 ? 255 : gg + 0.5;
    out[o3 + 2] = b > 255 ? 255 : b + 0.5;
  }
}

/** Buffers for one output-resolution frame. `rgba` is allocated fresh by render.js. */
export function createOutput() {
  return {
    width: 0,
    height: 0,
    rgba: null,
    mask: new Uint8Array(0),
    objectId: new Uint16Array(0),
    depth: new Float32Array(0),
    normal: new Float32Array(0),
    marks: new Uint8Array(0),
    tmp: new Uint8ClampedArray(0),
  };
}

export function resizeOutput(o, width, height) {
  const n = width * height;
  if (o.mask.length !== n) {
    o.mask = new Uint8Array(n);
    o.objectId = new Uint16Array(n);
    o.depth = new Float32Array(n);
    o.normal = new Float32Array(n * 3);
    o.marks = new Uint8Array(n);
    o.tmp = new Uint8ClampedArray(n * 4);
  } else {
    o.mask.fill(0);
  }
  o.width = width;
  o.height = height;
}

const blockColor = new Int32Array(16);
const blockIndex = new Int32Array(16);

/**
 * Reduce the supersampled shaded image to frame size.
 * A pixel is opaque when at least style.coverage of its sub-samples are covered.
 * mode 'dominant': the most frequent colour among the covered sub-samples (ties go to
 *   the colour nearest the block average, then to the first in scan order);
 * 'average': the mean of the covered sub-samples; 'center': the centre sub-sample.
 * Object id and depth come from one representative sub-sample; the normal is the
 * average over the sub-samples of that object.
 */
export function downsample(g, shaded, ss, style, o) {
  const width = o.width;
  const height = o.height;
  const W = g.width;
  const albedo = g.albedo;
  const total = ss * ss;
  let need = Math.ceil(style.coverage * total - 1e-9);
  if (need < 1) need = 1;
  const mode = style.downsample;
  const rgba = o.rgba;
  const centerOffset = Math.floor(ss / 2);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let count = 0;
      let sr = 0, sg = 0, sb = 0;
      const baseX = x * ss;
      const baseY = y * ss;
      for (let sy = 0; sy < ss; sy++) {
        let idx = (baseY + sy) * W + baseX;
        for (let sx = 0; sx < ss; sx++, idx++) {
          if (albedo[idx * 4 + 3] === 0) continue;
          const o3 = idx * 3;
          const r = shaded[o3], gg = shaded[o3 + 1], b = shaded[o3 + 2];
          blockColor[count] = (r << 16) | (gg << 8) | b;
          blockIndex[count] = idx;
          sr += r; sg += gg; sb += b;
          count++;
        }
      }
      if (count < need) continue;

      let rep = blockIndex[0]; // representative sub-sample
      let color = blockColor[0];
      const centerIdx = (baseY + centerOffset) * W + baseX + centerOffset;
      const centerCovered = albedo[centerIdx * 4 + 3] !== 0;

      if (mode === 'center' && centerCovered) {
        rep = centerIdx;
        color = (shaded[rep * 3] << 16) | (shaded[rep * 3 + 1] << 8) | shaded[rep * 3 + 2];
      } else if (mode === 'average') {
        color = (Math.round(sr / count) << 16) | (Math.round(sg / count) << 8) | Math.round(sb / count);
        rep = centerCovered ? centerIdx : blockIndex[0];
      } else if (count > 1) {
        let best = 0, bestDist = 0;
        const ar = sr / count, ag = sg / count, ab = sb / count;
        for (let i = 0; i < count; i++) {
          const c = blockColor[i];
          let seen = false;
          for (let j = 0; j < i; j++) if (blockColor[j] === c) { seen = true; break; }
          if (seen) continue;
          let votes = 1;
          for (let j = i + 1; j < count; j++) if (blockColor[j] === c) votes++;
          if (votes < best) continue;
          const dr = ((c >> 16) & 255) - ar, dg = ((c >> 8) & 255) - ag, db = (c & 255) - ab;
          const dist = dr * dr + dg * dg + db * db;
          if (votes > best || dist < bestDist) {
            best = votes;
            bestDist = dist;
            color = c;
            rep = blockIndex[i];
          }
          if (votes === count) break;
        }
      }

      const p = y * width + x;
      const p4 = p * 4;
      rgba[p4] = (color >> 16) & 255;
      rgba[p4 + 1] = (color >> 8) & 255;
      rgba[p4 + 2] = color & 255;
      rgba[p4 + 3] = 255;
      o.mask[p] = PIXEL_SPRITE;
      const id = g.objectId[rep];
      o.objectId[p] = id;
      o.depth[p] = g.depth[rep];
      let nx = 0, ny = 0, nz = 0;
      for (let i = 0; i < count; i++) {
        const idx = blockIndex[i];
        if (g.objectId[idx] !== id) continue;
        nx += g.normal[idx * 3];
        ny += g.normal[idx * 3 + 1];
        nz += g.normal[idx * 3 + 2];
      }
      const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (length > 1e-9) {
        o.normal[p * 3] = nx / length;
        o.normal[p * 3 + 1] = ny / length;
        o.normal[p * 3 + 2] = nz / length;
      } else {
        o.normal[p * 3] = g.normal[rep * 3];
        o.normal[p * 3 + 1] = g.normal[rep * 3 + 1];
        o.normal[p * 3 + 2] = g.normal[rep * 3 + 2];
      }
    }
  }
}

function clearPixel(o, p) {
  o.mask[p] = PIXEL_EMPTY;
  o.rgba[p * 4] = 0;
  o.rgba[p * 4 + 1] = 0;
  o.rgba[p * 4 + 2] = 0;
  o.rgba[p * 4 + 3] = 0;
}

/**
 * Clean-up at output resolution, before lines are drawn:
 *  - sprite pixels with no opaque neighbour among the 8 around them are removed;
 *  - a sprite pixel whose colour differs from all four direct neighbours, when at least
 *    three of those share one colour, takes that colour (single-pixel speckle).
 * Decisions are taken on the state before the pass, so the result does not depend on
 * scan order. Returns the number of pixels changed.
 */
export function cleanupPixels(o) {
  const { width, height, mask, rgba, marks } = o;
  let changed = 0;
  marks.fill(0);
  const key = (p) => (rgba[p * 4] << 16) | (rgba[p * 4 + 1] << 8) | rgba[p * 4 + 2];
  const replacement = o.tmp;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      if (mask[p] !== PIXEL_SPRITE) continue;
      let neighbours = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if ((dx === 0 && dy === 0) || xx < 0 || xx >= width) continue;
          if (mask[yy * width + xx] === PIXEL_SPRITE) neighbours++;
        }
      }
      if (neighbours === 0) {
        marks[p] = 1;
        continue;
      }
      if (x === 0 || y === 0 || x === width - 1 || y === height - 1) continue;
      const l = p - 1, r = p + 1, u = p - width, d = p + width;
      if (mask[l] !== PIXEL_SPRITE || mask[r] !== PIXEL_SPRITE || mask[u] !== PIXEL_SPRITE || mask[d] !== PIXEL_SPRITE) continue;
      const own = key(p);
      const kl = key(l), kr = key(r), ku = key(u), kd = key(d);
      if (own === kl || own === kr || own === ku || own === kd) continue;
      let source = -1;
      if (kl === kr && (kl === ku || kl === kd)) source = l;
      else if (ku === kd && (ku === kl || ku === kr)) source = u;
      if (source < 0) continue;
      marks[p] = 2;
      replacement[p * 4] = rgba[source * 4];
      replacement[p * 4 + 1] = rgba[source * 4 + 1];
      replacement[p * 4 + 2] = rgba[source * 4 + 2];
    }
  }
  for (let p = 0; p < width * height; p++) {
    if (marks[p] === 1) {
      clearPixel(o, p);
      changed++;
    } else if (marks[p] === 2) {
      rgba[p * 4] = replacement[p * 4];
      rgba[p * 4 + 1] = replacement[p * 4 + 1];
      rgba[p * 4 + 2] = replacement[p * 4 + 2];
      changed++;
    }
  }
  return changed;
}

/**
 * 3x4 colour matrix (row-major, bytes in / bytes out) for the colour adjustments,
 * or null when they are all neutral. Order: hue, saturation, contrast, brightness.
 */
export function colorMatrix(style) {
  const hue = style.hue, sat = style.saturation, con = style.contrast, bri = style.brightness;
  if (hue === 0 && sat === 1 && con === 1 && bri === 0) return null;
  const [s, c] = sinCosDeg(hue);
  const lr = 0.213, lg = 0.715, lb = 0.072;
  // hue rotation around the grey axis (luma preserving)
  const h = [
    lr + c * (1 - lr) - s * lr, lg - c * lg - s * lg, lb - c * lb + s * (1 - lb),
    lr - c * lr + s * 0.143, lg + c * (1 - lg) + s * 0.14, lb - c * lb - s * 0.283,
    lr - c * lr - s * (1 - lr), lg - c * lg + s * lg, lb + c * (1 - lb) + s * lb,
  ];
  // saturation: out = luma + (in - luma) * sat
  const sm = [
    lr + (1 - lr) * sat, lg - lg * sat, lb - lb * sat,
    lr - lr * sat, lg + (1 - lg) * sat, lb - lb * sat,
    lr - lr * sat, lg - lg * sat, lb + (1 - lb) * sat,
  ];
  const m = new Float64Array(12);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      m[row * 4 + col] = con * (sm[row * 3] * h[col] + sm[row * 3 + 1] * h[3 + col] + sm[row * 3 + 2] * h[6 + col]);
    }
    m[row * 4 + 3] = 127.5 * (1 - con) + bri * 255;
  }
  return m;
}

/** Apply saturation / contrast / brightness / hue to the sprite pixels. */
export function adjustColors(o, style) {
  const m = colorMatrix(style);
  if (!m) return;
  const { rgba, mask } = o;
  for (let p = 0, n = o.width * o.height; p < n; p++) {
    if (mask[p] !== PIXEL_SPRITE) continue;
    const i = p * 4;
    const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
    rgba[i] = m[0] * r + m[1] * g + m[2] * b + m[3];
    rgba[i + 1] = m[4] * r + m[5] * g + m[6] * b + m[7];
    rgba[i + 2] = m[8] * r + m[9] * g + m[10] * b + m[11];
  }
}

function darkTint(value, amount, channel) {
  return value * (1 - amount) * (1 + (LINE_TINT[channel] - 1) * amount);
}

/**
 * Inner lines: where two neighbouring sprite pixels belong to different objects, or
 * their depth differs by more than innerDepth * worldHeight, or their normals differ by
 * more than innerNormal degrees, the pixel that is further from the camera becomes a
 * line pixel (so the nearer shape keeps its full silhouette).
 */
export function drawInnerLines(o, style, worldHeight) {
  if (!style.innerLines) return;
  const { width, height, mask, objectId, depth, normal, rgba, marks } = o;
  const byObject = style.innerObject;
  const depthLimit = style.innerDepth > 0 ? style.innerDepth * worldHeight : Infinity;
  const useNormal = style.innerNormal > 0;
  const cosLimit = useNormal ? sinCosDeg(style.innerNormal)[1] : -2;
  const objectDepth = style.innerObjectDepth * worldHeight;
  marks.fill(0);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      if (mask[p] !== PIXEL_SPRITE) continue;
      for (let k = 0; k < 2; k++) {
        if (k === 0 ? x + 1 >= width : y + 1 >= height) continue;
        const q = k === 0 ? p + 1 : p + width;
        if (mask[q] !== PIXEL_SPRITE) continue;
        const dz = depth[p] - depth[q];
        const gap = dz < 0 ? -dz : dz;
        let edge = gap > depthLimit;
        if (!edge && byObject && objectId[p] !== objectId[q] && gap >= objectDepth) edge = true;
        if (!edge && useNormal) {
          const d = normal[p * 3] * normal[q * 3] + normal[p * 3 + 1] * normal[q * 3 + 1] + normal[p * 3 + 2] * normal[q * 3 + 2];
          if (d < cosLimit) edge = true;
        }
        if (edge) marks[dz < 0 ? p : q] = 1;
      }
    }
  }
  // A line pixel with no other line pixel around it is a dot, not a line: drop it.
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      if (marks[p] !== 1) continue;
      let linked = false;
      for (let dy = -1; dy <= 1 && !linked; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= height) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx;
          if ((dx === 0 && dy === 0) || xx < 0 || xx >= width) continue;
          if (marks[yy * width + xx] !== 0) { linked = true; break; }
        }
      }
      if (!linked) marks[p] = 2;
    }
  }
  const fixed = style.innerColor === 'auto' ? null : parseColor(style.innerColor);
  const amount = style.innerDarken;
  for (let p = 0, n = width * height; p < n; p++) {
    if (marks[p] !== 1) continue;
    const i = p * 4;
    if (fixed) {
      rgba[i] = fixed[0];
      rgba[i + 1] = fixed[1];
      rgba[i + 2] = fixed[2];
    } else {
      rgba[i] = darkTint(rgba[i], amount, 0);
      rgba[i + 1] = darkTint(rgba[i + 1], amount, 1);
      rgba[i + 2] = darkTint(rgba[i + 2], amount, 2);
    }
  }
}

/**
 * Outer outline, exactly one pixel wide.
 * 'outside': empty pixels touching the sprite become outline pixels (the sprite grows by 1 px).
 * 'inside':  sprite pixels touching an empty pixel or the frame edge are recoloured.
 * outlineNeighbors 4 gives a thin line with diagonal steps, 8 fills the corners.
 * outlineColor 'auto' darkens (and slightly cools) the sprite colour underneath.
 */
export function drawOutline(o, style) {
  const mode = style.outline;
  if (mode !== 'outside' && mode !== 'inside') return;
  const { width, height, mask, rgba, marks, depth, normal } = o;
  const eight = style.outlineNeighbors === 8;
  const fixed = style.outlineColor === 'auto' ? null : parseColor(style.outlineColor);
  const amount = style.outlineDarken;
  const source = o.tmp;
  source.set(rgba);
  marks.fill(0);
  const DX = [0, -1, 1, 0, -1, 1, -1, 1];
  const DY = [1, 0, 0, -1, 1, 1, -1, -1];
  const reach = eight ? 8 : 4;
  const outside = mode === 'outside';

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x;
      if (outside ? mask[p] !== PIXEL_EMPTY : mask[p] !== PIXEL_SPRITE) continue;
      let hit = false;
      let sr = 0, sg = 0, sb = 0, count = 0, near = -Infinity;
      for (let k = 0; k < reach; k++) {
        const xx = x + DX[k];
        const yy = y + DY[k];
        const inside = xx >= 0 && yy >= 0 && xx < width && yy < height;
        if (outside) {
          if (!inside) continue;
          const q = yy * width + xx;
          if (mask[q] !== PIXEL_SPRITE) continue;
          hit = true;
          // colour from the direct neighbours when there are any, else from the diagonals
          if (k >= 4 && count > 0) continue;
          sr += source[q * 4]; sg += source[q * 4 + 1]; sb += source[q * 4 + 2];
          count++;
          if (depth[q] > near) near = depth[q];
        } else if (!inside || mask[yy * width + xx] === PIXEL_EMPTY) {
          hit = true;
          break;
        }
      }
      if (!hit) continue;
      marks[p] = 1;
      const i = p * 4;
      let r, g, b;
      if (fixed) {
        r = fixed[0]; g = fixed[1]; b = fixed[2];
      } else if (outside) {
        r = darkTint(sr / count, amount, 0);
        g = darkTint(sg / count, amount, 1);
        b = darkTint(sb / count, amount, 2);
      } else {
        r = darkTint(source[i], amount, 0);
        g = darkTint(source[i + 1], amount, 1);
        b = darkTint(source[i + 2], amount, 2);
      }
      rgba[i] = r;
      rgba[i + 1] = g;
      rgba[i + 2] = b;
      rgba[i + 3] = 255;
      if (outside) {
        depth[p] = near;
        normal[p * 3] = 0;
        normal[p * 3 + 1] = 0;
        normal[p * 3 + 2] = 1;
      }
    }
  }
  if (outside) {
    for (let p = 0, n = width * height; p < n; p++) if (marks[p]) mask[p] = PIXEL_OUTLINE;
  }
}

/**
 * Ground shadow: a flat ellipse under the model, drawn only on empty pixels.
 * `ground` = { x, y, z, radius } in world units (centre of the footprint on the floor).
 * The ellipse is radius * shadowScale wide; its height follows the camera pitch
 * (a circle on the floor seen from that angle) but never gets flatter than shadowMinRatio.
 * Pixels are written with one colour and one alpha (style.shadowOpacity).
 */
export function drawGroundShadow(o, view, ground, style) {
  if (!style.shadow || !ground || !(ground.radius > 0)) return;
  const { width, height, mask, rgba } = o;
  const { right, up } = viewBasis(view.yaw, view.pitch);
  const scale = view.height / view.worldHeight;
  const dx = ground.x - view.center[0];
  const dy = ground.y - view.center[1];
  const dz = ground.z - view.center[2];
  // snap the centre to half pixels so the ellipse is symmetric
  const cx = Math.round((width / 2 + (right[0] * dx + right[1] * dy + right[2] * dz) * scale) * 2) / 2;
  const cy = Math.round((height / 2 - (up[0] * dx + up[1] * dy + up[2] * dz) * scale) * 2) / 2;
  const rx = ground.radius * style.shadowScale * scale;
  const sinPitch = sinCosDeg(view.pitch)[0];
  let ratio = sinPitch < 0 ? -sinPitch : sinPitch;
  if (ratio < style.shadowMinRatio) ratio = style.shadowMinRatio;
  const ry = rx * ratio;
  if (rx < 0.5 || ry < 0.5) return;
  const [r, g, b] = parseColor(style.shadowColor);
  const alpha = Math.round(style.shadowOpacity * 255);
  if (alpha <= 0) return;
  const y0 = Math.max(0, Math.floor(cy - ry));
  const y1 = Math.min(height - 1, Math.ceil(cy + ry));
  const x0 = Math.max(0, Math.floor(cx - rx));
  const x1 = Math.min(width - 1, Math.ceil(cx + rx));
  for (let y = y0; y <= y1; y++) {
    const ny = (y + 0.5 - cy) / ry;
    for (let x = x0; x <= x1; x++) {
      const nx = (x + 0.5 - cx) / rx;
      if (nx * nx + ny * ny > 1) continue;
      const p = y * width + x;
      if (mask[p] !== PIXEL_EMPTY) continue;
      mask[p] = PIXEL_SHADOW;
      const i = p * 4;
      rgba[i] = r;
      rgba[i + 1] = g;
      rgba[i + 2] = b;
      rgba[i + 3] = alpha;
    }
  }
}

/**
 * Normal map at frame size: view-space normal as RGB, (128, 128, 255) faces the camera.
 * Sprite and outline pixels are opaque, everything else is (0, 0, 0, 0).
 */
export function encodeNormalMap(o) {
  const n = o.width * o.height;
  const out = new Uint8ClampedArray(n * 4);
  for (let p = 0; p < n; p++) {
    const m = o.mask[p];
    if (m !== PIXEL_SPRITE && m !== PIXEL_OUTLINE) continue;
    const i = p * 4;
    out[i] = o.normal[p * 3] * 127.5 + 127.5;
    out[i + 1] = o.normal[p * 3 + 1] * 127.5 + 127.5;
    out[i + 2] = o.normal[p * 3 + 2] * 127.5 + 127.5;
    out[i + 3] = 255;
  }
  return out;
}

/**
 * Depth map at frame size: grey RGBA, brighter = nearer. The range is fixed by the view
 * (view.center +- worldHeight / 2 maps to 0..255), so it is stable across frames.
 */
export function encodeDepthMap(o, worldHeight) {
  const n = o.width * o.height;
  const out = new Uint8ClampedArray(n * 4);
  for (let p = 0; p < n; p++) {
    const m = o.mask[p];
    if (m !== PIXEL_SPRITE && m !== PIXEL_OUTLINE) continue;
    const i = p * 4;
    const v = (o.depth[p] / worldHeight + 0.5) * 255;
    out[i] = v;
    out[i + 1] = v;
    out[i + 2] = v;
    out[i + 3] = 255;
  }
  return out;
}
