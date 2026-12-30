// Start, Navigation, Aktionen und Speichern. Der Zustand liegt hier, die Regeln in core/, die Darstellung in views.js und game.js.
import { html, icon, patch, PHOTOS, SOUNDS } from "./ui.js";
import { loadCatalog } from "./core/catalog.js";
import { dayOf } from "./core/util.js";
import * as P from "./core/progress.js";
import * as S from "./core/store.js";
import * as V from "./views.js";
import { Game } from "./game.js";
import * as sound from "./sound.js";
import { effects, play } from "./effects.js";

const $ = (s) => document.querySelector(s), view = $("#view"), tabs = $("#tabs"), note = $("#note"), MEDIA = "cariqmedia-1";
const TABS = [["start", "Start", "start", V.start], ["lernen", "Lernen", "learn", V.learn], ["garage", "Garage", "garage", V.garage], ["werkstatt", "Werkstatt", "workshop", V.workshop], ["profil", "Profil", "me", V.me]];
const PAGES = { marke: V.maker, lektionen: V.lessons, lektion: V.lesson, auto: V.car, motoren: V.engines, bereich: V.area, erfolge: V.achievements, quellen: V.sources, daten: V.data };
const standalone = navigator.standalone === true || matchMedia("(display-mode: standalone)").matches;

const app = {
  cat: null, p: null, day: 0, query: "", rarity: "", slide: 0, reached: [], offline: null,
  installHint: !standalone && /iPhone|iPad|iPod/.test(navigator.userAgent) && !memo("hint"),
  today() { this.day = dayOf(new Date()); return this.day; },
  save() {
    try { S.save(localStorage, this.p); if (this.saveFailed) { this.saveFailed = false; say(); } }
    catch { this.saveFailed = true; say("Dein Fortschritt kann gerade nicht gespeichert werden. Der Speicher ist voll oder gesperrt."); }
  },
};
function memo(key, value) { try { if (value === undefined) return localStorage.getItem(`cariq.${key}`); localStorage.setItem(`cariq.${key}`, value); } catch { return null; } }

effects.on = memo("effects") !== "0";

/* ---------- Hinweise ---------- */
let timer;
function say(text, action) {
  clearTimeout(timer);
  patch(note, text ? html`<div>${icon(action ? "up" : "warn")}<span>${text}</span>${action ? html`<button class="btn small" data-act="${action[1]}">${action[0]}</button>` : html`<button class="round" data-act="hush" aria-label="Schließen">${icon("x")}</button>`}</div>` : html``);
  if (text && !action && !app.saveFailed) timer = setTimeout(() => say(), 6000);
}
function ask(title, text, yes, danger) {
  const box = $("#ask");
  patch(box, html`<form method="dialog"><h2 tabindex="-1" autofocus>${title}</h2><p>${text}</p><button class="btn ${danger ? "danger" : ""}" value="yes">${yes}</button><button class="plain" value="no">Abbrechen</button></form>`);
  box.returnValue = ""; box.showModal();
  return new Promise((ok) => box.addEventListener("close", () => ok(box.returnValue === "yes"), { once: true }));
}

/* ---------- Navigation ---------- */
// Der Verlauf merkt sich je Seite die Scrollposition, damit „Zurück“ dort landet, wo man war.
const trail = []; let game = null, tab = "start";
const parse = (hash) => { const [, name = "", arg = ""] = hash.split("/"); let a = ""; try { a = decodeURIComponent(arg); } catch {} return { name, arg: a }; };
const here = () => trail[trail.length - 1];
function route() {
  const hash = location.hash || "#/start", last = here();
  if (last?.hash === hash) return render();
  if (last) last.top = view.scrollTop;
  let top = 0;
  if (trail.length > 1 && trail[trail.length - 2].hash === hash) { trail.pop(); top = here().top; } else trail.push({ hash, top: 0 });
  if (game) { game.leave(); game = null; }
  sound.stop(); app.slide = 0; app.reached = []; document.activeElement?.blur?.();
  const { name, arg } = parse(hash);
  if (TABS.some((t) => t[0] === name)) tab = name;
  if (name === "runde") { game = new Game(app, arg); if (!game.qs.length) { game = null; return back(); } }
  if (name === "auto" && app.cat.vehicle(arg)?.g.sound) sound.prepare(app.cat.vehicle(arg).g.sound.file).catch(() => {});
  view.replaceChildren(); render();
  view.scrollTop = top; view.focus({ preventScroll: true });
  if (name === "profil") checkOffline();
}
function back() { if (trail.length > 1) history.back(); else location.replace(`#/${tab}`); }
function render() {
  app.today();
  const { name, arg } = parse(here().hash), entry = TABS.find((t) => t[0] === name), content = game ? game.view() : entry ? entry[3](app) : PAGES[name]?.(app, arg);
  if (!content) return location.replace("#/start");
  document.body.classList.toggle("playing", !!game);
  patch(view, content);
  patch(tabs, html`${TABS.map(([id, label, symbol]) => html`<a href="#/${id}" ${id === tab ? html`aria-current="page"` : ""}>${icon(symbol)}${label}</a>`)}`);
  const field = $("[data-input=search]"); if (field && field !== document.activeElement && field.value !== app.query) field.value = app.query;
}
addEventListener("hashchange", () => app.p && route());
sound.player.changed = () => app.cat && render();

