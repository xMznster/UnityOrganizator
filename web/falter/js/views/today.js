// Falter – Ansicht "Heute": abhaken, Ausrutscher, Aufgaben, Plage, Erfolge, Notiz, Geld.
import { app } from "../ctx.js";
import { icon, esc, on, sheet, toast, plural, $, calm } from "../ui.js";
import { sfx } from "../sfx.js";
import { bloom, bud, thorns, stem, dayBloom, price, seedMark } from "../emblems.js";
import { addDays, monday, longDate, weekday, WEEKDAYS, tapHabit, activeHabits, countOf, ensureDay, dayOf, canEdit, diffDays, EDIT_DAYS, hash } from "../model.js";
import { comboBonus, nextCombo, gainParts, JOURNAL } from "../score.js";
import { harvestOf } from "../catalog.js";
import { reward, fmt } from "../farm.js";
import { badge } from "./farm.js";

const pct = (v) => `${(v * 100).toLocaleString("de-DE", { maximumFractionDigits: 1 })} %`;
const MOODS = [["smiley-angry", "Mies"], ["smiley-sad", "Zäh"], ["smiley-meh", "Geht so"], ["smiley", "Gut"], ["smiley-wink", "Stark"]];
export const dayTitle = (d) => { const n = diffDays(d, app.today); return n === 0 ? "Heute" : n === 1 ? "Gestern" : n === 2 ? "Vorgestern" : WEEKDAYS[weekday(d)]; };

function tile(h, d, lock) {
  const n = countOf(app.s, d, h.id), neg = h.k === "neg", e = app.s.days[d]?.log.find((x) => x.h === h.id), p = e ? e.p : h.p;
  return `<button class="tile ${neg ? "neg" : "pos a-" + h.a}${n ? " on" : ""}" data-k="${h.id}" data-a="tap|${h.id}" aria-pressed="${n > 0}" ${lock ? "disabled" : ""}>
    ${neg ? thorns(h.id) : `<span class="bw">${bloom(h.id, "", 19)}</span>`}
    <span class="ti">${icon(h.icon)}</span><span class="tp">${neg ? "−" : "+"}${p * Math.max(1, n)}</span><span class="tn">${esc(h.name)}</span>
    ${h.max > 1 ? `<span class="tc" aria-label="${n} von ${h.max}">${Array.from({ length: h.max }, (_, i) => `<i class="${i < n ? "on" : ""}"></i>`).join("")}</span>` : ""}</button>`;
}

