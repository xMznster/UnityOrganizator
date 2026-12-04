// Triangle soup -> G-buffer. Orthographic camera, z-buffer, no anti-aliasing.
//
// Determinism: vertex positions are snapped to 1/256 pixel and every coverage decision
// is made with integer arithmetic (exact in doubles), so two triangles sharing an edge
// never leave a gap and never both claim a pixel (top-left fill rule), on any engine.

import { viewBasis } from './math.js';

const SUB = 256; // sub-pixel steps per pixel
const HALF = 128;

/**
 * An empty G-buffer; `rasterize` sizes it. Reuse one between frames.
 *
 * After rasterize(), for pixel i (row-major, row 0 at the top):
 *   albedo[i*4 .. +2]  surface colour, sRGB bytes
 *   albedo[i*4 + 3]    coverage: 255 where a triangle was drawn, 0 elsewhere
 *   normal[i*3 .. +2]  unit normal in view space (x right, y up, z towards the camera)
 *   depth[i]           view-space z in world units relative to view.center (larger = nearer)
 *   objectId[i]        soup.triObject of the triangle
 *   materialId[i]      soup.triMaterial of the triangle
 */
export function createGBuffer() {
  return {
    width: 0,
    height: 0,
    albedo: new Uint8Array(0),
    normal: new Float32Array(0),
    depth: new Float32Array(0),
    objectId: new Uint16Array(0),
    materialId: new Uint16Array(0),
    // per-vertex scratch
    vx: new Float64Array(0),
    vy: new Float64Array(0),
    vz: new Float64Array(0),
    vn: new Float32Array(0),
  };
}

function ensureSize(g, width, height, vertexCount) {
  const n = width * height;
  if (g.depth.length < n) {
    g.albedo = new Uint8Array(n * 4);
    g.normal = new Float32Array(n * 3);
    g.depth = new Float32Array(n);
    g.objectId = new Uint16Array(n);
    g.materialId = new Uint16Array(n);
  }
  if (g.vx.length < vertexCount) {
    g.vx = new Float64Array(vertexCount);
    g.vy = new Float64Array(vertexCount);
    g.vz = new Float64Array(vertexCount);
    g.vn = new Float32Array(vertexCount * 3);
  }
  g.width = width;
  g.height = height;
  g.albedo.fill(0, 0, n * 4);
  g.depth.fill(-Infinity, 0, n);
}

/**
 * Rasterize a posed TriangleSoup into `g` at (view.width x view.height) * supersample.
 *
 * @param {object} soup       TriangleSoup (docs/ARCHITECTURE.md)
 * @param {object[]} materials Material[]
 * @param {object} view       View
 * @param {object} g          from createGBuffer()
 * @param {number} [supersample=1] integer 1..4
 * @returns {object} g
 */
