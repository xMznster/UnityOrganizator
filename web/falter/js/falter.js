// Falter – Schmetterlinge als SVG. Eine Zeichnung für alles: Sammlung, Rangabzeichen und (gerastert) die Falter im 3D-Garten.

const FORMS = {
  rund: ["M1,-6 C8,-30 26,-43 40,-38 C46,-35 44,-18 34,-6 C24,2 8,1 1,-1 Z", "M1,-1 C14,-2 32,1 34,14 C35,28 22,36 12,30 C5,25 2,12 1,-1 Z"],
  zack: ["M1,-6 C10,-30 26,-42 42,-40 C46,-36 39,-31 40,-24 C42,-19 35,-11 34,-4 C24,2 8,1 1,-1 Z", "M1,-1 C14,-2 31,0 35,9 C32,14 36,19 31,23 C33,30 24,34 19,30 C10,33 3,14 1,-1 Z"],
  schwanz: ["M1,-6 C10,-28 24,-41 45,-38 C45,-28 40,-14 33,-3 C22,2 8,1 1,-1 Z", "M1,-1 C14,-2 30,1 32,12 C33,20 28,24 29,31 C31,38 30,45 26,47 C22,44 25,36 21,31 C10,32 3,14 1,-1 Z"],
  gross: ["M1,-6 C8,-28 24,-47 48,-41 C47,-30 40,-24 41,-16 C41,-8 36,-3 30,0 C20,3 8,1 1,-1 Z", "M1,-1 C16,-3 35,1 38,14 C39,27 26,39 14,33 C5,28 2,12 1,-1 Z"],
  nacht: ["M1,-6 C12,-20 32,-37 49,-36 C49,-29 38,-13 27,-3 C18,1 8,1 1,-1 Z", "M1,-1 C12,-3 26,1 28,9 C27,20 15,25 8,20 C4,15 2,8 1,-1 Z"],
  eine: ["M1,-6 C6,-30 20,-50 47,-46 C52,-42 43,-34 46,-26 C49,-20 38,-14 38,-7 C32,1 8,3 1,-1 Z", "M1,-1 C16,-3 36,-1 39,11 C41,19 33,22 34,29 C36,38 33,46 28,49 C24,44 27,37 21,33 C9,34 3,14 1,-1 Z"],
};
// Punkte am Flügelrand [Vorderflügel, Hinterflügel]
const RIM = [[[38, -34], [39.5, -28], [37.5, -21.5], [36, -15.5], [33, -9.5]], [[31, 7], [31.5, 13.5], [29, 20], [24, 25.5], [17.5, 28]]];
const VEINS = [["M2,-4 L38,-35", "M2,-4 L38,-24", "M2,-3 L36,-13", "M2,-3 L28,-3", "M2,-4 L26,-39"], ["M2,0 L32,8", "M2,0 L30,18", "M2,1 L22,28", "M2,1 L12,29"]];

