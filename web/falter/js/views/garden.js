// Falter – Ansicht "Garten": Laden, Platzieren, Ausbauen, Atelier (Himmel, Wetter, Dimensionen), Insel vergrößern, Foto.
import { app } from "../ctx.js";
import { icon, esc, on, sheet, close, closeAll, isOpen, toast, ask, giveFile, plural, refreshSheets } from "../ui.js";
import { sfx } from "../sfx.js";
import { price, seedMark, falter } from "../emblems.js";
import { uid, clamp, monthName, monthKey } from "../model.js";
import { TIERS, FALTER } from "../score.js";
import * as C from "../catalog.js";
import { colorOf } from "../world/world.js";
import * as farm from "./farm.js";

const ui = { cat: "busch", tab: "dim", sel: null, edit: null, photo: false };
export const state = ui;
app.pickItem = (id) => { ui.sel = id; app.render(); };
const lockText = (l) => (l.tier ? `Ab ${TIERS[l.tier].name} im Monat` : `Ab Level ${l.lvl}`);
const thumb = (type, lvl, color) => `<span class="th" data-thumb="${type}|${lvl}|${color}"></span>`;
const pay = (cost) => { if (app.ev.wallet >= cost) return true; sfx("no"); toast(`Dir fehlen ${(cost - app.ev.wallet).toLocaleString("de-DE")} Punkte. Heute schon alles abgehakt?`, { ic: "lock-simple" }); return false; };

export function render() {
  const { s, ev } = app; if (ui.photo) return `<button class="photo-exit" data-a="photoOff">Tippen zum Zurückkehren</button>`;
  const e = ui.edit, n = s.garden.items.length;
  return `<header class="top g"><div class="dt"><b>Dein Garten</b><span>${plural(n, "Objekt", "Objekte")}, Ernte ${C.harvestOf(s)} am Tag</span></div><button class="wallet${ev.wallet < 0 ? " debt" : ""}" data-a="walletInfo" aria-label="Guthaben">${seedMark}<b data-num="${ev.wallet}">${ev.wallet.toLocaleString("de-DE")}</b></button></header>${e ? "" : farm.hud()}
  ${e ? editBar(e) : ui.sel ? itemCard() : `${farm.reapBar()}<nav class="tools">
    <button data-a="farm">${icon("house-line")}<span>Betriebe</span>${farm.badge() ? `<i class="dot"></i>` : ""}</button>    <button data-a="shop">${icon("shopping-bag")}<span>Laden</span></button><button data-a="atelier">${icon("planet")}<span>Himmel</span></button><button data-a="islandGrow">${icon("island")}<span>Insel</span></button><button data-a="photo">${icon("camera")}<span>Foto</span></button><button data-a="center">${icon("crosshair")}<span>Mitte</span></button></nav>`}`;
}