export function rasterize(soup, materials, view, g, supersample = 1) {
  const ss = supersample < 1 ? 1 : Math.floor(supersample);
  const W = view.width * ss;
  const H = view.height * ss;
  const vertexCount = soup.vertexCount;
  const triangleCount = soup.triangleCount;
  ensureSize(g, W, H, vertexCount);

  const { right, up, back } = viewBasis(view.yaw, view.pitch);
  const cx = view.center[0];
  const cy = view.center[1];
  const cz = view.center[2];
  const scale = (view.height * ss) / view.worldHeight; // pixels per world unit
  const halfW = W / 2;
  const halfH = H / 2;
  const r0 = right[0], r1 = right[1], r2 = right[2];
  const u0 = up[0], u1 = up[1], u2 = up[2];
  const b0 = back[0], b1 = back[1], b2 = back[2];

  const positions = soup.positions;
  const normals = soup.normals;
  const uvs = soup.uvs;
  const colors = soup.colors;
  const indices = soup.indices;
  const triMaterial = soup.triMaterial;
  const triObject = soup.triObject;
  const vx = g.vx, vy = g.vy, vz = g.vz, vn = g.vn;

  for (let i = 0, p = 0; i < vertexCount; i++, p += 3) {
    const x = positions[p] - cx;
    const y = positions[p + 1] - cy;
    const z = positions[p + 2] - cz;
    vx[i] = Math.round((halfW + (r0 * x + r1 * y + r2 * z) * scale) * SUB);
    vy[i] = Math.round((halfH - (u0 * x + u1 * y + u2 * z) * scale) * SUB);
    vz[i] = b0 * x + b1 * y + b2 * z;
    const nx = normals[p], ny = normals[p + 1], nz = normals[p + 2];
    vn[p] = r0 * nx + r1 * ny + r2 * nz;
    vn[p + 1] = u0 * nx + u1 * ny + u2 * nz;
    vn[p + 2] = b0 * nx + b1 * ny + b2 * nz;
  }

  const albedo = g.albedo;
  const gNormal = g.normal;
  const depth = g.depth;
  const gObject = g.objectId;
  const gMaterial = g.materialId;
  const maxX = W * SUB;
  const maxY = H * SUB;

  let lastMaterialIndex = -1;
  let mr = 255, mg = 255, mb = 255, mOpacity = 1, alphaThreshold = 0;
  let doubleSided = false, useColors = false;
  let map = null, mapW = 0, mapH = 0, mapData = null;

  for (let t = 0; t < triangleCount; t++) {
    const t3 = t * 3;
    const ia = indices[t3];
    let ib = indices[t3 + 1];
    let ic = indices[t3 + 2];
    const ax = vx[ia], ay = vy[ia];
    let bx = vx[ib], by = vy[ib];
    let cx2 = vx[ic], cy2 = vy[ic];

    // Signed doubled area in sub-pixel units. With y pointing down, a triangle that is
    // counter-clockwise in the world (front face) comes out negative here.
    let area = (bx - ax) * (cy2 - ay) - (by - ay) * (cx2 - ax);
    if (area === 0) continue;

    const materialIndex = triMaterial[t];
    if (materialIndex !== lastMaterialIndex) {
      lastMaterialIndex = materialIndex;
      const m = materials[materialIndex];
      if (m) {
        mr = m.color[0] * 255;
        mg = m.color[1] * 255;
        mb = m.color[2] * 255;
        mOpacity = m.opacity === undefined ? 1 : m.opacity;
        alphaThreshold = m.alphaTest > 0 ? m.alphaTest : m.transparent ? 0.5 : 0;
        doubleSided = !!m.doubleSided;
        map = m.map && m.map.width > 0 && m.map.height > 0 && uvs ? m.map : null;
        useColors = !!m.useVertexColors && !!colors;
      } else {
        mr = mg = mb = 255;
        mOpacity = 1;
        alphaThreshold = 0;
        doubleSided = false;
        map = null;
        useColors = !!colors;
      }
      if (map) {
        mapW = map.width;
        mapH = map.height;
        mapData = map.data;
      }
    }

    const backFacing = area > 0;
    if (backFacing) {
      if (!doubleSided) continue;
    } else {
      // Make the triangle clockwise on screen (positive area) by swapping b and c.
      const ti = ib; ib = ic; ic = ti;
      const tx = bx; bx = cx2; cx2 = tx;
      const ty = by; by = cy2; cy2 = ty;
      area = -area;
    }

    let minX = ax < bx ? ax : bx; if (cx2 < minX) minX = cx2;
    let maxXt = ax > bx ? ax : bx; if (cx2 > maxXt) maxXt = cx2;
    let minY = ay < by ? ay : by; if (cy2 < minY) minY = cy2;
    let maxYt = ay > by ? ay : by; if (cy2 > maxYt) maxYt = cy2;
    if (maxXt < 0 || maxYt < 0 || minX >= maxX || minY >= maxY) continue;
    let px0 = Math.ceil((minX - HALF) / SUB); if (px0 < 0) px0 = 0;
    let px1 = Math.floor((maxXt - HALF) / SUB); if (px1 > W - 1) px1 = W - 1;
    let py0 = Math.ceil((minY - HALF) / SUB); if (py0 < 0) py0 = 0;
    let py1 = Math.floor((maxYt - HALF) / SUB); if (py1 > H - 1) py1 = H - 1;
    if (px0 > px1 || py0 > py1) continue;

    // Edge functions E(p) = dx * (py - y0) - dy * (px - x0); inside when all are >= 0,
    // and > 0 on edges that are not top or left (bias -1).
    const e0dx = cx2 - bx, e0dy = cy2 - by; // edge b->c, weight of a
    const e1dx = ax - cx2, e1dy = ay - cy2; // edge c->a, weight of b
    const e2dx = bx - ax, e2dy = by - ay; //   edge a->b, weight of c
    const bias0 = e0dy < 0 || (e0dy === 0 && e0dx > 0) ? 0 : -1;
    const bias1 = e1dy < 0 || (e1dy === 0 && e1dx > 0) ? 0 : -1;
    const bias2 = e2dy < 0 || (e2dy === 0 && e2dx > 0) ? 0 : -1;

    const startX = px0 * SUB + HALF;
    const startY = py0 * SUB + HALF;
    let row0 = e0dx * (startY - by) - e0dy * (startX - bx);
    let row1 = e1dx * (startY - cy2) - e1dy * (startX - cx2);
    let row2 = e2dx * (startY - ay) - e2dy * (startX - ax);
    const stepX0 = -e0dy * SUB, stepX1 = -e1dy * SUB, stepX2 = -e2dy * SUB;
    const stepY0 = e0dx * SUB, stepY1 = e1dx * SUB, stepY2 = e2dx * SUB;

    const invArea = 1 / area;
    const za = vz[ia], zb = vz[ib], zc = vz[ic];
    const a3 = ia * 3, b3 = ib * 3, c3 = ic * 3;
    const objectId = triObject[t];
    const needAlpha = alphaThreshold > 0;
    const sign = backFacing ? -1 : 1;

    for (let py = py0; py <= py1; py++) {
      let e0 = row0, e1 = row1, e2 = row2;
      let pixel = py * W + px0;
      for (let px = px0; px <= px1; px++, pixel++, e0 += stepX0, e1 += stepX1, e2 += stepX2) {
        if (e0 + bias0 < 0 || e1 + bias1 < 0 || e2 + bias2 < 0) continue;
        const wa = e0 * invArea;
        const wb = e1 * invArea;
        const wc = e2 * invArea;
        const z = wa * za + wb * zb + wc * zc;
        if (!(z > depth[pixel])) continue;

        let r = mr, gg = mg, b = mb, alpha = mOpacity;
        if (map) {
          let u = wa * uvs[ia * 2] + wb * uvs[ib * 2] + wc * uvs[ic * 2];
          let v = wa * uvs[ia * 2 + 1] + wb * uvs[ib * 2 + 1] + wc * uvs[ic * 2 + 1];
          u -= Math.floor(u);
          v -= Math.floor(v);
          let tx = Math.floor(u * mapW); if (tx >= mapW) tx = mapW - 1;
          let ty = Math.floor(v * mapH); if (ty >= mapH) ty = mapH - 1;
          const o = (ty * mapW + tx) * 4;
          r = (r * mapData[o]) / 255;
          gg = (gg * mapData[o + 1]) / 255;
          b = (b * mapData[o + 2]) / 255;
          alpha = (alpha * mapData[o + 3]) / 255;
        }
        if (useColors) {
          const a4 = ia * 4, b4 = ib * 4, c4 = ic * 4;
          r *= wa * colors[a4] + wb * colors[b4] + wc * colors[c4];
          gg *= wa * colors[a4 + 1] + wb * colors[b4 + 1] + wc * colors[c4 + 1];
          b *= wa * colors[a4 + 2] + wb * colors[b4 + 2] + wc * colors[c4 + 2];
          alpha *= wa * colors[a4 + 3] + wb * colors[b4 + 3] + wc * colors[c4 + 3];
        }
        if (needAlpha && alpha < alphaThreshold) continue;

        depth[pixel] = z;
        const o4 = pixel * 4;
        albedo[o4] = r < 0 ? 0 : r > 255 ? 255 : r + 0.5;
        albedo[o4 + 1] = gg < 0 ? 0 : gg > 255 ? 255 : gg + 0.5;
        albedo[o4 + 2] = b < 0 ? 0 : b > 255 ? 255 : b + 0.5;
        albedo[o4 + 3] = 255;

        let nx = wa * vn[a3] + wb * vn[b3] + wc * vn[c3];
        let ny = wa * vn[a3 + 1] + wb * vn[b3 + 1] + wc * vn[c3 + 1];
        let nz = wa * vn[a3 + 2] + wb * vn[b3 + 2] + wc * vn[c3 + 2];
        const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (length > 1e-12) {
          const k = sign / length;
          nx *= k; ny *= k; nz *= k;
        } else {
          nx = 0; ny = 0; nz = 1;
        }
        const o3 = pixel * 3;
        gNormal[o3] = nx;
        gNormal[o3 + 1] = ny;
        gNormal[o3 + 2] = nz;
        gObject[pixel] = objectId;
        gMaterial[pixel] = materialIndex;
      }
      row0 += stepY0;
      row1 += stepY1;
      row2 += stepY2;
    }
  }
  return g;
}
