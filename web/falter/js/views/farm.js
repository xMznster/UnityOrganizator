// Falter – Betriebe: Kontor (Ausbau, Forschung, Markt, Schwarm, Erfolge), Anzeige im Garten, Goldbienen. Gerechnet wird in js/farm.js.
import { app } from "../ctx.js";
import { icon, on, sheet, close, isOpen, toast, ask, $, calm, refreshSheets, closeAll, plural } from "../ui.js";
import { sfx } from "../sfx.js";
import { uid, ATTRS } from "../model.js";
import * as C from "../catalog.js";
import * as F from "../farm.js";
import { price } from "../emblems.js";
import { colorOf } from "../world/world.js";
import { enqueue, busy } from "./ceremony.js";

const { fmt, span } = F, ui = { tab: "werk" };
export const nek = `<svg class="nek" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c2 5.2 7.5 8.300 7.500 13.300a7.500 7.500 0 0 1-15 0C4.500 9.800 10 6.700 12 1.500Z"/><path class="hi" d="M8.300 14.200c0 2.100 1 3.600 2.600 4.300"/></svg>`;
const cost = (n, cls = "") => `<span class="price nk ${cls}">${nek}${fmt(n)}</span>`;
const x = (v, d = 2) => `×${v.toLocaleString("de-DE", { maximumFractionDigits: v < 100 ? d : 0 })}`, pc = (v) => `${v < 0 ? "−" : "+"}${Math.round(Math.abs(v) * 100).toLocaleString("de-DE")} %`;
const col = (b, it) => (it ? colorOf(it) : C.TINTS[b.tint][b.c]), itemOf = (s, id) => s.garden.items.find((i) => i.type === id);
const thumb = (b, n) => `<span class="th" data-thumb="${b.id}|${F.look(n)}|${col(b, itemOf(app.s, b.id))}"></span>`;
let L = null; // letzter Live-Stand
const now = () => (L = F.live(app.s.farm));

/* ---------- Aufstellen ---------- */
/** Stellt alle gekauften Betriebe auf, für die Platz ist, und passt ihr Aussehen an die Stufe an. */
export function placeAll(s) {
  for (const b of F.BETRIEBE) {
    const n = F.lvl(s.farm, b.id); if (!n) continue; const it = itemOf(s, b.id); if (it) { it.lvl = F.look(n); continue; }
    const old = s.farm.pos[b.id], spot = old && C.fits(s.garden, { type: b.id, ...old }) ? old : C.findSpot(s.garden, b.id); if (spot) s.garden.items.push({ id: uid(), type: b.id, lvl: F.look(n), x: spot.x, z: spot.z, r: spot.r, c: old?.c ?? b.c });
  }
}

/* ---------- Im Garten ---------- */
export function hud() {
  const f = app.s.farm, l = now(), t = F.titel(f), d = F.drive(f);
  return `<div class="hud"><button class="hn" data-a="farm">${nek}<b data-live="n">${fmt(l.n)}</b><span data-live="rate">+${fmt(l.rate)}/s</span></button><button class="hd" data-a="driveInfo" aria-label="Antrieb erklären">${icon("wind")}<b>${x(d.x)}</b></button></div><p class="htitle">${t.name}</p>`;
}
export const reapBar = () => `<button class="reapall" data-a="reapAll" hidden>${nek}<span>Alles ernten</span><b data-live="wait">0</b></button>`;
/** Karte für einen angetippten Betrieb. */
export function card(it) {
  const f = app.s.farm, b = F.betrieb(it.type), n = F.lvl(f, b.id), k = F.amount(f, b), hc = F.helperCost(f, b);
  return `<section class="dock item"><button class="round sm x" data-a="unsel" aria-label="Schließen">${icon("x")}</button><div class="dh">${thumb(b, n)}<div><b>${b.name}</b><span>Stufe ${n}, bringt ${fmt(F.rateOf(f, b))} in der Sekunde</span></div></div>${store(f, b)}
    <button class="btn wide" data-a="fbuy|${b.id}"><span>Ausbauen um ${k}</span>${cost(F.buyCost(f, b, k))}</button>
    <div class="row3"><button class="btn ghost" data-a="move">Versetzen</button>${hc == null ? "" : `<button class="btn ghost" data-a="fhire|${b.id}">${f.hf[b.id] ? "Helfer fördern" : "Helfer"} ${cost(hc)}</button>`}<button class="btn ghost" data-a="farm">Kontor</button></div></section>`;
}
const store = (f, b) => (!F.lvl(f, b.id) ? "" : f.hf[b.id] ? `<p class="auto">${icon("check")}${b.helper} erntet von allein${f.hf[b.id] > 1 ? `, Rang ${f.hf[b.id]} (+${(f.hf[b.id] - 1) * 25} %)` : ""}</p>` : `<button class="lager" data-a="freap|${b.id}" aria-label="Lager ernten"><i data-bar="${b.id}" style="width:${(L?.fill[b.id] || 0) * 100}%"></i><span>Ernten</span><b data-live="buf|${b.id}">${fmt(L?.buf[b.id] || 0)}</b></button>`);

