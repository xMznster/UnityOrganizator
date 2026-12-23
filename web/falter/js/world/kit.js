// Falter – Geometrie-Baukasten. Jedes Objekt sammelt Grundkörper in wenige Behälter ("bins"), damit es mit 1–4 Draw Calls auskommt.
import * as THREE from "../../vendor/three.module.min.js";
import { rng, hash } from "../model.js";
export { THREE };

/* ---------- gemeinsame Uniforms ---------- */
export const U = {
  time: { value: 0 },
  wind: { value: 0.6 },
  night: { value: 0 },          // 0 Tag … 1 Nacht, steuert Lampen
  sky: { value: new THREE.Color("#8cc8ef") },
  low: { value: new THREE.Color("#e3f3f5") },
};

/* ---------- Farbe ---------- */
const tmpC = new THREE.Color(), hsl = {};
/** Hex-Farbe verschieben: l = heller/dunkler, h = Farbton, s = Sättigung (jeweils -1..1). */
export function tone(hex, l = 0, h = 0, s = 0) {
  tmpC.set(hex).getHSL(hsl, THREE.SRGBColorSpace);
  return "#" + tmpC.setHSL((hsl.h + h + 1) % 1, Math.min(1, Math.max(0, hsl.s + s)), Math.min(1, Math.max(0, hsl.l + l)), THREE.SRGBColorSpace).getHexString();
}
export const mix = (a, b, t) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();

/* ---------- Blatt-Atlas (2×2): Laub, Nadeln, Blüten, Fransen ---------- */
function leafAtlas() {
  const S = 256, c = document.createElement("canvas");
  c.width = c.height = S * 2;
  const g = c.getContext("2d"), r = rng(11);
  const leaf = (x, y, a, l, w, v) => {
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = `rgb(${v},${v},${v})`;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(w, -l * 0.45, 0, -l); g.quadraticCurveTo(-w, -l * 0.45, 0, 0); g.fill();
    g.strokeStyle = `rgba(0,0,0,.14)`; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -l * 0.85); g.stroke();
    g.restore();
  };
  // Laub
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 82; leaf(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, a + 1.57 + (r() - 0.5) * 1.6, 44 + r() * 18, 17 + r() * 6, 175 + r() * 80); }
  // Nadeln
  g.save(); g.translate(S, 0);
  for (let i = 0; i < 150; i++) { const a = r() * 6.28, d = 20 + r() * 26, v = 165 + r() * 90; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(128 + Math.cos(a) * d, 128 + Math.sin(a) * d); g.lineTo(128 + Math.cos(a) * (d + 72), 128 + Math.sin(a) * (d + 72)); g.stroke(); }
  g.restore();
  // Blüten
  g.save(); g.translate(0, S);
  for (let i = 0; i < 17; i++) {
    const a = r() * 6.28, d = Math.sqrt(r()) * 84, x = 128 + Math.cos(a) * d, y = 128 + Math.sin(a) * d, R = 19 + r() * 7, o = r() * 6, v = 205 + r() * 50;
    for (let p = 0; p < 5; p++) { g.fillStyle = `rgb(${v},${v},${v})`; g.beginPath(); g.ellipse(x + Math.cos(o + p * 1.257) * R * 0.62, y + Math.sin(o + p * 1.257) * R * 0.62, R * 0.62, R * 0.46, o + p * 1.257, 0, 7); g.fill(); }
    g.fillStyle = "rgb(236,170,110)"; g.beginPath(); g.arc(x, y, R * 0.26, 0, 7); g.fill();
  }
  g.restore();
  // Fransen (Weide, Palme, Farn)
  g.save(); g.translate(S, S);
  for (let i = 0; i < 17; i++) { const y = 20 + i * 13.5, w = 62 * Math.sin((i + 2.5) / 19.5 * Math.PI) + 8; for (const s of [-1, 1]) leaf(128, y, s * 2.15, w * 1.5, 15, 180 + r() * 75); }
  g.strokeStyle = "#aaa"; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 6); g.lineTo(128, 250); g.stroke();
  g.restore();
  // Alpha-Ränder: Farbe unter transparente Pixel ziehen, sonst entstehen dunkle Säume
  const img = g.getImageData(0, 0, S * 2, S * 2), d = img.data;
  for (let i = 0; i < d.length; i += 4) if (d[i + 3] < 8) { d[i] = d[i + 1] = d[i + 2] = 200; }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 4;
  return t;
}

