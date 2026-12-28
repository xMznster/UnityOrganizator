// Falter – die Insel: Renderer, Kamera, Gelände, Objekte, Eingabe. Kennt keine Punkte; die App reicht nur fertige Werte herein.
import { THREE, U, VIEW, Kit, assemble, materials, tone, softDot, windChunk } from "./kit.js";
import { build, hasModel } from "./items.js";
import { Sky, weatherOf } from "./sky.js";
import { Gardener, Animal, Butterfly, Boss } from "./creatures.js";
import { itemDef, TINTS, SIZES, GRASSES, ROCKS, inside, treeSpot, occupancy, cells, center, fits, envDef } from "../catalog.js";
import { rng, hash, clamp } from "../model.js";

export const colorOf = (item) => { if (typeof item.c === "string") return item.c; const p = TINTS[itemDef(item.type).tint]; return p[item.c] ?? p[0]; };
let dropT = null;
function dropTex() {
  if (dropT) return dropT; const c = document.createElement("canvas"); c.width = c.height = 128; const g = c.getContext("2d");
  g.fillStyle = "#fffaf0"; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 5; g.strokeStyle = "#5a3210"; g.stroke();
  g.fillStyle = "#f5a300"; g.beginPath(); g.moveTo(64, 20); g.bezierCurveTo(74, 44, 95, 58, 95, 78); g.arc(64, 78, 31, 0, Math.PI); g.bezierCurveTo(33, 58, 54, 44, 64, 20); g.fill(); g.fillStyle = "#ffe08a"; g.beginPath(); g.ellipse(52, 78, 6, 13, 0.4, 0, 7); g.fill();
  dropT = new THREE.CanvasTexture(c); dropT.colorSpace = THREE.SRGBColorSpace; return dropT;
}
const EXP = 2.6;
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);

