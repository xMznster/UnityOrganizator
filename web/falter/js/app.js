// Falter – Start, Zustand, Navigation. Ansichten liegen in js/views, die Insel in js/world.
import { app } from "./ctx.js";
import { patch, setThumbs, refreshSheets, on, act, toast, $, closeAll, icon, calm } from "./ui.js";
import { createState, normalize, today as dayNow, monthKey, monday, yearKey } from "./model.js";
import { evaluate, dueClosings, FALTER } from "./score.js";
import { harvestOf, farmCtx, ITEMS, DIMS } from "./catalog.js";
import * as store from "./store.js";
import * as notify from "./notify.js";
import { sfx, setSound } from "./sfx.js";
import { applyTheme } from "./themes.js";
import { applyLogo } from "./logos.js";
import * as today from "./views/today.js";
import * as garden from "./views/garden.js";
import * as farm from "./views/farm.js";
import { settle, market, badges, titel } from "./farm.js";
import * as rank from "./views/rank.js";
import * as journal from "./views/journal.js";
import * as me from "./views/me.js";
import * as intro from "./views/intro.js";
import * as ceremony from "./views/ceremony.js";
import "./views/settings.js";

const VIEWS = { heute: today, garten: garden, rang: rank, buch: journal, ich: me, intro };
const NAV = [["heute", "check", "Heute"], ["garten", "tree", "Garten"], ["rang", "ranking", "Rang"], ["buch", "book-open", "Buch"], ["ich", "user", "Ich"]];
const view = $("#view"), nav = $("#nav"), scrolls = {}; let spacer = 0;

/* ---------- Zustand ---------- */
function reckon() { app.today = dayNow(app.s.settings.dayStart); app.ev = evaluate(app.s, app.today); app.sum = summary(); }
/** Kleine Zusammenfassung für den Service Worker. Enthält bewusst keine Namen von Gewohnheiten. */
function summary() {
  const { s, ev } = app, d = ev.day, m = ev.months[monthKey(app.today)], b = ev.weeks[monday(app.today)].boss;
  return { d: app.today, name: s.profile.name, total: d.total, goal: d.goal, met: d.met, slips: d.negN, streak: ev.streak, harvest: harvestOf(s), harvested: d.harvested, boss: b.dead ? null : b.name, next: m.rank.next?.name || null, missing: m.rank.missing, dayStart: s.settings.dayStart, logo: s.settings.logo };
}
/** Betriebe auf den neuen Stand bringen: Antrieb, Tagesmarkt, Abzeichen. */
function works(t0) {
  const { s, ev } = app, f = s.farm; f.ctx = farmCtx(s, ev); if (f.gift) market(f, app.today); if (!s.seen.intro) return; const a = badges(f), t = titel(f);
  if (t0 != null && t.i > t0) { sfx("up"); app.world?.party(); toast(`Dein Betrieb ist jetzt: ${t.name}`, { ic: "crown", tone: "good", ms: 4500 }); } else if (a.length) toast(`Abzeichen: ${a.map((x) => x.name).join(", ")}. Ertrag +${a.length * 3} %.`, { ic: "medal", tone: "good" });
}
app.commit = (fn) => { const before = app.ev, t0 = titel(app.s.farm).i; settle(app.s.farm); const r = fn(app.s); reckon(); works(t0); moments(before); store.save(app.s, app.sum); app.syncWorld(); app.render(); return r; };
/** Ändert den Zustand, ohne neu zu zeichnen (beim Tippen in Textfeldern). */
app.quiet = (fn) => { fn(app.s); reckon(); store.save(app.s, app.sum); };
app.replace = (s) => { app.s = s; app.sel = ""; settle(s.farm); reckon(); works(); app.sel = app.today; s.seen.level = app.ev.level.n; s.seen.falter = Object.keys(app.ev.falter); applyTheme(s.settings.theme); applyLogo(s.settings.logo); store.save(s, app.sum); app.syncWorld(); app.go(s.seen.intro ? "heute" : "intro"); };