/* ---------- Materialien ---------- */
const WIND = /* glsl */ `
uniform float uTime; uniform float uWind;
vec3 sway(vec3 wp, float amt){
  float a = sin(uTime*1.7 + wp.x*.9 + wp.z*.6)*.5 + sin(uTime*2.9 + wp.x*2.1 - wp.z*1.7)*.25;
  float g = .5 + .5*sin(uTime*.45 + wp.x*.22);
  return vec3(a*(.35+g), 0., a*.6*(.35+g)) * amt * uWind;
}`;
export const windChunk = WIND;
const MAT = {};
export function materials() {
  if (MAT.solid) return MAT;
  MAT.solid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0, side: THREE.DoubleSide });
  MAT.shiny = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.22, metalness: 0.05, side: THREE.DoubleSide });
  MAT.metal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.75, side: THREE.DoubleSide });
  MAT.glass = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false });
  MAT.glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide });
  // Lampen: tagsüber matt, nachts hell
  MAT.lamp = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, emissive: "#ffffff", emissiveIntensity: 1, side: THREE.DoubleSide });
  MAT.lamp.onBeforeCompile = (s) => {
    s.uniforms.uNight = U.night;
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uNight;").replace("#include <emissivemap_fragment>", "totalEmissiveRadiance = vColor * mix(.25, 1.6, uNight);");
  };
  // Kristall: leuchtet leicht von innen; Lichtkegel des Leuchtturms: additiv
  MAT.crystal = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, metalness: 0.15, emissive: "#ffffff", side: THREE.DoubleSide, flatShading: true });
  MAT.crystal.onBeforeCompile = (s) => { s.uniforms.uNight = U.night; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uNight;").replace("#include <emissivemap_fragment>", "totalEmissiveRadiance = vColor * mix(.22, .6, uNight);"); };
  MAT.beam = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.13, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const tex = leafAtlas();
  MAT.leaf = new THREE.MeshLambertMaterial({ vertexColors: true, map: tex, alphaTest: 0.42, side: THREE.DoubleSide, alphaToCoverage: true });
  MAT.leaf.onBeforeCompile = (s) => {
    s.uniforms.uTime = U.time; s.uniforms.uWind = U.wind;
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n" + WIND).replace("#include <project_vertex>", `
      vec4 wpos = modelMatrix * vec4(transformed, 1.);
      wpos.xyz += sway(wpos.xyz, .05 * clamp(wpos.y, 0., 3.));
      wpos.y += sin(uTime*3. + wpos.x*7. + wpos.z*5.) * .012 * uWind;
      vec4 mvPosition = viewMatrix * wpos;
      gl_Position = projectionMatrix * mvPosition;`);
    // Blattkarten sollen beidseitig gleich beleuchtet sein (Normalen zeigen aus der Krone heraus)
    s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "float faceDirection = 1.;\nvec3 normal = normalize(vNormal);\nvec3 nonPerturbedNormal = normal;");
  };
  MAT.water = new THREE.ShaderMaterial({
    transparent: true, vertexColors: true,
    uniforms: { uTime: U.time, uSky: U.sky, uNight: U.night, ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog) }, fog: true,
    vertexShader: /* glsl */ `varying vec3 vW; varying vec3 vC; varying vec2 vUv;
      #include <fog_pars_vertex>
      void main(){ vUv = uv; vC = color; vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vec4 mvPosition = viewMatrix*w; gl_Position = projectionMatrix*mvPosition; #include <fog_vertex>
      }`.replace("; #include <fog_vertex>", ";\n#include <fog_vertex>\n"),
    fragmentShader: /* glsl */ `varying vec3 vW; varying vec3 vC; varying vec2 vUv; uniform float uTime; uniform vec3 uSky; uniform float uNight;
      #include <fog_pars_fragment>
      vec2 h2(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
      float vor(vec2 p){ vec2 i=floor(p), f=fract(p); float a=8., b=8.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 o=.5+.45*sin(uTime*.9+6.28*h2(i+g)); float d=length(g+o-f); if(d<a){b=a;a=d;} else if(d<b) b=d; } return b-a; }
      void main(){
        vec2 p = vW.xz*2.1 + vec2(uTime*.06, uTime*.04);
        float e = 1.-smoothstep(.02,.13, vor(p));
        vec3 v = normalize(cameraPosition - vW);
        float fr = pow(1.-max(v.y,0.), 3.);
        vec3 col = mix(vC, vC*1.35+.05, .5+.5*sin(vW.x*1.3+uTime*.7)*sin(vW.z*1.1-uTime*.5));
        col = mix(col, vec3(1.), e*.42);
        col = mix(col, uSky, fr*.55);
        float edge = min(min(vUv.x,1.-vUv.x),min(vUv.y,1.-vUv.y));
        gl_FragColor = vec4(col*mix(1.,.72,uNight), .9);
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
  return MAT;
}

/* ---------- Grundkörper (gecacht, Einheitsgröße) ---------- */
const GEO = new Map();
const geo = (k, f) => { if (!GEO.has(k)) { let g = f(); if (g.index) g = g.toNonIndexed(); GEO.set(k, g); } return GEO.get(k); };
function roundedBox(w, h, d, r) {
  const g = new THREE.BoxGeometry(1, 1, 1, 3, 3, 3).toNonIndexed(), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), c = new THREE.Vector3(), hs = [w / 2 - r, h / 2 - r, d / 2 - r];
  const snap = (x, half) => (Math.abs(x) > 0.4 ? Math.sign(x) * (half + r) : Math.sign(x) * half);
  for (let i = 0; i < p.count; i++) {
    v.set(snap(p.getX(i), hs[0]), snap(p.getY(i), hs[1]), snap(p.getZ(i), hs[2]));
    c.set(Math.max(-hs[0], Math.min(hs[0], v.x)), Math.max(-hs[1], Math.min(hs[1], v.y)), Math.max(-hs[2], Math.min(hs[2], v.z)));
    const dir = v.clone().sub(c);
    const flat = [Math.abs(dir.x) > 1e-6, Math.abs(dir.y) > 1e-6, Math.abs(dir.z) > 1e-6].filter(Boolean).length;
    dir.normalize();
    v.copy(c).addScaledVector(dir, r);
    p.setXYZ(i, v.x, v.y, v.z);
    if (flat > 1 || flat === 1) n.setXYZ(i, dir.x, dir.y, dir.z);
  }
  return g;
}

const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(), N3 = new THREE.Matrix3(), V = new THREE.Vector3(), W = new THREE.Vector3(), COL = new THREE.Color();
export const matrix = (x, y, z, r = [0, 0, 0], sx = 1, sy = sx, sz = sx) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(sx, sy, sz));

