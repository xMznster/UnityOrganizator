// three.js scene + clips -> SceneAdapter (docs/ARCHITECTURE.md). The renderer core never
// sees three.js: it gets plain typed arrays (TriangleSoup) and plain Material objects.

import * as THREE from 'three';

const _v = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _color = new THREE.Color();

/** Linear colour -> sRGB 0..1, snapped to 8-bit steps so the result is the same on every engine. */
function linearToSrgb(r, g, b) {
  _color.setRGB(r, g, b);
  _color.convertLinearToSRGB();
  const snap = (value) => Math.round(Math.min(1, Math.max(0, value)) * 255) / 255;
  return [snap(_color.r), snap(_color.g), snap(_color.b)];
}

/** Read the pixels of a texture as { width, height, data } (RGBA, row 0 first as stored), or null. */
function texturePixels(texture) {
  const image = texture && texture.image;
  if (!image) return null;
  const width = image.width;
  const height = image.height;
  if (!(width > 0 && height > 0)) return null;
  if (image.data && image.data.length >= width * height * 4) {
    const d = image.data;
    const data = d instanceof Uint8ClampedArray ? d : new Uint8ClampedArray(d.buffer, d.byteOffset, width * height * 4);
    return { width, height, data };
  }
  // DOM image sources (textures made by other loaders in a browser)
  try {
    let canvas = null;
    if (typeof OffscreenCanvas !== 'undefined') canvas = new OffscreenCanvas(width, height);
    else if (typeof document !== 'undefined') {
      canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
    }
    if (!canvas) return null;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    return { width, height, data: context.getImageData(0, 0, width, height).data };
  } catch {
    return null;
  }
}

function convertMaterial(material, warnings) {
  const m = material || {};
  const map = m.map ? texturePixels(m.map) : null;
  if (m.map && !map) warnings.push(`Material "${m.name || 'unnamed'}": the texture pixels cannot be read; the plain material colour is used.`);
  let emissive = [0, 0, 0];
  if (m.emissive && !m.emissiveMap) {
    const k = m.emissiveIntensity === undefined ? 1 : m.emissiveIntensity;
    emissive = linearToSrgb(m.emissive.r * k, m.emissive.g * k, m.emissive.b * k);
  }
  return {
    name: m.name || '',
    color: m.color ? linearToSrgb(m.color.r, m.color.g, m.color.b) : [1, 1, 1],
    opacity: m.opacity === undefined ? 1 : m.opacity,
    map,
    emissive,
    doubleSided: m.side === THREE.DoubleSide || m.side === THREE.BackSide,
    alphaTest: m.alphaTest || 0,
    transparent: !!m.transparent,
    unlit: !!m.isMeshBasicMaterial,
    useVertexColors: !!m.vertexColors,
  };
}

function isVisible(object, root) {
  for (let o = object; o; o = o.parent) {
    if (!o.visible) return false;
    if (o === root) break;
  }
  return true;
}

function depthOf(object, root) {
  let depth = 0;
  for (let o = object; o && o !== root; o = o.parent) depth++;
  return depth;
}

/**
 * Build a SceneAdapter.
 *
 * @param {THREE.Object3D} object3d
 * @param {THREE.AnimationClip[]} [clips]
 * @returns {{
 *   clips: { name: string, duration: number }[],
 *   materials: object[],
 *   stats: { vertices: number, triangles: number, meshes: number, skinned: boolean },
 *   meshes: { id: number, name: string, vertices: number, triangles: number, skinned: boolean, visible: boolean }[],
 *   warnings: string[],
 *   setMeshVisible(id: number, visible: boolean): void,
 *   bounds(opts?: { clips?: string[], samples?: number, lockRoot?: boolean }): { min: number[], max: number[] },
 *   sample(clip: string | null, time: number, opts?: { lockRoot?: boolean }): object,
 *   dispose(): void
 * }}
 *
 * sample() returns a TriangleSoup whose typed arrays are views into buffers that are
 * reused by the next call. Time is clamped to [0, clip duration]; the pose depends only
 * on (clip, time, lockRoot) and the visibility flags, never on earlier calls.
 * Meshes are skipped while they (or an ancestor) have visible = false, or after
 * setMeshVisible(id, false); triObject always holds the stable mesh id.
 *
 * lockRoot removes the net horizontal travel of the clip: the node that carries the
 * root motion is moved back by (travel from first to last frame) * time / duration, so a
 * walk cycle that moves forward stays in place while hip sway and bounce are kept.
 */
