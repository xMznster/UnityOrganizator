// Small vector / matrix helpers shared by the core renderer.
//
// Everything here is plain IEEE-754 arithmetic (+ - * / and Math.sqrt, which are
// exactly specified). Math.sin / Math.cos are NOT used: their last bits differ
// between JavaScript engines, and the renderer promises identical pixels everywhere.

const PI = 3.141592653589793;

export function clamp(value, min, max) {
  return value < min ? min : value > max ? max : value;
}

// Taylor polynomials on [0, pi/4]; the truncation error is below one ulp there.
function sinPoly(x) {
  const x2 = x * x;
  return x * (1 + x2 * (-1 / 6 + x2 * (1 / 120 + x2 * (-1 / 5040 + x2 * (1 / 362880 + x2 * (-1 / 39916800
    + x2 * (1 / 6227020800 + x2 * (-1 / 1307674368000 + x2 * (1 / 355687428096000)))))))));
}

function cosPoly(x) {
  const x2 = x * x;
  return 1 + x2 * (-1 / 2 + x2 * (1 / 24 + x2 * (-1 / 720 + x2 * (1 / 40320 + x2 * (-1 / 3628800
    + x2 * (1 / 479001600 + x2 * (-1 / 87178291200 + x2 * (1 / 20922789888000))))))));
}

/**
 * Sine and cosine of an angle in degrees, bit-identical on every engine.
 * Multiples of 90 degrees give exact 0 / 1 / -1.
 * @returns {[number, number]} [sin, cos]
 */
export function sinCosDeg(degrees) {
  let a = degrees - 360 * Math.floor(degrees / 360); // [0, 360)
  const quadrant = Math.floor(a / 90) % 4;
  a -= 90 * quadrant; // [0, 90)
  let s;
  let c;
  if (a <= 45) {
    const x = a * (PI / 180);
    s = sinPoly(x);
    c = cosPoly(x);
  } else {
    const x = (90 - a) * (PI / 180);
    s = cosPoly(x);
    c = sinPoly(x);
  }
  // `0 - x` rather than `-x` so exact zeros stay +0.
  if (quadrant === 0) return [s, c];
  if (quadrant === 1) return [c, 0 - s];
  if (quadrant === 2) return [0 - s, 0 - c];
  return [0 - c, s];
}

export function sinDeg(degrees) {
  return sinCosDeg(degrees)[0];
}

export function cosDeg(degrees) {
  return sinCosDeg(degrees)[1];
}

export function dot3(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

export function cross3(a, b) {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

export function normalize3(v) {
  const length = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
  return length > 0 ? [v[0] / length, v[1] / length, v[2] / length] : [0, 0, 0];
}

/**
 * Camera axes in world space for a View (see docs/ARCHITECTURE.md).
 * yaw 0 looks at the model's front (+Z faces the camera); positive yaw orbits the
 * camera towards +X. pitch 0 is a side view, 90 looks straight down.
 * `back` points from the model towards the camera.
 */
export function viewBasis(yaw, pitch) {
  const [sy, cy] = sinCosDeg(yaw);
  const [sp, cp] = sinCosDeg(pitch);
  return {
    right: [cy, 0, -sy],
    up: [-sy * sp, cp, -cy * sp],
    back: [sy * cp, sp, cy * cp],
  };
}

/**
 * World -> view matrix (column-major 4x4, like WebGL) for a View.
 * View space: x right, y up, z towards the camera, origin at view.center.
 */
export function mat4View(view) {
  const { right, up, back } = viewBasis(view.yaw, view.pitch);
  const c = view.center;
  return new Float64Array([
    right[0], up[0], back[0], 0,
    right[1], up[1], back[1], 0,
    right[2], up[2], back[2], 0,
    -dot3(right, c), -dot3(up, c), -dot3(back, c), 1,
  ]);
}

/** Transform a point by a column-major 4x4 affine matrix. */
export function mat4TransformPoint(m, p) {
  return [
    m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12],
    m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13],
    m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14],
  ];
}

/** Transform a direction (no translation) by a column-major 4x4 affine matrix. */
export function mat4TransformDirection(m, d) {
  return [
    m[0] * d[0] + m[4] * d[1] + m[8] * d[2],
    m[1] * d[0] + m[5] * d[1] + m[9] * d[2],
    m[2] * d[0] + m[6] * d[1] + m[10] * d[2],
  ];
}
