// Falter – 3D-Modelle der Betriebe. Wie items.js: (k: Kit, L: Ausbaustufe 1–5, c: Farbe).
import { THREE, tone } from "./kit.js";
const HOLZ = "#96643f", DUNKEL = "#5f3d28", STEIN = "#bdb7ad", GRAU = "#7d828c", CREME = "#f6eedd", GRUEN = "#4d9440", GOLD = "#ffc83a", SCHWARZ = "#23222b", HONIG = "#f5a300", GLAS = "#dff6ff";
const ball = (x, y, z, sx, sy = sx, sz = sx) => ({ t: "ball", p: [x, y, z], s: [sx, sy, sz] });
const spin = (ax, v) => (o, t) => { o.rotation[ax] = t * v; };
const bob = (a, v, f = 0) => (o, t) => { o.position.y = o.userData.home.y + Math.sin(t * v + f) * a; };
const barrel = (k, x, z, s = 1, y = 0) => { k.lathe([[0, 0], [0.13 * s, 0], [0.165 * s, 0.16 * s], [0.13 * s, 0.32 * s], [0, 0.32 * s]], HOLZ, x, y, z, { seg: 12 }); for (const h of [0.07, 0.24]) k.tor(0.153 * s, 0.012 * s, GRAU, x, y + h * s, z, { r: [Math.PI / 2, 0, 0], bin: "metal" }); k.cyl(0.11 * s, 0.11 * s, 0.01, HONIG, x, y + 0.318 * s, z, { bin: "shiny" }); };
const jar = (k, x, y, z, s = 1) => { k.cyl(0.05 * s, 0.05 * s, 0.09 * s, HONIG, x, y, z, { bin: "shiny", seg: 10 }); k.cyl(0.052 * s, 0.052 * s, 0.022 * s, CREME, x, y + 0.09 * s, z, { seg: 10 }); };
const win = (k, x, y, z, r = 0, w = 0.2, h = 0.24) => k.at(x, y, z, [0, r, 0], () => { k.box(w + 0.05, h + 0.05, 0.03, CREME, 0, 0, 0, { b: 0.01 }); k.box(w, h, 0.035, "#ffe39a", 0, 0.025, 0.004, { bin: "lamp", b: 0 }); });
const chimney = (k, x, y, z, h, col = "#a8543c") => { k.box(0.2, h, 0.2, col, x, y, z); k.box(0.25, 0.06, 0.25, tone(col, -0.1), x, y + h, z); k.emit("smoke", x, y + h + 0.1, z); };
const gear = (k, x, y, z, R, col, v) => k.part(x, y, z, spin("z", v), (q) => { q.tor(R, R * 0.2, col, 0, 0, 0, { bin: "metal" }); for (let i = 0; i < 8; i++) { const a = i * 0.7854; q.box(R * 0.3, R * 0.3, 0.06, col, Math.cos(a) * R * 1.2, Math.sin(a) * R * 1.2, 0, { mid: true, r: [0, 0, a], bin: "metal", b: 0.005 }); } q.box(R * 1.9, R * 0.16, 0.04, col, 0, 0, 0, { mid: true, bin: "metal", b: 0.005 }); q.box(R * 0.16, R * 1.9, 0.04, col, 0, 0, 0, { mid: true, bin: "metal", b: 0.005 }); });

