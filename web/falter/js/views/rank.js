// Falter – Ansicht "Rang": Woche (Windrad), Monat (Falter-Leiter), Jahr (Jahresringe). Drei Ränge, drei Spielregeln.
import { app } from "../ctx.js";
import { icon, on, sheet, plural } from "../ui.js";
import { rankMark, pinwheel, rings } from "../emblems.js";
import { monday, monthKey, yearKey, monthName, weekNumber, weekday, daysInMonth } from "../model.js";
import { STEPS, TIERS, WINDS, TREES, ONE_RULES } from "../score.js";
import { bossCard } from "./today.js";

const ui = { tab: "monat" }; export const setTab = (t) => (ui.tab = t);
const n = (v) => Math.round(v).toLocaleString("de-DE"), pc = (v) => `${Math.round(v * 100)} %`;

export function render() {
  return `<div class="page rank"><header class="ph"><h1>Rang</h1><nav class="seg" role="tablist">${[["woche", "Woche"], ["monat", "Monat"], ["jahr", "Jahr"]].map(([k, t]) => `<button role="tab" aria-selected="${ui.tab === k}" class="${ui.tab === k ? "on" : ""}" data-a="rTab|${k}">${t}</button>`).join("")}</nav></header><div data-k="${ui.tab}">${{ woche: week, monat: month, jahr: year }[ui.tab]()}</div></div>`;
}

/* ---------- Monat ---------- */
function month() {
  const { ev, today } = app, k = monthKey(today), m = ev.months[k], r = m.rank, left = daysInMonth(k) - +today.slice(8), past = Object.keys(ev.months).filter((x) => x < k && ev.months[x].days).sort().reverse(), per = r.next ? Math.ceil(r.missing / Math.max(1, left + 1)) : 0;
  return `<section class="hero t${r.ti}">${rankMark(r, { cls: "xl", flap: true })}<h2>${r.name}</h2><p class="pts"><b data-num="${m.points}">${n(m.points)}</b> Punkte im ${monthName(k)}</p>
      ${r.next ? `<div class="bar"><i style="width:${r.prog * 100}%"></i></div><p class="sub">Noch ${n(r.missing)} bis ${r.next.name}. ${left ? `Das sind ${n(per)} am Tag, ${plural(left + 1, "Tag", "Tage")} hast du.` : "Heute ist der letzte Tag."}</p>` : `<p class="sub">Höher geht es nicht. Bleib oben.</p>`}</section>
    <section><div class="head"><h2>Die Ranke</h2></div><p class="sub">Alle Punkte des Monats zählen, auch die, die du im Garten ausgibst. Am Monatsende gibt es die Belohnung deiner Liga, dann startest du wieder unten.</p>
    <ol class="ladder">${[...STEPS].reverse().map((s, ri) => { const i = STEPS.length - 1 - ri, st = i < r.i ? "past" : i === r.i ? "cur" : i === r.i + 1 ? "next" : ""; return `<li class="${st} t${s.ti} ${i % 2 ? "l" : "r"}${s.tier === "one" ? " one" : ""}"><span class="node"></span>${rankMark(s)}<div><b>${s.name}</b><span>${n(s.at)} Punkte</span>${s.pips === 1 || s.tier === "one" ? `<span>Belohnung ${n(TIERS[s.ti].reward)}</span>` : ""}${s.tier === "one" ? `<ul class="rules"><li class="${m.good >= ONE_RULES.goodDays ? "ok" : ""}">${icon(m.good >= ONE_RULES.goodDays ? "check" : "minus")}${ONE_RULES.goodDays} Tage mit erreichtem Ziel (${m.good})</li><li class="${m.slips <= ONE_RULES.slips ? "ok" : ""}">${icon(m.slips <= ONE_RULES.slips ? "check" : "x")}höchstens ${ONE_RULES.slips} Tage mit Ausrutschern (${m.slips})</li></ul>` : ""}</div></li>`; }).join("")}</ol></section>
    <section><div class="head"><h2>Schaukasten</h2></div>${past.length ? `<div class="case">${past.map((x) => { const p = ev.months[x]; return `<button data-a="monthInfo|${x}"><i class="pin"></i>${rankMark(p.rank)}<b>${p.rank.name}</b><span>${monthName(x)} ${x.slice(0, 4)}</span></button>`; }).join("")}</div>` : `<p class="none">Hier hängt ab nächstem Monat dein erster Falter hinter Glas.</p>`}</section>`;
}
const monthInfo = (x) => { const m = app.ev.months[x]; if (!m) return; sheet("mi", () => `<div class="hero t${m.rank.ti} flat">${rankMark(m.rank, { cls: "lg" })}<h2>${m.rank.name}</h2></div><dl class="calc"><div><dt>Punkte</dt><dd>${n(m.points)}</dd></div><div><dt>Tage mit erreichtem Ziel</dt><dd>${m.good}</dd></div><div><dt>Gute Dinge</dt><dd>${n(m.deeds)}</dd></div><div><dt>Tage mit Ausrutschern</dt><dd>${m.slips}</dd></div><div><dt>Verdient</dt><dd>${m.eur.toLocaleString("de-DE", { maximumFractionDigits: 2 })} €</dd></div></dl>`, { title: `${monthName(x)} ${x.slice(0, 4)}` }); };