export class Kit {
  constructor(seed = 1) { this.bins = {}; this.parts = []; this.emits = []; this.r = rng(typeof seed === "string" ? hash(seed) : seed); this.stack = [new THREE.Matrix4()]; }
  rnd(a = 1, b) { return b === undefined ? this.r() * a : a + this.r() * (b - a); }
  /** Alles in f wird relativ zu dieser Verschiebung/Drehung gebaut. */
  at(x, y, z, r, s, f) { if (typeof r === "function") { f = r; r = [0, 0, 0]; s = 1; } else if (typeof s === "function") { f = s; s = 1; } this.stack.push(this.stack.at(-1).clone().multiply(matrix(x, y, z, r, s))); f(this); this.stack.pop(); return this; }
  bin(n) { return (this.bins[n] ||= { p: [], n: [], c: [], u: [] }); }

  /** Rohgeometrie einfügen. shade = [unten, oben] dunkelt den Fuß ab (gebackene Verschattung). */
  geo(g, color, x, y, z, o = {}) {
    const b = this.bin(o.bin || "solid"), pos = g.attributes.position, nor = g.attributes.normal, uv = g.attributes.uv;
    EU.set(...(o.r || [0, 0, 0])); Q.setFromEuler(EU);
    M4.compose(P3.set(x, y, z), Q, S3.set(...(o.s || [1, 1, 1]))).premultiply(this.stack.at(-1));
    N3.getNormalMatrix(M4);
    if (!g.boundingBox) g.computeBoundingBox();
    const y0 = g.boundingBox.min.y, h = g.boundingBox.max.y - y0 || 1;
    const [lo, hi] = o.shade || (o.bin === "glow" || o.bin === "lamp" ? [1, 1] : [0.74, 1.04]);
    COL.set(color);
    const c2 = o.to ? new THREE.Color(o.to) : null, cr = COL.r, cg = COL.g, cb = COL.b;
    for (let i = 0; i < pos.count; i++) {
      V.fromBufferAttribute(pos, i); const t = (V.y - y0) / h, k = lo + (hi - lo) * t;
      V.applyMatrix4(M4); b.p.push(V.x, V.y, V.z);
      W.fromBufferAttribute(nor, i).applyMatrix3(N3).normalize(); b.n.push(W.x, W.y, W.z);
      if (c2) b.c.push((cr + (c2.r - cr) * t) * k, (cg + (c2.g - cg) * t) * k, (cb + (c2.b - cb) * t) * k);
      else b.c.push(cr * k, cg * k, cb * k);
      b.u.push(uv ? uv.getX(i) : 0, uv ? uv.getY(i) : 0);
    }
    return this;
  }
  /* y ist bei Kästen, Zylindern und Kegeln die Unterkante, bei Kugeln der Mittelpunkt. */
  box(w, h, d, color, x = 0, y = 0, z = 0, o = {}) {
    const r = Math.min(o.b ?? 0.03, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3), key = `b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r.toFixed(3)}`;
    const g = geo(key, () => (r > 0.004 ? roundedBox(w, h, d, r) : new THREE.BoxGeometry(w, h, d)));
    return this.geo(g, color, x, o.mid ? y : y + h / 2, z, o);
  }
  ball(rx, ry, rz, color, x = 0, y = 0, z = 0, o = {}) { return this.geo(geo(`s${o.seg || 14}`, () => new THREE.SphereGeometry(1, o.seg || 14, Math.ceil((o.seg || 14) * 0.7))), color, x, y, z, { ...o, s: [rx, ry, rz] }); }
  rock(rx, ry, rz, color, x = 0, y = 0, z = 0, o = {}) {
    const i = Math.floor(this.r() * 4);
    return this.geo(geo(`rock${i}`, () => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position, map = {}; const r = rng(77 + i); for (let j = 0; j < p.count; j++) { const k = [p.getX(j), p.getY(j), p.getZ(j)].map((v) => v.toFixed(2)).join(); map[k] ||= 0.8 + r() * 0.38; p.setXYZ(j, p.getX(j) * map[k], p.getY(j) * map[k], p.getZ(j) * map[k]); } g.computeVertexNormals(); return g; }), color, x, y, z, { ...o, s: [rx, ry, rz] });
  }
  cyl(rt, rb, h, color, x = 0, y = 0, z = 0, o = {}) { const s = o.seg || 14; return this.geo(geo(`c${rt.toFixed(3)},${rb.toFixed(3)},${h.toFixed(3)},${s},${!!o.open}`, () => { const g = new THREE.CylinderGeometry(rt, rb, h, s, 1, !!o.open); return s <= 8 && !o.smooth ? flat(g) : g; }), color, x, o.mid ? y : y + h / 2, z, o); }
  cone(r, h, color, x, y, z, o) { return this.cyl(0.0001, r, h, color, x, y, z, o); }
  tor(R, r, color, x = 0, y = 0, z = 0, o = {}) { const a = o.arc || Math.PI * 2; return this.geo(geo(`t${R.toFixed(3)},${r.toFixed(3)},${a.toFixed(2)}`, () => new THREE.TorusGeometry(R, r, 8, 28, a)), color, x, y, z, o); }
  disc(r, color, x = 0, y = 0, z = 0, o = {}) { return this.geo(geo(`d${r}`, () => new THREE.CircleGeometry(r, 28).rotateX(-Math.PI / 2)), color, x, y, z, { shade: [1, 1], ...o }); }
  tube(pts, r, color, o = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    const g = new THREE.TubeGeometry(c, o.n || pts.length * 4, 1, o.seg || 7, false), p = g.attributes.position, rf = typeof r === "function" ? r : () => r;
    const n = o.n || pts.length * 4, s = (o.seg || 7) + 1, ctr = new THREE.Vector3();
    for (let i = 0; i <= n; i++) { c.getPointAt(i / n, ctr); const k = rf(i / n); for (let j = 0; j < s; j++) { V.fromBufferAttribute(p, i * s + j).sub(ctr).multiplyScalar(k).add(ctr); p.setXYZ(i * s + j, V.x, V.y, V.z); } }
    return this.geo(g.toNonIndexed(), color, 0, 0, 0, o);
  }
  lathe(pts, color, x = 0, y = 0, z = 0, o = {}) { return this.geo(new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(...p)), o.seg || 20).toNonIndexed(), color, x, y, z, o); }
  /** Geformtes Blatt / Blütenblatt: schmal am Ansatz, breit in der Mitte, um "bend" gebogen, wächst entlang +Z. */
  petal(w, l, color, x, y, z, o = {}) {
    const bend = o.bend ?? 0.3, pw = o.pow ?? 1;
    const g = geo(`p${bend},${pw},${o.tip || 0}`, () => { const q = new THREE.PlaneGeometry(1, 1, 2, 3).rotateX(-Math.PI / 2), a = q.attributes.position; for (let i = 0; i < a.count; i++) { const t = 0.5 - a.getZ(i), u = 1 - t; const wd = Math.pow(Math.sin(Math.PI * (0.06 + 0.88 * Math.pow(u, pw))), 0.8) * (1 - (o.tip || 0) * u); const px = a.getX(i) * wd; a.setXYZ(i, px, Math.sin(u * 1.6) * bend + Math.abs(px) * 0.18, u); } q.computeVertexNormals(); return q; });
    return this.geo(g, color, x, y, z, { shade: [0.85, 1.05], ...o, s: [w, l, l] });
  }

  /**
   * Blattwerk aus Karten auf der Oberfläche einfacher Körper, mit dunklem Kern darunter.
   * prims: [{t:"ball"|"box"|"cone", p:[x,y,z], s:[sx,sy,sz], r:[..]}] – box/cone stehen auf p.
   */
  leaves(prims, color, o = {}) {
    const size = o.size || 0.3, tile = o.tile || 0, dark = tone(color, -0.2, 0.02), light = tone(color, 0.13, -0.025, 0.04), kern = tone(color, -0.08, 0.01), b = this.bin("leaf");
    const shapes = prims.map((q) => { const m = this.stack.at(-1).clone().multiply(matrix(...q.p, q.r || [0, 0, 0], ...q.s)); return { ...q, m, inv: m.clone().invert(), n: new THREE.Matrix3().getNormalMatrix(m) }; });
    let y0 = Infinity, y1 = -Infinity;
    for (const s of shapes) { const c = new THREE.Vector3().setFromMatrixPosition(s.m), h = s.s[1]; y0 = Math.min(y0, s.t === "ball" ? c.y - h : c.y); y1 = Math.max(y1, c.y + h); }
    const insideOf = (s, p) => { W.copy(p).applyMatrix4(s.inv); if (s.t === "ball") return W.length() < 0.86; if (s.t === "box") return Math.max(Math.abs(W.x), Math.abs(W.y - 0.5) * 2, Math.abs(W.z)) < 0.86; return W.y > 0 && W.y < 1 && Math.hypot(W.x, W.z) < (1 - W.y) * 0.86; };
    if (o.core !== false) for (const s of shapes) {
      const k = o.inset ?? 0.84;
      if (s.t === "ball") this.ball(s.s[0] * k, s.s[1] * k, s.s[2] * k, kern, ...s.p, { r: s.r, seg: 10, shade: [0.62, 1] });
      else if (s.t === "box") this.box(s.s[0] * 2 * k, s.s[1] * k, s.s[2] * 2 * k, kern, ...s.p, { r: s.r, b: 0.05, shade: [0.62, 1] });
      else this.geo(geo("conecore", () => new THREE.ConeGeometry(1, 1, 12).translate(0, 0.5, 0)), kern, ...s.p, { r: s.r, s: [s.s[0] * k, s.s[1] * k, s.s[2] * k], shade: [0.62, 1] });
    }
    const cD = new THREE.Color(dark), cL = new THREE.Color(light), cM = new THREE.Color(color), p = new THREE.Vector3(), n = new THREE.Vector3(), tx = new THREE.Vector3(), ty = new THREE.Vector3(), out = new THREE.Vector3(), c = new THREE.Color();
    const u0 = tile % 2 ? 0.5 : 0, v0 = tile < 2 ? 0.5 : 0;
    for (const s of shapes) {
      const area = s.t === "ball" ? 4 * Math.PI * Math.pow((Math.pow(s.s[0] * s.s[1], 1.6) + Math.pow(s.s[0] * s.s[2], 1.6) + Math.pow(s.s[1] * s.s[2], 1.6)) / 3, 1 / 1.6) : s.t === "box" ? 8 * (s.s[0] * s.s[2] + (s.s[0] + s.s[2]) * s.s[1] * 0.5) : Math.PI * s.s[0] * Math.hypot(s.s[0], s.s[1]) * 1.1;
      const cnt = Math.max(5, Math.round((area / (size * size)) * (o.dens || 2.1)));
      for (let i = 0; i < cnt; i++) {
        if (s.t === "ball") { const yy = this.r() * 2 - 1, a = this.r() * 6.2832, q = Math.sqrt(1 - yy * yy); p.set(Math.cos(a) * q, yy, Math.sin(a) * q); n.copy(p); }
        else if (s.t === "box") {
          const ax = s.s[1] * s.s[2], ay = s.s[0] * s.s[2] * 2, az = s.s[1] * s.s[0], q = this.r() * (ax + ay + az), sg = this.r() < 0.5 ? -1 : 1, a1 = this.r() * 2 - 1, a2 = this.r();
          if (q < ax) { p.set(sg, a2, a1); n.set(sg, 0, 0); } else if (q < ax + ay) { p.set(a1, 1, this.r() * 2 - 1); n.set(0, 1, 0); } else { p.set(a1, a2, sg); n.set(0, 0, sg); }
        } else { const h = 1 - Math.sqrt(this.r()), a = this.r() * 6.2832; p.set(Math.cos(a) * (1 - h), h, Math.sin(a) * (1 - h)); n.set(Math.cos(a), 0.55, Math.sin(a)); }
        p.applyMatrix4(s.m); n.applyMatrix3(s.n).normalize();
        if (p.y < (o.minY ?? 0.02)) continue;
        if (shapes.some((q) => q !== s && insideOf(q, p))) continue;
        const sz = size * (0.75 + this.r() * 0.5);
        // Karte leicht aus der Tangentialebene gekippt
        out.set(this.r() - 0.5, this.r() - 0.5, this.r() - 0.5).multiplyScalar(o.tilt ?? 1.1).add(n).normalize();
        tx.set(0, 1, 0).cross(out); if (tx.lengthSq() < 0.01) tx.set(1, 0, 0); tx.normalize(); ty.crossVectors(out, tx);
        const roll = o.hang ? (this.r() - 0.5) * 0.5 : this.r() * 6.2832, cr = Math.cos(roll), sr = Math.sin(roll);
        const ax = tx.clone().multiplyScalar(cr).addScaledVector(ty, sr).multiplyScalar(sz * 0.62), ay = ty.clone().multiplyScalar(cr).addScaledVector(tx, -sr).multiplyScalar(sz * 0.62 * (o.hang || 1));
        const f = 0.3 * ((p.y - y0) / (y1 - y0 || 1)) + 0.35 * (n.y * 0.5 + 0.5) + 0.35 * this.r();
        if (o.accent && this.r() < (o.accentRate || 0.25)) c.set(o.accent).multiplyScalar(0.8 + 0.3 * this.r());
        else if (f < 0.5) c.lerpColors(cD, cM, f * 2); else c.lerpColors(cM, cL, (f - 0.5) * 2);
        const q = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]];
        for (const [a, e] of q) {
          b.p.push(p.x + ax.x * a + ay.x * e, p.y + ax.y * a + ay.y * e, p.z + ax.z * a + ay.z * e);
          b.n.push(n.x, n.y, n.z); b.c.push(c.r, c.g, c.b); b.u.push(u0 + 0.004 + (a + 1) * 0.246, v0 + 0.004 + (e + 1) * 0.246);
        }
      }
    }
    return this;
  }
  /** Zweite, dünne Schicht Blüten über einem Busch. */
  bloom(prims, color, dens = 0.35, o = {}) { return this.leaves(prims, color, { size: 0.2, tile: 2, dens, core: false, tilt: 0.5, ...o }); }
  /** Wedel (Palme, Farn, Weide): Streifen aus Fransenkarten entlang einer gebogenen Linie. */
  frond(x, y, z, yaw, len, w, color, o = {}) {
    const b = this.bin("leaf"), n = o.n || 5, up = o.up ?? 0.5, droop = o.droop ?? 1.3, cA = new THREE.Color(tone(color, -0.12)), cB = new THREE.Color(tone(color, 0.1, -0.02));
    const P = [], m = this.stack.at(-1), sx = Math.cos(yaw), sz = Math.sin(yaw);
    let px = 0, py = 0, a = up;
    for (let i = 0; i <= n; i++) { P.push([px, py]); px += Math.cos(a) * len / n; py += Math.sin(a) * len / n; a -= droop / n; }
    const at = (i, e) => { const [d, h] = P[i]; return V.set(x + sx * d - sz * w * e, y + h, z + sz * d + sx * w * e).applyMatrix4(m).toArray(); };
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, q = [[i, -1, t0], [i, 1, t0], [i + 1, 1, t1], [i, -1, t0], [i + 1, 1, t1], [i + 1, -1, t1]];
      for (const [j, e, t] of q) { b.p.push(...at(j, e)); b.n.push(sx * 0.3, 0.95, sz * 0.3); const c = cA.clone().lerp(cB, t); b.c.push(c.r, c.g, c.b); b.u.push(0.504 + (e + 1) * 0.246, 0.496 - t * 0.49); }
    }
    return this;
  }
  /** Dreiecksprisma (Giebel). */
  prism(w, h, d, color, x, y, z, o = {}) {
    const g = geo(`pr${w},${h},${d}`, () => { const s2 = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]); return new THREE.ExtrudeGeometry(s2, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2); });
    return this.geo(g, color, x, y, z, o);
  }
  /** Satteldach: Giebel plus zwei überstehende Dachplatten. */
  gable(w, h, d, color, wall, x, y, z, o = {}) {
    const ov = o.over ?? 0.12, a = Math.atan2(h, w / 2), L = Math.hypot(w / 2, h) + ov, th = o.th || 0.07;
    this.prism(w, h, d, wall, x, y, z, { r: o.r });
    this.at(x, y, z, o.r || [0, 0, 0], (k) => {
      for (const s of [-1, 1]) k.at(0, h, 0, [0, 0, 0], () => k.at(0, 0, 0, [0, 0, -s * a], () => k.box(L, th, d + ov * 2, color, s * L / 2, -0.005, 0, { b: 0.02, shade: [0.8, 1] })));
      k.box(0.1, 0.07, d + ov * 2 + 0.02, tone(color, -0.08), 0, h + 0.02, 0, { b: 0.02 });
    });
    return this;
  }
  /** f für n gleichmäßig um die Mitte verteilte Winkel. */
  ring(n, f, off = 0) { for (let i = 0; i < n; i++) { const a = off + (i / n) * Math.PI * 2; this.at(0, 0, 0, [0, a, 0], () => f(this, i, a)); } return this; }
  /** Beweglicher Teil mit eigenem Drehpunkt. anim(objekt, t, w) läuft jedes Bild; w = Weltzustand (z. B. w.form). */
  part(x, y, z, anim, f) { const k = new Kit(1 + this.parts.length); k.r = this.r; f(k); this.parts.push({ k, x, y, z, anim, m: this.stack.at(-1).clone() }); return this; }
  /** Kleine Partikelquelle: smoke, spark, drop, mote. */
  emit(kind, x, y, z, o = {}) { const v = new THREE.Vector3(x, y, z).applyMatrix4(this.stack.at(-1)); this.emits.push({ kind, x: v.x, y: v.y, z: v.z, ...o }); return this; }
}
const flat = (g) => { const n = g.toNonIndexed(); n.computeVertexNormals(); return n; };