export function render() {
  const { s, ev, today, sel } = app, d = ev.days[sel] || ev.days[today], isToday = sel === today, raw = dayOf(s, sel), lock = !canEdit(sel, today), wk = monday(sel), pos = activeHabits(s, "pos"), neg = activeHabits(s, "neg"), week = ev.weeks[wk], late = isToday && new Date().getHours() < s.settings.dayStart;
  const shown = (list) => (lock || !isToday ? s.habits.filter((h) => h.k === list[0]?.k && (!h.off || countOf(s, sel, h.id))) : list), nc = nextCombo(d.n), hv = d.met && !d.harvested && isToday ? harvestOf(s) : 0, b = week?.boss;
  const strip = Array.from({ length: 7 }, (_, i) => { const k = addDays(wk, i), x = ev.days[k], fut = k > today; return `<button data-a="day|${k}" class="${k === sel ? "sel" : ""}${k === today ? " today" : ""}" ${fut ? "disabled" : ""} aria-label="${longDate(k)}${x ? `, ${x.total} Punkte` : ""}">${dayBloom(x?.blade || 0, fut ? "fut" : "")}<span>${WEEKDAYS[i].slice(0, 2)}</span></button>`; }).join("");
  return `<div class="stage" data-a="stage"></div>
  <header class="top"><button class="round" data-a="day|${addDays(sel, -1)}" aria-label="Tag zurück">${icon("caret-left")}</button><div class="dt"><b>${dayTitle(sel)}</b><span>${longDate(sel)}</span></div><button class="round" data-a="day|${addDays(sel, 1)}" ${isToday ? "disabled" : ""} aria-label="Tag vor">${icon("caret-right")}</button><button class="wallet${ev.wallet < 0 ? " debt" : ""}" data-a="walletInfo" aria-label="Guthaben">${seedMark}<b data-num="${ev.wallet}">${ev.wallet.toLocaleString("de-DE")}</b></button></header>
  <div class="panel">
    ${late ? `<p class="hint">${icon("moon")}Es ist nach Mitternacht. Bis ${s.settings.dayStart} Uhr zählt alles noch für ${WEEKDAYS[weekday(today)]}.</p>` : ""}
    ${lock ? `<p class="hint">${icon("lock-simple")}Dieser Tag ist abgeschlossen. Nachtragen geht bis zu ${EDIT_DAYS} Tage zurück.</p>` : ""}
    <section class="score${d.met ? " met" : ""}"><div class="bigrow"><b class="big${d.total < 0 ? " minus" : ""}" data-num="${d.total}">${d.total.toLocaleString("de-DE")}</b><div class="of"><span>von ${d.goal} Punkten</span><strong>${d.met ? "Ziel geschafft" : `noch ${d.goal - d.total}`}</strong></div><button class="mult" data-a="mult" aria-label="Multiplikator erklären"><b>×${d.mult.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</b><span>${ev.streak ? plural(ev.streak, "Tag", "Tage") + " Serie" : "keine Serie"}</span></button></div>${stem(d.total / d.goal)}</section>
    <nav class="days" aria-label="Woche">${strip}</nav>
    ${hv ? `<button class="harvest" data-a="harvest">${icon("grains")}<span><b>Ernte einholen</b>Dein Garten hat etwas abgeworfen</span>${price(hv)}</button>` : ""}
    ${isToday && !s.farm.gift ? `<button class="harvest" data-a="go|garten">${icon("house-line")}<span><b>Neu: Deine Insel arbeitet</b>Hol dir Betriebe und dein Startkapital</span>${icon("caret-right")}</button>` : isToday && badge() ? `<button class="harvest" data-a="fchest">${icon("gift")}<span><b>Zielkiste öffnen</b>Nektar für deine Betriebe</span>${icon("caret-right")}</button>` : ""}
    <section><div class="head"><h2>Gut für dich</h2><button class="link" data-a="habits|pos">Anpassen</button></div>
      ${pos.length ? `<p class="sub">${d.n >= 10 ? `Kombo voll: ${pct(comboBonus(d.n))} auf alles.` : nc ? `${d.n ? `${d.n} erledigt. ` : ""}Noch ${nc - d.n} bis ${pct(comboBonus(nc))} Kombo-Bonus.` : ""}</p>` : ""}
      <div class="tiles">${shown(pos).map((h) => tile(h, sel, lock)).join("")}${lock ? "" : `<button class="tile add" data-k="addpos" data-a="habitNew|pos">${icon("plus")}<span class="tn">Eigenes anlegen</span></button>`}</div></section>
    <section><div class="head"><h2>Ausrutscher</h2><button class="link" data-a="habits|neg">Anpassen</button></div>
      <p class="sub">${d.negN ? `Kostet dich heute ${d.negPts} Punkte und lässt Unkraut wachsen.` : d.n >= 4 ? "Weiße Weste: 15 Punkte extra, solange hier nichts blüht." : "Bleibt hier alles leer, gibt es ab vier guten Dingen 15 Punkte extra."}</p>
      <div class="tiles">${shown(neg).map((h) => tile(h, sel, lock)).join("")}${lock ? "" : `<button class="tile add" data-k="addneg" data-a="habitNew|neg">${icon("plus")}<span class="tn">Eigenes anlegen</span></button>`}</div></section>
    ${d.quests.length ? `<section><div class="head"><h2>Aufgaben${isToday ? " für heute" : ""}</h2></div><ul class="quests">${d.quests.map((q) => `<li class="${q.done ? "done" : q.failed ? "failed" : ""}"><span class="qi">${icon(q.done ? "check" : q.failed ? "x" : "target")}</span><span><b>${q.name}</b>${q.text}${q.prog && !q.done ? `<em>${Math.min(...q.prog)} von ${q.prog[1]}</em>` : ""}</span><strong>+${q.p}</strong></li>`).join("")}</ul></section>` : ""}
    ${b && isToday ? bossCard(b) : ""}
    <section class="wins"><div class="head"><h2>Erfolgsmomente</h2></div><p class="sub">Was lief heute gut? Jeder bringt ${JOURNAL.win} Punkte, bis zu ${JOURNAL.winMax} am Tag.</p>
      <ol>${raw.wins.map((w, i) => `<li data-k="w${i}${hash(w)}"><span>${esc(w)}</span>${lock ? "" : `<button class="round sm" data-a="winDel|${i}" aria-label="Löschen">${icon("x")}</button>`}</li>`).join("")}</ol>
      ${lock ? (raw.wins.length ? "" : `<p class="none">Nichts eingetragen.</p>`) : `<form data-s="winAdd" class="line"><input id="win" maxlength="300" placeholder="${raw.wins.length ? "Noch einer" : "Zum Beispiel: Bug nach drei Tagen gefunden"}" autocomplete="off" enterkeyhint="done"><button class="round fill" aria-label="Hinzufügen">${icon("plus")}</button></form>`}</section>
    <section class="note"><div class="head"><h2>Notiz</h2><span class="sub">ab 20 Zeichen +${JOURNAL.note}</span></div><textarea id="note" data-i="note" data-c="noteEnd" rows="4" ${lock ? "readonly" : ""} placeholder="Wie war der Tag wirklich?">${esc(raw.note)}</textarea>
      <div class="moods" role="group" aria-label="Stimmung">${MOODS.map(([ic, n], i) => `<button data-a="mood|${i + 1}" class="${raw.mood === i + 1 ? "on" : ""}" aria-pressed="${raw.mood === i + 1}" ${lock ? "disabled" : ""}>${icon(ic)}<span>${n}</span></button>`).join("")}</div></section>
    <section class="money"><div class="head"><h2>Verdient</h2><span class="sub">1 Punkt je ${s.settings.euroPer.toLocaleString("de-DE")} €</span></div>
      <div class="line"><label class="eur"><input id="eur" inputmode="decimal" data-c="eur" value="${raw.eur ? raw.eur.toLocaleString("de-DE", { useGrouping: false }) : ""}" placeholder="0" ${lock ? "readonly" : ""} aria-label="Verdientes Geld in Euro"><span>€</span></label>${lock ? "" : [5, 20, 100].map((n) => `<button class="btn ghost sm" data-a="eurAdd|${n}">+${n}</button>`).join("")}</div><p class="sub">${d.money ? `Bringt ${d.money} ${d.money === 1 ? "Punkt" : "Punkte"}, dazu kommt dein Multiplikator.` : `Höchstens ${s.settings.euroCap} Punkte am Tag.`}</p></section>
    <p class="foot">Alles ist gespeichert. Bis morgen.</p>
  </div>`;
}
export function bossCard(b) {
  const dead = !!b.dead; return `<section class="boss${dead ? " dead" : ""}"><div class="head"><h2>${dead ? `${b.name} besiegt` : b.name}</h2><span class="sub">Plage der Woche</span></div><p class="quote">${dead ? "Der Garten hat diese Woche Ruhe." : `„${b.line}“`}</p><div class="hp" role="img" aria-label="${b.hp} von ${b.max} Leben"><i style="width:${(b.hp / b.max) * 100}%"></i></div><p class="sub">${dead ? `Belohnung: ${b.reward} Punkte` : `Noch ${b.hp.toLocaleString("de-DE")} von ${b.max.toLocaleString("de-DE")}. Deine guten Punkte treffen sie, Ausrutscher heilen sie. Beute: ${b.reward}.`}</p></section>`;
}
function float(el, text, bad) { if (!el || calm()) return; const r = el.getBoundingClientRect(), f = document.createElement("div"); f.className = `float${bad === true ? " bad" : bad ? ` ${bad}` : ""}`; f.textContent = text; f.style.left = `${bad === "nk" ? r.left + 14 : r.right - 40}px`; f.style.top = `${r.top + 6}px`; document.body.append(f); setTimeout(() => f.remove(), 1100); }

