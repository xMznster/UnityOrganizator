// renderFrame: one posed TriangleSoup + one View + a style -> one truecolor frame
// (before palette reduction). Pure and deterministic.

import { createGBuffer, rasterize } from './raster.js';
import {
  adjustColors, cleanupPixels, createOutput, downsample, drawGroundShadow, drawInnerLines,
  drawOutline, encodeDepthMap, encodeNormalMap, lightDirectionView, parseColor, resizeOutput,
  shadeGBuffer,
} from './shade.js';

/**
 * Every style option of the renderer. One flat object: style[key] = value.
 * Each entry: { group, type, default, label, doc } plus
 *   type 'int' | 'number': min, max, step
 *   type 'enum':           values (array of allowed values, strings or numbers)
 *   type 'boolean'
 *   type 'color':          '#rrggbb'; when auto: true the string 'auto' is also allowed
 * `group` is the config group the option belongs to (render, light, color, outline, shadow).
 */
export const STYLE_DEFAULTS = {
  // --- render -------------------------------------------------------------------
  supersample: {
    group: 'render', type: 'int', default: 3, min: 1, max: 4, step: 1, label: 'Supersampling',
    doc: 'The model is rasterized at this multiple of the frame size and reduced afterwards. 1 = raw, jagged and noisy; 3 = clean edges; 4 = slowest.',
  },
  downsample: {
    group: 'render', type: 'enum', default: 'dominant', values: ['dominant', 'average', 'center'], label: 'Downsampling',
    doc: "How sub-samples become one pixel. 'dominant' = most frequent colour (crisp, no new colours), 'average' = mean (soft, adds in-between colours), 'center' = centre sample (sharp, noisier).",
  },
  coverage: {
    group: 'render', type: 'number', default: 0.5, min: 0.05, max: 1, step: 0.05, label: 'Coverage threshold',
    doc: 'A pixel is opaque when at least this share of its sub-samples hit the model. Lower keeps thin parts (swords, antennas), higher slims the silhouette.',
  },
  cleanup: {
    group: 'render', type: 'boolean', default: true, label: 'Remove stray pixels',
    doc: 'Removes isolated single pixels and recolours single-pixel speckles to match their surroundings.',
  },
  normalMap: {
    group: 'render', type: 'boolean', default: false, label: 'Normal map',
    doc: 'Also output a normal map at frame size (view space, RGB; 128,128,255 faces the camera).',
  },
  depthMap: {
    group: 'render', type: 'boolean', default: false, label: 'Depth map',
    doc: 'Also output a greyscale depth map at frame size (brighter = nearer).',
  },
  // --- light --------------------------------------------------------------------
  lightAzimuth: {
    group: 'light', type: 'number', default: -40, min: -180, max: 180, step: 5, label: 'Light azimuth',
    doc: "Horizontal light angle in degrees. Camera space: 0 = from behind the camera, -90 = from screen left, 90 = from screen right. World space: 0 = from the model's front, 90 = from its +X side.",
  },
  lightElevation: {
    group: 'light', type: 'number', default: 50, min: -90, max: 90, step: 5, label: 'Light elevation',
    doc: 'Light height in degrees above the ground plane. 90 = straight from above.',
  },
  lightSpace: {
    group: 'light', type: 'enum', default: 'camera', values: ['camera', 'world'], label: 'Light follows',
    doc: "'camera' = the light turns with the camera, so every direction is lit from the same screen side. 'world' = the light is fixed to the model.",
  },
  lightIntensity: {
    group: 'light', type: 'number', default: 1.15, min: 0, max: 3, step: 0.05, label: 'Light intensity',
    doc: 'Strength of the directional light. Above 1 widens the fully lit band.',
  },
  ambient: {
    group: 'light', type: 'number', default: 0.25, min: 0, max: 1, step: 0.05, label: 'Ambient',
    doc: 'Base light level before the directional light is added. Higher shrinks the shadow bands.',
  },
  bands: {
    group: 'light', type: 'int', default: 3, min: 0, max: 8, step: 1, label: 'Cel bands',
    doc: 'Number of light levels. 0 = smooth shading, 1 = flat colour, 2-4 = classic cel shading.',
  },
  shadowDarkness: {
    group: 'light', type: 'number', default: 0.55, min: 0, max: 1, step: 0.05, label: 'Shadow darkness',
    doc: 'How dark the darkest band is. 0 = no shading at all, 1 = black.',
  },
  hueShift: {
    group: 'light', type: 'number', default: 0.4, min: 0, max: 1, step: 0.05, label: 'Hue shift',
    doc: 'Tints shadow bands cool (blue) and lit bands warm (yellow), like a hand-picked pixel-art colour ramp. 0 = off.',
  },
  rim: {
    group: 'light', type: 'number', default: 0, min: 0, max: 1, step: 0.05, label: 'Rim light',
    doc: 'Brightens surfaces that face sideways on the lit side. 0 = off.',
  },
  rimWidth: {
    group: 'light', type: 'number', default: 0.3, min: 0.05, max: 1, step: 0.05, label: 'Rim width',
    doc: 'How far the rim light reaches in from the silhouette.',
  },
  // --- color --------------------------------------------------------------------
  saturation: {
    group: 'color', type: 'number', default: 1, min: 0, max: 2, step: 0.05, label: 'Saturation',
    doc: '0 = greyscale, 1 = unchanged, 2 = double.',
  },
  contrast: {
    group: 'color', type: 'number', default: 1, min: 0, max: 2, step: 0.05, label: 'Contrast',
    doc: '1 = unchanged.',
  },
  brightness: {
    group: 'color', type: 'number', default: 0, min: -1, max: 1, step: 0.05, label: 'Brightness',
    doc: 'Added to every channel. 0 = unchanged, 1 = white, -1 = black.',
  },
  hue: {
    group: 'color', type: 'number', default: 0, min: -180, max: 180, step: 5, label: 'Hue rotation',
    doc: 'Rotates all colours around the colour wheel, in degrees.',
  },
  // --- outline ------------------------------------------------------------------
  outline: {
    group: 'outline', type: 'enum', default: 'outside', values: ['outside', 'inside', 'none'], label: 'Outline',
    doc: "'outside' adds a 1 px line around the sprite (it grows by 1 px), 'inside' recolours the sprite's own edge pixels, 'none' = off.",
  },
  outlineNeighbors: {
    group: 'outline', type: 'enum', default: 4, values: [4, 8], label: 'Outline corners',
    doc: '4 = thin line with diagonal steps, 8 = corners filled (heavier).',
  },
  outlineColor: {
    group: 'outline', type: 'color', auto: true, default: 'auto', label: 'Outline colour',
    doc: "'auto' = a darkened, slightly cooler version of the colour next to the line, or a fixed colour such as #1a1c2c.",
  },
  outlineDarken: {
    group: 'outline', type: 'number', default: 0.7, min: 0, max: 1, step: 0.05, label: 'Outline darkness',
    doc: "How much darker than the sprite the 'auto' outline is. 1 = black.",
  },
  innerLines: {
    group: 'outline', type: 'boolean', default: true, label: 'Inner lines',
    doc: 'Draw lines inside the sprite where one part passes in front of another.',
  },
  innerObject: {
    group: 'outline', type: 'boolean', default: true, label: 'Lines between parts',
    doc: 'Inner line where neighbouring pixels belong to different meshes.',
  },
  innerObjectDepth: {
    group: 'outline', type: 'number', default: 0.025, min: 0, max: 0.5, step: 0.005, label: 'Part line depth gap',
    doc: 'Lines between parts are only drawn where the parts are at least this far apart in depth (fraction of the frame height). 0 = always.',
  },
  innerDepth: {
    group: 'outline', type: 'number', default: 0.06, min: 0, max: 1, step: 0.01, label: 'Depth line threshold',
    doc: 'Inner line where the depth jumps by more than this fraction of the frame height. 0 = off.',
  },
  innerNormal: {
    group: 'outline', type: 'number', default: 0, min: 0, max: 180, step: 5, label: 'Crease line angle',
    doc: 'Inner line where the surface direction changes by more than this many degrees. 0 = off.',
  },
  innerColor: {
    group: 'outline', type: 'color', auto: true, default: 'auto', label: 'Inner line colour',
    doc: "'auto' = darkened colour of the pixel, or a fixed colour.",
  },
  innerDarken: {
    group: 'outline', type: 'number', default: 0.45, min: 0, max: 1, step: 0.05, label: 'Inner line darkness',
    doc: "How much darker than the surface an 'auto' inner line is.",
  },
  // --- shadow -------------------------------------------------------------------
  shadow: {
    group: 'shadow', type: 'boolean', default: false, label: 'Ground shadow',
    doc: 'Draw a flat ellipse on the ground behind the sprite.',
  },
  shadowColor: {
    group: 'shadow', type: 'color', auto: false, default: '#000000', label: 'Shadow colour',
    doc: 'Colour of the ground shadow.',
  },
  shadowOpacity: {
    group: 'shadow', type: 'number', default: 0.35, min: 0, max: 1, step: 0.05, label: 'Shadow opacity',
    doc: 'Alpha of the ground shadow pixels (one flat value). 1 = solid.',
  },
  shadowScale: {
    group: 'shadow', type: 'number', default: 0.9, min: 0.1, max: 3, step: 0.05, label: 'Shadow size',
    doc: "Width of the shadow relative to the model's footprint.",
  },
  shadowMinRatio: {
    group: 'shadow', type: 'number', default: 0.3, min: 0.05, max: 1, step: 0.05, label: 'Shadow minimum height',
    doc: 'The shadow height follows the camera pitch; in flat side views it never gets thinner than this share of its width.',
  },
};