function moments(before) {
  const { s, ev } = app; if (!s.seen.intro) return; const k = monthKey(app.today);
  if (before?.today === ev.today && !before.day.met && ev.day.met) { sfx("goal"); app.world?.party(); toast(`Tagesziel geschafft. ${ev.streak > 1 ? `${ev.streak} Tage am Stück.` : "Hol dir deine Ernte."}`, { ic: "trophy", tone: "good" }); }
  if (ev.level.n > s.seen.level) { const u = [...ITEMS, ...DIMS].filter((i) => i.need > s.seen.level && i.need <= ev.level.n && !i.tier).map((i) => i.name); s.seen.level = ev.level.n; ceremony.enqueue({ kind: "level", n: ev.level.n, unlock: u.length > 4 ? `${u.slice(0, 4).join(", ")} und mehr` : u.join(", ") }); }
  for (const f of FALTER) if (ev.falter[f.id] && !s.seen.falter.includes(f.id)) { s.seen.falter.push(f.id); ceremony.enqueue({ kind: "falter", id: f.id }); }
  const a = before?.months[k]?.rank, b = ev.months[k].rank; if (a && b.i > a.i && before.today === ev.today) { if (b.ti > a.ti) ceremony.enqueue({ kind: "up", rank: b }); else toast(`Aufstieg: ${b.name}`, { ic: "arrow-fat-up", tone: "good" }); }
  closings();
}
const asked = new Set();
function closings() { for (const c of dueClosings(app.s, app.ev)) if (!asked.has(c.claim)) { asked.add(c.claim); ceremony.enqueue(c); } }

/* ---------- Insel ---------- */
app.syncWorld = () => {
  if (!app.world) return; const { s, ev } = app, b = ev.weeks[monday(app.today)].boss;
  app.world.set({ garden: s.garden, env: app.preview || s.garden.env, look: s.profile.look, weeds: ev.weeds, falter: Object.keys(ev.falter), boss: b.dead || !s.seen.intro ? null : { id: b.id, hp: b.hp / b.max }, tree: ev.years[yearKey(app.today)].rank.i, form: ev.weeks[monday(app.today)].force / 7 });
};
const MODE = { heute: "today", garten: "garden", ich: "me", rang: "off", buch: "off", intro: "today" };
function layout() {
  const st = $(".stage", view); spacer = st ? st.offsetHeight : 0; if (!app.world) return; const H = document.body.clientHeight, box = $("#sheets .half .sheet"), nb = document.body.classList.contains("nonav") ? 0 : nav.offsetHeight, dock = $(".dock", view);
  if (innerWidth > H && H <= 500) app.world.setFrame(app.view === "garten" || !spacer ? 1 : (spacer + 26) / H, Math.max(nav.offsetWidth * (nb ? 1 : 0), box ? box.offsetWidth : 0, dock ? dock.offsetWidth + nav.offsetWidth : 0));
  else app.world.setFrame(app.view === "garten" ? (box ? Math.max(0.3, (H - box.offsetHeight) / H) : (H - nb - (dock ? dock.offsetHeight * 0.75 : 0)) / H) : box ? Math.max(0.3, (H - box.offsetHeight + 10) / H) : spacer ? (spacer + 26) / H : 1);
  gate();
}
/** Insel nur rechnen, solange man sie sieht. */
function gate() { if (!app.world) return; const hid = spacer && view.scrollTop > spacer - 24 && !$("#sheets .half"); const m = hid ? "off" : app.view === "intro" && app.world.mode === "me" ? "me" : MODE[app.view]; app.world.setMode(m); $("#world").style.visibility = m === "off" ? "hidden" : ""; }