/* ---------- Partikelquellen ---------- */
const EMIT = {
  smoke: { n: 9, col: "#ffffff", a: 0.35, rise: 1.3, spread: 0.18, size: 0.3, grow: 1.7, life: 3.4 },
  spark: { n: 12, col: "#ffb04a", a: 1, rise: 1, spread: 0.28, size: 0.05, grow: 0.2, life: 1.5, add: true },
  drop: { n: 26, col: "#e8fbff", a: 0.85, rise: 0.55, spread: 0.42, size: 0.055, grow: 0.9, life: 1.1, fall: true },
  petal: { n: 14, col: "#ffc0d8", a: 1, rise: -1.5, spread: 1, size: 0.05, grow: 1, life: 6 },
  mote: { n: 9, col: "#ffffff", a: 0.9, rise: 0.8, spread: 0.5, size: 0.06, grow: 0.4, life: 4, add: true },
};
let dotTex;
export function softDot() {
  if (dotTex) return dotTex;
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(0.35, "rgba(255,255,255,.75)"); q.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = q; g.fillRect(0, 0, 64, 64);
  return (dotTex = new THREE.CanvasTexture(c));
}
export const VIEW = { value: 800 };   // Bildhöhe in Gerätepixeln, für Punktgrößen
function emitter(e) {
  const o = { ...EMIT[e.kind], ...e }, n = o.n, seed = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) seed[i] = Math.random();
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute("seed", new THREE.BufferAttribute(seed, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, o.rise / 2, 0), o.rise + 1);
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { uTime: U.time, uTex: { value: softDot() }, uC: { value: new THREE.Color(o.col) }, uA: { value: o.a }, uP: { value: new THREE.Vector4(o.rise, o.spread, o.size, o.grow) }, uL: { value: o.life }, uFall: { value: o.fall ? 1 : 0 }, uH: VIEW, uWind: U.wind },
    vertexShader: `attribute vec3 seed; uniform float uTime,uL,uFall,uH,uWind; uniform vec4 uP; varying float vA;
      void main(){ float t = fract(uTime/uL + seed.x); float a = seed.y*6.283; vec3 p = position; float s = uP.y*(.3+.7*seed.z);
        p.x += cos(a)*s*mix(.3+t, t, uFall) + t*t*.35*uWind*(1.-uFall); p.z += sin(a)*s*mix(.3+t,t,uFall);
        p.y += mix(t*uP.x, uP.x*4.*t*(1.-t*1.15), uFall);
        vA = smoothstep(0.,.15,t)*(1.-smoothstep(.55,1.,t));
        vec4 mv = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*mv; gl_PointSize = uP.z*mix(1.,uP.w,t)*uH*1.6/-mv.z; }`,
    fragmentShader: `uniform sampler2D uTex; uniform vec3 uC; uniform float uA; varying float vA; void main(){ gl_FragColor = vec4(uC, texture2D(uTex, gl_PointCoord).a*uA*vA); #include <colorspace_fragment>
      }`.replace("; #include", ";\n#include"),
  });
  const pts = new THREE.Points(g, m);
  pts.position.set(o.x, o.y, o.z);
  return pts;
}

/* ---------- Kit → Object3D ---------- */
export function toGeometry(b) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(b.p, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(b.n, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(b.c, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(b.u, 2));
  return g;
}
export function assemble(kit) {
  const M = materials(), group = new THREE.Group(), anims = [];
  const meshes = (k, into) => {
    k.geos ||= Object.fromEntries(Object.entries(k.bins).map(([n, b]) => [n, toGeometry(b)]));
    for (const [n, g] of Object.entries(k.geos)) {
      const m = new THREE.Mesh(g, M[n]);
      m.castShadow = !["glass", "water", "glow", "beam"].includes(n);
      m.receiveShadow = !["glow", "water", "beam"].includes(n);
      if (n === "glass") m.renderOrder = 3;
      into.add(m);
    }
    for (const e of k.emits) into.add(emitter(e));
    for (const p of k.parts) {
      const o = new THREE.Group(), base = new THREE.Group();
      p.m.decompose(base.position, base.quaternion, base.scale);
      o.position.set(p.x, p.y, p.z);
      o.userData.home = o.position.clone();
      meshes(p.k, o); base.add(o); into.add(base);
      if (p.anim) anims.push([o, p.anim]);
    }
  };
  meshes(kit, group);
  group.userData.anims = anims;
  return group;
}
