// Falter – kleine UI-Werkzeuge: DOM-Abgleich, Ereignisse, Sheets, Hinweise. Kein Framework.
import { icon } from "./icons.js";

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const $ = (q, el = document) => el.querySelector(q);
export const cls = (...a) => a.filter(Boolean).join(" ");
export const plural = (n, one, many) => `${n.toLocaleString("de-DE")} ${n === 1 ? one : many}`;
export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- DOM-Abgleich: neuen HTML-Text einspielen, ohne Fokus, Scrollstand und Übergänge zu verlieren ---------- */
export function patch(el, html) {
  const t = document.createElement("template"); t.innerHTML = html; sync(el, t.content); after(el);
}
function sync(a, b) {
  const keyed = new Map(); for (const c of a.children || []) if (c.dataset?.k) keyed.set(c.dataset.k, c);
  let at = a.firstChild;
  for (const n of [...b.childNodes]) {
    const k = n.nodeType === 1 ? n.dataset?.k : null; let m = null;
    if (k) { m = keyed.get(k); if (m && m.nodeName !== n.nodeName) m = null; if (m) { if (m === at) at = at.nextSibling; else a.insertBefore(m, at); keyed.delete(k); } }
    else if (at && at.nodeType === n.nodeType && at.nodeName === n.nodeName && !at.dataset?.k) { m = at; at = at.nextSibling; }
    if (!m) { a.insertBefore(n, at); continue; }
    if (n.nodeType !== 1) { if (m.data !== n.data) m.data = n.data; } else morph(m, n);
  }
  while (at) { const x = at.nextSibling; at.remove(); at = x; }
}
function morph(m, n) {
  if (m.isEqualNode(n)) return;
  for (const { name, value } of [...n.attributes]) if (m.getAttribute(name) !== value) m.setAttribute(name, value);
  for (const { name } of [...m.attributes]) if (!n.hasAttribute(name) && name !== "data-in") m.removeAttribute(name);
  if (n.dataset?.thumb != null) return;
  if (m.nodeName === "TEXTAREA") { if (document.activeElement !== m && m.value !== n.value) m.value = n.value; return; }
  if (m.nodeName === "INPUT") { if (document.activeElement !== m || m.type === "range" || m.type === "checkbox") { if (m.value !== n.getAttribute("value") && n.hasAttribute("value")) m.value = n.getAttribute("value"); if (m.type === "checkbox") m.checked = n.hasAttribute("checked"); } return; }
  sync(m, n);
}
let thumbs = null; export const setThumbs = (f) => (thumbs = f);
function after(root) {
  for (const e of root.querySelectorAll("[data-num]")) { const v = +e.dataset.num, o = e._n; e._n = v; if (o != null && o !== v) count(e, o, v); }
  if (thumbs) for (const e of root.querySelectorAll("[data-thumb]")) if (e._t !== e.dataset.thumb) {
    const key = (e._t = e.dataset.thumb), [type, lvl, color] = key.split("|");
    thumbs(type, +lvl, color).then((c) => { if (e._t !== key || !c) return; const d = document.createElement("canvas"); d.width = c.width; d.height = c.height; d.getContext("2d").drawImage(c, 0, 0); e.replaceChildren(d); });
  }
}
export function count(e, from, to, ms = 650) {
  if (calm()) { e.textContent = to.toLocaleString("de-DE"); return; }
  const id = (e._c = Math.random()), t0 = performance.now();
  const f = (t) => { if (e._c !== id) return; const k = Math.min(1, (t - t0) / ms), q = 1 - Math.pow(1 - k, 3); e.textContent = Math.round(from + (to - from) * q).toLocaleString("de-DE"); if (k < 1) requestAnimationFrame(f); }; f(t0);
}

/* ---------- Ereignisse: data-a="name|wert" für Tippen, data-i="name|wert" für Eingaben ---------- */
const acts = {};
export const on = (map) => Object.assign(acts, map);
export const act = (name, ...a) => acts[name]?.(...a);
const run = (attr, e) => { const el = e.target.closest?.(`[${attr}]`); if (!el || el.disabled || el.getAttribute("aria-disabled") === "true") return; const [n, ...r] = el.getAttribute(attr).split("|"); acts[n]?.(r.join("|"), el, e); };
document.addEventListener("click", (e) => run("data-a", e));
document.addEventListener("input", (e) => run("data-i", e));
document.addEventListener("change", (e) => run("data-c", e));
document.addEventListener("submit", (e) => { e.preventDefault(); run("data-s", e); });
for (const n of ["gesturestart", "gesturechange", "dblclick"]) document.addEventListener(n, (e) => e.preventDefault(), { passive: false });