/* ---------- Kontor ---------- */
const TABS = [["werk", "Betriebe", "house-line"], ["forsch", "Forschung", "magic-wand"], ["markt", "Markt", "coins"], ["schwarm", "Schwarm", "crown"], ["erfolg", "Erfolge", "medal"]];
export function open(tab) {
  if (tab) ui.tab = tab; if (!app.s.farm.gift) return gift();
  sheet("farm", () => { now(); return `<nav class="tabs">${TABS.map(([id, n, ic]) => `<button data-a="ftab|${id}" class="${id === ui.tab ? "on" : ""}">${icon(ic)}<span>${n}</span>${dot(id) ? `<i class="dot"></i>` : ""}</button>`).join("")}</nav>${T[ui.tab]()}`; }, { title: "Kontor", tall: true, extra: () => `<span class="wallet inl">${nek}<b data-live="n">${fmt(now().n)}</b></span>` });
}
const chestReady = () => app.ev.day.met && app.s.farm.chest !== app.today && app.s.farm.gift;
const dot = (id) => { const f = app.s.farm; return id === "markt" ? chestReady() : id === "forsch" ? F.openResearch(f).some((r) => r.cost <= L.n) : id === "schwarm" ? F.KRONEN.some((k) => F.krone(f, k.id) < k.max && F.kroneCost(f, k) <= F.freeQueens(f)) : false; };
export const badge = () => chestReady();