/* ---------- Woche ---------- */
function week() {
  const { ev, today } = app, k = monday(today), w = ev.weeks[k], r = w.rank, i = weekday(today), past = Object.keys(ev.weeks).filter((x) => x < k).sort().reverse().slice(0, 12), blades = w.blades, max = w.force - (blades[i] || 0) + (7 - i) * 3;
  return `<section class="hero wind">${pinwheel(blades, i, w.force)}<h2>${r.name}</h2><p class="pts">Windstärke <b data-num="${w.force}">${w.force}</b> von 21</p><p class="sub">${r.next ? (max >= r.next.at ? `Noch ${r.next.at - w.force} bis ${r.next.name}.` : `${r.next.name} ist diese Woche nicht mehr drin. Halt, was du hast.`) : "Mehr Wind geht nicht."}</p></section>
    <section><div class="head"><h2>So dreht es sich</h2></div><p class="sub">In der Woche zählen keine Punkte, nur Beständigkeit. Jeder Tag ist ein Flügel mit drei Feldern:</p>
      <ul class="three"><li><i class="s0"></i><span><b>Innen</b>Tagesziel erreicht</span></li><li><i class="s1"></i><span><b>Mitte</b>fünf oder mehr gute Dinge</span></li><li><i class="s2"></i><span><b>Außen</b>kein einziger Ausrutscher</span></li></ul></section>
    <section><div class="head"><h2>Rückenwind</h2></div><p class="sub">Der Wind dieser Woche schiebt dich durch die nächste. Aktuell bläst +${pc(w.boost)} von letzter Woche.</p><ol class="winds">${WINDS.map((x, j) => `<li class="${j === r.i ? "cur" : j < r.i ? "past" : ""}"><span>${x.at}</span><b>${x.name}</b><em>${x.boost ? `+${pc(x.boost)} nächste Woche` : "kein Bonus"}</em></li>`).join("")}</ol></section>
    ${bossCard(w.boss)}
    <section><div class="head"><h2>Letzte Wochen</h2></div>${past.length ? `<ul class="weeks">${past.map((x) => { const p = ev.weeks[x]; return `<li><span>KW ${weekNumber(x)}</span><span class="wb" aria-label="Windstärke ${p.force}">${Array.from({ length: 7 }, (_, j) => `<i style="height:${15 + (p.blades[j] || 0) * 28}%" class="${p.blades[j] ? "on" : ""}"></i>`).join("")}</span><b>${p.rank.name}</b><em>${p.force}</em></li>`; }).join("")}</ul>` : `<p class="none">Das ist deine erste Woche.</p>`}</section>`;
}

/* ---------- Jahr ---------- */
function year() {
  const { ev, today } = app, k = yearKey(today), y = ev.years[k], r = y.rank, past = Object.keys(ev.years).filter((x) => x < k).sort().reverse();
  return `<section class="hero tree">${rings(y, k, monthKey(today))}<h2>${r.name}</h2><p class="pts"><b data-num="${r.score}">${n(r.score)}</b> Wuchs in ${k}</p>${r.next ? `<div class="bar"><i style="width:${r.prog * 100}%"></i></div><p class="sub">Noch ${n(r.next.at - r.score)} bis ${r.next.name}.</p>` : `<p class="sub">Größer wächst kein Baum.</p>`}</section>
    <section><div class="head"><h2>So wächst er</h2></div><p class="sub">Der Jahresbaum schrumpft nie. Ein mieser Monat gibt nur einen dünnen Ring. Jeder Tag mit erreichtem Ziel bringt 2 Wuchs, jede Stufe auf der Monatsranke 10. Er steht hinten auf deiner Insel.</p>
      <ol class="winds trees">${TREES.map((t, j) => `<li class="${j === r.i ? "cur" : j < r.i ? "past" : ""}"><span>${n(t.at)}</span><b>${t.name}</b><em>${j ? `Belohnung ${n(j * 200)}` : "Anfang"}</em></li>`).join("")}</ol></section>
    <section><div class="head"><h2>Die Ringe</h2></div><div class="case small">${Object.keys(y.months).sort().reverse().map((x) => `<button data-a="monthInfo|${x}">${rankMark(y.months[x].rank)}<b>${monthName(x)}</b><span>${plural(y.months[x].good, "guter Tag", "gute Tage")}</span></button>`).join("")}</div></section>
    ${past.length ? `<section><div class="head"><h2>Frühere Jahre</h2></div><ul class="weeks">${past.map((x) => `<li><span>${x}</span><b>${ev.years[x].rank.name}</b><em>${n(ev.years[x].score)}</em></li>`).join("")}</ul></section>` : ""}`;
}
export function mounted(el, fresh) { if (fresh && ui.tab === "monat") el.scrollTop = 0; }
on({ rTab: (t) => { ui.tab = t; app.render(); }, monthInfo, ringMonth: (m) => app.ev.months[m] && monthInfo(m) });
