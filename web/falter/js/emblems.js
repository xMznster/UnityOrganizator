// Falter – gezeichnete Bedienelemente: Blüten, Dornen, Stängel, Windrad, Jahresringe, Attributblume, Rangfalter. Alles SVG.
import { hash, rng, ATTRS, MONTHS } from "./model.js";
import { falterSvg } from "./falter.js";
import { icon } from "./icons.js";
import { WINDS } from "./score.js";

const P = (r, a) => [Math.cos(a) * r, Math.sin(a) * r], f1 = (n) => n.toFixed(1), TAU = Math.PI * 2;
const memo = new Map(); const once = (k, f) => { if (!memo.has(k)) { if (memo.size > 400) memo.clear(); memo.set(k, f()); } return memo.get(k); };
export const falter = (id, o = {}) => once(`f${id}${o.cls || ""}${o.flap || ""}`, () => falterSvg(id, o));

/* ---------- Blüten: jede Gewohnheit hat ihre eigene Art ---------- */
const PETALS = [
  (l, w) => `M0,0C${-w},${-l * 0.35} ${-w * 0.9},${-l} 0,${-l}C${w * 0.9},${-l} ${w},${-l * 0.35} 0,0Z`,                                          // rund
  (l, w) => `M0,0C${-w * 1.1},${-l * 0.45} ${-w * 0.55},${-l * 0.8} 0,${-l * 1.08}C${w * 0.55},${-l * 0.8} ${w * 1.1},${-l * 0.45} 0,0Z`,       // spitz
  (l, w) => `M0,0C${-w * 1.3},${-l * 0.5} ${-w * 1.1},${-l * 1.12} 0,${-l * 0.84}C${w * 1.1},${-l * 1.12} ${w * 1.3},${-l * 0.5} 0,0Z`,         // herzförmig
  (l, w) => `M0,0L${-w * 0.8},${-l * 0.72}Q${-w * 0.85},${-l} ${-w * 0.3},${-l * 0.92}L0,${-l * 1.04}L${w * 0.3},${-l * 0.92}Q${w * 0.85},${-l} ${w * 0.8},${-l * 0.72}Z`, // gefranst
];
export const bloom = (seed, cls = "", core = 0) => once(`b${seed}${cls}${core}`, () => {
  const h = hash("bl" + seed), r = rng(h), n = [5, 6, 7, 8, 10, 13][h % 6], form = (h >>> 4) % 4, w = Math.min(30, 118 / n), rings = (h >>> 7) % 3 === 0 ? 2 : 1, tilt = r() * 360, pf = PETALS[form]; let o = "";
  const ring = (l, q, c, off) => { for (let i = 0; i < n; i++) o += `<path d="${pf(l, w * q)}" transform="rotate(${f1(tilt + off + (i * 360) / n)})" class="${c}"/>`; };
  ring(46, 1, "p1", 0); if (rings === 2) ring(31, 0.8, "p2", 180 / n); else for (let i = 0; i < n; i++) o += `<path d="M0,-10L0,-${28 + (form === 1 ? 6 : 0)}" transform="rotate(${f1(tilt + (i * 360) / n)})" class="vein"/>`;
  o += `<circle r="${core || (n > 9 ? 14 : 10)}" class="core"/>`; if (!core) for (let i = 0; i < 9; i++) { const [x, y] = P(n > 9 ? 9 : 6, (i / 9) * TAU); o += `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.7" class="dot"/>`; }
  return `<svg class="bloom ${cls}" viewBox="-54 -54 108 108" aria-hidden="true">${o}</svg>`;
});
/** Knospe als Linie, solange die Gewohnheit offen ist. */
export const bud = (seed) => once(`k${seed}`, () => { const h = hash("bl" + seed), n = 3 + (h % 3); let o = ""; for (let i = 0; i < n; i++) { const a = -24 + (48 * i) / (n - 1); o += `<path d="M0,4C-7,-6 -6,-20 0,-26C6,-20 7,-6 0,4Z" transform="rotate(${a} 0 6)"/>`; } return `<svg class="bud" viewBox="-20 -28 40 60" aria-hidden="true">${o}<path d="M0,5C2,14 -2,22 0,31M0,18C5,15 9,16 12,12C8,20 4,20 0,20"/></svg>`; });
/** Dornenranke für Ausrutscher. */
export const thorns = (seed) => once(`t${seed}`, () => { const r = rng(hash("th" + seed)); let d = "M-4,58", o = "", x = -4, y = 58; const pts = []; for (let i = 1; i <= 8; i++) { const nx = i * 26 - 4, ny = 12 + r() * 52; d += `S${f1(nx - 13)},${f1(ny + (r() - 0.5) * 40)} ${nx},${f1(ny)}`; pts.push([(x + nx) / 2, (y + ny) / 2, Math.atan2(ny - y, nx - x)]); x = nx; y = ny; } for (const [px, py, a] of pts) for (const s of [-1, 1]) { const [ax, ay] = P(11, a + s * 1.25); o += `<path d="M${f1(px - Math.cos(a) * 4)},${f1(py - Math.sin(a) * 4)}L${f1(px + ax)},${f1(py + ay)}L${f1(px + Math.cos(a) * 4)},${f1(py + Math.sin(a) * 4)}Z" class="spike"/>`; } return `<svg class="thorns" viewBox="0 0 200 72" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" class="vine"/>${o}</svg>`; });

