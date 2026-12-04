// View presets, direction angles and framing.

import { sinCosDeg, viewBasis } from './math.js';

/** Direction counts the product offers. */
export const DIRECTION_COUNTS = [1, 4, 8, 16, 32];

/**
 * Camera pitch presets (degrees; 0 = side view, 90 = straight down).
 * `startAngle` is the yaw offset that goes with the preset (isometric views look at a corner).
 */
export const PITCH_PRESETS = {
  side: { pitch: 0, startAngle: 0, label: 'Side view (platformer)' },
  topdown30: { pitch: 30, startAngle: 0, label: 'Top-down 30° (RPG, 3/4 view)' },
  topdown45: { pitch: 45, startAngle: 0, label: 'Top-down 45°' },
  isometric: { pitch: 35.264, startAngle: 45, label: 'Isometric (true, 35.264°)' },
  isometric30: { pitch: 30, startAngle: 45, label: 'Isometric 2:1 (pixel-art, 30°)' },
  top: { pitch: 90, startAngle: 0, label: 'Top (straight down)' },
};

// 32 compass points, named after the way the model's front points on screen
// (S = towards the viewer / down), in order of increasing yaw.
const COMPASS_32 = [
  'S', 'SbW', 'SSW', 'SWbS', 'SW', 'SWbW', 'WSW', 'WbS',
  'W', 'WbN', 'WNW', 'NWbW', 'NW', 'NWbN', 'NNW', 'NbW',
  'N', 'NbE', 'NNE', 'NEbN', 'NE', 'NEbE', 'ENE', 'EbN',
  'E', 'EbS', 'ESE', 'SEbE', 'SE', 'SEbS', 'SSE', 'SbE',
];

function wrap360(angle) {
  const a = angle - 360 * Math.floor(angle / 360);
  return a === 360 ? 0 : a;
}

/**
 * Yaw angles (degrees, each in [0, 360)) for `count` evenly spaced directions.
 * Index 0 is `startAngle` (0 = the model faces the viewer). With clockwise = true the
 * model's facing turns clockwise on screen from one direction to the next
 * (S, SW, W, NW, N, NE, E, SE); false gives the opposite order (S, SE, E, ...).
 * @param {number} count  1, 4, 8, 16 or 32 (any integer >= 1 works)
 * @param {{ startAngle?: number, clockwise?: boolean }} [opts]
 * @returns {number[]}
 */
export function directionYaws(count, opts = {}) {
  const n = Math.floor(count);
  if (!(n >= 1)) throw new Error(`Invalid direction count: ${count}`);
  const start = opts.startAngle === undefined ? 0 : opts.startAngle;
  const sign = opts.clockwise === false ? -1 : 1;
  const yaws = [];
  for (let i = 0; i < n; i++) yaws.push(wrap360(start + (sign * i * 360) / n));
  return yaws;
}

/**
 * Compass-style name for a yaw: 'S' = facing the viewer, 'W' = facing screen left,
 * 'N' = facing away, 'E' = facing screen right. Yaws on the 8 / 16 / 32-point compass get
 * 'S', 'SW', 'SSW', 'SbW' ...; anything else is named by its angle, e.g. 'deg010'.
 */
export function yawName(yaw) {
  const a = wrap360(yaw);
  const step = a / 11.25;
  const index = Math.round(step);
  if (Math.abs(step - index) < 1e-6) return COMPASS_32[index % 32];
  return `deg${String(Math.round(a * 100) / 100).padStart(3, '0')}`;
}

/** Names for the yaws of directionYaws(count, opts), in the same order. */
export function directionNames(count, opts = {}) {
  return directionYaws(count, opts).map(yawName);
}

/** [{ index, yaw, name }] for `count` directions. */
export function directions(count, opts = {}) {
  return directionYaws(count, opts).map((yaw, index) => ({ index, yaw, name: yawName(yaw) }));
}

/**
 * Footprint for the ground shadow from job-wide bounds: { x, y, z, radius }.
 * Pass it as view.ground so the shadow stays put during an animation.
 */
export function groundFromBounds(bounds) {
  const dx = bounds.max[0] - bounds.min[0];
  const dz = bounds.max[2] - bounds.min[2];
  return {
    x: (bounds.min[0] + bounds.max[0]) / 2,
    y: bounds.min[1],
    z: (bounds.min[2] + bounds.max[2]) / 2,
    radius: (dx > dz ? dx : dz) / 2,
  };
}

// Range of (p - centre) . right(angle) over the model, from bounds.extents; null when the
// angle is not on the grid. right(a) = (cos a, 0, -sin a); right(a + 180) = -right(a).
function extentRange(extents, angle, cx, cz) {
  const steps = wrap360(angle) / extents.step;
  const index = Math.round(steps);
  if (Math.abs(steps - index) > 1e-6) return null;
  const count = extents.min.length;
  const k = index % count;
  const flipped = Math.floor(index / count) % 2 === 1;
  const [s, c] = sinCosDeg(k * extents.step);
  const offset = cx * c - cz * s;
  const lo = extents.min[k] - offset;
  const hi = extents.max[k] - offset;
  return flipped ? [-hi, -lo] : [lo, hi];
}