const T = {
  werk() {
    const f = app.s.farm, g = F.globalMult(f), rows = F.BETRIEBE.map((b, i) => {
      const n = F.lvl(f, b.id); if (!F.visible(f, i)) return F.visible(f, i - 1) || i === 1 ? `<article class="wk hid" data-k="${b.id}">${thumb(b, 1)}<div><b>Noch unbekannt</b><span>Kommt nach: ${F.BETRIEBE[i - 1].name}</span></div></article>` : "";
      const k = F.amount(f, b), c = F.buyCost(f, b, k), nx = F.nextMile(n), la = F.lastMile(n), hc = F.helperCost(f, b), stored = n && !itemOf(app.s, b.id), r = F.rateOf(f, b, g), fav = C.envDef("weather", b.weather);
      return `<article class="wk${n ? "" : " new"}" data-k="${b.id}"><button class="wt" data-a="fshow|${b.id}" ${n && !stored ? "" : "disabled"} aria-label="${b.name} auf der Insel zeigen">${thumb(b, n)}</button><div class="wi"><b>${b.name}</b><span>${n ? `Stufe ${n}, ${fmt(r)}/s` : b.text}</span>${n && nx ? `<span class="mile"><i style="width:${((n - la) / (nx - la)) * 100}%"></i></span><span class="ms">Ab Stufe ${nx} ${x(2 + 0.1 * F.krone(f, "jubel"), 1)}</span>` : ""}<span class="fv${f.ctx?.weather === b.weather ? " on" : ""}">${icon(fav.icon)}mag ${fav.name}, ${icon(ATTRS[b.attr].icon)}${ATTRS[b.attr].name}</span></div>
        ${store(f, b)}<div class="wbuy"><button class="btn sm${c > L.n ? " poor" : ""}" data-a="fbuy|${b.id}"><span>${n ? `+${k}` : "Bauen"}</span>${cost(c)}</button>${n && hc != null ? `<button class="btn ghost sm${hc > L.n ? " poor" : ""}" data-a="fhire|${b.id}" aria-label="${f.hf[b.id] ? "Helfer fördern" : "Helfer einstellen"}">${icon("users-three")}${f.hf[b.id] ? "" : "Helfer "}${cost(hc)}</button>` : ""}</div>
        ${stored ? `<button class="hint" data-a="fplace">${icon("island")}<span>Arbeitet im Keller, weil auf der Insel kein Platz ist. Antippen, um es neu zu versuchen.</span></button>` : ""}</article>`;
    }).join("");
    return `<div class="seg" role="group" aria-label="Menge">${[[1, "+1"], [10, "+10"], ["max", "Maximal"]].map(([v, n]) => `<button data-a="fqty|${v}" class="${String(f.qty) === String(v) ? "on" : ""}">${n}</button>`).join("")}</div>${F.krone(f, "einkauf") || F.krone(f, "labor") ? `<button class="srow" data-a="fauto" aria-pressed="${f.auto}"><span><b>Automatisch kaufen</b><small>Einkäufer und Laborgeist</small></span><b>${f.auto ? "An" : "Aus"}</b></button>` : ""}<div class="wks">${rows}</div><p class="sub">Ohne Helfer sammelt ein Betrieb ${F.capHours(f)} Stunden lang, dann ist das Lager voll. Mit Helfer läuft er bei geschlossener App ${F.nightHours(f)} Stunden weiter.</p>`;
  },
  forsch() {
    const f = app.s.farm, l = F.openResearch(f);
    return `<p class="lead">${f.up.length} von ${F.FORSCHUNG.length} erforscht. Neues kommt mit höheren Stufen dazu.</p>${l.length ? `<div class="rs">${l.map((r) => { const b = r.b && F.betrieb(r.b); return `<button data-k="${r.id}" data-a="fres|${r.id}" class="${r.cost > L.n ? "poor" : ""}">${b ? thumb(b, F.lvl(f, b.id)) : `<span class="ri">${icon(r.icon)}</span>`}<span><b>${r.name}</b>${r.text}</span>${cost(r.cost)}</button>`; }).join("")}</div>` : `<p class="none">Gerade gibt es nichts zu erforschen. Bau einen Betrieb auf Stufe 5 aus.</p>`}`;
  },
  markt() {
    const f = app.s.farm, d = app.ev.day, open = f.chest !== app.today, st = app.ev.streak;
    return `<section class="chest${d.met && open ? " go" : ""}">${icon("gift")}<div><b>Zielkiste</b><span>${!open ? "Heute schon geöffnet. Morgen gibt es die nächste." : d.met ? `${plural(st, "Tag", "Tage")} Serie machen sie ${x(1 + Math.min(30, st) / 10, 1)} so voll.` : `Geht auf, sobald dein Tagesziel steht. Noch ${d.goal - d.total} Punkte.`}</span></div>${open && d.met ? `<button class="btn" data-a="fchest">Öffnen ${cost(F.chestOf(f, st))}</button>` : ""}</section>
      <h3>Aufträge für heute</h3><p class="sub">Hier wird Nektar zu Gartenpunkten. Für deine Ränge zählen sie nicht, die gibt es nur für echte Disziplin.</p><ul class="deals">${F.deals(f).map((q) => { const lock = q.goal && !d.met; return `<li data-k="d${q.i}" class="${q.done ? "done" : ""}"><span class="qi">${icon(q.done ? "check" : lock ? "lock-simple" : "shopping-bag")}</span><span><b>${cost(q.cost)}</b>${q.done ? "Geliefert" : lock ? "Erst mit Tagesziel" : "Lieferung"}</span>${q.done ? price(q.p) : `<button class="btn sm${q.cost > L.n || lock ? " poor" : ""}" data-a="fdeal|${q.i}">${price(q.p)}</button>`}</li>`; }).join("")}</ul>
      <h3>Goldbienen</h3><p class="sub">Ab und zu fliegt eine durch deinen Garten. Fang sie, dann gibt es Nektar oder eine Minute lang fünffachen Ertrag.</p>`;
  },
  schwarm() {
    const f = app.s.farm, q = F.queensFor(f.all), nx = F.SWARM_AT * Math.pow(q + 1, 5), from = q ? F.SWARM_AT * Math.pow(q, 5) : 0;
    return `<section class="swarm"><div class="sq">${icon("crown")}<b>${f.q.toLocaleString("de-DE")}</b><span>${f.q === 1 ? "Königin" : "Königinnen"}, ${pc(f.q * 0.04)} Ertrag für immer</span></div><p>Beim Schwärmen fangen deine Betriebe klein wieder an und wachsen danach viel schneller. Je mehr Nektar du seit dem letzten Mal gemacht hast, desto mehr Königinnen kommen mit.</p><div class="hp"><i style="width:${Math.min(100, ((f.all - from) / (nx - from)) * 100)}%"></i></div><p class="sub">${q ? `Jetzt wären es ${q}. ` : ""}Bisher hast du ${fmt(f.all)} Nektar gemacht, bei ${fmt(nx)} kommt die nächste.</p><button class="btn wide" data-a="fswarm" ${q ? "" : `aria-disabled="true"`}>${q ? `Schwärmen für ${plural(q, "Königin", "Königinnen")}` : "Noch zu früh"}</button></section>
      <p class="hint">${icon("shield")}<span>Punkte, Ränge, Serie, Tagebuch, Garten und Talente bleiben dabei immer unangetastet.</span></p>
      <h3>Hofstaat</h3><p class="sub">${F.freeQueens(f)} frei zum Vergeben. Vergebene Königinnen zählen weiter für den Ertrag.</p><div class="rs">${F.KRONEN.map((k) => { const r = F.krone(f, k.id), c = F.kroneCost(f, k), full = r >= k.max; return `<button data-k="${k.id}" data-a="fkrone|${k.id}" class="${full ? "full" : c > F.freeQueens(f) ? "poor" : ""}"><span class="ri">${icon(k.icon)}</span><span><b>${k.name}${k.max > 1 ? ` ${r}/${k.max}` : ""}</b>${k.text(full ? r : r + 1)}</span>${full ? icon("check") : `<span class="price">${icon("crown")}${c}</span>`}</button>`; }).join("")}</div>`;
  },
  erfolg() {
    const f = app.s.farm, t = F.titel(f);
    return `<section class="firma"><span>Dein Betrieb ist</span><h3>${t.name}</h3>${t.next ? `<div class="hp"><i style="width:${Math.min(100, (Math.log10(1 + f.ever) / Math.log10(1 + t.next[0])) * 100)}%"></i></div><p class="sub">Als Nächstes ${t.next[1]} bei ${fmt(t.next[0])} Nektar</p>` : ""}</section>
      <dl class="calc"><div><dt>Nektar insgesamt</dt><dd>${fmt(f.ever)}</dd></div><div><dt>Goldbienen gefangen</dt><dd>${f.st.bee}</dd></div><div><dt>Aufträge geliefert</dt><dd>${f.st.deal}</dd></div><div><dt>Punkte vom Markt</dt><dd>${f.pts.toLocaleString("de-DE")}</dd></div></dl>
      <h3>Abzeichen</h3><p class="sub">${f.ab.length} von ${F.ABZEICHEN.length}. Jedes bringt dauerhaft 3 % mehr Ertrag.</p><ul class="abz">${F.ABZEICHEN.map((a) => { const [v, z] = a.of(f), ok = f.ab.includes(a.id); return `<li class="${ok ? "on" : ""}">${icon(ok ? "medal" : "lock-simple")}<span><b>${a.name}</b>${a.text}${ok ? "" : ` (${fmt(Math.min(v, z))})`}</span></li>`; }).join("")}</ul>`;
  },
};

