// Falter – App-Logos zur Auswahl. Gezeichnet als SVG, die PNGs in icons/logos entstehen daraus (tools/falter-logos.cjs).
import { PATHS } from "./icons.js";
const rays = (c, n = 12) => Array.from({ length: n }, (_, i) => `<path d="M90 90L${90 + 150 * Math.cos((i * 2 * Math.PI) / n)} ${90 + 150 * Math.sin((i * 2 * Math.PI) / n)}L${90 + 150 * Math.cos(((i + 0.5) * 2 * Math.PI) / n)} ${90 + 150 * Math.sin(((i + 0.5) * 2 * Math.PI) / n)}Z" fill="${c}"/>`).join("");
const disc = (c, r = 64, y = 90) => `<circle cx="90" cy="${y}" r="${r}" fill="${c}"/>`;
const ring = (c, r = 66, w = 7) => `<circle cx="90" cy="90" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const stripes = (c) => [-60, 0, 60, 120, 180].map((x) => `<path d="M${x} 180L${x + 90} 0h30L${x + 30} 180Z" fill="${c}"/>`).join("");
const glyph = (ic, c, s = 0.4, y = 90, turn = 0) => `<path transform="translate(90 ${y}) rotate(${turn}) scale(${s}) translate(-128 -128)" d="${PATHS[ic]}" fill="${c}"/>`;
const FALTER = `<g transform="translate(18 18) scale(1.2)"><g fill="#ffb800"><path d="M57 66C45 60 24 66 25 84c1 14 17 18 25 7 5-7 8-16 7-25z"/><path d="M63 66c12-6 33 0 32 18-1 14-17 18-25 7-5-7-8-16-7-25z"/></g><g fill="#e8371e"><path d="M58 64C54 40 34 19 17 23 3 27 9 58 30 66c10 4 20 3 28-2z"/><path d="M62 64c4-24 24-45 41-41 14 4 8 35-13 43-10 4-20 3-28-2z"/></g><g fill="#ffdfe6"><circle cx="29" cy="40" r="6.5"/><circle cx="91" cy="40" r="6.5"/></g><g fill="none" stroke="#153b2c" stroke-width="3.6" stroke-linecap="round"><path d="M59 48C57 36 50 28 43 29c-5 1-4 7 0 6"/><path d="M61 48c2-12 9-20 16-19 5 1 4 7 0 6"/></g><path fill="#153b2c" d="M60 44c6 10 7 24 5 36-1 9-3 15-5 19-2-4-4-10-5-19-2-12-1-26 5-36z"/></g>`;

export const LOGOS = [
  { id: "falter", name: "Falter", bg: "#f9c9d4", art: FALTER },
  { id: "faust", name: "Faust", bg: "#e8371e", art: rays("#c92812") + glyph("hand-fist", "#fff1d6", 0.5) },
  { id: "hantel", name: "Eisen", bg: "#14160f", art: stripes("#1f2217") + glyph("barbell", "#ff7a26", 0.56, 90, -35) },
  { id: "gipfel", name: "Gipfel", bg: "#1b3f8f", art: disc("#ffcf4a", 34, 58) + glyph("mountains", "#fff", 0.58, 104) },
  { id: "flamme", name: "Flamme", bg: "#2a0d12", art: disc("#e8371e", 62) + glyph("fire", "#ffcf4a", 0.42) },
  { id: "blitz", name: "Blitz", bg: "#d6f23c", art: disc("#0d0d0d", 64) + glyph("lightning", "#d6f23c", 0.42) },
  { id: "schwert", name: "Schwert", bg: "#4b513c", art: ring("#f4f1de") + glyph("sword", "#f4f1de", 0.38) },
  { id: "schild", name: "Schild", bg: "#f0a63a", art: glyph("shield", "#3a130f", 0.6) + glyph("check", "#f0a63a", 0.26, 86) },
  { id: "krone", name: "Krone", bg: "#2b0f52", art: rays("#37176a") + glyph("crown", "#ffd76a", 0.52) },
  { id: "ziel", name: "Ziel", bg: "#fff4e4", art: disc("#e8371e", 66) + disc("#fff4e4", 46) + disc("#e8371e", 26) + disc("#fff4e4", 9) },
  { id: "schaedel", name: "Kein Mitleid", bg: "#0d0d0d", art: glyph("skull", "#f4f1de", 0.52) },
  { id: "haken", name: "Erledigt", bg: "#153b2c", art: ring("#ffb800", 60, 10) + glyph("check", "#ffdfe6", 0.38) },
];
export const logoOf = (id) => LOGOS.find((l) => l.id === id) || LOGOS[0];
export const logoSvg = (id) => { const l = logoOf(id); return `<svg class="logo" viewBox="0 0 180 180" aria-hidden="true"><rect width="180" height="180" fill="${l.bg}"/>${l.art}</svg>`; };
export const logoPng = (id) => `icons/logos/${logoOf(id).id}.png`;
/** Setzt Symbol der Seite und merkt es für den Startbildschirm der App. */
export function applyLogo(id) {
  const l = logoOf(id); for (const q of ['link[rel="apple-touch-icon"]', 'link[rel="icon"]']) document.querySelector(q)?.setAttribute("href", logoPng(l.id));
  try { localStorage.setItem("falter.logo", l.id); } catch {}
}