/* ---------- Tagesziel als Stängel, der zur Blüte wächst ---------- */
export function stem(prog) {
  const p = Math.max(0, Math.min(1, prog)), X = (t) => 8 + t * 312, Y = (t) => 34 + Math.sin(t * 7.5) * 7; let d = `M${X(0)},${Y(0)}`; for (let i = 1; i <= 40; i++) d += `L${f1(X(i / 40))},${f1(Y(i / 40))}`;
  const leaf = (t, s) => `<g transform="translate(${f1(X(t))} ${f1(Y(t))}) rotate(${s * 38 - 8}) scale(1 ${s})"><path class="lf${p >= t ? " on" : ""}" d="M0,0C4,-12 18,-16 27,-11C22,0 10,4 0,0Z"/></g>`;
  return `<svg class="stem${p >= 1 ? " full" : ""}" viewBox="0 0 360 66" role="img" aria-label="${Math.round(prog * 100)} Prozent vom Tagesziel"><path d="${d}" class="soil"/><path d="${d}" class="grow" pathLength="100" stroke-dasharray="${f1(p * 100)} 100"/>${[0.16, 0.32, 0.48, 0.64, 0.8].map((t, i) => leaf(t, i % 2 ? 1 : -1)).join("")}<g transform="translate(331 ${f1(Y(1))})"><g class="fin">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="${PETALS[0](24, 9)}" transform="rotate(${(i * 360) / 7})" class="p1"/>`).join("")}<circle r="7" class="core"/></g></g></svg>`;
}

/* ---------- Wochentag als kleine Blüte (0–3 Blätter) ---------- */
export const dayBloom = (n, cls = "") => `<svg class="db ${cls}" viewBox="-16 -16 32 32" aria-hidden="true">${[0, 1, 2].map((i) => `<path d="${PETALS[0](14, 8)}" transform="rotate(${i * 120})" class="${i < n ? "on" : ""}"/>`).join("")}<circle r="3" class="${n ? "on" : ""}"/></svg>`;

/* ---------- Windrad der Woche ---------- */
export function pinwheel(blades, todayIdx, force) {
  const days = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], spin = force >= 3 ? 26 - force : 0; let b = "", l = "";
  for (let i = 0; i < 7; i++) {
    const a = (i * 360) / 7, n = blades[i] ?? -1; let g = "";
    [[16, 44], [46, 72], [74, 100]].forEach(([r0, r1], j) => { const c = (r) => 0.5 * Math.pow(r / 100, 0.75), e = (r, k) => { const t = -Math.PI / 2 + (r / 100) * 0.28 + k * c(r); return P(r, t).map(f1).join(","); }; g += `<path d="M${e(r0, 0)}L${e(r1, 0)}${`Q${e(r1 * 1.07, 0.55)} ${e(r1, 1)}`}L${e(r0, 1)}Z" class="seg s${j}${n > j ? " on" : ""}"/>`; });
    b += `<g transform="rotate(${f1(a - 16)})" class="${i === todayIdx ? "now" : i > todayIdx ? "later" : ""}">${g}</g>`; const [x, y] = P(119, (a / 180) * Math.PI - Math.PI / 2 + 0.17); l += `<text x="${f1(x)}" y="${f1(y + 5)}" class="${i === todayIdx ? "now" : ""}">${days[i]}</text>`;
  }
  return `<svg class="wheel" viewBox="-134 -134 268 268" role="img" aria-label="Windstärke ${force} von 21"><g class="spin" style="${spin ? `--spin:${spin}s` : "animation:none"}">${b}<circle r="13" class="hub"/><circle r="5" class="hub2"/></g>${l}</svg>`;
}

/* ---------- Jahresbaum im Querschnitt: ein Ring je Monat ---------- */
export function rings(year, key, nowMonth) {
  const r = rng(hash("ring" + key)), ph = [r() * 6, r() * 6, r() * 6], blob = (R, k) => { let d = ""; for (let i = 0; i <= 60; i++) { const a = (i / 60) * TAU, q = R * (1 + 0.022 * Math.sin(a * 2 + ph[0]) + 0.016 * Math.sin(a * 5 + ph[1] + k * 0.3) + 0.008 * Math.sin(a * 9 + ph[2])); d += `${i ? "L" : "M"}${P(q, a).map(f1).join(",")}`; } return d + "Z"; };
  let R = 9, o = "", t = ""; const list = []; for (let m = 1; m <= 12; m++) { const mk = `${key}-${String(m).padStart(2, "0")}`, d = year?.months[mk]; list.push({ m, mk, d, w: 2.5 + (d ? d.good * 0.29 : 1.5) }); }
  const sum = list.reduce((a, b) => a + b.w, 0), sc = Math.min(1.35, 108 / sum), out = []; for (const x of list) { R += x.w * sc; out.push({ ...x, R }); }
  o += `<path d="${blob(R + 9, 12)}" class="bark"/>`;
  for (const x of out.reverse()) o += `<path d="${blob(x.R, x.m)}" class="ring ${x.d ? "t" + x.d.rank.ti : x.mk > nowMonth ? "future" : "empty"}${x.mk === nowMonth ? " now" : ""}" data-a="ringMonth|${x.mk}"/>`;
  o += `<circle r="8" class="pith"/>`; const now = out.find((x) => x.mk === nowMonth); if (now) { const [x, y] = P(now.R, -0.9); t = `<path d="M${f1(x)},${f1(y)}L${f1(x + 26)},${f1(y - 34)}" class="lead"/><text x="${f1(x + 28)}" y="${f1(y - 38)}">${MONTHS[now.m - 1]}</text>`; }
  return `<svg class="rings" viewBox="-140 -140 280 280" role="img" aria-label="Jahresringe ${key}">${o}${t}</svg>`;
}

/* ---------- Attribute als fünfblättrige Blume ---------- */
export function attrFlower(attrs) {
  const ks = Object.keys(ATTRS), top = Math.max(6, ...ks.map((k) => attrs[k].n + attrs[k].prog)); let o = "", l = "";
  for (const r of [34, 60, 86]) o += `<circle r="${r}" class="gridl"/>`;
  ks.forEach((k, i) => { const v = (attrs[k].n + attrs[k].prog) / top, L = 24 + v * 66, a = i * 72; o += `<path d="${PETALS[0](L, 14 + L * 0.3)}" transform="rotate(${a})" class="ap ${k}"/>`; const [x, y] = P(107, ((a - 90) / 180) * Math.PI); l += `<g transform="translate(${f1(x)} ${f1(y)})"><text y="-1" class="an">${ATTRS[k].name}</text><text y="14" class="al">Level ${attrs[k].n}</text></g>`; });
  return `<svg class="aflower" viewBox="-142 -128 284 246" role="img" aria-label="Attribute">${o}<circle r="13" class="core"/>${l}</svg>`;
}

/* ---------- Rangabzeichen ---------- */
/** step: Eintrag aus STEPS. Der Falter zeigt die Liga, die Punkte darunter die Stufe. */
export const rankMark = (step, o = {}) => `<span class="rm t${step.ti} ${o.cls || ""}">${falter("r_" + step.tier, { flap: o.flap, cls: step.tier === "one" ? "one" : "" })}${step.pips ? `<span class="pips">${[1, 2, 3].map((i) => `<i class="${i <= step.pips ? "on" : ""}"></i>`).join("")}</span>` : `<span class="crown">${icon("crown")}</span>`}</span>`;
export const windIcon = (i) => `<span class="wi">${icon("wind")}<b>${WINDS[i].at}</b></span>`;
/** Punkte-Zeichen: ein Samenkorn. */
export const seedMark = `<svg class="seed" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5C18 7 19.5 11.5 18.6 15.8 17.7 20 15 22.5 12 22.5S6.3 20 5.4 15.8C4.5 11.5 6 7 12 1.5Z"/><path d="M12 6.5C10.6 10.5 10.6 14.5 12 19" class="cut"/></svg>`;
export const price = (n, cls = "") => `<span class="price ${cls}">${seedMark}${Math.round(n).toLocaleString("de-DE")}</span>`;