/* ---------- Platzieren ---------- */
function swatches(def, item) {
  const list = C.TINTS[def.tint], custom = typeof item.c === "string"; return `<div class="sw" role="group" aria-label="Farbe">${list.map((c, i) => `<button data-a="tint|${i}" style="--c:${c}" class="${item.c === i ? "on" : ""}" aria-label="Farbe ${i + 1}"></button>`).join("")}<label class="own${custom ? " on" : ""}" style="--c:${custom ? item.c : "transparent"}">${icon("palette")}<input type="color" data-i="tintOwn" value="${custom ? item.c : list[0]}" aria-label="Eigene Farbe"></label></div>`;
}
function editBar(e) {
  const w = app.world?.edit; const ok = w ? w.ok : true, cost = e.isNew ? C.priceOf(app.s, e.def.cost) : 0;
  return `<section class="dock edit"><div class="dh">${thumb(e.item.type, e.item.lvl, colorOf(e.item))}<div><b>${e.def.name}</b><span>${ok ? (e.def.walk ? "Setz es irgendwo ab, es läuft dann herum" : "Zieh es über die Insel oder tipp auf ein Feld") : "Hier ist kein Platz"}</span></div></div>${swatches(e.def, e.item)}
    <div class="row3"><button class="btn ghost" data-a="editCancel">Abbrechen</button>${e.def.walk ? "" : `<button class="btn ghost icon" data-a="editTurn" aria-label="Drehen">${icon("arrow-clockwise")}</button>`}<button class="btn" data-a="editOk" ${ok ? "" : `aria-disabled="true"`}>${e.isNew ? `Kaufen ${price(cost)}` : "Hier lassen"}</button></div></section>`;
}
function begin(item, isNew) { const def = C.itemDef(item.type); ui.sel = null; ui.edit = { item, isNew, def }; closeAll(); app.go("garten"); app.world.startEdit(item, isNew); app.render(); }
function place(type, near) {
  const def = C.itemDef(type), g = app.s.garden, l = C.lockOf(def, app.ev); if (l) return toast(lockText(l), { ic: "lock-simple" }); if (!pay(C.priceOf(app.s, def.cost))) return;
  let spot = def.walk ? { x: 1, z: 2, r: 0 } : null; if (!spot && near) for (const [dx, dz] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const t = { x: near.x + dx, z: near.z + dz, r: near.r }; if (C.fits(g, { type, ...t })) { spot = t; break; } }
  spot ||= C.findSpot(g, type); if (!spot) return toast("Auf der Insel ist kein Platz mehr. Verkauf etwas oder vergrößere sie.", { ic: "island", btn: "Vergrößern", on: () => growSheet() }); begin({ id: uid(), type, lvl: 1, ...spot, c: near?.c ?? def.c ?? 0 }, true);
}

/* ---------- Ausgewähltes Objekt ---------- */
function itemCard() {
  const it = app.s.garden.items.find((i) => i.id === ui.sel); if (!it) { ui.sel = null; return render(); } const def = C.itemDef(it.type); if (def.farm) return farm.card(it); const up = C.upgradeCost(app.s, it), col = colorOf(it);
  return `<section class="dock item"><button class="round sm x" data-a="unsel" aria-label="Schließen">${icon("x")}</button><div class="dh">${thumb(it.type, it.lvl, col)}<div><b>${def.name}</b><span>${def.text}</span><span class="lv" aria-label="Stufe ${it.lvl} von ${def.max}">${Array.from({ length: def.max }, (_, i) => `<i class="${i < it.lvl ? "on" : ""}"></i>`).join("")}</span></div></div>
    ${up ? `<button class="btn wide" data-a="upgrade">${thumb(it.type, it.lvl + 1, col)}<span>Ausbauen auf Stufe ${it.lvl + 1}</span>${price(up)}</button>` : def.max > 1 ? `<p class="sub">Voll ausgebaut.</p>` : ""}
    <div class="row3"><button class="btn ghost" data-a="move">${def.walk ? "Farbe" : "Versetzen"}</button><button class="btn ghost" data-a="again">Noch einen</button><button class="btn ghost" data-a="sell">Verkaufen</button></div></section>`;
}

/* ---------- Laden ---------- */
export function shopSheet(cat) {
  if (cat) ui.cat = cat; ui.sel = null; app.world?.endEdit(); ui.edit = null; app.render();
  sheet("shop", () => { const { s, ev } = app; return `<nav class="tabs">${C.CATS.map((c) => `<button data-a="cat|${c.id}" class="${c.id === ui.cat ? "on" : ""}">${icon(c.icon)}<span>${c.name}</span></button>`).join("")}</nav><div class="shelf">${C.ITEMS.filter((i) => i.cat === ui.cat).map((i) => { const l = C.lockOf(i, ev), p = C.priceOf(s, i.cost), have = s.garden.items.filter((x) => x.type === i.id).length; return `<button class="good${l ? " locked" : ev.wallet < p ? " poor" : ""}" data-k="${i.id}" data-a="buy|${i.id}">${thumb(i.id, 1, C.TINTS[i.tint][i.c || 0])}<b>${i.name}</b><span class="tx">${i.text}</span>${l ? `<span class="lk">${icon("lock-simple")}${lockText(l)}</span>` : price(p)}${have ? `<em>${have}</em>` : ""}</button>`; }).join("")}</div>`; }, { title: "Laden", tall: true, extra: () => `<span class="wallet inl">${seedMark}<b>${app.ev.wallet.toLocaleString("de-DE")}</b></span>` });
}