/* ---------- Aktionen ---------- */
const buzz = () => navigator.vibrate?.(12);
/** Der Ton zum Rundenende: das Wichtigste zuerst, nie zwei übereinander. */
const finale = () => { const r = game.r, half = r.correct * 2 >= r.total; play(r.unlocked.length ? "unlock" : P.level(app.p.xp).number > game.before ? "level" : r.jobPay > 0 ? "coins" : P.isPerfect(r) && game.focus !== "endless" ? "perfect" : r.isRecord || half ? "done" : "tap"); };
const actions = {
  back, hush: () => say(), hideHint: () => { app.installHint = false; memo("hint", "1"); render(); },
  daily: () => { if (P.claimDaily(app.p, app.today())) { app.save(); buzz(); play("coins"); } render(); },
  claim: (id) => { const g = [...P.challenges(app.cat, app.today()), ...P.missions(app.day)].find((x) => x.id === id); if (g && P.claimGoal(app.p, g, app.day)) { app.save(); buzz(); play("coins"); } render(); },
  difficulty: (d) => { play("tap"); app.p.difficulty = d; app.save(); render(); },
  rarity: (r) => { play("tap"); app.rarity = r; render(); },
  upgrade: (a) => { if (P.upgrade(app.p, a)) { app.reached = P.collectAchievements(app.cat, app.p, Date.now()); app.save(); buzz(); play("build"); } render(); },
  effects: () => { effects.on = !effects.on; memo("effects", effects.on ? "1" : "0"); play("right"); render(); },
  sound: (file) => sound.toggle(file).catch(() => say(navigator.onLine ? "Die Aufnahme ließ sich nicht abspielen. Tippe noch einmal." : "Diese Aufnahme ist noch nicht auf dem Gerät, und du bist offline.")),
  choose: (id) => { if (game.chosen != null) return; game.choose(id); if (game.chosen == null) return; buzz(); play(id === game.q.answerID ? "right" : "wrong"); render(); const el = $(".opt.right"); el?.scrollIntoView({ block: "nearest" }); },
  next: () => { game.next(); if (game.done) finale(); else play("tap"); render(); $("#view .play h1")?.scrollIntoView({ block: "nearest" }); },
  again: () => { play("tap"); game.start(); render(); },
  quit: () => { if (game && game.focus === "endless" && game.r.total && !game.done) { game.end(); finale(); render(); } else back(); },
  offline: () => (app.offline.busy ? (app.offline.busy = false, render()) : loadAll()),
  async backup() {
    const file = new File([S.backup(app.p)], `cariq-${new Date().toISOString().slice(0, 10)}.json`, { type: "application/json" });
    if (/iPhone|iPad|iPod|Android/.test(navigator.userAgent) && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch (e) { if (e.name !== "AbortError") say("Die Sicherung ließ sich nicht teilen."); } return; }
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(file), download: file.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  },
  async reset() {
    if (!(await ask("Gesamten Fortschritt löschen?", "Level, Credits, Serie und Garage gehen verloren. Das lässt sich nicht rückgängig machen.", "Endgültig löschen", true))) return;
    app.p = Object.assign(P.newProgress(), { difficulty: app.p.difficulty }); P.refillJobs(app.cat, app.p, Math.random); app.rarity = ""; app.save(); render();
  },
  update: () => { updating = true; waiting?.postMessage("skip"); },
};
document.addEventListener("click", (e) => { const el = e.target.closest("[data-act]"); if (el && !el.disabled) actions[el.dataset.act](el.dataset.arg); });
document.addEventListener("input", (e) => { if (e.target.dataset.input === "search") { app.query = e.target.value; render(); } });
document.addEventListener("change", async (e) => {
  const el = e.target; if (el.dataset.input !== "restore" || !el.files[0]) return;
  let p; try { p = S.readProgress(JSON.parse(await el.files[0].text())); } catch { p = null; } el.value = "";
  if (!p) return say("Diese Datei ist keine CARIQ-Sicherung.");
  if (!(await ask("Sicherung laden?", `Sie enthält Level ${P.level(p.xp).number} und ${Object.keys(p.unlocked).length} Autos in der Garage. Dein jetziger Fortschritt wird ersetzt.`, "Laden"))) return;
  app.p = p; P.refillJobs(app.cat, p, Math.random); app.save(); render();
});
// Eingabetaste schließt die Tastatur, die Treffer stehen schon da.
document.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.dataset?.input === "search") e.target.blur(); });
// scroll steigt nicht auf, wird aber beim Hinuntergehen gefangen.
document.addEventListener("scroll", (e) => {
  const el = e.target; if (!el.dataset?.slides || !el.clientWidth) return;
  const at = Math.round(el.scrollLeft / el.clientWidth); if (at !== app.slide) { app.slide = at; render(); }
}, { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { if (document.hidden) return sound.stop(); if (app.cat && !game && app.day !== dayOf(new Date())) render(); registration?.update().catch(() => {}); });
// Zweites Fenster derselben App: dessen Stand übernehmen statt ihn zu überschreiben.
addEventListener("storage", (e) => { if (e.key === "cariq.progress" && e.newValue && app.cat) { try { app.p = S.readProgress(JSON.parse(e.newValue)); if (!game) render(); } catch {} } });

/* ---------- Offline ---------- */
const media = () => [...new Set([...app.cat.vehicles.flatMap((c) => [...c.g.photos, ...(c.g.details || [])]), ...app.cat.lessons.map((l) => l.photo), ...Object.values(app.cat.workshop), ...app.cat.makers.map((m) => m.logo).filter(Boolean)].map((p) => PHOTOS + p.file).concat(app.cat.vehicles.filter((c) => c.g.sound).map((c) => SOUNDS + c.g.sound.file)))];
const missing = async (cache) => { const have = new Set((await cache.keys()).map((r) => new URL(r.url).pathname)); return media().filter((f) => !have.has(new URL(f, location.href).pathname)); };
const onProfile = () => { if (parse(here().hash).name === "profil") render(); };
async function checkOffline() {
  if (app.offline?.busy) return;
  try { const all = media().length; app.offline = { all, have: all - (await missing(await caches.open(MEDIA))).length }; } catch { app.offline = { error: true }; }
  onProfile();
}
async function loadAll() {
  const o = app.offline; Object.assign(o, { busy: true, failed: null }); render(); navigator.storage?.persist?.().catch(() => {});
  try {
    const cache = await caches.open(MEDIA), list = await missing(cache); o.have = o.all - list.length;
    const worker = async () => { while (o.busy && list.length) { const f = list.pop(), r = await fetch(`${f}?laden`); if (!r.ok) throw new Error(r.status); await cache.put(f, r); o.have++; if (o.have % 5 === 0) onProfile(); } };
    await Promise.all(Array.from({ length: 6 }, worker));
  } catch (e) { o.failed = e.name === "QuotaExceededError" ? "Auf dem Gerät ist nicht genug Platz." : "Die Verbindung ist abgebrochen. Tippe noch einmal, es geht weiter, wo es aufgehört hat."; }
  o.busy = false; onProfile();
}
let registration, waiting, updating = false;
async function serviceWorker() {
  if (!("serviceWorker" in navigator)) return;
  const offer = (w) => { if (navigator.serviceWorker.controller) { waiting = w; say("Eine neue Version ist da.", ["Neu laden", "update"]); } };
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (updating) location.reload(); });
  registration = await navigator.serviceWorker.register("sw.js");
  if (registration.waiting) offer(registration.waiting);
  registration.addEventListener("updatefound", () => { const w = registration.installing; w.addEventListener("statechange", () => { if (w.state === "installed") offer(w); }); });
}

/* ---------- Start ---------- */
try {
  const res = await fetch("catalog/catalog.json"); if (!res.ok) throw new Error(`Der Katalog fehlt (${res.status}).`);
  app.cat = loadCatalog(await res.json());
  let broken = false; try { ({ progress: app.p, broken } = S.load(localStorage)); } catch { app.p = P.newProgress(); }
  P.refillJobs(app.cat, app.p, Math.random);
  // Ziele, die ein Update neu bringt, zählen auch für schon Gelerntes.
  P.collectSpecial(app.cat, app.p, Date.now()); P.collectAchievements(app.cat, app.p, Date.now()); app.save();
  route();
  if (broken) say("Dein gespeicherter Fortschritt war beschädigt und wurde beiseitegelegt. Hast du eine Sicherung, lade sie im Profil.");
} catch (e) {
  console.error(e);
  patch(view, html`<div class="empty">${icon("warn")}<h2>CARIQ konnte nicht starten</h2><p>${navigator.onLine ? e.message : "Für den ersten Start brauchst du Internet."}</p><a class="btn small" href="./">Noch einmal versuchen</a></div>`);
}
serviceWorker().catch((e) => console.warn("Offline-Modus nicht verfügbar", e));