const isToday = (d) => d === app.today;
const COLORS = { koerper: "#ff5a3c", geist: "#5aa7ff", herz: "#ff8fc0", wille: "#ffb800", werk: "#b58cff" };
const LINES = {
  met: ["Ziel steht. Jetzt wird es Kür.", "Schau, da fliegt einer. Du bist ihm nicht mal nachgelaufen.", "So sieht ein guter Tag aus."],
  minus: ["Unkraut zupfen hilft. Eine gute Sache nach der anderen.", "Ein schlechter Tag macht noch keinen schlechten Garten."],
  weeds: ["Hier wächst Unkraut. Jede gute Sache zupft eins raus."],
  streak: ["Serie läuft. Nicht heute aufhören.", "Du musst keine Lust haben. Du musst nur anfangen."],
  base: ["Lauf keinen Schmetterlingen nach. Bau den Garten.", "Fang mit dem an, worauf du am wenigsten Lust hast.", "Klein ist egal. Jeden Tag ist wichtig.", "Handy weg, Hände in die Erde."],
};
export const coachLine = () => { const { ev } = app, d = ev.day, k = d.total < 0 ? "minus" : d.met ? "met" : ev.weeds > 4 ? "weeds" : ev.streak > 2 && Math.random() < 0.5 ? "streak" : "base"; return LINES[k][Math.floor(Math.random() * LINES[k].length)]; };