/* ---------- Atelier ---------- */
const TABS = [["dim", "Dimensionen"], ["sky", "Himmel"], ["weather", "Wetter"], ["orb", "Gestirn"], ["floats", "Himmelswesen"], ["grass", "Gras"], ["rock", "Fels"]];
const env = () => app.preview || app.s.garden.env;
/** Was von der Vorschau noch nicht freigeschaltet ist. */
export function missing(e = env()) {
  const s = app.s, out = []; for (const k of ["sky", "weather", "orb", "grass", "rock"]) if (!C.owns(s, k, e[k])) out.push([k, e[k]]); for (const f of e.floats) if (!C.owns(s, "floats", f)) out.push(["floats", f]); return out;
}
const total = (list) => list.reduce((n, [k, id]) => n + C.priceOf(app.s, C.envDef(k, id).cost), 0);
const same = (d) => { const e = env(); return ["sky", "weather", "orb", "grass", "rock"].every((k) => e[k] === d.env[k]) && [...e.floats].sort().join() === [...d.env.floats].sort().join(); };
/** Passt die Vorschau genau zu einer Dimension, ist der Paketpreis günstiger als die Einzelteile. */
const bundle = (sum) => { const d = sum ? C.DIMS.find(same) : null; return d && !C.owns(app.s, "dim", d.id) && (ui.tab === "dim" || (!C.lockOf(d, app.ev) && C.priceOf(app.s, d.cost) < sum)) ? d : null; };
const grad = (k) => `linear-gradient(${k.top},${k.mid} 62%,${k.low})`;
function sample(kind, d) {
  if (kind === "sky") { const c = d.custom ? env().custom : d; return `<span class="smp" style="background:${d.live ? "linear-gradient(100deg,#2f7fd6 0 34%,#e8707a 34% 67%,#0b1440 67%)" : grad(c)}"></span>`; }
  if (kind === "grass") { const a = d.custom ? env().custom.grass : d.a; return `<span class="smp" style="background:${d.check ? `repeating-conic-gradient(${d.a} 0 25%,${d.b} 0 50%) 0 0/26px 26px` : `repeating-linear-gradient(100deg,${a} 0 5px,${d.custom ? a : d.b} 5px 9px)`}"></span>`; }
  if (kind === "rock") return `<span class="smp" style="background:conic-gradient(from 40deg at 40% 60%,${d.a} 0 28%,${d.b} 0 52%,${d.a} 0 71%,${d.b} 0)"></span>`;
  if (kind === "dim") { const k = C.envDef("sky", d.env.sky), g = C.envDef("grass", d.env.grass), r = C.envDef("rock", d.env.rock); return `<span class="smp dim" style="background:${grad(k)}"><i style="background:${g.a}"></i><u style="background:${r.a}"></u></span>`; }
  return `<span class="smp ic">${icon(kind === "weather" ? d.icon : kind === "orb" ? { keins: "x", sonne: "sun", mond: "moon", doppelmond: "moon-stars", ring: "planet", finsternis: "eye", disko: "confetti", auge: "eyes", loch: "target" }[d.id] || "star" : { voegel: "bird", papier: "airplane", ballons: "flag-pennant", laternen: "flame", quallen: "drop", koi: "fish", mantas: "wind", inseln: "island", kristalle: "sparkle", ufos: "flying-saucer", wal: "fish", drache: "bug" }[d.id] || "star")}</span>`;
}
export function atelierSheet(tab) {
  if (tab) ui.tab = tab; ui.sel = null; app.world?.endEdit(); ui.edit = null; app.preview ||= structuredClone(app.s.garden.env); if (app.world) { app.world.user.pol = 1.3; app.world.user.zoom = 1; app.world.user.x = app.world.user.z = 0; } app.render();
  sheet("atelier", () => {
    const { s, ev } = app, e = env(), k = ui.tab, miss = missing(e), sum = total(miss), dim = bundle(sum), dimNew = !!dim, dl = dimNew ? C.lockOf(dim, ev) : null, cost = dimNew ? C.priceOf(s, dim.cost) : sum;
    const list = k === "dim" ? C.DIMS : C.ENV_LISTS[k], isOn = (d) => (k === "dim" ? same(d) : k === "floats" ? e.floats.includes(d.id) : e[k] === d.id), has = (d) => (k === "dim" ? C.owns(s, "dim", d.id) : C.owns(s, k, d.id));
    return `<nav class="tabs txt">${TABS.map(([id, n]) => `<button data-a="atTab|${id}" class="${id === k ? "on" : ""}">${n}</button>`).join("")}</nav>
      ${k === "floats" ? `<p class="sub">Bis zu drei gleichzeitig.</p>` : k === "weather" ? `<label class="rng"><span>Stärke</span><input type="range" min="0.3" max="2" step="0.05" value="${e.power}" data-i="power" aria-label="Wetterstärke"></label>` : ""}
      ${k === "sky" && e.sky === "eigen" ? `<div class="own3">${[["top", "Oben"], ["mid", "Mitte"], ["low", "Horizont"]].map(([c, n]) => `<label style="--c:${e.custom[c]}"><input type="color" value="${e.custom[c]}" data-i="ownCol|${c}"><span>${n}</span></label>`).join("")}</div>` : k === "grass" && e.grass === "eigen" ? `<div class="own3"><label style="--c:${e.custom.grass}"><input type="color" value="${e.custom.grass}" data-i="ownCol|grass"><span>Grasfarbe</span></label></div>` : ""}
      <div class="envs ${k}">${list.map((d) => { const l = k === "dim" && !has(d) ? C.lockOf(d, ev) : null; return `<button data-k="${d.id}" data-a="env|${d.id}" class="${isOn(d) ? "on" : ""}" aria-pressed="${isOn(d)}">${sample(k, d)}<b>${d.name}</b>${k === "dim" ? `<span class="tx">${d.text}</span>` : ""}${has(d) ? `<span class="own">${isOn(d) ? "Aktiv" : "Gehört dir"}</span>` : l ? `<span class="lk">${icon("lock-simple")}${lockText(l)}</span>` : price(C.priceOf(s, d.cost))}</button>`; }).join("")}</div>
      <div class="payline">${miss.length ? `<div><b>Nur Vorschau</b><span>${dimNew ? (dl ? lockText(dl) : `Alle Teile einzeln: ${Math.round(C.dimParts(dim) * C.discount(s)).toLocaleString("de-DE")}`) : miss.map(([a, id]) => C.envDef(a, id).name).join(", ")}</span></div><button class="btn" data-a="envBuy" ${dl ? `aria-disabled="true"` : ""}>Freischalten ${price(cost)}</button>` : `<div><b>Gehört dir</b><span>So sieht dein Garten jetzt aus.</span></div><button class="btn" data-a="close|atelier">Fertig</button>`}</div>`;
  }, { title: "Himmel und Erde", bare: true, cls: "half", extra: () => `<span class="wallet inl">${seedMark}<b>${app.ev.wallet.toLocaleString("de-DE")}</b></span>`, onClose: () => { const m = missing(); if (m.length) toast("Vorschau beendet, dein alter Himmel ist zurück."); app.preview = null; if (app.world) app.world.resetView(); app.syncWorld(); app.render(); } });
}
/** Nach jeder Änderung: was schon gehört, wird sofort übernommen. */
function applyEnv() { const e = app.preview; if (!missing(e).length) app.commit((s) => { s.garden.env = structuredClone(e); }); else { app.syncWorld(); refreshSheets(); } }