export class World {
  constructor(canvas, opts = {}) {
    this.canvas = canvas; this.h = {}; this.mode = "today"; this.frac = 1; this.quality = opts.quality || "auto";
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" }));
    r.setClearColor(0x000000, 0); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.02;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(40, 1, 0.3, 200);
    this.M = materials(); this.envMap();
    this.sky = new Sky(this.scene);
    this.land = new THREE.Group(); this.items = new THREE.Group(); this.live = new THREE.Group(); this.fxG = new THREE.Group(); this.scene.add(this.land, this.items, this.live, this.fxG);
    this.fill = new THREE.DirectionalLight("#fff2e0", 0); this.scene.add(this.fill, this.fill.target);
    this.map = new Map(); this.animals = new Map(); this.flies = []; this.weedG = new THREE.Group(); this.live.add(this.weedG);
    this.view = { az: 0.55, pol: 1.3, dist: 20, x: 0, y: 1, z: 0 }; this.want = { ...this.view }; this.user = { az: 0.6, pol: 1.02, zoom: 1, x: 0, z: 0 };
    this.state = null; this.fx = []; this.thumbs = []; this.cache = new Map(); this.t = 0; this.last = 0; this.slow = 0; this.frame = 0; this.w = { form: 1, night: 0, dt: 0.016 };
    this.dprCap = { hoch: 2, auto: 2, sparsam: 1.25 }[this.quality] || 2;
    this.thumbScene();
    this.input();
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas); this.resize();
    canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.lost = true; this.emit("lost"); });
    canvas.addEventListener("webglcontextrestored", () => { this.lost = false; this.emit("restored"); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { this.last = 0; this.kick(); } });
    this.kick();
  }
  on(n, f) { (this.h[n] ||= []).push(f); return this; }
  emit(n, ...a) { for (const f of this.h[n] || []) f(...a); }

  envMap() {
    // kleine neutrale Umgebung, nur für Glanz auf Metall, Glas und Kristall
    const s = new THREE.Scene(), g = new THREE.SphereGeometry(10, 24, 16), p = g.attributes.position, c = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 10, v = y > 0.72 ? 2.4 : y > 0 ? 0.75 + y * 0.5 : 0.35 + (1 + y) * 0.2; c.set([v, v * 1.0, v * 1.04], i * 3); }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3)); s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const pm = new THREE.PMREMGenerator(this.renderer), t = pm.fromScene(s, 0.03).texture; pm.dispose();
    for (const [n, k] of [["metal", 1], ["shiny", 0.55], ["glass", 0.9], ["crystal", 0.8]]) { this.M[n].envMap = t; this.M[n].envMapIntensity = k; }
  }

  /* ---------- Größe und Kamera ---------- */
  resize() {
    const w = this.canvas.clientWidth || 1, h = this.canvas.clientHeight || 1, d = Math.min(window.devicePixelRatio || 1, this.dprCap);
    if (this.W === w && this.H === h && this.D === d) return;
    this.W = w; this.H = h; this.D = d; this.renderer.setPixelRatio(d); this.renderer.setSize(w, h, false); VIEW.value = h * d; this.kick();
  }
  /** Anteil der Bildhöhe (von oben), der nicht von Bedienflächen verdeckt ist. */
  /** frac: sichtbarer Anteil von oben, side: rechts verdeckte Pixel (Querformat). */
  setFrame(frac, side = 0) { this.frac = clamp(frac, 0.2, 1); this.side = side; this.kick(); }
  setMode(m) {
    if (this.mode === m) return; this.mode = m; if (m !== "garden") this.endEdit(); this.drag = 0;
    if (this.gard) this.gard.hold = m === "me"; if (m === "garden" && !this.seenGarden) { this.seenGarden = true; }
    if (m === "me") this.meAz = null; this.kick();
  }
  aim(dt) {
    const r = this.radius || 4.6, vh = this.H * this.frac, vw = this.W - (this.side || 0), asp = vw / vh, w = this.want, port = clamp((1.1 - asp) / 0.7, 0, 1);
    const fov = this.mode === "me" ? 30 : this.mode === "today" ? 36 : lerp(36, 50, port), hf = Math.tan((fov * Math.PI) / 360) * asp;
    const fit = Math.max((r * 1.13) / hf, (r * 0.95) / Math.tan((fov * Math.PI) / 360));
    if (this.mode === "me" && this.gard) { const p = this.gard.g.position; if (this.meAz == null) { this.meAz = this.clearAngle(p); this.drag = 0; } w.x = p.x; w.z = p.z; w.y = 0.56; w.az = this.meAz + (this.drag || 0); w.pol = 1.43; w.dist = 2.6 * Math.max(1, 0.62 / asp); }
    else if (this.mode === "today") { w.x = 0; w.z = 0; w.y = r * 0.2 + 0.35; w.pol = 1.35; w.dist = fit * 1.0; w.az = 0.42 + Math.sin(this.t * 0.05) * 0.16 + (this.drag || 0); }
    else { w.x = this.user.x; w.z = this.user.z; w.y = this.edit ? 0 : 0.7; w.az = this.user.az; w.pol = this.edit ? Math.min(this.user.pol, 0.85) : this.user.pol; w.dist = fit * this.user.zoom; }
    const k = this.jump ? 1 : 1 - Math.exp(-dt * (this.touching ? 22 : 4.2)), v = this.view; this.jump = false;
    for (const n of ["az", "pol", "dist", "x", "y", "z"]) v[n] += (w[n] - v[n]) * k;
    this.fov = (this.fov ?? fov) + (fov - (this.fov ?? fov)) * k;
    const c = this.cam, s = Math.sin(v.pol) * v.dist; c.position.set(v.x + Math.sin(v.az) * s, v.y + Math.cos(v.pol) * v.dist, v.z + Math.cos(v.az) * s); c.lookAt(v.x, v.y, v.z);
    c.fov = this.fov; c.aspect = asp; c.setViewOffset(vw, vh, 0, 0, this.W, this.H);
    const me = this.mode === "me"; this.fill.intensity += ((me ? 1.7 : 0.25) - this.fill.intensity) * k; this.fill.position.copy(c.position).add(new THREE.Vector3(0, 1.5, 0)); this.fill.target.position.set(v.x, v.y, v.z);
    for (const a of this.animals.values()) { const g = a.g.position, t = clamp(((g.x - v.x) * Math.sin(v.az) + (g.z - v.z) * Math.cos(v.az)), 0, v.dist); a.g.visible = !(me && t > 0.05 && Math.hypot(g.x - v.x - Math.sin(v.az) * t, g.z - v.z - Math.cos(v.az) * t) < 1.0); }
    const f = this.scene.fog, q = this.sky.cur?.fog || 0; f.near = v.dist + lerp(9, 1.5, clamp(q, 0, 1)); f.far = v.dist + lerp(75, 26, clamp(q, 0, 1));
  }

  /** Blickrichtung auf den Gärtner, in der möglichst wenig im Weg steht. */
  clearAngle(p) {
    let best = 0.25, low = Infinity; for (let i = 0; i < 16; i++) { const a = 0.25 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 0.39; let n = i * 0.06; for (let d = 0.6; d < 3.4; d += 0.4) for (const e of [-0.45, 0, 0.45]) { const x = p.x + Math.sin(a) * d + Math.cos(a) * e, z = p.z + Math.cos(a) * d - Math.sin(a) * e, o = this.occ.get(`${Math.round(x)},${Math.round(z)}`); if (o && o.type !== "weg") n += 1; } if (n < low) { low = n; best = a; } } return best;
  }

  /* ---------- Zustand übernehmen ---------- */
  jit(x, z) { return (hash(`${x}:${z}`) % 1000) / 1000; }
  free(x, z) { if (!inside(this.radius, x, z, 0.7)) return false; const o = this.occ.get(`${x},${z}`); return !o || o.type === "weg"; }
  randomFree(home, range) { for (let i = 0; i < 24; i++) { const x = Math.round(home.x + (Math.random() - 0.5) * 2 * range), z = Math.round(home.z + (Math.random() - 0.5) * 2 * range); if (this.free(x, z)) return { x, z }; } return null; }
  perch() { const l = this.perches; if (!l?.length) return null; const p = l[Math.floor(Math.random() * l.length)]; return new THREE.Vector3(p.x + (Math.random() - 0.5) * 0.3, p.y, p.z + (Math.random() - 0.5) * 0.3); }

  /** s: {garden, env, look, weeds, falter[], boss:{id,hp}|null, tree, form} */
  set(s) {
    const old = this.state, g = s.garden, r = SIZES[g.size].r; this.state = s; this.w.form = s.form;
    this.occ = occupancy(g); this.radius = r;
    const landKey = [g.size, s.env.grass, s.env.rock, s.env.grass === "eigen" ? s.env.custom.grass : ""].join();
    if (landKey !== this.landKey) { this.landKey = landKey; this.buildLand(r, s.env); this.sky.shadowRange(r); }
    this.sky.set(s.env, !old);
    this.syncItems(g);
    const treeKey = `${s.tree}|${g.size}`; if (treeKey !== this.treeKey) { this.treeKey = treeKey; if (this.tree) this.items.remove(this.tree); this.tree = assemble(build("jahresbaum", s.tree, "", 1)); const p = treeSpot(g.size); this.tree.position.set(p.x, 0, p.z); this.tree.userData.item = { id: "jahresbaum", type: "jahresbaum" }; this.items.add(this.tree); if (old) this.pop(this.tree); }
    const occKey = [...this.occ].map(([k, v]) => k + v.type).join("|") + landKey; if (occKey !== this.occKey) { this.occKey = occKey; this.buildGrass(); }
    if (s.weeds !== this.weedN) { this.weedN = s.weeds; this.buildWeeds(); }
    const look = JSON.stringify(s.look); if (!this.gard) { this.gard = new Gardener(this, s.look); this.live.add(this.gard.g); this.lookKey = look; const f = this.randomFree({ x: 1, z: 3 }, 2) || { x: 0, z: 0 }; this.gard.g.position.set(f.x, 0, f.z); this.gard.hold = this.mode === "me"; } else if (look !== this.lookKey) { this.lookKey = look; this.gard.setLook(s.look); }
    const fk = s.falter.join(); if (fk !== this.flyKey) { this.flyKey = fk; for (const f of this.flies) this.live.remove(f.g); this.flies = s.falter.map((id, i) => { const b = new Butterfly(this, id, i); this.live.add(b.g); return b; }); }
    if ((s.boss?.id || null) !== (this.boss?.id || null)) { if (this.boss) this.live.remove(this.boss.g); this.boss = s.boss ? new Boss(s.boss.id) : null; if (this.boss) this.live.add(this.boss.g); }
    this.boss?.place(r); this.kick();
  }
  syncItems(g) {
    const seen = new Set();
    for (const it of g.items) {
      const def = itemDef(it.type); if (!def) continue; seen.add(it.id); const col = colorOf(it);
      if (def.walk) { const key = `${it.lvl}|${col}`; let a = this.animals.get(it.id); if (!a || a.key !== key || a.type !== it.type) { const at = a ? a.g.position : this.randomFree({ x: it.x, z: it.z }, 2) || { x: 0, z: 1 }; if (a) this.live.remove(a.g); a = new Animal(this, it.type, it.lvl, col, at.x, at.z); a.g.userData.item = it; this.live.add(a.g); this.animals.set(it.id, a); if (this.ready) this.pop(a.g); } a.g.userData.item = it; continue; }
      const key = `${it.type}|${it.lvl}|${col}`; let o = this.map.get(it.id);
      if (!o || o.userData.key !== key) { if (o) this.items.remove(o); o = assemble(build(it.type, it.lvl, col, hash(it.id) % 3)); o.userData.key = key; this.map.set(it.id, o); this.items.add(o); if (this.ready) this.pop(o); }
      o.userData.item = it; if (this.edit?.id !== it.id) this.seat(o, it);
    }
    for (const [id, o] of this.map) if (!seen.has(id)) { this.items.remove(o); this.map.delete(id); }
    for (const [id, a] of this.animals) if (!seen.has(id)) { this.live.remove(a.g); this.animals.delete(id); }
    this.syncWorks(); this.perches = []; const b = new THREE.Box3();
    for (const o of this.map.values()) { const d = itemDef(o.userData.item.type); if (["busch", "blume", "baum"].includes(d.cat)) { o.updateMatrixWorld(true); b.setFromObject(o); this.perches.push({ x: o.position.x, z: o.position.z, y: Math.min(2.6, b.max.y * 0.97) }); } }
    this.ready = true;
  }
  /* ---------- Betriebe: Honigtropfen über vollen Lagern, Helferbienen ---------- */
  syncWorks() {
    this.works ||= new Map(); const b = new THREE.Box3();
    for (const [id, w] of this.works) if (!this.map.has(id)) { this.live.remove(w.drop, w.bee); this.works.delete(id); }
    for (const [id, o] of this.map) {
      const it = o.userData.item; if (!itemDef(it.type)?.farm) continue; let w = this.works.get(id);
      if (!w) { const drop = new THREE.Sprite((this.dropMat ||= new THREE.SpriteMaterial({ map: dropTex(), depthTest: false, transparent: true, fog: false }))); drop.renderOrder = 8; drop.visible = false; const bee = assemble(build("helfer", 1, "", 0)); bee.visible = false; this.live.add(drop, bee); w = { drop, bee, ph: hash(id) % 7 }; this.works.set(id, w); }
      w.o = o; w.type = it.type; if (w.key !== o.userData.key) { w.key = o.userData.key; const s = o.scale.x; o.scale.setScalar(1); b.setFromObject(o); o.scale.setScalar(s); w.h = Math.min(2.4, Math.max(0.6, b.max.y - o.position.y)); }
    }
  }
  /** fill: {typ: 0..1}, auto: {typ: Stufe des Helfers} */
  setWorks(fill, auto) { this.wFill = fill; this.wAuto = auto; }
  stepWorks(t, dt) {
    for (const w of this.works?.values() || []) {
      const p = w.o.position, f = this.wFill?.[w.type] || 0, on = this.mode === "garden" && !this.edit && f >= 0.04, a = t * 0.9 + w.ph;
      w.drop.visible = on; if (on) { const s = (0.34 + 0.3 * f) * clamp(this.view.dist / 13, 0.75, 2.6) * (f >= 1 ? 1 + Math.sin(t * 5) * 0.07 : 1); w.drop.position.set(p.x, w.h + 0.42 + Math.sin(t * 1.8 + w.ph) * 0.06, p.z); w.drop.scale.setScalar(s); }
      w.bee.visible = !!this.wAuto?.[w.type]; if (w.bee.visible) { const d = 0.55 + itemDef(w.type).size[1] * 0.2; w.bee.position.set(p.x + Math.cos(a) * d, w.h * 0.7 + 0.25 + Math.sin(t * 2.2 + w.ph) * 0.1, p.z + Math.sin(a) * d); w.bee.rotation.y = -a; w.bee.scale.setScalar(1.25); for (const [o, fn] of w.bee.userData.anims) fn(o, t, this.w); }
    }
  }
  /** Bildschirmposition eines Betriebs, für schwebende Zahlen. */
  workXY(type) { for (const w of this.works?.values() || []) if (w.type === type) { const p = w.o.position.clone(); p.y = w.h + 0.4; p.project(this.cam); if (p.z > 1) return null; return { x: ((p.x + 1) / 2) * this.W, y: ((1 - p.y) / 2) * this.H }; } return null; }
  gather(type) { for (const w of this.works?.values() || []) if (w.type === type) this.puff(w.o.position, ["#f5a300", "#ffd86a", "#fff3c4"], { n: 22, spread: 0.6, rise: 1.7, size: 0.13, grav: 0.8, dur: 1.1, y: 0.3 }); }
  seat(o, it) { const c = center(it); o.position.set(c.x, 0, c.z); o.rotation.y = -it.r * Math.PI / 2; }
  pop(o) { o.userData.pop = 0.0001; this.puff(o.position, "#fff3d8"); }

  /* ---------- Gelände ---------- */
  buildLand(R, env) {
    for (const c of [...this.land.children]) { this.land.remove(c); c.geometry?.dispose(); }
    const gd = envDef("grass", env.grass), A = new THREE.Color(gd.custom ? env.custom.grass : gd.a), B = new THREE.Color(gd.custom ? tone(env.custom.grass, -0.16, 0.02) : gd.b), rk = envDef("rock", env.rock), r = rng(31);
    this.gA = A; this.gB = B; this.gd = gd;
    const ph = [r() * 6, r() * 6, r() * 6], out = (a) => (R / Math.pow(Math.pow(Math.abs(Math.cos(a)), EXP) + Math.pow(Math.abs(Math.sin(a)), EXP), 1 / EXP)) * (1 + 0.012 * Math.sin(a * 7 + ph[0]) + 0.01 * Math.sin(a * 13 + ph[1]));
    const N = 96, pos = [], col = [], c = new THREE.Color(), noise = (x, z) => 0.5 + 0.25 * Math.sin(x * 0.9 + ph[0]) * Math.cos(z * 0.8 + ph[1]) + 0.25 * Math.sin(x * 2.1 - z * 1.7 + ph[2]);
    const vtx = (a, q) => { const o = out(a) * q, x = Math.cos(a) * o, z = Math.sin(a) * o; return [x, -0.22 * Math.pow(clamp((q - 0.9) / 0.1, 0, 1), 2), z]; };
    const put = (p) => { pos.push(...p); if (gd.check) c.copy((Math.round(p[0]) + Math.round(p[2])) % 2 ? A : B); else c.lerpColors(B, A, 0.12 + 0.5 * noise(p[0], p[2])); c.multiplyScalar(0.86); col.push(c.r, c.g, c.b); };
    const rings = [0, 0.18, 0.36, 0.54, 0.7, 0.82, 0.9, 0.95, 0.98, 1];
    for (let j = 0; j + 1 < rings.length; j++) for (let i = 0; i < N; i++) { const a0 = (i / N) * 6.28318, a1 = ((i + 1) / N) * 6.28318, p = [vtx(a0, rings[j]), vtx(a1, rings[j]), vtx(a1, rings[j + 1]), vtx(a0, rings[j + 1])]; if (j) for (const k of [0, 1, 2]) put(p[k]); for (const k of [0, 2, 3]) put(p[k]); }
    // Grasnarbe, die ausgefranst über die Kante hängt
    const drop = (i) => 0.16 + 0.42 * Math.pow(this.jit(i % N, 5), 2) + 0.07 * (i % 2);
    for (let i = 0; i < N; i++) { const a0 = (i / N) * 6.28318, a1 = ((i + 1) / N) * 6.28318, p0 = vtx(a0, 1), p1 = vtx(a1, 1), q0 = [p0[0] * 1.012, -0.22 - drop(i), p0[2] * 1.012], q1 = [p1[0] * 1.012, -0.22 - drop(i + 1), p1[2] * 1.012]; for (const p of [p0, p1, q1, p0, q1, q0]) put(p); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
    // Oberseite glatt: Normalen nach oben ziehen
    const n = g.attributes.normal; for (let i = 0; i < n.count; i++) if (pos[i * 3 + 1] > -0.2) n.setXYZ(i, 0, 1, 0);
    const top = new THREE.Mesh(g, (this.groundMat ||= new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); top.receiveShadow = true; this.ground = top; this.land.add(top);
    // Fels
    const prof = [0.985, 1.0, 0.93, 0.95, 0.83, 0.74, 0.62, 0.5, 0.37, 0.24, 0.11, 0], hy = [0.18, 0.5, 0.85, 1.25, 1.8, 2.45, 3.2, 4.0, 4.9, 5.8, 6.7, 7.6].map((v) => v * (0.45 + R * 0.075)), K = 40, rp = [], rc = [], gp = [], gc = [], ca = new THREE.Color(rk.a), cb = new THREE.Color(rk.b);
    const rv = (i, j) => { const a = ((i % K) / K) * 6.28318, w = j === 0 || j === prof.length - 1 ? 0 : 1, s = out(a) * prof[j] * (1 + w * (this.jit(i % K, j + 9) - 0.5) * 0.2); return [Math.cos(a) * s, -hy[j] - w * (this.jit(j + 3, i % K) - 0.5) * 0.45, Math.sin(a) * s]; };
    for (let j = 0; j + 1 < prof.length; j++) for (let i = 0; i < K; i++) { const q = [rv(i, j), rv(i + 1, j), rv(i + 1, j + 1), rv(i, j + 1)]; for (const [ti, t] of [[0, 1, 2], [0, 2, 3]].entries()) { const e = this.jit(i * 2 + ti, j * 7), glow = rk.glow && e < rk.glow * 0.17; c.lerpColors(ca, cb, clamp(rk.glow && rk.id === "lava" ? 0 : j / prof.length + (j % 3 === 1 ? 0.18 : 0), 0, 1)).multiplyScalar(0.82 + 0.3 * this.jit(i + ti * 50, j)); if (glow) c.copy(rk.id === "lava" ? cb : ca).multiplyScalar(1.25); for (const k of t) { (glow ? gp : rp).push(...q[k]); (glow ? gc : rc).push(c.r, c.g, c.b); } } }
    const mk = (p, cc, m) => { if (!p.length) return; const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); q.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3)); q.computeVertexNormals(); const x = new THREE.Mesh(q, m); this.land.add(x); return x; };
    mk(rp, rc, (this.rockMat ||= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, flatShading: true, side: THREE.DoubleSide }))); mk(gp, gc, this.M.glow);
    // Randsteine, Ranken, kleine Brocken unter der Insel
    const k = new Kit(5); for (let i = 0; i < 9 + R * 2; i++) { const a = i * 2.4 + 0.3, o = out(a) * 0.95; k.rock(0.13 + k.rnd(0.14), 0.1 + k.rnd(0.1), 0.13 + k.rnd(0.1), k.rnd() < 0.5 ? rk.a : tone(rk.a, 0.08), Math.cos(a) * o, -0.03, Math.sin(a) * o); }
    for (let i = 0; i < 13; i++) { const a = i * 0.4833 + 0.2, o = out(a) * 1.0; k.frond(Math.cos(a) * o, -0.18, Math.sin(a) * o, a, 0.9 + k.rnd(1.1), 0.13, "#" + B.clone().lerp(A, 0.3).getHexString(), { up: -0.55, droop: 1.05, n: 6 }); }
    const d = assemble(k); d.traverse((m) => { if (m.isMesh) m.castShadow = false; }); this.land.add(d);
    this.chips = []; for (let i = 0; i < 6; i++) { const q = new Kit(40 + i); q.rock(0.35 + q.rnd(0.35), 0.3 + q.rnd(0.3), 0.32 + q.rnd(0.3), i % 2 ? rk.a : rk.b); if (i % 2) q.cyl(0.3, 0.24, 0.1, "#" + A.getHexString(), 0, 0.2, 0, { seg: 8 }); const m = assemble(q), a = i * 1.05 + 0.5; m.position.set(Math.cos(a) * (R + 1 + q.rnd(0.9)), -2.2 - q.rnd(2.6), Math.sin(a) * (R + 0.9 + q.rnd(0.8))); m.userData.y = m.position.y; this.chips.push(m); this.land.add(m); }
  }
  buildGrass() {
    if (this.grass) { this.scene.remove(this.grass); this.grass.dispose(); }
    if (!this.blade) {
      const p = [], n = [], u = [], r = rng(3); for (let i = 0; i < 6; i++) { const a = i * 1.047 + r(), d = 0.03 + r() * 0.06, x = Math.cos(a * 2.3) * d, z = Math.sin(a * 2.3) * d, w = 0.017 + r() * 0.008, h = 0.7 + r() * 0.5, lx = Math.cos(a) * 0.25 * h, lz = Math.sin(a) * 0.25 * h, sx = -Math.sin(a) * w, sz = Math.cos(a) * w; const b = [[x - sx, 0, z - sz], [x + sx, 0, z + sz], [x - sx * 0.7 + lx * 0.35, h * 0.55, z - sz * 0.7 + lz * 0.35], [x + sx * 0.7 + lx * 0.35, h * 0.55, z + sz * 0.7 + lz * 0.35], [x + lx, h, z + lz]]; for (const t of [[0, 1, 2], [2, 1, 3], [2, 3, 4]]) for (const k of t) { p.push(...b[k]); n.push(0, 1, 0); u.push(0, b[k][1]); } }
      this.blade = new THREE.BufferGeometry(); this.blade.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); this.blade.setAttribute("normal", new THREE.Float32BufferAttribute(n, 3)); this.blade.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2));
      this.grassGlow = { value: 0 };
      this.grassMat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }); this.grassMat.onBeforeCompile = (s) => {
        s.uniforms.uTime = U.time; s.uniforms.uWind = U.wind; s.uniforms.uGlow = this.grassGlow;
        s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying float vH;" + windChunk).replace("#include <project_vertex>", "vH = uv.y; vec4 wpos = instanceMatrix * vec4(transformed,1.); wpos = modelMatrix * wpos; wpos.xyz += sway(wpos.xyz, .16*uv.y*uv.y); vec4 mvPosition = viewMatrix * wpos; gl_Position = projectionMatrix * mvPosition;");
        s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vH; uniform float uGlow;").replace("#include <normal_fragment_begin>", "float faceDirection=1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;").replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb *= mix(.72,1.28,clamp(vH,0.,1.));").replace("#include <opaque_fragment>", "outgoingLight += diffuseColor.rgb*uGlow*vH*1.6;\n#include <opaque_fragment>");
      };
    }
    this.grassGlow.value = this.gd.glow || 0;
    const R = this.radius, dens = this.quality === "sparsam" ? 14 : 30, max = Math.round(4 * R * R * dens), r = rng(8), m = new THREE.InstancedMesh(this.blade, this.grassMat, max), M = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color(); let n = 0;
    for (let i = 0; i < max; i++) {
      const x = (r() * 2 - 1) * R, z = (r() * 2 - 1) * R, k = r(), a = r() * 6.28; if (!inside(R, x, z, 0.1)) continue;
      const cx = Math.round(x), cz = Math.round(z), it = this.occ.get(`${cx},${cz}`);
      if (it) { const d = itemDef(it.type), fx = Math.abs(x - cx), fz = Math.abs(z - cz); if (!d) { if (Math.hypot(x - cx, z - cz) < 0.52) continue; } else if (d.cat === "bau" || d.farm || ["gym", "trampolin", "feuer"].includes(d.id)) continue; else if (d.cat === "blume" ? Math.hypot(fx, fz) < 0.44 : d.flat ? k < 0.72 : Math.hypot(fx, fz) < 0.16) continue; }
      const patch = 0.5 + 0.3 * Math.sin(x * 0.8 + 1) * Math.cos(z * 0.9) + 0.25 * Math.sin(x * 2.3 + z * 1.9), h = (0.13 + 0.12 * k + 0.07 * patch) * (1 - 0.5 * clamp((Math.max(Math.abs(x), Math.abs(z)) / R - 0.88) / 0.12, 0, 1));
      p.set(x, -0.015, z); q.setFromAxisAngle(up, a); s.set(0.9 + k * 0.6, h, 0.9 + k * 0.6); m.setMatrixAt(n, M.compose(p, q, s));
      if (this.gd.check) c.copy((cx + cz) % 2 ? this.gA : this.gB); else c.lerpColors(this.gB, this.gA, clamp(patch * 0.8 + k * 0.35, 0, 1)); m.setColorAt(n++, c);
    }
    m.count = n; m.receiveShadow = true; m.frustumCulled = false; this.grass = m; this.scene.add(m);
  }
  buildWeeds() {
    this.weedG.clear(); const r = rng(99), R = this.radius; let n = 0;
    for (let i = 0; i < 90 && n < this.weedN; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * R * 0.86, x = Math.cos(a) * d, z = Math.sin(a) * d; if (!this.free(Math.round(x), Math.round(z))) continue; const o = assemble(build("unkraut", 1, "", i % 3)); o.position.set(x, 0, z); o.rotation.y = r() * 6; const s = 0.95 + r() * 0.75; o.scale.setScalar(s); o.userData.size = s; this.weedG.add(o); n++; }
  }

  /* ---------- Effekte ---------- */
  puff(pos, col = "#ffffff", o = {}) {
    const n = o.n || 26, seed = new Float32Array(n * 4); for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("seed", new THREE.BufferAttribute(seed, 4));
    const cols = (Array.isArray(col) ? col : [col, col, col]).map((c) => new THREE.Color(c));
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { uT: { value: 0 }, uTex: { value: softDot() }, uC0: { value: cols[0] }, uC1: { value: cols[1] || cols[0] }, uC2: { value: cols[2] || cols[0] }, uP: { value: new THREE.Vector4(o.spread ?? 0.9, o.rise ?? 0.8, o.size ?? 0.22, o.grav ?? 0) }, uH: VIEW },
      vertexShader: "attribute vec4 seed; uniform float uT,uH; uniform vec4 uP; uniform vec3 uC0,uC1,uC2; varying vec3 vC; varying float vA; void main(){ float a=seed.x*6.283, e=1.-pow(1.-uT,2.5); vec3 p=vec3(cos(a),0.,sin(a))*uP.x*(.35+.65*seed.y)*e; p.y=uP.y*(.25+.75*seed.z)*e - uP.w*uT*uT; vC=seed.w<.34?uC0:(seed.w<.67?uC1:uC2); vA=smoothstep(1.,.45,uT); vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; gl_PointSize=uP.z*(.5+seed.w)*uH*1.5/-mv.z; }",
      fragmentShader: "uniform sampler2D uTex; varying vec3 vC; varying float vA; void main(){ float a=texture2D(uTex,gl_PointCoord).a*vA; if(a<.01) discard; gl_FragColor=vec4(vC,a);\n#include <colorspace_fragment>\n}" });
    const p = new THREE.Points(g, m); p.position.copy(pos); if (o.y) p.position.y += o.y; p.frustumCulled = false; this.fxG.add(p); this.fx.push({ p, m, t: 0, d: o.dur || 0.9 }); this.kick();
  }
  good(col) { const g = this.gard; if (!g) return; g.cheer(); this.puff(g.g.position, [col, "#ffffff", "#ffe08a"], { n: 46, spread: 1.6, rise: 2.4, size: 0.13, grav: 1.3, dur: 1.5, y: 0.5 }); this.boss?.hit(); }
  bad() { const g = this.gard; if (!g) return; g.shame(); this.puff(g.g.position, ["#3a2f47", "#5c4a6e", "#2a2233"], { n: 30, spread: 1.1, rise: 1, size: 0.36, dur: 1.6, y: 0.2 }); }
  party() { this.gard?.cheer(); for (let i = 0; i < 5; i++) setTimeout(() => this.puff(new THREE.Vector3((Math.random() - 0.5) * this.radius * 1.4, 1, (Math.random() - 0.5) * this.radius), ["#e8371e", "#ffd23f", "#3f86ff"], { n: 60, spread: 2.2, rise: 3.6, size: 0.12, grav: 3, dur: 2.2 }), i * 180); }
  reap() { let i = 0; for (const o of this.map.values()) { if (i++ > 24) break; setTimeout(() => this.puff(o.position, ["#ffd23f", "#fff0b0", "#ffb800"], { n: 12, spread: 0.35, rise: 2.4, size: 0.13, dur: 1.3, add: false }), i * 45); } }

  /* ---------- Bearbeiten ---------- */
  /** item kann neu sein (noch nicht im Garten) oder ein vorhandenes. */
  startEdit(item, isNew) {
    this.endEdit(); const def = itemDef(item.type); let o = this.map.get(item.id); const e = (this.edit = { id: item.id, item: { ...item }, isNew, def });
    if (!o) { o = assemble(build(item.type, item.lvl, colorOf(item), hash(item.id) % 3)); this.items.add(o); e.temp = true; }
    e.o = o; this.markers(); this.moveTo(item.x, item.z); this.kick(); return e;
  }
  markers() {
    const g = new THREE.Group(), R = Math.ceil(this.radius), dots = []; const occ = occupancy(this.state.garden, this.edit.id);
    for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) if (inside(this.radius, x, z, 0.75) && !occ.has(`${x},${z}`)) dots.push([x, z]);
    const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.9, 0.9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.2, depthWrite: false }), Math.max(1, dots.length)); dots.forEach(([x, z], i) => m.setMatrixAt(i, new THREE.Matrix4().setPosition(x, 0.24, z))); m.count = dots.length; m.renderOrder = 4; g.add(m);
    const foot = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#4dff9a", transparent: true, opacity: 0.55, depthWrite: false })); foot.renderOrder = 5; g.add(foot); this.edit.foot = foot; this.edit.grid = g; this.edit.occ = occ; this.scene.add(g);
  }
  moveTo(x, z) {
    const e = this.edit; if (!e) return; const R = Math.ceil(this.radius); e.item.x = clamp(Math.round(x), -R, R); e.item.z = clamp(Math.round(z), -R, R);
    e.ok = e.def.walk ? inside(this.radius, e.item.x, e.item.z, 0.75) : fits(this.state.garden, e.item, e.occ); const [w, h] = e.item.r % 2 ? [e.def.size[1], e.def.size[0]] : e.def.size, c = center(e.item);
    e.foot.scale.set(w * 0.96, 1, h * 0.96); e.foot.position.set(c.x, 0.26, c.z); e.foot.material.color.set(e.ok ? "#4dff9a" : "#ff4a3c"); this.seat(e.o, e.item); this.emit("move", e); this.kick();
  }
  turnEdit() { if (this.edit) { this.edit.item.r = (this.edit.item.r + 1) % 4; this.moveTo(this.edit.item.x, this.edit.item.z); } }
  tintEdit(c) { const e = this.edit; if (!e) return; e.item.c = c; const o = assemble(build(e.item.type, e.item.lvl, colorOf(e.item), hash(e.id) % 3)); this.items.remove(e.o); if (!e.temp) this.map.set(e.id, o); o.userData = { ...o.userData, item: e.item, key: `${e.item.type}|${e.item.lvl}|${colorOf(e.item)}` }; e.o = o; this.items.add(o); this.seat(o, e.item); }
  endEdit() { const e = this.edit; if (!e) return; this.edit = null; this.scene.remove(e.grid); if (e.temp) this.items.remove(e.o); else { const it = this.state.garden.items.find((i) => i.id === e.id); if (it) { if (e.o.userData.key !== `${it.type}|${it.lvl}|${colorOf(it)}`) { this.items.remove(e.o); this.map.delete(e.id); this.ready = false; this.syncItems(this.state.garden); } else this.seat(e.o, it); } } this.kick(); }

  /* ---------- Eingabe ---------- */
  ground2(x, y) { const r = this.canvas.getBoundingClientRect(), v = new THREE.Vector2(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1), rc = (this.ray ||= new THREE.Raycaster()); rc.setFromCamera(v, this.cam); const p = new THREE.Vector3(); return rc.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), p); }
  input() {
    const c = this.canvas, P = new Map(); let start = null, pinch = null, moved = false;
    c.addEventListener("pointerdown", (e) => { try { c.setPointerCapture(e.pointerId); } catch {} if (e.isPrimary) P.clear(); P.set(e.pointerId, [e.clientX, e.clientY]); if (P.size === 1) { start = [e.clientX, e.clientY, performance.now()]; moved = false; if (this.edit) { const g = this.ground2(e.clientX, e.clientY); start.push(g); start.push([this.edit.item.x, this.edit.item.z]); } } else { moved = true; pinch = null; } this.touching = true; this.kick(); });
    c.addEventListener("pointermove", (e) => {
      if (!P.has(e.pointerId)) return; const old = P.get(e.pointerId), dx = e.clientX - old[0], dy = e.clientY - old[1]; P.set(e.pointerId, [e.clientX, e.clientY]);
      if (start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) > 8) moved = true; if (!moved) return; const s = 5.2 / Math.min(700, this.W);
      if (P.size === 1) {
        if (this.edit) { const g = this.ground2(e.clientX, e.clientY); if (g && start?.[3]) { const x = Math.round(start[4][0] + g.x - start[3].x), z = Math.round(start[4][1] + g.z - start[3].z); if (x !== this.edit.item.x || z !== this.edit.item.z) this.moveTo(x, z); } }
        else if (this.mode === "garden") { this.user.az -= dx * s; this.user.pol = clamp(this.user.pol - dy * s * 0.6, 0.3, 1.5); }
        else this.drag = (this.drag || 0) - dx * s;
      } else if (P.size === 2 && this.mode === "garden") {
        const [a, b] = [...P.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), an = Math.atan2(b[1] - a[1], b[0] - a[0]), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        if (pinch) { this.user.zoom = clamp(this.user.zoom * (pinch.d / Math.max(20, d)), 0.22, 1.7); let da = an - pinch.an; if (da > 3.14) da -= 6.283; if (da < -3.14) da += 6.283; this.user.az += da; this.pan(mx - pinch.mx, my - pinch.my); } pinch = { d, an, mx, my };
      }
      this.kick();
    });
    const up = (e) => { if (!P.has(e.pointerId)) return; P.delete(e.pointerId); if (P.size < 2) pinch = null; if (P.size) { moved = true; return; } this.touching = false; if (e.type === "pointerup" && !moved && start && performance.now() - start[2] < 450) this.tap(e.clientX, e.clientY); start = null; };
    c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    c.addEventListener("wheel", (e) => { if (this.mode !== "garden") return; e.preventDefault(); this.user.zoom = clamp(this.user.zoom * Math.exp(e.deltaY * 0.0012), 0.22, 1.7); this.kick(); }, { passive: false });
    for (const n of ["gesturestart", "gesturechange", "gestureend"]) c.addEventListener(n, (e) => e.preventDefault(), { passive: false });
  }
  pan(dx, dy) { const k = (this.view.dist * Math.tan((this.fov * Math.PI) / 360) * 2) / (this.H * this.frac), a = this.view.az, R = this.radius; const x = -dx * k, z = -dy * k * 1.3; this.user.x = clamp(this.user.x + Math.cos(a) * x + Math.sin(a) * z, -R, R); this.user.z = clamp(this.user.z - Math.sin(a) * x + Math.cos(a) * z, -R, R); }
  resetView() { Object.assign(this.user, { az: 0.6, pol: 1.02, zoom: 1, x: 0, z: 0 }); this.kick(); }
  focus(it) { const c = center(it); this.user.x = c.x * 0.8; this.user.z = c.z * 0.8; this.user.zoom = Math.min(this.user.zoom, 0.62); this.kick(); }
  tap(x, y) {
    if (this.edit) { const g = this.ground2(x, y); if (g) this.moveTo(g.x - (this.edit.def.size[0] - 1) / 2, g.z - (this.edit.def.size[1] - 1) / 2); return; }
    this.ground2(x, y); const hit = (list) => this.ray.intersectObjects(list, true).filter((h) => h.object.isMesh)[0]; const own = (o) => { while (o && !o.userData.item) o = o.parent; return o?.userData.item; };
    // kleine bewegliche Ziele großzügig treffen
    const near = (o, r, h = 0.4) => { const p = o.position.clone(); p.y += h; return this.ray.ray.distanceToPoint(p) < r; };
    for (const w of this.works?.values() || []) if (w.drop.visible && near(w.drop, Math.max(0.36, w.drop.scale.x * 0.6), 0)) { this.emit("reap", w.type); return; }
    if (this.gard && near(this.gard.g, 0.5, 0.55)) { this.gard.wave(); this.emit("gardener"); return; }
    for (const f of this.flies) if (near(f.g, 0.4, 0)) { this.emit("falter", f.id); return; }
    if (this.boss?.g.visible && near(this.boss.g, 1.3, 0)) { this.boss.hit(); this.emit("boss"); return; }
    for (const [id, a] of this.animals) if (near(a.g, 0.36, 0.25)) { this.emit("pick", a.g.userData.item); return; }
    const w = hit([this.weedG]); const h = hit([this.items]); if (w && (!h || w.distance < h.distance)) { this.emit("weed"); return; }
    if (h) { const it = own(h.object); if (it) { this.emit("pick", it); return; } } this.emit("pick", null);
  }
  /** Bildschirmposition des Gärtners, für die Sprechblase. */
  gardenerXY() { if (!this.gard) return null; const p = this.gard.g.position.clone(); p.y += 1.15; p.project(this.cam); return { x: ((p.x + 1) / 2) * this.W, y: ((1 - p.y) / 2) * this.H }; }

  /* ---------- Vorschaubilder ---------- */
  thumbScene() {
    const s = (this.tS = new THREE.Scene()); s.fog = new THREE.Fog("#ffffff", 500, 900); const l = new THREE.DirectionalLight("#fff4dc", 2.5); l.position.set(-3, 6, 4); l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.001; l.shadow.normalBias = 0.03; const c = l.shadow.camera; c.left = c.bottom = -3.2; c.right = c.top = 3.2; c.near = 0.5; c.far = 16;
    s.add(l, l.target, new THREE.HemisphereLight("#dcebf7", "#b9b08e", 1.75)); this.tC = new THREE.PerspectiveCamera(24, 1, 0.1, 60); this.tH = new THREE.Group(); s.add(this.tH);
  }
  /** Bild eines Objekts als Canvas (wird beim nächsten Bild gerendert und gemerkt). */
  thumb(type, lvl, color, size = 200) {
    const key = `${type}|${lvl}|${color}|${size}`; if (!this.cache.has(key)) this.cache.set(key, new Promise((ok) => this.thumbs.push({ type, lvl, color, size, ok }))); this.kick(); return this.cache.get(key);
  }
  shoot(j) {
    const def = itemDef(j.type), R = this.renderer; let g; this.tH.clear();
    if (def?.walk) { const a = new Animal({ free: () => false, randomFree: () => null, jit: () => 0.5 }, j.type, j.lvl, j.color, 0, 0); a.g.rotation.y = 0.6; g = a.g; } else if (hasModel(j.type)) { g = assemble(build(j.type, j.lvl, j.color, 0)); g.rotation.y = def && def.size[0] > 1 ? 0.35 : 0.3; }
    if (!g) return j.ok(null); this.tH.add(g); for (const [o, f] of g.userData.anims || []) f(o, 1.2, this.w); g.traverse((o) => { if (o.material?.blending === THREE.AdditiveBlending || o.isPoints) o.visible = false; }); this.tH.updateMatrixWorld(true);
    const b = new THREE.Box3(); g.traverse((m) => { if (m.isMesh && m.visible) b.expandByObject(m); }); const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()), rad = Math.max(s.y * 0.56, Math.hypot(s.x, s.z) * 0.46, 0.22), d = rad / Math.sin((this.tC.fov * Math.PI) / 360); this.tC.position.set(c.x + d * 0.1, c.y + d * 0.34, c.z + d * 0.94); this.tC.lookAt(c.x, c.y, c.z); this.tC.updateProjectionMatrix();
    const px = j.size / this.D, oldN = U.night.value; U.night.value = 0.25; R.setScissorTest(true); R.setViewport(0, 0, px, px); R.setScissor(0, 0, px, px); R.clear(); R.render(this.tS, this.tC); U.night.value = oldN;
    const cv = document.createElement("canvas"); cv.width = cv.height = j.size; cv.getContext("2d").drawImage(this.canvas, 0, this.canvas.height - j.size, j.size, j.size, 0, 0, j.size, j.size); R.setScissorTest(false); this.tH.clear(); j.ok(cv);
  }

  /* ---------- Schleife ---------- */
  kick() { if (!this.raf && !this.lost) this.raf = requestAnimationFrame((t) => this.tick(t)); }
  tick(ms) {
    this.raf = 0; if (document.hidden || this.lost) return; const off = this.mode === "off"; this.frame++;
    if (off && !this.thumbs.length) return; if (!off) this.kick(); if (this.mode !== "garden" && this.frame % 2 && !this.thumbs.length && !this.still) return;
    const dt = this.last ? Math.min(0.06, (ms - this.last) / 1000) : 0.016; this.perf(ms); this.last = ms;
    if (this.thumbs.length && this.H) for (let i = 0; i < 2 && this.thumbs.length; i++) this.shoot(this.thumbs.shift()); if (off) { if (this.thumbs.length) this.kick(); return; }
    this.step(dt); this.draw();
  }
  step(dt) {
    const t = (this.t += dt), w = this.w; U.time.value = t; w.dt = dt; if (!this.state) return; this.sky.update(t, dt); w.night = U.night.value; this.aim(dt);
    const run = (g) => { for (const [o, f] of g.userData.anims || []) f(o, t, w); const p = g.userData.pop; if (p) { const q = Math.min(1, p + dt * 2.1); g.userData.pop = q >= 1 ? 0 : q; const s = q >= 1 ? 1 : Math.max(0.01, ease(q)); g.scale.setScalar(s); } };
    for (const o of this.items.children) run(o); for (const a of this.animals.values()) { run(a.g); a.update(t, dt); } this.gard?.update(t, dt, this.cam.position); for (const f of this.flies) f.update(t, dt); this.boss?.update(t, dt, this.state.boss?.hp ?? 0);
    this.stepWorks(t, dt);
    for (const m of this.chips || []) { m.position.y = m.userData.y + Math.sin(t * 0.5 + m.userData.y * 3) * 0.14; m.rotation.y = t * 0.06; } if (this.edit) this.edit.o.position.y = 0.12 + Math.sin(t * 4) * 0.04;
    this.fx = this.fx.filter((f) => { f.t += dt / f.d; f.m.uniforms.uT.value = Math.min(1, f.t); if (f.t >= 1) { this.fxG.remove(f.p); f.p.geometry.dispose(); f.m.dispose(); return false; } return true; });
  }
  draw() {
    const R = this.renderer; R.setViewport(0, 0, this.W, this.H); if (this.frac < 1) { const h = Math.min(this.H, this.H * this.frac + 60); R.setScissorTest(true); R.setScissor(0, this.H - h, this.W, h); } R.render(this.scene, this.cam); R.setScissorTest(false);
  }
  perf(ms) {
    if (this.quality !== "auto" || !this.last || this.mode !== "garden") return; const d = ms - this.last; if (d > 200) return; this.slow = this.slow * 0.96 + d * 0.04; if (this.slow > 27 && this.dprCap > 1.2 && this.frame > 90 && !this.thumbs.length) { this.dprCap = Math.max(1.2, this.dprCap - 0.25); this.slow = 16; this.resize(); }
  }
  /** Foto ohne Bedienflächen, als Blob. */
  photo(w = 1200, h = 1500) {
    const R = this.renderer, keep = [this.W, this.H, this.frac, this.D, this.side]; R.setPixelRatio(1); R.setSize(w, h, false); this.W = w; this.H = h; this.frac = 1; this.side = 0; VIEW.value = h; const u = { ...this.view }; this.jump = true; this.aim(0); this.draw();
    const c = document.createElement("canvas"); c.width = w; c.height = h; c.getContext("2d").drawImage(this.canvas, 0, 0); [this.W, this.H, this.frac, this.D, this.side] = keep; this.view = u; R.setPixelRatio(this.D); R.setSize(this.W, this.H, false); VIEW.value = this.H * this.D; this.step(0.001); this.draw(); return c;
  }
}