const RESOLVED = new WeakSet();

/**
 * Complete and validate a style. Missing options get their default, numbers are
 * clamped to their range (ints rounded), enums / booleans / colours are checked.
 * Unknown keys throw. The result is a new frozen object; resolving it again is free.
 */
export function resolveStyle(style) {
  if (style && RESOLVED.has(style)) return style;
  const input = style || {};
  for (const key of Object.keys(input)) {
    if (!Object.prototype.hasOwnProperty.call(STYLE_DEFAULTS, key)) throw new Error(`Unknown style option "${key}"`);
  }
  const out = {};
  for (const key of Object.keys(STYLE_DEFAULTS)) {
    const spec = STYLE_DEFAULTS[key];
    let value = input[key];
    if (value === undefined || value === null) {
      out[key] = spec.default;
      continue;
    }
    if (spec.type === 'int' || spec.type === 'number') {
      if (typeof value !== 'number' || value !== value) throw new Error(`Style option "${key}" must be a number`);
      if (spec.type === 'int') value = Math.round(value);
      if (value < spec.min) value = spec.min;
      if (value > spec.max) value = spec.max;
    } else if (spec.type === 'enum') {
      if (spec.values.indexOf(value) < 0) {
        throw new Error(`Style option "${key}" must be one of ${spec.values.join(', ')} (got ${value})`);
      }
    } else if (spec.type === 'boolean') {
      if (typeof value !== 'boolean') throw new Error(`Style option "${key}" must be true or false`);
    } else if (spec.type === 'color') {
      if (!(spec.auto && value === 'auto')) parseColor(value);
    }
    out[key] = value;
  }
  Object.freeze(out);
  RESOLVED.add(out);
  return out;
}