/* ---------- Insel ---------- */
function growSheet() {
  sheet("grow", () => { const { s, ev } = app, n = s.garden.size, nx = C.SIZES[n + 1], cost = nx && C.priceOf(s, nx.cost), max = C.SIZES.at(-1).r; return `<div class="isl">${C.SIZES.map((z, i) => `<i class="${i <= n ? "on" : i === n + 1 ? "next" : ""}" style="width:${(z.r / max) * 100}%;height:${(z.r / max) * 100}%"></i>`).join("")}</div><p class="lead">${nx ? `Größe ${n + 1} von ${C.SIZES.length}. Die nächste Erweiterung bringt etwa ${Math.round((Math.pow(nx.r, 2) - Math.pow(C.SIZES[n].r, 2)) * 3.3)} neue Felder.` : "Mehr Insel gibt es nicht. Du hast sie alle."}</p><dl class="calc"><div><dt>Wert des Gartens</dt><dd>${C.gardenValue(s).toLocaleString("de-DE")}</dd></div><div><dt>Ernte an jedem Zieltag</dt><dd>${C.harvestOf(s)}</dd></div></dl>${nx ? `<button class="btn wide" data-a="grow">${ev.wallet < cost ? "Noch zu teuer" : "Insel vergrößern"} ${price(cost)}</button>` : ""}`; }, { title: "Deine Insel" });
}