/* ---------- Zeichnen ---------- */
app.render = () => {
  const v = app.view; patch(view, VIEWS[v].render()); view.className = `v-${v}`; document.body.dataset.view = v; const d = app.ev.day;
  patch(nav, NAV.map(([id, ic, name]) => `<button data-a="go|${id}" class="${v === id ? "on" : ""}" ${v === id ? `aria-current="page"` : ""}>${icon(ic)}<span>${name}</span>${id === "ich" && app.ev.talents ? `<i class="dot"></i>` : (id === "heute" && v !== "heute" && d.met && !d.harvested) || (id === "garten" && v !== "garten" && (farm.badge() || !app.s.farm.gift)) ? `<i class="dot"></i>` : ""}</button>`).join("")); nav.hidden = v === "intro";
  refreshSheets(); layout(); const n = $("#note"); if (n && document.activeElement !== n) { n.style.height = "auto"; n.style.height = `${Math.min(420, n.scrollHeight + 2)}px`; }
};
app.go = (v, sub) => {
  if (sub && v === "rang") rank.setTab(sub); if (v !== app.view) { scrolls[app.view] = view.scrollTop; if (app.view === "garten") garden.leave(); if (v === "buch") journal.reset(); app.view = v; view.replaceChildren(); app.render(); view.scrollTop = v === "heute" || v === "ich" ? 0 : scrolls[v] || 0; view.classList.add("enter"); if (v === "garten") farm.hello(); setTimeout(() => view.classList.remove("enter"), 400); gate(); if (v !== "intro") try { history.replaceState(null, "", v === "heute" ? "./" : `./#${v}`); } catch {} } else { app.render(); if (!sub) view.scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" }); }
};
on({ go: (v) => { closeAll(); sfx("tick"); app.go(v); }, stage: (_, el, e) => app.world?.tap(e.clientX, e.clientY) });
view.addEventListener("scroll", gate, { passive: true }); addEventListener("resize", layout);
new MutationObserver(layout).observe($("#sheets"), { childList: true }); $("#sheets").addEventListener("transitionend", layout);
// Seitlich über die Bühne wischen dreht die Insel
{ let x0 = null; view.addEventListener("pointerdown", (e) => { x0 = e.target.closest(".stage") ? e.clientX : null; }); view.addEventListener("pointermove", (e) => { if (x0 == null || !app.world) return; app.world.drag = (app.world.drag || 0) - (e.clientX - x0) * 0.011; x0 = e.clientX; }); for (const n of ["pointerup", "pointercancel"]) view.addEventListener(n, () => (x0 = null)); }

/* ---------- Sprechblase des Gärtners ---------- */
let sayT = 0;
function say(text) { const b = $("#say"); b.textContent = text; b.hidden = false; clearTimeout(sayT); const place = () => { const p = app.world?.gardenerXY(); if (!p || b.hidden) return; const w = b.offsetWidth; b.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, p.x - w / 2))}px`; b.style.top = `${Math.max(90, p.y - b.offsetHeight - 14)}px`; b.style.setProperty("--tip", `${Math.max(16, Math.min(w - 16, p.x - parseFloat(b.style.left)))}px`); requestAnimationFrame(place); }; place(); sayT = setTimeout(() => (b.hidden = true), 4200); }
view.addEventListener("scroll", () => { $("#say").hidden = true; }, { passive: true });

/* ---------- Start ---------- */
async function startWorld() {
  try {
    const { World } = await import("./world/world.js"); const w = (app.world = new World($("#world"), { quality: app.s.settings.quality })); setThumbs((t, l, c) => w.thumb(t, l, c));
    w.on("gardener", () => { sfx("tick"); if (app.view !== "garten" || !garden.state.edit) say(today.coachLine()); }).on("boss", () => { sfx("hit"); const b = app.ev.weeks[monday(app.today)].boss; toast(`${b.name}: „${b.line}“ Noch ${b.hp} Leben.`, { ic: "bug" }); }).on("lost", () => toast("Die 3D-Ansicht macht kurz Pause.", { ic: "info" })).on("restored", () => location.reload());
    garden.onWorld(w); w.on("reap", (t) => act("freap", t)); app.syncWorld(); gate(); layout();
  } catch (e) { console.error(e); document.body.classList.add("no3d"); if (app.s.seen.intro) toast("3D läuft auf diesem Gerät nicht. Alles andere geht trotzdem.", { ic: "warning", ms: 6000 }); }
}
function tickDay() { if (dayNow(app.s.settings.dayStart) !== app.today) { const was = app.sel === app.today; settle(app.s.farm); reckon(); works(); store.save(app.s, app.sum); if (was) app.sel = app.today; moments(null); app.syncWorld(); app.render(); } }
async function boot() {
  store.setErrorHandler(() => toast("Speichern hat nicht geklappt. Ist der Speicher voll? Sichere deine Daten in den Einstellungen.", { ic: "warning", ms: 8000 }));
  let s = null; try { const raw = await store.load(); if (raw) s = normalize(raw); } catch (e) { console.error(e); const l = await store.backups().catch(() => []); for (const b of l) try { s = normalize(b.s); break; } catch {} }
  app.s = s || createState(); app.today = dayNow(app.s.settings.dayStart); app.sel = app.today; setSound(app.s.settings.sound); applyTheme(app.s.settings.theme); const away = farm.catchUp(); reckon(); works();
  const hash = location.hash.slice(1); app.view = app.s.seen.intro ? (VIEWS[hash] && hash !== "intro" ? hash : "heute") : "intro"; app.render(); document.body.classList.add("ready"); await startWorld(); if (app.s.seen.intro) { closings(); store.save(app.s, app.sum); if (app.view === "garten") farm.hello(); farm.welcome(away); }
  $("#splash").classList.add("out"); setTimeout(() => $("#splash").remove(), 600); navigator.storage?.persist?.().catch(() => {}); notify.badge(0);
  if (store.volatile() || window.FALTER_PREVIEW) toast(window.FALTER_PREVIEW ? "Vorschau: Hier wird nichts dauerhaft gespeichert." : "Privates Fenster: Hier wird nichts dauerhaft gespeichert.", { ic: "warning", ms: 7000 });
  setInterval(tickDay, 30000); setInterval(farm.tick, 250); document.addEventListener("visibilitychange", async () => { if (document.hidden) { store.flush(); const d = app.ev.day; notify.badge(d.met || !app.s.seen.intro ? 0 : 1); } else { notify.badge(0); const s2 = await store.newer().catch(() => null); if (s2) { app.s = normalize(s2); } const away = farm.catchUp(); if (s2) { reckon(); app.syncWorld(); app.render(); } tickDay(); app.quiet(() => {}); farm.welcome(away); } }); addEventListener("pagehide", () => store.flush());
}
if ("serviceWorker" in navigator && location.protocol !== "file:" && !window.FALTER_PREVIEW) addEventListener("load", async () => {
  try {
    const had = !!navigator.serviceWorker.controller, r = await navigator.serviceWorker.register("sw.js"), offer = (w) => toast("Neue Version verfügbar", { ic: "arrow-clockwise", btn: "Laden", ms: 20000, on: () => w.postMessage("skip") });
    if (r.waiting && had) offer(r.waiting); r.addEventListener("updatefound", () => { const w = r.installing; w?.addEventListener("statechange", () => { if (w.state === "installed" && had) offer(w); }); }); document.addEventListener("visibilitychange", () => { if (!document.hidden) r.update().catch(() => {}); });
    let once = false; navigator.serviceWorker.addEventListener("controllerchange", async () => { if (!had || once) return; once = true; await store.flush(); location.reload(); }); navigator.serviceWorker.addEventListener("message", (e) => { if (e.data?.go) app.go("heute"); });
  } catch (e) { console.warn(e); }
});
window.falter = app; boot();