export const WORKS = {
  f_beet(k, L, c) {
    k.box(0.9, 0.17, 0.9, HOLZ, 0, 0, 0); k.box(0.78, 0.04, 0.78, "#4f3425", 0, 0.15, 0);
    const n = 3; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = -0.26 + i * 0.26, z = -0.26 + j * 0.26, s = 0.08 + L * 0.013; k.leaves([ball(x, 0.2 + s, z, s, s * 1.2, s)], tone(c, i === 1 ? 0.08 : i ? -0.05 : 0, i * 0.03), { size: 0.12 }); }
    if (L >= 2) k.at(0.3, 0.17, 0.33, [0.15, -0.3, 0], () => { k.box(0.02, 0.2, 0.02, DUNKEL); k.box(0.17, 0.1, 0.02, CREME, 0, 0.14, 0.01); });
    if (L >= 3) k.bloom([ball(0, 0.36, 0, 0.32, 0.06, 0.32)], "#b58cff", 1.4, { size: 0.11 });
    if (L >= 4) { k.tube([[-0.42, 0.1, -0.42], [-0.42, 0.75, -0.42], [0, 0.92, 0], [0.42, 0.75, 0.42], [0.42, 0.1, 0.42]], 0.02, "#c8772f", { bin: "metal" }); k.emit("drop", 0, 0.82, 0, { rise: 0.05, spread: 0.34, n: 24, size: 0.035 }); }
    if (L >= 5) k.emit("mote", 0, 0.4, 0, { col: "#c8ff8a", n: 14 });
  },
  f_stock(k, L, c) {
    const kinds = [c, CREME, tone(c, -0.1)]; k.box(0.62, 0.06, 0.5, DUNKEL, 0, 0.12, 0); for (const x of [-0.25, 0.25]) for (const z of [-0.18, 0.18]) k.box(0.05, 0.13, 0.05, DUNKEL, x, 0, z);
    const n = 1 + Math.min(3, L); let y = 0.18; for (let i = 0; i < n; i++) { k.box(0.5, 0.19, 0.42, kinds[i % 3], 0, y, 0); k.box(0.12, 0.03, 0.015, DUNKEL, 0, y + 0.12, 0.215, { b: 0 }); y += 0.2; }
    k.box(0.6, 0.05, 0.52, GRAU, 0, y, 0, { bin: "metal" }); k.box(0.26, 0.035, 0.02, SCHWARZ, 0, 0.21, 0.212, { b: 0 }); k.box(0.32, 0.02, 0.1, HOLZ, 0, 0.18, 0.26);
    for (let i = 0; i < 2 + L; i++) k.part(0, 0.4 + (i % 3) * 0.17, 0, (o, t) => { const a = t * (1.1 + i * 0.13) + i * 2.1; o.position.set(Math.cos(a) * (0.42 + (i % 2) * 0.08), o.userData.home.y + Math.sin(t * 2.3 + i) * 0.08, Math.sin(a) * 0.42); o.rotation.y = -a; }, (q) => { q.ball(0.028, 0.026, 0.04, HONIG, 0, 0, 0, { seg: 7 }); q.ball(0.029, 0.027, 0.013, SCHWARZ, 0, 0, 0, { seg: 7 }); q.ball(0.035, 0.005, 0.018, "#ffffff", 0, 0.03, 0, { seg: 6 }); });
    if (L >= 3) { jar(k, 0.36, 0, 0.32, 1.2); jar(k, 0.24, 0, 0.4, 1); } if (L >= 5) k.box(0.62, 0.02, 0.54, GOLD, 0, y + 0.05, 0, { bin: "metal" });
  },
  f_pilz(k, L, c) {
    k.at(-0.43, 0.17, -0.1, [0, 0, -Math.PI / 2], () => k.cyl(0.17, 0.17, 0.86, HOLZ, 0, 0, 0, { seg: 10 })); k.at(-0.4, 0.13, 0.22, [0, 0.12, -Math.PI / 2], () => k.cyl(0.13, 0.13, 0.76, tone(HOLZ, -0.06), 0, 0, 0, { seg: 10 }));
    const cap = (x, y, z, s, col) => { k.lathe([[0, 0], [0.05, 0], [0.036, 0.13], [0, 0.13]], CREME, x, y, z, { s: [s, s, s], seg: 10 }); k.lathe([[0.03, 0.11], [0.15, 0.1], [0.13, 0.17], [0.06, 0.22], [0, 0.23]], col, x, y, z, { s: [s, s, s], seg: 14, bin: "shiny" }); for (let i = 0; i < 4; i++) k.ball(0.018 * s, 0.01 * s, 0.018 * s, CREME, x + Math.cos(i * 1.7) * 0.09 * s, y + 0.187 * s, z + Math.sin(i * 1.7) * 0.09 * s, { seg: 6 }); };
    const n = 3 + L * 2; for (let i = 0; i < n; i++) { const f = i % 2; cap(-0.34 + ((i * 0.37) % 0.7), f ? 0.2 : 0.3, f ? 0.24 : -0.08, 0.7 + ((i * 7) % 5) * 0.12 + L * 0.05, i % 3 === 2 ? "#ffcf8a" : c); }
    if (L >= 3) cap(0.33, 0, 0.36, 1.5 + L * 0.12, c); if (L >= 4) k.emit("mote", 0, 0.35, 0, { col: "#ffd9a0", n: 16 }); if (L >= 5) cap(-0.36, 0, 0.38, 1.7, "#8bff8a");
  },
  f_saft(k, L, c) {
    k.box(1.8, 0.08, 0.86, HOLZ, 0, 0, 0); for (const x of [-0.72, -0.12]) k.box(0.1, 1.05, 0.1, DUNKEL, x, 0.08, -0.05); k.box(0.86, 0.13, 0.16, c, -0.42, 1.1, -0.05);
    k.cyl(0.27, 0.24, 0.42, HOLZ, -0.42, 0.2, -0.05, { seg: 16 }); for (const y of [0.27, 0.53]) k.tor(0.262, 0.018, GRAU, -0.42, y, -0.05, { r: [Math.PI / 2, 0, 0], bin: "metal" }); for (let i = 0; i < 9; i++) k.ball(0.07, 0.07, 0.07, i % 2 ? "#e8371e" : "#ffb800", -0.42 + Math.cos(i * 2.4) * 0.15, 0.62, -0.05 + Math.sin(i * 2.4) * 0.15, { bin: "shiny", seg: 9 });
    k.part(-0.42, 0.98, -0.05, (o, t) => { o.position.y = o.userData.home.y - 0.12 - Math.sin(t * 1.6) * 0.1; o.rotation.y = t * 0.8; }, (q) => { q.cyl(0.035, 0.035, 0.5, GRAU, 0, -0.1, 0, { bin: "metal" }); q.cyl(0.2, 0.2, 0.05, DUNKEL, 0, -0.14, 0); q.box(0.62, 0.05, 0.05, DUNKEL, 0, 0.4, 0); });
    k.tube([[-0.18, 0.25, 0], [0.1, 0.24, 0.05], [0.2, 0.12, 0.1]], 0.03, GRAU, { bin: "metal" }); barrel(k, 0.28, 0.12, 1, 0.08); if (L >= 2) barrel(k, 0.64, 0.12, 1, 0.08); if (L >= 3) { barrel(k, 0.46, -0.24, 1.1, 0.08); jar(k, 0.02, 0.08, 0.34, 1.3); jar(k, -0.14, 0.08, 0.36, 1.1); } if (L >= 4) gear(k, 0.05, 0.86, 0.02, 0.17, "#c8772f", 1.2); if (L >= 5) { barrel(k, 0.46, -0.02, 1, 0.42); gear(k, -0.89, 0.8, 0.02, 0.13, GOLD, -1.6); }
  },
  f_back(k, L, c) {
    const h = 0.72 + L * 0.03; k.box(1.7, 0.1, 1.5, STEIN, 0, 0, -0.08); k.box(1.5, h, 1.2, CREME, 0, 0.1, -0.14); k.gable(1.5, 0.55, 1.2, c, CREME, 0, h + 0.1, -0.14); chimney(k, -0.45, h + 0.3, -0.3, 0.45);
    k.box(0.32, 0.55, 0.04, DUNKEL, -0.42, 0.1, 0.46); k.box(0.68, 0.36, 0.03, "#ffe39a", 0.28, 0.36, 0.46, { bin: "lamp", b: 0 }); k.box(0.78, 0.05, 0.18, HOLZ, 0.28, 0.3, 0.52);
    for (let i = 0; i < 4; i++) k.ball(0.075, 0.05, 0.055, i % 2 ? "#c98436" : "#e0a14e", 0.02 + i * 0.17, 0.38, 0.53, { seg: 9 });
    for (let i = 0; i < 6; i++) k.box(0.15, 0.03, 0.34, i % 2 ? CREME : c, -0.1 + i * 0.15, 0.78, 0.6, { r: [0.42, 0, 0], b: 0.01 });
    if (L >= 2) { k.tor(0.13, 0.045, "#c98436", -0.42, 0.95, 0.5, {}); k.tube([[-0.5, 0.88, 0.53], [-0.42, 0.98, 0.55], [-0.34, 0.88, 0.53]], 0.03, "#c98436"); } if (L >= 3) win(k, 0.76, 0.4, -0.15, Math.PI / 2, 0.3); if (L >= 4) { barrel(k, 0.78, 0.62, 0.9); barrel(k, -0.8, 0.62, 0.9); } if (L >= 5) k.part(0, h + 0.98, -0.14, spin("y", 0.7), (q) => { q.lathe([[0, 0], [0.16, 0], [0.12, 0.15], [0.17, 0.2], [0, 0.34]], "#e58fb4", 0, 0, 0, { seg: 14 }); q.ball(0.05, 0.05, 0.05, "#e8371e", 0, 0.36, 0, { bin: "shiny", seg: 9 }); });
  },
  f_tee(k, L, c) {
    k.box(1.8, 0.14, 1.8, STEIN, 0, 0, 0); k.box(1.3, 0.66, 1.2, CREME, 0, 0.14, -0.12); for (const x of [-0.75, 0.75]) for (const z of [-0.78, 0.72]) k.cyl(0.045, 0.05, 0.74, "#a5342a", x, 0.14, z, { seg: 8 });
    const roof = (y, w, hh) => { k.lathe([[w, y], [w * 0.98, y + 0.05], [w * 0.62, y + hh * 0.45], [w * 0.34, y + hh], [0, y + hh]], c, 0, 0, 0, { seg: 4, r: [0, Math.PI / 4, 0] }); }; roof(0.86, 1.36, 0.46);
    for (let i = 0; i < 4; i++) k.box(0.24, 0.5, 0.03, "#ffeec4", -0.42 + i * 0.28, 0.18, 0.49, { bin: "lamp", b: 0 }); for (let i = 0; i < 5; i++) k.box(0.025, 0.56, 0.04, DUNKEL, -0.56 + i * 0.28, 0.16, 0.5, { b: 0 });
    if (L >= 2) { k.box(0.72, 0.36, 0.72, CREME, 0, 1.28, 0); roof(1.6, 0.86, 0.38); k.ball(0.06, 0.1, 0.06, GOLD, 0, 2.03, 0, { bin: "metal" }); }
    k.at(0.55, 0.14, 0.72, () => { k.box(0.34, 0.14, 0.24, DUNKEL); k.lathe([[0, 0], [0.07, 0], [0.09, 0.06], [0.06, 0.12], [0, 0.13]], "#3b6b57", 0, 0.14, 0, { bin: "shiny" }); }); k.emit("smoke", 0.55, 0.45, 0.72, { size: 0.12, rise: 0.5, spread: 0.05 });
    if (L >= 3) for (const x of [-0.78, 0.78]) { k.ball(0.09, 0.12, 0.09, "#ff6a4a", x, 0.66, 0.78, { bin: "lamp" }); } if (L >= 4) k.leaves([ball(-0.72, 0.3, 0.72, 0.16), ball(-0.74, 0.3, -0.1, 0.14)], GRUEN, { size: 0.14 }); if (L >= 5) k.emit("petal", 0, 1.9, 0, { n: 20 });
  },
  f_code(k, L, c) {
    k.box(1.8, 0.1, 0.84, "#3a3d4a", 0, 0, 0); const n = 2 + Math.min(3, L), w = 1.6 / n;
    for (let i = 0; i < n; i++) { const x = -0.8 + w * (i + 0.5), h = 0.86 + ((i * 3) % 4) * 0.09; k.box(w * 0.86, h, 0.5, "#262833", x, 0.1, -0.1); for (let j = 0; j < 6; j++) { k.box(w * 0.66, 0.05, 0.01, "#3c4050", x, 0.18 + j * 0.115, 0.155, { b: 0 }); k.box(0.03, 0.03, 0.012, [c, "#8bff8a", "#ffb04a"][(i + j) % 3], x - w * 0.24 + (j % 3) * 0.06, 0.19 + j * 0.115, 0.163, { bin: "glow", b: 0 }); } }
    k.part(0, 1.35, 0.02, bob(0.04, 1.5), (q) => { q.box(0.74, 0.4, 0.03, SCHWARZ, 0, 0, 0); for (let i = 0; i < 5; i++) q.box(0.18 + ((i * 5) % 4) * 0.1, 0.028, 0.01, i % 2 ? c : "#ffffff", -0.2 + (i % 2) * 0.08, 0.32 - i * 0.06, 0.02, { bin: "glow", b: 0 }); });
    k.leaves([ball(-0.78, 0.16, 0.34, 0.1), ball(0.78, 0.16, 0.34, 0.1)], GRUEN, { size: 0.12 }); if (L >= 3) for (const x of [-0.5, 0.5]) k.part(x, 1.2, -0.1, spin("y", 7), (q) => { q.cyl(0.02, 0.02, 0.06, GRAU, 0, -0.05, 0); for (let i = 0; i < 3; i++) q.box(0.22, 0.012, 0.05, GRAU, Math.cos(i * 2.09) * 0.08, 0, Math.sin(i * 2.09) * 0.08, { r: [0, -i * 2.09, 0], b: 0 }); });
    if (L >= 4) { k.cyl(0.015, 0.015, 0.7, GRAU, 0.76, 0.9, -0.25); k.ball(0.04, 0.04, 0.04, "#ff4a3c", 0.76, 1.62, -0.25, { bin: "glow" }); } if (L >= 5) k.emit("mote", 0, 0.9, 0, { col: c, n: 22, spread: 0.8 });
  },
  f_mine(k, L, c) {
    const R = "#7d7383"; k.rock(0.72, 0.62, 0.6, R, -0.15, 0.36, -0.3); k.rock(0.46, 0.44, 0.44, tone(R, -0.05), 0.52, 0.24, -0.38); k.rock(0.4, 0.8, 0.4, tone(R, 0.05), -0.42, 0.55, -0.45); k.rock(0.3, 0.2, 0.26, R, -0.76, 0.08, 0.2);
    k.box(0.46, 0.56, 0.12, SCHWARZ, 0, 0, 0.28); for (const x of [-0.27, 0.27]) k.box(0.09, 0.62, 0.14, HOLZ, x, 0, 0.32); k.box(0.7, 0.1, 0.16, HOLZ, 0, 0.62, 0.32); k.ball(0.05, 0.06, 0.05, "#ffdf96", 0, 0.52, 0.38, { bin: "lamp" });
    for (const x of [-0.1, 0.1]) k.box(0.025, 0.03, 0.62, GRAU, x, 0.03, 0.62, { bin: "metal", b: 0 }); for (let i = 0; i < 4; i++) k.box(0.32, 0.025, 0.06, DUNKEL, 0, 0.005, 0.38 + i * 0.15, { b: 0 });
    k.part(0, 0.06, 0.62, (o, t) => { o.position.z = 0.6 + Math.sin(t * 0.7) * 0.22; }, (q) => { q.box(0.28, 0.17, 0.32, "#6d4a35", 0, 0.05, 0); for (let i = 0; i < 4; i++) q.cone(0.055, 0.17, c, -0.07 + (i % 2) * 0.13, 0.2, -0.07 + (i >> 1) * 0.13, { bin: "crystal", seg: 5 }); for (const x of [-0.12, 0.12]) for (const z of [-0.1, 0.1]) q.cyl(0.05, 0.05, 0.03, SCHWARZ, x, 0, z, { r: [0, 0, Math.PI / 2] }); });
    for (let i = 0; i < 2 + L * 2; i++) { const a = i * 2.4, x = Math.cos(a) * (0.5 + (i % 3) * 0.13), z = -0.25 + Math.sin(a) * 0.42; k.cone(0.07 + (i % 3) * 0.02, 0.3 + (i % 4) * 0.08 + L * 0.03, c, x * 1.12, z > -0.1 ? 0.05 : 0.62, z, { bin: "crystal", seg: 6, r: [Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4] }); }
    if (L >= 4) gear(k, 0.62, 0.86, 0, 0.18, "#c8772f", 0.9); if (L >= 5) k.emit("mote", 0, 0.8, -0.2, { col: c, n: 26, spread: 0.9 });
  },
  f_haus(k, L, c) {
    k.cyl(0.95, 0.98, 0.16, STEIN, 0, 0, 0, { seg: 24 }); k.cyl(0.84, 0.84, 0.03, "#4b7a3b", 0, 0.15, 0, { seg: 24 }); k.geo(domeGeo(), GLAS, 0, 0.16, 0, { bin: "glass", s: [0.86, 1.1, 0.86] });
    for (let i = 0; i < 6; i++) { const a = i * 0.5236; k.tube(Array.from({ length: 9 }, (_, j) => { const t = (j / 8) * Math.PI; return [Math.cos(a) * Math.cos(t) * 0.87, 0.16 + Math.sin(t) * 1.11, Math.sin(a) * Math.cos(t) * 0.87]; }), 0.018, CREME); } k.tor(0.75, 0.018, CREME, 0, 0.72, 0, { r: [Math.PI / 2, 0, 0] }); k.ball(0.07, 0.1, 0.07, GOLD, 0, 1.32, 0, { bin: "metal" });
    const g = [ball(0, 0.4, 0, 0.3, 0.26, 0.3), ball(0.42, 0.3, 0.2, 0.2), ball(-0.4, 0.3, -0.2, 0.22)]; k.leaves(g, GRUEN, { size: 0.18 }); k.bloom(g, c, 0.9, { size: 0.15 });
    const cols = [c, "#ffb800", "#5aa7ff", "#b58cff", "#ff7a4a", "#8bff8a", "#ffffff"]; for (let i = 0; i < 2 + L; i++) k.part(0, 0.7 + (i % 3) * 0.13, 0, (o, t) => { const a = t * (0.6 + i * 0.07) + i * 1.9, d = 0.28 + (i % 3) * 0.13; o.position.set(Math.cos(a) * d, o.userData.home.y + Math.sin(t * 1.7 + i) * 0.1, Math.sin(a) * d); o.rotation.y = -a; o.scale.x = 0.35 + Math.abs(Math.sin(t * 9 + i)) * 0.75; }, (q) => { for (const s of [-1, 1]) { q.ball(0.06, 0.006, 0.05, cols[i % 7], s * 0.06, 0, 0.02, { seg: 7 }); q.ball(0.042, 0.006, 0.036, tone(cols[i % 7], -0.12), s * 0.045, 0, -0.045, { seg: 7 }); } q.ball(0.01, 0.01, 0.06, SCHWARZ, 0, 0.006, 0, { seg: 6 }); });
    k.box(0.36, 0.5, 0.16, CREME, 0, 0.14, 0.86); k.box(0.26, 0.42, 0.18, "#ffe39a", 0, 0.14, 0.87, { bin: "lamp", b: 0.01 }); if (L >= 4) k.ring(8, () => k.bloom([ball(0, 0.1, 0.95, 0.12, 0.1, 0.08)], c, 2, { size: 0.12 }), 0.39); if (L >= 5) k.emit("mote", 0, 0.7, 0, { col: "#ffd0ea", n: 26, spread: 0.7 });
  },
  f_wolke(k, L, c) {
    k.box(1.76, 0.1, 1.5, STEIN, 0, 0, 0); k.box(1.1, 0.75, 1.0, c, -0.24, 0.1, -0.1); for (let i = 0; i < 3; i++) k.prism(0.367, 0.24, 1.0, tone(c, -0.12), -0.607 + i * 0.367, 0.85, -0.1); for (let i = 0; i < 3; i++) win(k, -0.6 + i * 0.36, 0.38, 0.4, 0, 0.18, 0.24);
    k.cyl(0.3, 0.32, 0.78, "#e9eef2", 0.56, 0.1, -0.2, { bin: "metal", seg: 20 }); k.ball(0.3, 0.16, 0.3, "#e9eef2", 0.56, 0.88, -0.2, { bin: "metal" }); k.tube([[0.56, 1, -0.2], [0.56, 1.3, -0.2], [0.2, 1.36, -0.25], [-0.1, 1.2, -0.25]], 0.05, "#c8772f", { bin: "metal" });
    const n = 1 + (L >= 2) + (L >= 4); for (let i = 0; i < n; i++) { const x = -0.6 + i * 0.36; k.cyl(0.1, 0.14, 0.62, CREME, x, 0.95, -0.35); k.cyl(0.115, 0.115, 0.06, "#e8371e", x, 1.42, -0.35); k.part(x, 1.85, -0.35, (o, t) => { const u = (t * 0.16 + i * 0.37) % 1; o.position.y = 1.6 + u * 0.85; o.position.x = x + u * 0.45; o.scale.setScalar(Math.max(0.01, Math.sin(u * 3.14) * (0.8 + L * 0.06))); }, (q) => { for (const [a, b, d, s] of [[0, 0, 0, 0.17], [0.16, -0.02, 0.02, 0.13], [-0.16, -0.03, 0, 0.12], [0.03, 0.08, -0.06, 0.12]]) q.ball(s, s * 0.8, s, "#ffffff", a, b, d, { seg: 10, shade: [0.86, 1.1] }); }); }
    barrel(k, 0.62, 0.45, 0.9, 0.1); if (L >= 3) { barrel(k, 0.3, 0.56, 0.9, 0.1); gear(k, 0.56, 0.5, 0.13, 0.15, "#c8772f", 1); } if (L >= 5) k.at(0.56, 1.75, -0.2, () => k.tube([[-0.36, -0.5, 0], [-0.22, -0.08, 0], [0, 0.06, 0], [0.22, -0.08, 0], [0.36, -0.5, 0]], 0.035, "#ffcf4a", { bin: "glow" }));
  },
  f_rakete(k, L, c) {
    k.cyl(0.9, 0.95, 0.1, GRAU, 0, 0, 0, { seg: 8 }); k.tor(0.52, 0.03, "#ffcf4a", 0, 0.11, 0, { r: [Math.PI / 2, 0, 0], bin: "glow" });
    const H = 1.05 + L * 0.09; k.at(0.05, 0.28, 0.05, () => {
      k.lathe([[0.14, 0], [0.24, 0.14], [0.27, H * 0.45], [0.2, H * 0.78], [0.18, H * 0.8]], CREME, 0, 0, 0, { bin: "shiny", seg: 22 }); k.lathe([[0.183, H * 0.8], [0.1, H * 0.97], [0, H * 1.08]], c, 0, 0, 0, { bin: "shiny", seg: 22 }); k.lathe([[0.263, H * 0.32], [0.273, H * 0.45], [0.264, H * 0.5]], c, 0, 0, 0, { seg: 22 }); k.tor(0.09, 0.022, GRAU, 0, H * 0.63, 0.225, { bin: "metal" }); k.ball(0.078, 0.078, 0.03, "#8fe3ff", 0, H * 0.63, 0.222, { bin: "lamp" });
      k.ring(3 + (L >= 4), () => { k.box(0.05, 0.36, 0.22, c, 0, -0.12, 0.28, { r: [0.3, 0, 0] }); }); k.cyl(0.1, 0.15, 0.12, SCHWARZ, 0, -0.11, 0); });
    k.box(0.12, H + 0.35, 0.12, "#c44a2e", -0.62, 0.1, -0.35); for (let i = 0; i < 4; i++) k.box(0.42, 0.05, 0.07, "#c44a2e", -0.44, 0.4 + i * (H * 0.24), -0.24, { r: [0, -0.5, 0] }); k.ball(0.045, 0.045, 0.045, "#ff4a3c", -0.62, H + 0.5, -0.35, { bin: "glow" });
    barrel(k, 0.68, 0.36, 0.9, 0.06); if (L >= 2) barrel(k, 0.44, 0.64, 0.9, 0.06); k.emit("smoke", 0.05, 0.16, 0.05, { spread: 0.55, rise: 0.45, size: 0.26 }); if (L >= 3) k.emit("spark", 0.05, 0.12, 0.05, { rise: 0.35, spread: 0.3 });
    if (L >= 5) k.part(0.05, 1.1, 0.05, (o, t) => { o.rotation.set(0.35, t * 0.9, 0); }, (q) => { q.tor(0.62, 0.012, "#8fe3ff", 0, 0, 0, { r: [Math.PI / 2, 0, 0], bin: "glow" }); q.ball(0.07, 0.07, 0.07, "#d8d3c8", 0.62, 0, 0, { seg: 9 }); });
  },
  f_sonne(k, L, c) {
    const D = "#4a3340"; k.cyl(0.92, 0.98, 0.16, D, 0, 0, 0, { seg: 12 }); k.cyl(0.6, 0.72, 0.16, tone(D, 0.06), 0, 0.16, 0, { seg: 12 }); k.cyl(0.4, 0.4, 0.03, "#ff7a3a", 0, 0.31, 0, { bin: "glow", seg: 20 });
    k.ring(4, (q) => { q.tube([[0, 0.16, 0.8], [0, 0.7, 0.86], [0, 1.15, 0.62]], (t) => 0.07 - t * 0.035, "#c8772f", { bin: "metal" }); q.ball(0.055, 0.055, 0.055, c, 0, 1.17, 0.6, { bin: "glow", seg: 9 }); }, Math.PI / 4);
    const r = 0.27 + L * 0.03; k.part(0, 0.98, 0, (o, t) => { o.position.y = 0.98 + Math.sin(t * 1.1) * 0.05; o.rotation.y = t * 0.4; o.scale.setScalar(1 + Math.sin(t * 3.1) * 0.025); }, (q) => { q.ball(r, r, r, "#ffd84a", 0, 0, 0, { bin: "glow", seg: 20 }); q.ball(r * 1.28, r * 1.28, r * 1.28, "#ff9a3a", 0, 0, 0, { bin: "beam", seg: 18 }); for (let i = 0; i < 10; i++) { const a = i * 0.6283; q.cone(0.06, 0.18, "#ffb02a", Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12, 0, { bin: "glow", r: [0, 0, a - Math.PI / 2], seg: 5 }); } });
    for (let i = 0; i < Math.min(3, L); i++) k.part(0, 0.98, 0, (o, t) => { o.rotation.set(0.5 + i * 0.9, t * (0.7 + i * 0.25), i * 0.7); }, (q) => q.tor(0.5 + i * 0.06, 0.014, i % 2 ? GOLD : c, 0, 0, 0, { bin: "metal" }));
    k.emit("spark", 0, 0.4, 0, { n: 12 + L * 5, rise: 1.2, spread: 0.45 }); k.box(0.3, 0.13, 0.17, SCHWARZ, 0.62, 0.3, 0.5, { bin: "metal" }); k.box(0.12, 0.16, 0.12, SCHWARZ, 0.62, 0.15, 0.5); if (L >= 5) k.part(0, 1.8, 0, (o, t) => { o.rotation.y = -t * 0.6; }, (q) => { for (let i = 0; i < 3; i++) q.ball(0.07, 0.07, 0.07, ["#ffd84a", "#ff9a7a", "#ffffff"][i], Math.cos(i * 2.09) * 0.5, 0, Math.sin(i * 2.09) * 0.5, { bin: "glow", seg: 10 }); });
  },
  /* Helferbiene, schwebt über automatisierten Betrieben */
  helfer(k) {
    k.ball(0.075, 0.07, 0.105, HONIG, 0, 0, 0, { seg: 12 }); for (const z of [-0.035, 0.03]) k.ball(0.078 - Math.abs(z) * 0.2, 0.073 - Math.abs(z) * 0.2, 0.015, SCHWARZ, 0, 0, z, { seg: 12 }); k.ball(0.052, 0.05, 0.05, SCHWARZ, 0, 0.012, 0.11, { seg: 10 }); for (const s of [-1, 1]) k.ball(0.014, 0.016, 0.01, "#ffffff", s * 0.022, 0.026, 0.153, { seg: 6 });
    k.cyl(0.055, 0.075, 0.02, "#ffcf4a", 0, 0.058, 0.105, { bin: "shiny" }); k.ball(0.05, 0.035, 0.05, "#ffcf4a", 0, 0.075, 0.105, { bin: "shiny", seg: 10 });
    for (const s of [-1, 1]) k.part(s * 0.05, 0.06, 0, (o, t) => { o.rotation.z = s * (0.35 + Math.sin(t * 38) * 0.5); }, (q) => q.ball(0.07, 0.004, 0.04, "#ffffff", s * 0.07, 0, 0, { bin: "glass", seg: 8 }));
  },
};
let dome = null; const domeGeo = () => (dome ||= new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2).toNonIndexed());