function driveInfo() {
  sheet("drive", () => { const f = app.s.farm, g = F.globalMult(f), d = g.drive, c = f.ctx, row = (n, t, v) => `<div><dt>${n}<span>${t}</span></dt><dd>${v}</dd></div>`; return `<p class="lead">Deine Betriebe laufen immer. Wie schnell, entscheidest du mit deinem Tag.</p><dl class="calc">${row("Tagesfortschritt", `${Math.round(c.prog * 100)} % vom Tagesziel, zählt bis 150 %`, pc(d.prog))}${row("Serie", `${plural(c.streak, "Tag", "Tage")}, zählt bis 30`, pc(d.streak))}${row("Unkraut", c.weeds ? `${plural(c.weeds, "Pflanze bremst", "Pflanzen bremsen")}. Gute Dinge zupfen sie raus` : "Alles sauber", pc(-d.weeds))}<div class="sum"><dt>Antrieb</dt><dd>${x(d.x)}</dd></div></dl><h3>Dazu kommt</h3><dl class="calc">${row("Schönheit", "Je mehr dein Garten wert ist, desto mehr Kundschaft", pc(g.beauty))}${row("Königinnen", "Aus dem Schwärmen", pc(g.queens))}${row("Abzeichen", "3 % für jedes", pc(g.badges))}${row("Forschung", "Für alle Betriebe", x(g.lab))}<div class="sum"><dt>Alles zusammen</dt><dd>${x(g.x)}</dd></div></dl><p class="sub">Jeder Betrieb hat außerdem ein Lieblingswetter und wächst mit einer deiner fünf Eigenschaften.</p>`; }, { title: "Antrieb" });
}
/** Einmalige Begrüßung mit Startkapital für alles, was schon geschafft ist. */
function gift() {
  const v = F.giftOf(app.ev.lifetime);
  sheet("farmGift", () => `<div class="giftart">${["f_stock", "f_beet", "f_pilz"].map((id) => thumb(F.betrieb(id), 50)).join("")}</div><p class="lead">Ab jetzt kannst du dir Betriebe auf die Insel holen. Sie machen mit der Zeit Nektar, auch wenn die App zu ist. Damit baust du sie aus, stellst Helfer ein und holst dir immer größere.</p><p class="lead">Je besser dein Tag, desto schneller laufen sie. Deine Punkte, Ränge und dein Garten bleiben, wie sie sind.</p><button class="btn wide" data-a="fgift">Startkapital nehmen ${cost(v)}</button>`, { title: "Deine Insel arbeitet jetzt" });
}