/* ---------- Sheets (Stapel) ---------- */
const stack = [];
export const topSheet = () => stack.at(-1);
/** render(): HTML. opts: title, cls, onClose, tall, bare (ohne Abdunklung) */
export function sheet(id, render, opts = {}) {
  const old = stack.find((s) => s.id === id); if (old) { old.render = render; Object.assign(old.opts, opts); refresh(old); return old; }
  const el = document.createElement("div"); el.className = cls("sheet-wrap", opts.bare && "bare", opts.cls);
  el.innerHTML = `<div class="shade"></div><section class="sheet${opts.tall ? " tall" : ""}" role="dialog" aria-modal="true"><div class="grab"><i></i></div><header></header><div class="sheet-body"></div></section>`;
  document.getElementById("sheets").append(el);
  const s = { id, render, opts, el, from: document.activeElement }; stack.push(s); refresh(s);
  $(".shade", el).addEventListener("click", () => close(id)); drag(s);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("open"))); return s;
}
function refresh(s) {
  const t = typeof s.opts.title === "function" ? s.opts.title() : s.opts.title;
  patch($("header", s.el), `${t != null ? `<h2>${t}</h2>` : ""}${s.opts.extra ? s.opts.extra() : ""}<button class="round" data-a="close|${s.id}" aria-label="Schließen">${icon("x")}</button>`);
  $("section", s.el).setAttribute("aria-label", (t || s.opts.label || "").replace(/<[^>]*>/g, "")); patch($(".sheet-body", s.el), s.render());
}
export const refreshSheets = () => { for (const s of stack) refresh(s); };
export function close(id = stack.at(-1)?.id, quiet) {
  const i = stack.findIndex((s) => s.id === id); if (i < 0) return; const [s] = stack.splice(i, 1); s.el.classList.remove("open"); s.el.classList.add("gone"); setTimeout(() => s.el.remove(), 340); if (!quiet) s.opts.onClose?.(); s.from?.focus?.({ preventScroll: true });
}
export const closeAll = () => { while (stack.length) close(); };
export const isOpen = (id) => stack.some((s) => s.id === id);
on({ close: (id) => close(id) });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && stack.length) close(); });
function drag(s) {
  const box = $("section", s.el), body = $(".sheet-body", s.el); let y0 = null, d = 0, t0 = 0;
  const start = (e) => { if (e.target.closest("button,input,textarea,a")) return; y0 = e.clientY; t0 = performance.now(); d = 0; box.style.transition = "none"; };
  for (const h of [$(".grab", s.el), $("header", s.el)]) h.addEventListener("pointerdown", start);
  addEventListener("pointermove", (e) => { if (y0 == null) return; d = Math.max(0, e.clientY - y0); box.style.transform = `translateY(${d}px)`; });
  const end = () => { if (y0 == null) return; y0 = null; box.style.transition = ""; box.style.transform = ""; if (d > 110 || (d > 30 && d / (performance.now() - t0) > 0.6)) close(s.id); };
  addEventListener("pointerup", end); addEventListener("pointercancel", end); body.addEventListener("scroll", () => box.classList.toggle("scrolled", body.scrollTop > 4), { passive: true });
}

/* ---------- Hinweise und Rückfragen ---------- */
let toastT = 0;
export function toast(text, { ic = "info", btn, on: f, ms = 3200, tone = "" } = {}) {
  const box = document.getElementById("toasts"); box.innerHTML = `<div class="toast ${tone}">${icon(ic)}<span class="tt">${esc(text)}</span>${btn ? `<button>${esc(btn)}</button>` : ""}</div>`; const el = box.firstElementChild;
  if (btn) $("button", el).onclick = () => { el.remove(); f?.(); }; clearTimeout(toastT); toastT = setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 260); }, ms);
}
export function ask({ title, text, yes = "Ja", no = "Abbrechen", danger }) {
  return new Promise((ok) => {
    let done = false; const end = (v) => { if (done) return; done = true; ok(v); close("ask", true); };
    on({ askYes: () => end(true), askNo: () => end(false) });
    sheet("ask", () => `<p class="lead">${text}</p><div class="row2"><button class="btn ghost" data-a="askNo">${esc(no)}</button><button class="btn ${danger ? "danger" : ""}" data-a="askYes">${esc(yes)}</button></div>`, { title: esc(title), onClose: () => end(false), cls: "small" });
  });
}
/** Datei weitergeben: am iPhone über das Teilen-Menü, sonst als Download. */
export async function giveFile(file) {
  if (navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); return "geteilt"; } catch (e) { if (e.name === "AbortError") return "abgebrochen"; } }
  const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 20000); return "geladen";
}
export { icon };