// Art: Form, Farben [innen, außen] je Flügel, Rand, Adern, Randpunkte, freie Zeichnung [Flügel 0|1, Art, …]
export const SPECIES = {
  zitrone: { f: "rund", a: ["#fff27a", "#f7d316"], b: ["#fff27a", "#f0c813"], v: "#d9b010", va: 0.35, m: [[0, "o", 22, -18, 2.4, "#f08a1c"], [1, "o", 18, 12, 2.4, "#f08a1c"]] },
  weissling: { f: "rund", a: ["#ffffff", "#f3f1e6"], b: ["#ffffff", "#f1efdf"], v: "#c9c6b4", va: 0.4, m: [[0, "tip", 0, 0, 0, "#33323c"], [0, "o", 25, -16, 3, "#33323c"], [0, "o", 24, -6.5, 2.6, "#33323c"]] },
  pfauenauge: { f: "zack", a: ["#8f2a1c", "#c9402a"], b: ["#6b2a22", "#b23a2a"], edge: "#4a2a26", ew: 4, m: [[0, "eye", 31, -30, 8, ["#f6dc6a", "#2f6fd0", "#1c1c2c"]], [1, "eye", 23, 13, 8.5, ["#e9d9a0", "#3f7fe0", "#1c1c2c"]], [0, "bar", 14, -26, 4.5, "#23181c"], [0, "bar", 20, -31, 3.4, "#f6dc6a"]] },
  schwalbe: { f: "schwanz", a: ["#fff1a0", "#ffdc3c"], b: ["#fff1a0", "#ffdc3c"], edge: "#1f2130", ew: 6, v: "#1f2130", va: 0.85, vw: 1.4, rim: "#ffe569", m: [[1, "o", 18, 25.5, 3.4, "#e8371e"], [1, "band", 0, 0, 0, "#3f7fe0"]] },
  monarch: { f: "gross", a: ["#ff9a2e", "#f2661a"], b: ["#ffa43a", "#f2701a"], edge: "#1c1820", ew: 7, v: "#1c1820", va: 1, vw: 1.9, rim: "#ffffff", m: [[0, "tip", 0, 0, 0, "#1c1820"], [0, "o", 36, -33, 1.8, "#fff"], [0, "o", 32, -35, 1.6, "#fff"]] },
  blaeuling: { f: "rund", a: ["#9fc4ff", "#4a7df0"], b: ["#9fc4ff", "#4f86f5"], edge: "#ffffff", ew: 2.6, v: "#2c4fae", va: 0.35 },
  aurora: { f: "rund", a: ["#ffffff", "#ff9a2e"], b: ["#ffffff", "#e9f0dc"], v: "#9db07a", va: 0.35, m: [[0, "tip", 0, 0, 0, "#4a4640"], [0, "o", 24, -20, 2.2, "#33323c"], [1, "o", 14, 10, 3, "#a9bf7f"], [1, "o", 22, 18, 3.4, "#a9bf7f"], [1, "o", 12, 21, 2.6, "#a9bf7f"]] },
  admiral: { f: "zack", a: ["#241d24", "#1a161c"], b: ["#2b2228", "#1a161c"], m: [[0, "bar", 22, -21, 6.5, "#ef3f22"], [0, "o", 36, -34, 3, "#fff"], [0, "o", 31, -36, 2.4, "#fff"], [0, "o", 38, -28, 2, "#fff"], [1, "foot", 0, 0, 0, "#ef3f22"]] },
  distel: { f: "zack", a: ["#ffb070", "#f08244"], b: ["#ffb578", "#ef8a4a"], v: "#6b3a22", va: 0.4, m: [[0, "tip", 0, 0, 0, "#241d24"], [0, "o", 35, -33, 2.2, "#fff"], [0, "o", 30, -35, 1.8, "#fff"], [0, "o", 20, -20, 3.4, "#241d24"], [0, "o", 25, -11, 3, "#241d24"], [1, "o", 27, 11, 2.2, "#241d24"], [1, "o", 26, 18, 2.2, "#241d24"], [1, "o", 20, 23, 2.2, "#241d24"]] },
  trauermantel: { f: "zack", a: ["#5a2432", "#3c1622"], b: ["#5a2432", "#3c1622"], edge: "#f3e2a6", ew: 5, rim2: "#4a7df0" },
  gold: { f: "zack", a: ["#ffe58a", "#e59a16"], b: ["#ffdf78", "#d98a10"], edge: "#8a5310", ew: 3, v: "#8a5310", va: 0.5, rim: "#fff6c8" },
  totenkopf: { f: "nacht", a: ["#4a3a36", "#2a2226"], b: ["#ffc64a", "#eba024"], v: "#1b1518", va: 0.4, body: "#e0a33a", skull: true, m: [[0, "o", 21, -14, 1.8, "#f0d9a0"], [0, "wave", 0, 0, 0, "#8a7060"], [1, "bar", 17, 10, 3, "#2a2226"]] },
  atlas: { f: "gross", a: ["#d97a3a", "#a8401f"], b: ["#d97a3a", "#a03a20"], edge: "#f0c27a", ew: 3.4, m: [[0, "tri", 23, -20, 6, ["#fff0c8", "#5a1f14"]], [1, "tri", 20, 13, 6, ["#fff0c8", "#5a1f14"]], [0, "wave", 0, 0, 0, "#fbe3b0"], [0, "o", 41, -36, 2.6, "#e8537a"]] },
  kaiser: { f: "rund", a: ["#ffb347", "#ea7a1c"], b: ["#ffb347", "#e8801f"], v: "#4a2a14", va: 0.7, vw: 1.5, rim: "#3a2110", m: [[0, "o", 20, -20, 2.6, "#3a2110"], [0, "o", 27, -13, 2.6, "#3a2110"], [1, "o", 18, 14, 2.6, "#3a2110"], [1, "o", 25, 11, 2.2, "#3a2110"]] },
  apollo: { f: "rund", a: ["#fdfdfb", "#dfe6ea"], b: ["#fdfdfb", "#e6ebee"], v: "#8a939c", va: 0.45, m: [[0, "o", 18, -22, 3.4, "#23242e"], [0, "o", 26, -28, 3, "#23242e"], [0, "o", 24, -9, 3, "#23242e"], [1, "eye", 24, 11, 5, ["#23242e", "#e8371e", "#fff"]], [1, "eye", 16, 22, 5, ["#23242e", "#e8371e", "#fff"]]] },
  morpho: { f: "gross", a: ["#7ff0ff", "#1f66ff"], b: ["#6fe4ff", "#1b58f0"], edge: "#0d1230", ew: 5.5, v: "#0d2a8a", va: 0.35, rim: "#dff4ff", shine: true },
  eine: { f: "eine", a: ["#fff2a8", "#ff4fa0"], b: ["#8ff6ff", "#7a4bff"], edge: "#1c1038", ew: 3.4, v: "#ffffff", va: 0.6, vw: 1, rim: "#fff6c8", shine: true, m: [[0, "eye", 31, -30, 7.5, ["#fff6c8", "#19c9c0", "#1c1038"]], [1, "eye", 23, 14, 7.5, ["#fff6c8", "#ff8a1e", "#1c1038"]]], body: "#ffcf4a" },
  // Rangabzeichen: Metalle
  r_eisen: { f: "nacht", a: ["#a3a8b2", "#5c616e"], b: ["#8d929d", "#4b4f5b"], edge: "#33363f", ew: 2.6, v: "#33363f", va: 0.6, body: "#3f434e", metal: true },
  r_bronze: { f: "rund", a: ["#f0b07a", "#a85a2a"], b: ["#e09a62", "#8f4820"], edge: "#5e2c12", ew: 3, v: "#5e2c12", va: 0.55, rim: "#ffd9ae", body: "#6d3516", metal: true },
  r_silber: { f: "zack", a: ["#ffffff", "#9fb0c4"], b: ["#eef4fa", "#8496ad"], edge: "#4d5d73", ew: 3, v: "#5d6d84", va: 0.6, rim: "#ffffff", body: "#56657b", metal: true },
  r_gold: { f: "schwanz", a: ["#fff3a6", "#eda311"], b: ["#ffe680", "#d98a08"], edge: "#7c4a05", ew: 3.6, v: "#8a5408", va: 0.7, rim: "#fffbe0", body: "#8a5408", metal: true, m: [[1, "o", 18, 25, 3.2, "#e8371e"], [0, "o", 24, -20, 3, "#e8371e"]] },
  r_platin: { f: "gross", a: ["#f2fffb", "#7fcfc4"], b: ["#dffaf4", "#5db3ab"], edge: "#1d5a5c", ew: 4, v: "#2f7f7c", va: 0.7, rim: "#ffffff", body: "#1d5a5c", metal: true, m: [[0, "gem", 27, -26, 5, "#37e0c4"], [1, "gem", 22, 14, 5, "#37e0c4"]] },
  r_diamant: { f: "schwanz", a: ["#f4fdff", "#6fc3ff"], b: ["#dff5ff", "#4f8dff"], edge: "#1b3fa8", ew: 3, facets: true, rim: "#ffffff", body: "#1b3fa8", metal: true, m: [[0, "gem", 30, -28, 6, "#ffffff"], [1, "gem", 21, 13, 5.5, "#ffffff"]] },
  r_one: { f: "eine", a: ["#fff2a8", "#ff4fa0"], b: ["#8ff6ff", "#7a4bff"], edge: "#fff0b8", ew: 3, facets: true, v: "#ffffff", va: 0.5, vw: 0.8, rim: "#ffffff", body: "#ffcf4a", metal: true, shine: true, m: [[0, "eye", 31, -30, 8, ["#fff6c8", "#19c9c0", "#1c1038"]], [1, "eye", 23, 14, 8, ["#fff6c8", "#ff8a1e", "#1c1038"]]] },
};