/* ---------- Kleines Kino ---------- */
export function fly(xy, text) { if (!xy || calm()) return; const e = document.createElement("div"); e.className = "float nk"; e.textContent = text; e.style.left = `${Math.max(8, Math.min(innerWidth - 110, xy.x - 30))}px`; e.style.top = `${xy.y}px`; document.body.append(e); setTimeout(() => e.remove(), 1100); }
function reap(id) {
  const ids = Object.keys(now().buf).filter((k) => (!id || k === id) && L.buf[k] >= 0.5); if (!ids.length) return;
  const b = { ...L.buf }; app.commit((s) => { for (const k of ids) F.reap(s.farm, k); }); sfx("coin"); if (app.view === "garten") ids.forEach((k, i) => setTimeout(() => { app.world?.gather(k); if (!isOpen("farm")) fly(app.world?.workXY(k), `+${fmt(b[k])}`); }, i * 70));
}
const can = (c) => { now(); if (L.n >= c) return true; sfx("no"); const miss = c - L.n - L.wait; toast(miss <= 0 ? "Reicht, sobald du deine Lager erntest." : L.rate > 0 ? `Dir fehlen ${fmt(c - L.n)} Nektar. Mit dem Tempo dauert das ${span(miss / L.rate)}.` : `Dir fehlen ${fmt(c - L.n)} Nektar.`, { ic: "clock-countdown" }); return false; };