on({
  day: (k) => { if (k > app.today || k < app.s.created && !app.s.days[k] && diffDays(k, app.today) > EDIT_DAYS) return toast("Davor gibt es noch keinen Garten."); app.sel = k; app.render(); },
  tap: (id, el) => {
    const h = app.s.habits.find((x) => x.id === id); if (!canEdit(app.sel, app.today)) return;
    let nk = 0; const old = app.ev, was = old.days[app.sel] || { total: 0, clean: 0, quests: [], met: false }, n = app.commit((s) => { const c = tapHabit(s, app.sel, id); if (c && h.k === "pos" && app.sel === app.today) nk = reward(s.farm, app.today, id, c, h.p); return c; }), day = app.ev.days[app.sel], p = countOf(app.s, app.sel, id) ? app.s.days[app.sel].log.find((x) => x.h === id).p : h.p, g = gainParts(was, day, p);
    if (n && h.k === "pos" && g.parts.length) toast(`${isToday(app.sel) && !was.met && day.met ? "Tagesziel geschafft! " : ""}${h.name} +${p}, ${g.parts.map(([t, v]) => `${t} ${v < 0 ? "−" : "+"}${Math.abs(v)}`).join(", ")}`, { ic: "plus", ms: 4500 });
    if (n && h.k === "pos") { sfx("good", app.ev.days[app.sel].n - 1); app.world?.good(COLORS[h.a]); float(el, `+${g.all}`); if (nk) setTimeout(() => float(el, `+${fmt(nk)} Nektar`, "nk"), 260); } else if (n) { sfx("bad"); app.world?.bad(); float(el, `−${h.p}`, true); } else sfx("undo");
  },
  harvest: (_, el) => { const v = harvestOf(app.s); app.commit((s) => { ensureDay(s, app.today).hv = v; }); sfx("coin"); app.world?.reap(); toast(`${v} Punkte geerntet`, { ic: "grains" }); },
  winAdd: () => { const i = $("#win"), v = i.value.trim(); if (!v) return; i.value = ""; app.commit((s) => ensureDay(s, app.sel).wins.push(v)); sfx("good", app.s.days[app.sel].wins.length); },
  winDel: (i) => app.commit((s) => ensureDay(s, app.sel).wins.splice(+i, 1)),
  note: (_, el) => { const v = el.value; app.quiet((s) => { ensureDay(s, app.sel).note = v; }); el.style.height = "auto"; el.style.height = `${Math.min(420, el.scrollHeight + 2)}px`; },
  noteEnd: () => app.commit(() => {}),
  mood: (n) => app.commit((s) => { const d = ensureDay(s, app.sel); d.mood = d.mood === +n ? 0 : +n; }),
  eur: (_, el) => { const v = parseFloat(el.value.replace(/\./g, "").replace(",", ".")) || 0, clean = Math.min(1e6, Math.max(0, Math.round(v * 100) / 100)); app.commit((s) => { ensureDay(s, app.sel).eur = clean; }); },
  eurAdd: (n) => { app.commit((s) => { const d = ensureDay(s, app.sel); d.eur = Math.round((d.eur + +n) * 100) / 100; }); sfx("coin"); },
  mult: () => { const d = app.ev.days[app.sel]; sheet("mult", () => `<p class="lead">Alles Gute wird mit deinem Multiplikator malgenommen. Ausrutscher kosten immer den vollen Preis. Auf der Kachel steht der Grundwert, der Bonus kommt obendrauf.</p><dl class="calc"><div><dt>Serie<span>${plural(d.before, "Tag", "Tage")} am Stück das Ziel erreicht, zählt bis 20</span></dt><dd>+${pct(d.streakB)}</dd></div><div><dt>Kombo<span>${plural(d.n, "gute Sache", "gute Sachen")} heute. Stufen bei 4, 6, 8 und 10</span></dt><dd>+${pct(d.comboB)}</dd></div><div><dt>Rückenwind<span>kommt vom Windrad der letzten Woche</span></dt><dd>+${pct(d.wind)}</dd></div></dl><h3>So entsteht dein Tageswert</h3><dl class="calc">${dayOf(app.s, app.sel).log.map((e) => [e, app.s.habits.find((h) => h.id === e.h)]).filter(([, h]) => h?.k === "pos").map(([e, h]) => `<div><dt>${esc(h.name)}${e.n > 1 ? ` ${e.n}×` : ""}</dt><dd>${e.p * e.n}</dd></div>`).join("")}<div><dt>Erfolge und Notiz</dt><dd>${d.journal}</dd></div><div><dt>Geld</dt><dd>${d.money}</dd></div><div><dt>mal ${d.mult.toLocaleString("de-DE", { maximumFractionDigits: 3 })}</dt><dd>${d.good}</dd></div><div><dt>Weiße Weste</dt><dd>+${d.clean}</dd></div>${d.quests.filter((q) => q.done).map((q) => `<div><dt>Aufgabe „${q.name}“<span>${q.text}</span></dt><dd>+${q.p}</dd></div>`).join("")}<div><dt>Ausrutscher</dt><dd>−${d.negPts}</dd></div><div class="sum"><dt>Zusammen</dt><dd>${d.total}</dd></div></dl>${app.ev.jokersLeft > 0 ? `<p class="hint">${icon("umbrella")}Dein Regenschirm fängt diesen Monat noch ${plural(app.ev.jokersLeft, "verpassten Tag", "verpasste Tage")} ab.</p>` : ""}`, { title: "Multiplikator" }); },
  walletInfo: () => { const { ev, s } = app; sheet("wallet", () => `<p class="lead">Mit diesen Punkten kaufst du im Garten ein. Ausgegeben ist ausgegeben, für deine Ränge zählen sie trotzdem weiter.</p><dl class="calc"><div><dt>Startkapital</dt><dd>200</dd></div><div><dt>An allen Tagen verdient</dt><dd>${ev.lifetime.toLocaleString("de-DE")}</dd></div><div><dt>Ernte</dt><dd>+${ev.harvest.toLocaleString("de-DE")}</dd></div><div><dt>Belohnungen</dt><dd>+${ev.claimed.toLocaleString("de-DE")}</dd></div><div><dt>Marktaufträge</dt><dd>+${s.farm.pts.toLocaleString("de-DE")}</dd></div><div><dt>Im Garten ausgegeben</dt><dd>${s.spent <= 0 ? "+" : "−"}${Math.abs(Math.round(s.spent)).toLocaleString("de-DE")}</dd></div><div class="sum"><dt>Guthaben</dt><dd>${ev.wallet.toLocaleString("de-DE")}</dd></div></dl>${ev.wallet < 0 ? `<p class="hint">${icon("warning")}Du bist im Minus. Erst wieder über null kommen, dann einkaufen.</p>` : ""}<button class="btn" data-a="toShop">In den Laden</button>`, { title: "Guthaben" }); },
});