/* ---------- Aktionen ---------- */
on({
  shop: () => shopSheet(), toShop: () => { closeAll(); app.go("garten"); shopSheet(); }, cat: (c) => { ui.cat = c; refreshSheets(); document.querySelector(".sheet-body")?.scrollTo(0, 0); }, buy: (id) => place(id), atelier: () => atelierSheet(), islandGrow: growSheet, center: () => app.world?.resetView(),
  atTab: (t) => { ui.tab = t; refreshSheets(); }, unsel: () => { ui.sel = null; app.render(); },
  tint: (i) => { ui.edit.item.c = +i; app.world.tintEdit(+i); app.render(); }, tintOwn: (_, el) => { ui.edit.item.c = el.value; app.world.tintEdit(el.value); app.render(); }, editTurn: () => { app.world.turnEdit(); sfx("tick"); },
  editCancel: () => { app.world.endEdit(); ui.edit = null; app.render(); },
  editOk: () => {
    const e = ui.edit, w = app.world.edit; if (!e || !w?.ok) return; const it = { ...w.item }, cost = e.isNew ? C.priceOf(app.s, e.def.cost) : 0; if (cost && !pay(cost)) return; app.world.endEdit(); ui.edit = null;
    app.commit((s) => { if (e.isNew) { C.pay(s, app.ev, cost); s.garden.items.push(it); } else { const o = s.garden.items.find((x) => x.id === it.id); if (o) Object.assign(o, { x: it.x, z: it.z, r: it.r, c: it.c }); } }); sfx(e.isNew ? "buy" : "tick");
    // Kleinteile (Wege, Zäune, Hecken) in einem Zug weiterlegen
    if (e.isNew && e.def.cost <= 25 && app.ev.wallet >= cost) place(it.type, it); else if (e.isNew) toast(`${e.def.name} steht. Ernte jetzt ${C.harvestOf(app.s)} am Tag.`, { ic: "plant" });
  },
  move: () => { const it = app.s.garden.items.find((i) => i.id === ui.sel); if (it) begin({ ...it }, false); },
  again: () => { const it = app.s.garden.items.find((i) => i.id === ui.sel); if (it) place(it.type, it); },
  upgrade: () => { const it = app.s.garden.items.find((i) => i.id === ui.sel), c = C.upgradeCost(app.s, it); if (!pay(c)) return; app.commit((s) => { C.pay(s, app.ev, c); s.garden.items.find((i) => i.id === ui.sel).lvl++; }); sfx("buy"); },
  sell: async () => { const it = app.s.garden.items.find((i) => i.id === ui.sel); if (!it) return; const v = C.sellValue(it), d = C.itemDef(it.type); if (await ask({ title: `${d.name} verkaufen?`, text: `Du bekommst ${v} Punkte zurück, das sind 60 % vom Wert.`, yes: "Verkaufen", danger: true })) { ui.sel = null; app.commit((s) => { s.spent -= v; s.garden.items = s.garden.items.filter((i) => i.id !== it.id); }); sfx("coin"); } },
  env: (id) => {
    const e = app.preview, k = ui.tab; if (k === "dim") { Object.assign(e, structuredClone(C.DIMS.find((d) => d.id === id).env)); } else if (k === "floats") { const has = e.floats.includes(id); if (!has && e.floats.length >= C.MAX_FLOATS) e.floats.shift(); e.floats = has ? e.floats.filter((f) => f !== id) : [...e.floats, id]; } else e[k] = id; sfx("tick"); applyEnv();
  },
  power: (_, el) => { app.preview.power = +el.value; app.syncWorld(); clearTimeout(ui.pt); ui.pt = setTimeout(applyEnv, 400); }, ownCol: (c, el) => { app.preview.custom[c] = el.value; el.parentElement.style.setProperty("--c", el.value); app.syncWorld(); clearTimeout(ui.pt); ui.pt = setTimeout(applyEnv, 400); },
  envBuy: () => {
    const e = structuredClone(app.preview), m = missing(e), dim = bundle(total(m)); if (dim) { if (C.lockOf(dim, app.ev) || !pay(C.priceOf(app.s, dim.cost))) return; app.commit((s) => { C.buyDim(s, app.ev, dim.id); s.garden.env = e; }); toast(`${dim.name} gehört dir, mit allen Teilen.`, { ic: "planet" }); }
    else { const sum = total(m); if (!pay(sum)) return; app.commit((s) => { C.pay(s, app.ev, sum); for (const [k, id] of m) s.garden.own[k].push(id); s.garden.env = e; }); toast(`${m.map(([k, id]) => C.envDef(k, id).name).join(", ")} freigeschaltet`, { ic: "sparkle" }); } sfx("buy"); app.world?.party();
  },
  grow: () => { const nx = C.SIZES[app.s.garden.size + 1], c = C.priceOf(app.s, nx.cost); if (!pay(c)) return; app.commit((s) => { C.pay(s, app.ev, c); s.garden.size++; const t = C.treeSpot(s.garden.size); for (const it of s.garden.items) { const d = C.itemDef(it.type); if (!d.walk && C.cells(it, d).some(([x, z]) => x === t.x && z === t.z)) { const p = C.findSpot({ ...s.garden, items: s.garden.items.filter((i) => i !== it) }, it.type); if (p) Object.assign(it, p); } } }); sfx("up"); app.world?.resetView(); },
  photo: () => { sheet("photo", () => `<p class="lead">Ein Bild von deiner Insel, ohne Knöpfe drauf. Dreh sie vorher so, wie es dir gefällt.</p><div class="row2"><button class="btn ghost" data-a="photoOn">Nur anschauen</button><button class="btn" data-a="photoShoot">Bild teilen</button></div>`, { title: "Foto", cls: "small" }); },
  photoOn: () => { close("photo"); ui.photo = true; document.body.classList.add("nonav"); app.render(); }, photoOff: () => { ui.photo = false; document.body.classList.remove("nonav"); app.render(); },
  photoShoot: () => { const c = app.world.photo(1290, 1720), g = c.getContext("2d"); g.font = "600 34px Onest, sans-serif"; g.fillStyle = "rgba(255,255,255,.92)"; g.shadowColor = "rgba(0,0,0,.45)"; g.shadowBlur = 10; g.fillText(`${app.ev.months[monthKey(app.today)].rank.name}, ${monthName(app.today)}`, 44, 1720 - 46); c.toBlob(async (b) => { close("photo"); await giveFile(new File([b], "mein-garten.png", { type: "image/png" })); }, "image/png"); },
});
export function onWorld(w) {
  w.on("move", (e) => { if (ui.edit) { Object.assign(ui.edit.item, { x: e.item.x, z: e.item.z, r: e.item.r }); sfx("tick"); app.render(); } });
  w.on("pick", (it) => { if (app.view !== "garten" || ui.edit || ui.photo) return; if (it?.id === "jahresbaum") { toast("Dein Jahresbaum. Er wächst nur durch gute Tage.", { ic: "tree", btn: "Ansehen", on: () => app.go("rang", "jahr") }); return; } ui.sel = it?.id || null; if (it) sfx("tick"); app.render(); });
  w.on("weed", () => { if (app.view === "garten") toast("Unkraut kommt durch Ausrutscher. Jede gute Sache zupft eins raus.", { ic: "plant" }); });
  w.on("falter", (id) => { const f = FALTER.find((x) => x.id === id); if (f) toast(`${f.name}. ${f.how}: geschafft.`, { ic: "butterfly" }); });
}
export function leave() { if (ui.edit) { app.world?.endEdit(); ui.edit = null; } ui.sel = null; if (ui.photo) { ui.photo = false; document.body.classList.remove("nonav"); } }