on({
  farm: () => open(), ftab: (t) => { ui.tab = t; refreshSheets(); $("#sheets .sheet-body")?.scrollTo(0, 0); }, driveInfo,
  fgift: () => { app.commit((s) => { if (s.farm.gift) return; F.earn(s.farm, F.giftOf(app.ev.lifetime)); s.farm.gift = true; }); close("farmGift"); sfx("coin"); open("werk"); },
  fqty: (v) => app.commit((s) => { s.farm.qty = v === "max" ? "max" : +v; }), fauto: () => app.commit((s) => { s.farm.auto = !s.farm.auto; }),
  fbuy: (id) => {
    const b = F.betrieb(id); let ok = false; const old = F.lvl(app.s.farm, id), dry = structuredClone(app.s.farm); F.settle(dry); const k = F.amount(dry, b); if (!can(F.buyCost(dry, b, k))) return;
    app.commit((s) => { ok = F.buy(s.farm, id, k); if (ok) placeAll(s); }); if (!ok) return; const n = old + k, m = F.lastMile(n);
    if (!old) { sfx("up"); toast(itemOf(app.s, id) ? `${b.name} steht jetzt auf deiner Insel.` : `${b.name} arbeitet im Keller, bis auf der Insel Platz ist.`, { ic: "house-line" }); } else if (m > old) { sfx("goal"); app.world?.gather(id); toast(`${b.name} hat Stufe ${m} erreicht. Ertrag ${x(2 + 0.1 * F.krone(app.s.farm, "jubel"), 1)}!`, { ic: "arrow-fat-up", tone: "good" }); } else sfx("buy");
  },
  fhire: (id) => { const b = F.betrieb(id), f = app.s.farm, first = !f.hf[id], c = F.helperCost(f, b); if (c == null || !can(c)) return; app.commit((s) => F.hire(s.farm, id)); sfx("up"); toast(first ? `${b.helper} fängt an und erntet ab jetzt von allein.` : `${b.helper} ist jetzt Rang ${app.s.farm.hf[id]}. Ertrag +25 %.`, { ic: "users-three" }); },
  fres: (id) => { const r = F.FORSCHUNG.find((q) => q.id === id); if (!can(r.cost)) return; app.commit((s) => F.research(s.farm, id)); sfx("buy"); toast(`${r.name}: ${r.text}`, { ic: "magic-wand" }); },
  freap: (id) => reap(id), reapAll: () => reap(), fshow: (id) => { const it = itemOf(app.s, id); if (!it) return; closeAll(); app.go("garten"); app.world?.focus(it); app.pickItem(it.id); },
  fplace: () => { const n = app.s.garden.items.length; app.commit(placeAll); if (app.s.garden.items.length > n) { sfx("buy"); toast("Hat geklappt, steht auf der Insel.", { ic: "island" }); } else toast("Noch kein Platz. Verkauf etwas oder vergrößere die Insel.", { ic: "island" }); },
  fchest: () => { if (!chestReady()) return; let v = 0; app.commit((s) => { v = F.chestOf(s.farm, app.ev.streak); F.earn(s.farm, v); s.farm.chest = app.today; s.farm.st.chest++; }); sfx("goal"); app.world?.party(); toast(`${fmt(v)} Nektar aus der Zielkiste`, { ic: "gift", tone: "good" }); },
  fdeal: (i) => { const d = F.deals(app.s.farm)[+i]; if (d.goal && !app.ev.day.met) { sfx("no"); return toast("Dieser Auftrag geht erst raus, wenn dein Tagesziel steht.", { ic: "lock-simple" }); } if (!can(d.cost)) return; let p = 0; app.commit((s) => { p = F.deliver(s.farm, +i, app.ev.day.met); }); if (p) { sfx("coin"); toast(`Geliefert. ${p} Punkte für deinen Garten.`, { ic: "coins" }); } },
  fkrone: (id) => { const k = F.KRONEN.find((q) => q.id === id), f = app.s.farm; if (F.krone(f, id) >= k.max) return; if (F.kroneCost(f, k) > F.freeQueens(f)) { sfx("no"); return toast("Dafür fehlen dir freie Königinnen. Die gibt es beim Schwärmen.", { ic: "crown" }); } app.commit((s) => F.crown(s.farm, id)); sfx("up"); },
  fswarm: async () => {
    const q = F.queensFor(app.s.farm.all); if (!q || !(await ask({ title: "Schwärmen?", text: `Nektar, Stufen, Helfer und Forschung deiner Betriebe beginnen neu. Dafür bekommst du ${plural(q, "Königin", "Königinnen")} und damit ${pc(q * 0.04)} Ertrag für immer. Punkte, Ränge, Serie, Garten und alles andere bleiben.`, yes: "Schwärmen", no: "Noch nicht" }))) return;
    let got = 0; app.commit((s) => { const f = s.farm; for (const it of s.garden.items) if (F.betrieb(it.type)) f.pos[it.type] = { x: it.x, z: it.z, r: it.r, c: it.c }; got = F.swarm(f); if (got) s.garden.items = s.garden.items.filter((it) => !F.betrieb(it.type)); }); if (got) { ui.tab = "schwarm"; enqueue({ kind: "swarm", q: got, all: app.s.farm.q }); }
  },
  goldbee: () => catchBee(),
});

