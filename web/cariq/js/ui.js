// HTML-Vorlagen, die alles Eingesetzte maskieren, und ein sparsamer Abgleich, der vorhandene Elemente behält (Fotos flackern nicht).
import { ICONS } from "./icons.js";

class Safe { constructor(s) { this.s = s; } toString() { return this.s; } }
const esc = (x) => String(x).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const put = (x) => (x == null || x === false || x === true ? "" : x instanceof Safe ? x.s : Array.isArray(x) ? x.map(put).join("") : esc(x));
export const html = (parts, ...values) => new Safe(parts.reduce((s, part, i) => s + put(values[i - 1]) + part));
export const icon = (name, cls = "") => new Safe(`<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`);

export function patch(root, safe) {
  const t = document.createElement("template"); t.innerHTML = safe.s; children(root, t.content);
}
function children(a, b) {
  const old = [...a.childNodes], neu = [...b.childNodes];
  neu.forEach((n, i) => {
    const o = old[i];
    if (!o) a.append(n);
    else if (o.nodeType !== n.nodeType || o.nodeName !== n.nodeName || (o.nodeType === 1 && o.dataset.key !== n.dataset.key)) o.replaceWith(n);
    else if (o.nodeType !== 1) { if (o.data !== n.data) o.data = n.data; }
    else {
      for (const at of [...o.attributes]) if (!n.hasAttribute(at.name)) o.removeAttribute(at.name);
      for (const at of n.attributes) if (o.getAttribute(at.name) !== at.value) o.setAttribute(at.name, at.value);
      children(o, n);
    }
  });
  old.slice(neu.length).forEach((o) => o.remove());
}

/* ---------- Bausteine ---------- */
export const PHOTOS = "catalog/photos/", SOUNDS = "catalog/sounds/";
export const photo = (p, { alt = "", eager = false, cls = "" } = {}) => (p ? html`<img class="ph ${cls}" data-key="${p.file}" src="${PHOTOS}${p.file}" alt="${alt}" ${eager ? "" : html`loading="lazy"`} decoding="async" draggable="false">` : html`<span class="ph"></span>`);
export const track = (value, of) => html`<span class="track" aria-hidden="true"><i style="width:${of ? Math.min(100, (value / of) * 100) : 0}%"></i></span>`;
export const head = (title, detail, link) => html`<div class="head"><h2>${title}</h2>${detail != null && html`<span>${detail}</span>`}${link}</div>`;
export const out = (url, text) => html`<a href="${url}" target="_blank" rel="noopener">${text}</a>`;
export const credits = (n) => html`<span class="credits" aria-label="${n} Credits">${icon("credits", "fill")}<span class="num">${new Intl.NumberFormat("de-DE").format(n)}</span></span>`;
/** Level als Drehzahlmesser: Der Ausschlag ist der Weg zum nächsten Level. */
export function gauge(level, cls = "") {
  const lines = Array.from({ length: 25 }, (_, i) => {
    const part = i / 24, a = ((135 + 270 * part) * Math.PI) / 180, major = i % 6 === 0, r = 54 - (major ? 13 : 8), at = (d) => `${(54 + Math.cos(a) * d).toFixed(1)}`, y = (d) => `${(54 + Math.sin(a) * d).toFixed(1)}`;
    return html`<line x1="${at(r)}" y1="${y(r)}" x2="${at(53)}" y2="${y(53)}" class="${part <= level.fraction && level.into > 0 ? "on" : ""} ${major ? "big" : ""}"/>`;
  });
  return html`<div class="gauge ${cls}" role="img" aria-label="Level ${level.number}, ${level.into} von ${level.need} XP"><svg viewBox="0 0 108 108" aria-hidden="true">${lines}</svg><b>${level.number}</b><small>Level</small></div>`;
}
export const tile = (car, rarity) => html`<a class="tile" data-key="${car.id}" href="#/auto/${car.id}" aria-label="${car.fullName}, ${rarity}">${photo(car.hero)}<i class="dot r-${car.g.rarity}"></i><span class="cap"><small>${car.maker.name}</small><b>${car.shortName}</b></span></a>`;
export const logo = (m) => html`<span class="logo" aria-hidden="true">${m.logo ? html`<img src="${PHOTOS}${m.logo.file}" alt="" loading="lazy" decoding="async">` : html`<b>${m.name[0]}</b>`}</span>`;
export const soundButton = (file, playing, cls = "") => html`<button class="sound ${cls}" data-act="sound" data-arg="${file}" aria-label="${playing ? "Motorsound anhalten" : "Motorsound abspielen"}">${icon(playing ? "stop" : "play", "fill")}</button>`;