let uidN = 0;
function wing(i, s, id) {
  const [path, col] = [FORMS[s.f][i], i ? s.b : s.a], clip = `url(#${id}c${i})`;
  let o = `<clipPath id="${id}c${i}"><path d="${path}"/></clipPath><radialGradient id="${id}g${i}" gradientUnits="userSpaceOnUse" cx="4" cy="${i ? 2 : -4}" r="${i ? 40 : 52}"><stop offset=".1" stop-color="${col[0]}"/><stop offset=".85" stop-color="${col[1]}"/></radialGradient>`;
  o += `<g clip-path="${clip}"><path d="${path}" fill="url(#${id}g${i})"/>`;
  if (s.facets) { const P = i ? [[34, 4], [36, 14], [32, 24], [25, 34], [27, 48], [12, 34], [4, 16]] : [[20, -48], [34, -47], [48, -42], [46, -28], [40, -16], [35, -4], [20, 1]], r = [3, i ? 0 : -4], m = P.map(([x, y]) => [r[0] + (x - r[0]) * 0.55, r[1] + (y - r[1]) * 0.55]); for (let j = 0; j + 1 < P.length; j++) { const [a, b, c, d] = [m[j], m[j + 1], P[j], P[j + 1]]; o += `<path d="M${r} L${a} L${b}Z" fill="#fff" opacity="${[0.5, 0.05, 0.35, 0.15, 0.45, 0.1][j % 6]}"/><path d="M${a} L${c} L${b}Z" fill="#fff" opacity="${[0.1, 0.45, 0.2, 0.5, 0.05, 0.3][j % 6]}"/><path d="M${b} L${c} L${d}Z" fill="#04103f" opacity="${[0.12, 0.02, 0.16, 0.05, 0.1, 0.02][j % 6]}"/>`; } }
  if (s.v) o += VEINS[i].map((d) => `<path d="${d}" stroke="${s.v}" stroke-width="${s.vw || 0.9}" opacity="${s.va ?? 1}" fill="none"/>`).join("");
  for (const [w, k, x, y, r, c] of s.m || []) {
    if (w !== i) continue;
    if (k === "o") o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    else if (k === "eye") o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c[0]}"/><circle cx="${x}" cy="${y}" r="${r * 0.74}" fill="${c[1]}"/><circle cx="${x}" cy="${y}" r="${r * 0.42}" fill="${c[2]}"/><circle cx="${x - r * 0.25}" cy="${y - r * 0.28}" r="${r * 0.16}" fill="#fff"/>`;
    else if (k === "tip") o += `<path d="M22,-46 L52,-46 L46,-16 C42,-26 34,-34 22,-38Z" fill="${c}"/>`;
    else if (k === "bar") o += `<ellipse cx="${x}" cy="${y}" rx="${r * 0.55}" ry="${r * 1.6}" transform="rotate(${i ? 80 : -38} ${x} ${y})" fill="${c}"/>`;
    else if (k === "band") o += `<path d="M31,6 C29,16 24,24 14,28" stroke="${c}" stroke-width="3.4" fill="none" stroke-dasharray="4.2 1.6"/>`;
    else if (k === "foot") o += `<path d="M34,14 C32,24 24,31 13,30" stroke="${c}" stroke-width="5" fill="none"/>`;
    else if (k === "wave") o += `<path d="M30,-34 C28,-24 24,-20 24,-14 C24,-9 20,-5 19,0" stroke="${c}" stroke-width="1.8" fill="none"/><path d="M36,-34 C34,-24 30,-20 29,-13 C28,-8 25,-5 24,0" stroke="${c}" stroke-width="1.1" fill="none"/>`;
    else if (k === "tri") o += `<path d="M${x},${y - r} L${x + r},${y + r * 0.6} L${x - r * 0.8},${y + r * 0.8}Z" fill="${c[0]}" stroke="${c[1]}" stroke-width="1.4"/>`;
    else if (k === "gem") o += `<path d="M${x},${y - r * 1.25} L${x + r},${y} L${x},${y + r * 1.25} L${x - r},${y}Z" fill="${c}" stroke="#fff" stroke-width=".9"/><path d="M${x},${y - r * 1.25} L${x + r},${y} L${x},${y}Z" fill="#fff" opacity=".55"/><path d="M${x},${y + r * 1.25} L${x - r},${y} L${x},${y}Z" fill="#04203f" opacity=".22"/>`;
  }
  if (s.edge) o += `<path d="${path}" fill="none" stroke="${s.edge}" stroke-width="${s.ew * 2}"/>`;
  if (s.rim) o += RIM[i].map(([x, y]) => `<circle cx="${x * 1.03}" cy="${y * 1.03}" r="1.35" fill="${s.rim}"/>`).join("");
  if (s.rim2) o += RIM[i].map(([x, y]) => `<circle cx="${x * 0.9}" cy="${y * 0.9}" r="1.9" fill="${s.rim2}"/>`).join("");
  if (s.metal) o += `<path d="${i ? "M0,2 C14,-2 28,4 33,12 L30,16 C22,8 12,6 2,8Z" : "M2,-8 C12,-30 26,-43 44,-40 L42,-34 C28,-36 16,-24 6,-4Z"}" fill="#fff" opacity=".38"/>`;
  if (s.shine) o += `<path class="shine" d="M-10,-60 L4,-60 L34,60 L20,60Z" fill="#fff" opacity=".3"/>`;
  return o + "</g>";
}
function body(s) {
  const c = s.body || "#2b2430";
  return `<path d="M-.8,-13 C-5,-22 -9,-26 -12,-27 M.8,-13 C5,-22 9,-26 12,-27" stroke="${c}" stroke-width="1.1" fill="none" stroke-linecap="round"/><circle cx="-12" cy="-27" r="1.5" fill="${c}"/><circle cx="12" cy="-27" r="1.5" fill="${c}"/><ellipse cx="0" cy="-11" rx="2.6" ry="2.8" fill="${c}"/><ellipse cx="0" cy="-4" rx="3.3" ry="6" fill="${c}"/><path d="M-2.6,1 C-3,10 -1.6,19 0,22 C1.6,19 3,10 2.6,1Z" fill="${c}"/>` + (s.skull ? `<ellipse cx="0" cy="-5" rx="2.7" ry="3" fill="#fff3d0"/><circle cx="-1" cy="-5.2" r=".8" fill="#2a2226"/><circle cx="1" cy="-5.2" r=".8" fill="#2a2226"/>` : "") + `<ellipse cx="-.9" cy="-5" rx=".8" ry="3.4" fill="#fff" opacity=".3"/>`;
}
/** Kompletter Falter als SVG-Text. flap: Flügelschlag per CSS. */
export function falterSvg(id, { cls = "", flap = false } = {}) {
  const s = SPECIES[id] || SPECIES.zitrone, u = `f${++uidN}`;
  const w = `<g class="wing${flap ? " flap" : ""}">${wing(1, s, u)}${wing(0, s, u)}</g>`;
  return `<svg class="falter ${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="-54 -52 108 104" aria-hidden="true">${w}<g transform="scale(-1 1)">${w.replaceAll(u, u + "l")}</g>${body(s)}</svg>`;
}
/** Als Bild für WebGL-Texturen. */
export function falterImage(id, size = 256) {
  return new Promise((ok, no) => {
    const img = new Image(), svg = falterSvg(id).replace("<svg ", `<svg width="${size}" height="${Math.round(size * 104 / 108)}" `);
    img.onload = () => ok(img); img.onerror = no; img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