/** Reusable working memory for renderFrame. One per worker / job; not shared across concurrent renders. */
export function createScratch() {
  return { gbuffer: createGBuffer(), shaded: new Uint8Array(0), output: createOutput() };
}

/**
 * Footprint of a posed soup on the floor, for the ground shadow:
 * { x, y, z, radius } = centre of the XZ bounds at the lowest Y, radius = half the larger XZ extent.
 * Prefer passing a job-wide value in view.ground so the shadow does not wobble during an animation.
 */
export function groundFromSoup(soup) {
  const p = soup.positions;
  const n = soup.vertexCount;
  if (!n) return null;
  let minX = Infinity, minY = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < n; i++) {
    const x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (z < minZ) minZ = z;
    if (z > maxZ) maxZ = z;
  }
  const dx = maxX - minX, dz = maxZ - minZ;
  return { x: (minX + maxX) / 2, y: minY, z: (minZ + maxZ) / 2, radius: (dx > dz ? dx : dz) / 2 };
}

/**
 * Render one frame.
 *
 * @param {object} soup        TriangleSoup
 * @param {object[]} materials Material[]
 * @param {object} view        View { yaw, pitch, center, worldHeight, width, height } and optionally
 *                             ground: { x, y, z, radius } for the ground shadow (default: groundFromSoup(soup))
 * @param {object} [style]     partial or resolved style, see STYLE_DEFAULTS
 * @param {object} [scratch]   from createScratch(); reuse it between frames
 * @returns {{ width: number, height: number, rgba: Uint8ClampedArray,
 *             normal: Uint8ClampedArray | null, depth: Uint8ClampedArray | null }}
 *   rgba is freshly allocated (straight alpha: 255 for sprite and outline pixels,
 *   round(shadowOpacity * 255) for ground shadow pixels, 0 elsewhere).
 */
export function renderFrame(soup, materials, view, style, scratch) {
  const s = resolveStyle(style);
  const work = scratch || createScratch();
  const width = view.width;
  const height = view.height;
  if (!(width >= 1 && height >= 1) || width !== Math.floor(width) || height !== Math.floor(height)) {
    throw new Error(`Invalid frame size ${width}x${height}`);
  }
  if (!(view.worldHeight > 0)) throw new Error('view.worldHeight must be positive');
  const ss = s.supersample;

  const g = rasterize(soup, materials, view, work.gbuffer, ss);
  const samples = g.width * g.height;
  if (work.shaded.length < samples * 3) work.shaded = new Uint8Array(samples * 3);
  shadeGBuffer(g, materials, lightDirectionView(view, s), s, work.shaded);

  const o = work.output;
  resizeOutput(o, width, height);
  o.rgba = new Uint8ClampedArray(width * height * 4);
  downsample(g, work.shaded, ss, s, o);
  if (s.cleanup) cleanupPixels(o);
  adjustColors(o, s);
  drawInnerLines(o, s, view.worldHeight);
  drawOutline(o, s);
  if (s.shadow) drawGroundShadow(o, view, view.ground || groundFromSoup(soup), s);

  const frame = {
    width,
    height,
    rgba: o.rgba,
    normal: s.normalMap ? encodeNormalMap(o) : null,
    depth: s.depthMap ? encodeDepthMap(o, view.worldHeight) : null,
  };
  o.rgba = null;
  return frame;
}