/* ---------- Goldbiene ---------- */
let nextBee = 0, bee = null;
const plan = () => { nextBee = Date.now() + (100 + Math.random() * 140) * 1000 / (F.has(app.s.farm, "biene1") ? 2 : 1); };
function catchBee() {
  if (bee) { const r = bee.getBoundingClientRect(); fly({ x: r.x, y: r.y }, "Gefangen!"); bee.remove(); bee = null; } let r; app.commit((s) => { r = F.bee(s.farm, Math.random()); }); sfx("goal"); plan();
  toast(r.kind === "boost" ? `Goldbiene: ${r.s} Sekunden lang fünffacher Ertrag!` : `Goldbiene: ${fmt(r.v)} Nektar`, { ic: "sparkle", tone: "good" });
}
function beeTick(free) {
  const f = app.s.farm; if (!free || !Object.keys(f.lvl).length) { if (bee && !free) { bee.remove(); bee = null; plan(); } return; } if (!nextBee) return plan(); if (bee || Date.now() < nextBee) return; if (F.krone(f, "biene")) return catchBee();
  const el = (bee = document.createElement("button")); el.id = "goldbee"; el.dataset.a = "goldbee"; el.setAttribute("aria-label", "Goldbiene fangen"); el.style.setProperty("--y", `${24 + Math.random() * 30}%`);
  el.innerHTML = `<svg viewBox="0 0 64 64" aria-hidden="true"><g class="w"><ellipse cx="25" cy="19" rx="9" ry="15" transform="rotate(-24 25 19)"/><ellipse cx="38" cy="18" rx="9" ry="15" transform="rotate(16 38 18)"/></g><ellipse cx="31" cy="38" rx="20" ry="14" fill="#ffc21a"/><path d="M24 25.500c-3 8-3 17 0 25M34 24c-3 9-3 19 0 28" stroke="#3a2208" stroke-width="5" fill="none"/><circle cx="49" cy="35" r="9" fill="#3a2208"/><circle cx="52" cy="33" r="2.600" fill="#fff"/></svg>`;
  document.body.append(el); sfx("tick"); el.addEventListener("animationend", (e) => { if (e.target === el) { el.remove(); if (bee === el) { bee = null; plan(); } } });
}

/* ---------- Takt: Anzeige läuft mit, ohne zu speichern ---------- */
let beat = 0, greeted = false;
export function tick() {
  if (!app.s?.seen.intro || document.hidden) return; const f = app.s.farm, seen = app.view === "garten" || isOpen("farm"); beat++;
  if (beat % 20 === 0 && f.auto && f.gift && (F.krone(f, "einkauf") || F.krone(f, "labor"))) { const dry = structuredClone(f); F.settle(dry); if (F.automate(dry)) app.commit((s) => { F.automate(s.farm); placeAll(s); }); }
  const free = app.view === "garten" && f.gift && !busy() && !$("#sheets").children.length && !$(".dock.edit") && !document.body.classList.contains("nonav"); beeTick(free);
  if (!f.gift && !greeted && app.view === "garten" && !busy() && !$("#sheets").children.length) hello(); if (!seen) return;
  const l = now(); app.world?.setWorks(l.fill, f.hf); const val = { n: l.n, wait: l.wait };
  for (const e of document.querySelectorAll("[data-live]")) { const [k, id] = e.dataset.live.split("|"), t = k === "rate" ? `+${fmt(l.rate)}/s${l.boosted > 1 ? ` (${x(l.boosted, 0)})` : ""}` : fmt(k === "buf" ? l.buf[id] || 0 : val[k]); if (e.textContent !== t) e.textContent = t; }
  for (const e of document.querySelectorAll("[data-bar]")) e.style.width = `${(l.fill[e.dataset.bar] || 0) * 100}%`;
  $(".hud")?.classList.toggle("boost", l.boosted > 1); const r = $(".reapall"); if (r) r.hidden = !(l.wait >= 1); if (beat % 5 === 0 && isOpen("farm")) refreshSheets();
}
/** Zeit seit dem letzten Mal gutschreiben. */
export function catchUp() { const f = app.s.farm, t = Date.now(), old = F.live(f, f.t).wait, sec = f.t ? (t - f.t) / 1000 : 0; return { sec, old, made: F.settle(f, t) }; }
/** Nach dem Öffnen der App: was in der Zwischenzeit passiert ist. */
export function welcome({ sec, made, old }) { const w = Math.max(0, now().wait - old); if (sec > 900 && made + w >= 1) toast(`In ${span(sec)} haben deine Betriebe gearbeitet: ${fmt(made + w)} Nektar${w > made ? " warten im Lager" : ""}.`, { ic: "house-line", btn: "Hin", ms: 6500, on: () => app.go("garten") }); }
/** Beim ersten Besuch im Garten. */
export function hello() { if (!app.s.farm.gift && app.s.seen.intro && !busy()) { greeted = true; gift(); } }