/**
 * One framing shared by every yaw (and every animation frame, when `bounds` is the union
 * over the animation): the model fits in the frame for ALL the given yaws.
 *
 * The camera turns around the vertical axis through the middle of the bounds, so that
 * axis is always at the horizontal centre of the frame, and the point where it meets
 * the floor (bounds.min y) lands on the same pixel row for every yaw. That row is
 * snapped to a whole pixel so feet do not shimmer between directions.
 *
 * @param {{ min: number[], max: number[], extents?: object }} bounds  world-space box; with the optional
 *        `extents` from SceneAdapter.bounds() the fit is tighter (measured silhouette width per yaw
 *        instead of the box corners)
 * @param {number} pitch       degrees
 * @param {number[]} yaws      degrees
 * @param {number} frameW      frame width in pixels
 * @param {number} frameH      frame height in pixels
 * @param {object} [opts]
 * @param {number} [opts.padding=2]  empty pixels kept on every side (1 for an outside outline + 1 spare)
 * @param {number} [opts.zoom=1]     > 1 enlarges the model (it may then be cut off)
 * @param {number} [opts.shadowRadius=0]    world radius of the ground shadow to make room for
 *                                          (ground.radius * style.shadowScale), 0 = none
 * @param {number} [opts.shadowMinRatio=0.3] style.shadowMinRatio
 * @returns {{ center: number[], worldHeight: number, scale: number, groundPixel: number[] }}
 *   center + worldHeight go into the View; scale = pixels per world unit;
 *   groundPixel = [x, y] frame position of the floor point under the model's centre
 *   (y is a pixel boundary: the floor line runs between rows y-1 and y).
 */
export function frameBounds(bounds, pitch, yaws, frameW, frameH, opts = {}) {
  const padding = opts.padding === undefined ? 2 : opts.padding;
  const zoom = opts.zoom > 0 ? opts.zoom : 1;
  const shadowRadius = opts.shadowRadius > 0 ? opts.shadowRadius : 0;
  const shadowMinRatio = opts.shadowMinRatio === undefined ? 0.3 : opts.shadowMinRatio;
  const { min, max } = bounds;
  const cx = (min[0] + max[0]) / 2;
  const cyBox = (min[1] + max[1]) / 2;
  const cz = (min[2] + max[2]) / 2;
  const list = yaws && yaws.length ? yaws : [0];

  let hMax = 0;
  let vMin = Infinity;
  let vMax = -Infinity;
  const [sp, cp] = sinCosDeg(pitch);
  const extents = bounds.extents && bounds.extents.step > 0 ? bounds.extents : null;
  for (const yaw of list) {
    // Tight path: the horizontal range of the model along a direction, measured on the
    // real vertices (bounds.extents), for yaws that fall on its angular grid.
    if (extents) {
      const side = extentRange(extents, yaw, cx, cz); //        along the camera's right axis
      const depth = extentRange(extents, yaw - 90, cx, cz); //  along the horizontal axis towards the camera
      if (side && depth) {
        if (side[1] > hMax) hMax = side[1];
        if (-side[0] > hMax) hMax = -side[0];
        let lo = cp * (min[1] - cyBox) - sp * (sp >= 0 ? depth[1] : depth[0]);
        let hi = cp * (max[1] - cyBox) - sp * (sp >= 0 ? depth[0] : depth[1]);
        if (extents.vMin && extents.pitch === pitch) {
          // exact vertical range measured for this pitch; re-centre it on (cx, cyBox, cz)
          const j = Math.round(wrap360(yaw) / extents.step) % extents.vMin.length;
          const [sy, cy] = sinCosDeg(j * extents.step);
          const offset = cp * cyBox - sp * (cx * sy + cz * cy);
          lo = extents.vMin[j] - offset;
          hi = extents.vMax[j] - offset;
        }
        if (lo < vMin) vMin = lo;
        if (hi > vMax) vMax = hi;
        continue;
      }
    }
    const { right, up } = viewBasis(yaw, pitch);
    for (let corner = 0; corner < 8; corner++) {
      const x = (corner & 1 ? max[0] : min[0]) - cx;
      const y = (corner & 2 ? max[1] : min[1]) - cyBox;
      const z = (corner & 4 ? max[2] : min[2]) - cz;
      const h = right[0] * x + right[1] * y + right[2] * z;
      const v = up[0] * x + up[1] * y + up[2] * z;
      if (h > hMax) hMax = h;
      if (-h > hMax) hMax = -h;
      if (v < vMin) vMin = v;
      if (v > vMax) vMax = v;
    }
  }
  if (shadowRadius > 0) {
    let ratio = sp < 0 ? -sp : sp;
    if (ratio < shadowMinRatio) ratio = shadowMinRatio;
    const groundV = cp * (min[1] - cyBox);
    if (shadowRadius > hMax) hMax = shadowRadius;
    if (groundV - shadowRadius * ratio < vMin) vMin = groundV - shadowRadius * ratio;
    if (groundV + shadowRadius * ratio > vMax) vMax = groundV + shadowRadius * ratio;
  }

  const availW = Math.max(1, frameW - 2 * padding);
  const availH = Math.max(1, frameH - 2 * padding);
  const vSpan = vMax - vMin;
  const hSpan = 2 * hMax;
  let worldHeight = Math.max((vSpan * frameH) / availH, (hSpan * frameH) / availW);
  if (!(worldHeight > 0)) worldHeight = 1; // empty or single-point bounds
  worldHeight /= zoom;
  const scale = frameH / worldHeight;

  // Centre the vertical extent: moving the centre up by dy moves the image down by cp * dy.
  let centerY = cyBox;
  let groundY = frameH / 2;
  if (cp > 1e-6) {
    centerY = cyBox + (vMin + vMax) / 2 / cp;
    const raw = frameH / 2 + cp * scale * (centerY - min[1]);
    groundY = Math.round(raw);
    centerY = min[1] + (groundY - frameH / 2) / (cp * scale);
  }
  return {
    center: [cx, centerY, cz],
    worldHeight,
    scale,
    groundPixel: [frameW / 2, groundY],
  };
}