export function createSceneAdapter(object3d, clips = []) {
  const root = object3d;
  const warnings = [];
  root.updateMatrixWorld(true);

  // ---- materials ----------------------------------------------------------------
  const materials = [];
  const materialIndex = new Map();
  const fallbackMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, name: 'default' });
  function materialId(material) {
    const key = material || fallbackMaterial;
    let id = materialIndex.get(key);
    if (id === undefined) {
      id = materials.length;
      materialIndex.set(key, id);
      materials.push(convertMaterial(key, warnings));
    }
    return id;
  }

  // ---- meshes -------------------------------------------------------------------
  const entries = [];
  let totalVertices = 0;
  let totalTriangles = 0;
  let anySkinned = false;
  let anyUv = false;
  let anyColor = false;

  root.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.geometry) return;
    const geometry = mesh.geometry;
    const position = geometry.attributes.position;
    if (!position || position.count === 0) return;
    if (mesh.isInstancedMesh) warnings.push(`Mesh "${mesh.name}" is instanced; only its first copy is rendered.`);
    const vertexCount = position.count;
    const index = geometry.index;
    const elementCount = index ? index.count : vertexCount;
    const triangleCount = Math.floor(elementCount / 3);
    if (triangleCount === 0) return;

    const localIndices = new Uint32Array(triangleCount * 3);
    for (let i = 0; i < triangleCount * 3; i++) localIndices[i] = index ? index.getX(i) : i;

    // material per triangle
    const meshMaterials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const triMaterial = new Uint16Array(triangleCount);
    if (Array.isArray(mesh.material) && geometry.groups.length > 0) {
      triMaterial.fill(materialId(meshMaterials[0]));
      for (const group of geometry.groups) {
        const id = materialId(meshMaterials[group.materialIndex] || meshMaterials[0]);
        const first = Math.floor(group.start / 3);
        const last = Math.min(triangleCount, Math.ceil((group.start + group.count) / 3));
        for (let t = first; t < last; t++) triMaterial[t] = id;
      }
    } else {
      triMaterial.fill(materialId(meshMaterials[0]));
    }

    // uv: bake the texture transform and the image orientation, so that the core can
    // always sample with v = 0 at the first stored row
    const mapped = meshMaterials.find((m) => m && m.map) || null;
    const texture = mapped ? mapped.map : null;
    const channel = texture && texture.channel > 0 ? `uv${texture.channel}` : 'uv';
    const uvAttribute = geometry.attributes[channel] || geometry.attributes.uv || null;
    let uvs = null;
    if (uvAttribute) {
      uvs = new Float32Array(vertexCount * 2);
      let e = null;
      if (texture) {
        if (texture.matrixAutoUpdate) texture.updateMatrix();
        e = texture.matrix.elements;
      }
      for (let i = 0; i < vertexCount; i++) {
        let u = uvAttribute.getX(i);
        let v = uvAttribute.getY(i);
        if (e) {
          const tu = e[0] * u + e[3] * v + e[6];
          const tv = e[1] * u + e[4] * v + e[7];
          u = tu;
          v = tv;
        }
        if (texture && texture.flipY) v = 1 - v;
        uvs[i * 2] = u;
        uvs[i * 2 + 1] = v;
      }
      anyUv = true;
    }

    // vertex colours (stored linear by the three.js loaders) -> sRGB
    const colorAttribute = geometry.attributes.color || null;
    let colors = null;
    if (colorAttribute && meshMaterials.some((m) => m && m.vertexColors)) {
      colors = new Float32Array(vertexCount * 4);
      for (let i = 0; i < vertexCount; i++) {
        const c = linearToSrgb(colorAttribute.getX(i), colorAttribute.getY(i), colorAttribute.getZ(i));
        colors[i * 4] = c[0];
        colors[i * 4 + 1] = c[1];
        colors[i * 4 + 2] = c[2];
        colors[i * 4 + 3] = colorAttribute.itemSize >= 4 ? colorAttribute.getW(i) : 1;
      }
      anyColor = true;
    }

    // Normal accumulation groups: vertices that were split only for UVs (same rest
    // position and same authored normal) are smoothed together; authored hard edges
    // (same position, different normal) stay hard.
    const normalAttribute = geometry.attributes.normal || null;
    const weld = new Uint32Array(vertexCount);
    const seen = new Map();
    for (let i = 0; i < vertexCount; i++) {
      let key = `${position.getX(i)},${position.getY(i)},${position.getZ(i)}`;
      if (normalAttribute) {
        key += `,${Math.round(normalAttribute.getX(i) * 64)},${Math.round(normalAttribute.getY(i) * 64)},${Math.round(normalAttribute.getZ(i) * 64)}`;
      } else if (!index) {
        key += `,${Math.floor(i / 3)}`; // triangle soup without normals: keep it faceted
      }
      const first = seen.get(key);
      if (first === undefined) {
        seen.set(key, i);
        weld[i] = i;
      } else {
        weld[i] = first;
      }
    }

    const skinned = !!mesh.isSkinnedMesh && !!mesh.skeleton && !!geometry.attributes.skinIndex;
    if (skinned) anySkinned = true;
    entries.push({
      id: entries.length,
      mesh,
      name: mesh.name || (mesh.parent && mesh.parent.name) || `mesh ${entries.length + 1}`,
      vertexCount,
      triangleCount,
      localIndices,
      triMaterial,
      uvs,
      colors,
      weld,
      skinned,
      hidden: false,
    });
    totalVertices += vertexCount;
    totalTriangles += triangleCount;
  });
  if (entries.length > 65535) throw new Error('The model has too many meshes (more than 65535).');

  // ---- buffers ------------------------------------------------------------------
  const positions = new Float32Array(totalVertices * 3);
  const normals = new Float32Array(totalVertices * 3);
  const uvBuffer = anyUv ? new Float32Array(totalVertices * 2) : null;
  const colorBuffer = anyColor ? new Float32Array(totalVertices * 4) : null;
  const indexBuffer = new Uint32Array(totalTriangles * 3);
  const triMaterialBuffer = new Uint16Array(totalTriangles);
  const triObjectBuffer = new Uint16Array(totalTriangles);
  const accum = new Float64Array(totalVertices * 3);
  let layoutKey = null;
  const soup = {
    positions, normals, uvs: uvBuffer, colors: colorBuffer,
    indices: indexBuffer, triMaterial: triMaterialBuffer, triObject: triObjectBuffer,
    vertexCount: 0, triangleCount: 0,
  };

  // ---- animation ----------------------------------------------------------------
  const mixer = new THREE.AnimationMixer(root);
  const clipEntries = new Map();
  const clipList = [];
  for (const clip of clips || []) {
    if (!clip || clipEntries.has(clip.name)) continue;
    clipEntries.set(clip.name, { clip, action: null, rootMotion: undefined });
    clipList.push({ name: clip.name, duration: clip.duration });
  }
  let activeEntry = null;

  function pose(entry, time) {
    if (activeEntry !== entry) {
      mixer.stopAllAction(); // also restores the rest pose
      activeEntry = entry;
      if (entry) {
        if (!entry.action) {
          entry.action = mixer.clipAction(entry.clip);
          entry.action.setLoop(THREE.LoopOnce, 1);
          entry.action.clampWhenFinished = true;
        }
        entry.action.reset();
        entry.action.setEffectiveWeight(1);
        entry.action.play();
      }
    }
    if (entry) {
      const duration = entry.clip.duration;
      let t = time;
      if (!(t > 0)) t = 0;
      if (t > duration) t = duration;
      const action = entry.action;
      action.enabled = true;
      action.paused = false;
      action.time = t;
      mixer.update(0);
    }
    root.updateMatrixWorld(true);
  }

  /** Find the node that carries the clip's horizontal travel, and how far it goes. */
  function findRootMotion(entry) {
    const nodes = [];
    for (const track of entry.clip.tracks) {
      if (!/\.position$/.test(track.name)) continue;
      let node = null;
      try {
        const parsed = THREE.PropertyBinding.parseTrackName(track.name);
        node = THREE.PropertyBinding.findNode(root, parsed.nodeName);
      } catch {
        node = null;
      }
      if (node && node.isObject3D && nodes.indexOf(node) < 0) nodes.push(node);
    }
    if (nodes.length === 0) return null;
    nodes.sort((a, b) => depthOf(a, root) - depthOf(b, root));
    const start = nodes.map(() => new THREE.Vector3());
    pose(entry, 0);
    nodes.forEach((node, i) => start[i].setFromMatrixPosition(node.matrixWorld));
    pose(entry, entry.clip.duration);
    const box = new THREE.Box3().setFromObject(root);
    const size = box.isEmpty() ? 1 : box.getSize(new THREE.Vector3()).length();
    for (let i = 0; i < nodes.length; i++) {
      _v.setFromMatrixPosition(nodes[i].matrixWorld);
      const dx = _v.x - start[i].x;
      const dz = _v.z - start[i].z;
      if (Math.sqrt(dx * dx + dz * dz) > size * 0.02) return { node: nodes[i], dx, dz };
    }
    return null;
  }

  function applyPose(clipName, time, lockRoot) {
    let entry = null;
    if (clipName !== null && clipName !== undefined) {
      entry = clipEntries.get(clipName);
      if (!entry) throw new Error(`Unknown animation clip "${clipName}". Available: ${clipList.map((c) => c.name).join(', ') || 'none'}`);
    }
    if (entry && lockRoot && entry.rootMotion === undefined) entry.rootMotion = findRootMotion(entry);
    pose(entry, time);
    if (entry && lockRoot && entry.rootMotion && entry.clip.duration > 0) {
      const { node, dx, dz } = entry.rootMotion;
      let t = time;
      if (!(t > 0)) t = 0;
      if (t > entry.clip.duration) t = entry.clip.duration;
      const k = t / entry.clip.duration;
      _v.setFromMatrixPosition(node.matrixWorld);
      _v.x -= dx * k;
      _v.z -= dz * k;
      if (node.parent) _v.applyMatrix4(_m.copy(node.parent.matrixWorld).invert());
      node.position.copy(_v);
      node.updateMatrixWorld(true);
    }
  }

  // ---- geometry extraction ------------------------------------------------------
  function build() {
    let key = '';
    for (const e of entries) {
      e.active = !e.hidden && isVisible(e.mesh, root);
      e.flip = e.active && e.mesh.matrixWorld.determinant() < 0;
      key += e.active ? (e.flip ? 'f' : 'v') : '-';
    }
    const relayout = key !== layoutKey;
    layoutKey = key;
    let vertexOffset = 0;
    let triangleOffset = 0;
    for (const e of entries) {
      if (!e.active) continue;
      const { mesh, vertexCount, triangleCount, localIndices, weld } = e;
      const world = mesh.matrixWorld;
      const base = vertexOffset * 3;

      for (let i = 0, p = base; i < vertexCount; i++, p += 3) {
        mesh.getVertexPosition(i, _v).applyMatrix4(world);
        positions[p] = _v.x;
        positions[p + 1] = _v.y;
        positions[p + 2] = _v.z;
      }

      if (relayout) {
        const t0 = triangleOffset * 3;
        for (let t = 0; t < triangleCount; t++) {
          const a = localIndices[t * 3] + vertexOffset;
          const b = localIndices[t * 3 + 1] + vertexOffset;
          const c = localIndices[t * 3 + 2] + vertexOffset;
          indexBuffer[t0 + t * 3] = a;
          indexBuffer[t0 + t * 3 + 1] = e.flip ? c : b;
          indexBuffer[t0 + t * 3 + 2] = e.flip ? b : c;
        }
        triMaterialBuffer.set(e.triMaterial, triangleOffset);
        triObjectBuffer.fill(e.id, triangleOffset, triangleOffset + triangleCount);
        if (uvBuffer) {
          if (e.uvs) uvBuffer.set(e.uvs, vertexOffset * 2);
          else uvBuffer.fill(0, vertexOffset * 2, (vertexOffset + vertexCount) * 2);
        }
        if (colorBuffer) {
          if (e.colors) colorBuffer.set(e.colors, vertexOffset * 4);
          else colorBuffer.fill(1, vertexOffset * 4, (vertexOffset + vertexCount) * 4);
        }
      }

      // area-weighted vertex normals from the posed positions
      accum.fill(0, base, base + vertexCount * 3);
      const t0 = triangleOffset * 3;
      for (let t = 0; t < triangleCount; t++) {
        const ia = indexBuffer[t0 + t * 3];
        const ib = indexBuffer[t0 + t * 3 + 1];
        const ic = indexBuffer[t0 + t * 3 + 2];
        const a = ia * 3, b = ib * 3, c = ic * 3;
        const ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2];
        const wx = positions[c] - positions[a], wy = positions[c + 1] - positions[a + 1], wz = positions[c + 2] - positions[a + 2];
        const nx = uy * wz - uz * wy;
        const ny = uz * wx - ux * wz;
        const nz = ux * wy - uy * wx;
        const ga = (weld[ia - vertexOffset] + vertexOffset) * 3;
        const gb = (weld[ib - vertexOffset] + vertexOffset) * 3;
        const gc = (weld[ic - vertexOffset] + vertexOffset) * 3;
        accum[ga] += nx; accum[ga + 1] += ny; accum[ga + 2] += nz;
        accum[gb] += nx; accum[gb + 1] += ny; accum[gb + 2] += nz;
        accum[gc] += nx; accum[gc + 1] += ny; accum[gc + 2] += nz;
      }
      for (let i = 0, p = base; i < vertexCount; i++, p += 3) {
        const g = (weld[i] + vertexOffset) * 3;
        const nx = accum[g], ny = accum[g + 1], nz = accum[g + 2];
        const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (length > 0) {
          normals[p] = nx / length;
          normals[p + 1] = ny / length;
          normals[p + 2] = nz / length;
        } else {
          normals[p] = 0;
          normals[p + 1] = 1;
          normals[p + 2] = 0;
        }
      }

      vertexOffset += vertexCount;
      triangleOffset += triangleCount;
    }
    if (relayout || soup.vertexCount !== vertexOffset) {
      soup.positions = positions.subarray(0, vertexOffset * 3);
      soup.normals = normals.subarray(0, vertexOffset * 3);
      soup.uvs = uvBuffer ? uvBuffer.subarray(0, vertexOffset * 2) : null;
      soup.colors = colorBuffer ? colorBuffer.subarray(0, vertexOffset * 4) : null;
      soup.indices = indexBuffer.subarray(0, triangleOffset * 3);
      soup.triMaterial = triMaterialBuffer.subarray(0, triangleOffset);
      soup.triObject = triObjectBuffer.subarray(0, triangleOffset);
      soup.vertexCount = vertexOffset;
      soup.triangleCount = triangleOffset;
    }
    return soup;
  }

  function sample(clip, time, opts = {}) {
    applyPose(clip, time || 0, !!opts.lockRoot);
    return build();
  }

  function bounds(opts = {}) {
    const names = opts.clips || [];
    const samples = Math.max(1, Math.floor(opts.samples || 1));
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    const grow = (s) => {
      const p = s.positions;
      for (let i = 0, n = s.vertexCount * 3; i < n; i += 3) {
        for (let k = 0; k < 3; k++) {
          const value = p[i + k];
          if (value < min[k]) min[k] = value;
          if (value > max[k]) max[k] = value;
        }
      }
    };
    if (names.length === 0) {
      grow(sample(null, 0, opts));
    } else {
      for (const name of names) {
        const entry = clipEntries.get(name);
        if (!entry) throw new Error(`Unknown animation clip "${name}".`);
        for (let i = 0; i < samples; i++) {
          const t = samples === 1 ? 0 : (entry.clip.duration * i) / (samples - 1);
          grow(sample(name, t, opts));
        }
      }
    }
    if (min[0] === Infinity) return { min: [0, 0, 0], max: [0, 0, 0] };
    return { min, max };
  }

  const meshes = entries.map((e) => ({
    id: e.id,
    name: e.name,
    vertices: e.vertexCount,
    triangles: e.triangleCount,
    skinned: e.skinned,
    get visible() {
      return !e.hidden && isVisible(e.mesh, root);
    },
  }));

  return {
    clips: clipList,
    materials,
    stats: { vertices: totalVertices, triangles: totalTriangles, meshes: entries.length, skinned: anySkinned },
    meshes,
    warnings,
    setMeshVisible(id, visible) {
      const e = entries[id];
      if (!e) throw new Error(`Unknown mesh id ${id}`);
      e.hidden = !visible;
    },
    bounds,
    sample,
    dispose() {
      mixer.stopAllAction();
      mixer.uncacheRoot(root);
    },
  };
}
