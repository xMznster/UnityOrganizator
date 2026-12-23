// Falter – Ansicht "Buch": Monatskalender, Tagespunkte, Einträge, Geld, Statistik je Gewohnheit.
import { app } from "../ctx.js";
import { icon, esc, on, sheet, plural } from "../ui.js";
import { monthKey, monthName, prevMonth, nextMonth, daysInMonth, weekday, longDate, dayOf, canEdit } from "../model.js";

const ui = { m: null, pick: null }; const n = (v) => Math.round(v).toLocaleString("de-DE"), eur = (v) => `${v.toLocaleString("de-DE", { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })} €`;
const MOOD = ["", "smiley-angry", "smiley-sad", "smiley-meh", "smiley", "smiley-wink"];

export function render() {
  const { ev, s, today } = app, k = (ui.m ||= monthKey(today)), m = ev.months[k], cnt = daysInMonth(k), off = weekday(`${k}-01`), first = Object.keys(ev.months).sort()[0], ds = Array.from({ length: cnt }, (_, i) => `${k}-${String(i + 1).padStart(2, "0")}`);
  const cell = (d) => { const x = ev.days[d]; if (!x) return `<button disabled class="c">${+d.slice(8)}</button>`; const r = x.total / x.goal, q = x.total < 0 ? "neg" : !x.active ? "nil" : r >= 1.5 ? "l4" : r >= 1 ? "l3" : r >= 0.5 ? "l2" : "l1"; return `<button class="c ${q}${d === today ? " today" : ""}" data-a="info|${d}" aria-label="${longDate(d)}: ${x.total} Punkte">${+d.slice(8)}${x.met ? `<i></i>` : ""}</button>`; };
  const entries = [...ds].reverse().filter((d) => { const x = s.days[d]; return x && (x.note.trim() || x.wins.length); });
  return `<div class="page book"><header class="ph"><h1>Buch</h1><div class="mnav"><button class="round" data-a="jm|${prevMonth(k)}" ${k <= first ? "disabled" : ""} aria-label="Vorheriger Monat">${icon("caret-left")}</button><b>${monthName(k)} ${k.slice(0, 4)}</b><button class="round" data-a="jm|${nextMonth(k)}" ${k >= monthKey(today) ? "disabled" : ""} aria-label="Nächster Monat">${icon("caret-right")}</button></div></header>
    <section class="cal"><div class="cw">${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((x) => `<span>${x}</span>`).join("")}</div><div class="cg">${Array(off).fill("<span></span>").join("")}${ds.map(cell).join("")}</div><div class="leg"><span><i class="c neg"></i>Minus</span><span><i class="c l1"></i>etwas</span><span><i class="c l2"></i>halb</span><span><i class="c l3"></i>Ziel</span><span><i class="c l4"></i>150 %</span></div></section>
    ${m ? `<section class="facts"><div><b>${n(m.points)}</b><span>Punkte</span></div><div><b>${m.good}</b><span>${m.good === 1 ? "Zieltag" : "Zieltage"}</span></div><div><b>${n(m.deeds)}</b><span>gute Dinge</span></div><div><b>${m.slips}</b><span>${m.slips === 1 ? "Ausrutschertag" : "Ausrutschertage"}</span></div></section>` : ""}
    <section><div class="head"><h2>Punkte je Tag</h2></div>${chart(ds)}</section>
    <section><div class="head"><h2>Geld</h2><button class="link" data-a="moneyAll">Alle Monate</button></div>${m?.eur ? `<p class="hugeeur">${eur(m.eur)}</p><p class="sub">im ${monthName(k)}, an ${plural(ds.filter((d) => s.days[d]?.eur).length, "Tag", "Tagen")}. Insgesamt ${eur(ev.counters.eur)}.</p>` : `<p class="none">In diesem Monat ist nichts eingetragen.</p>`}</section>
    <section><div class="head"><h2>Einträge</h2></div>${entries.length ? `<ol class="entries">${entries.map((d) => { const x = s.days[d]; return `<li data-k="${d}"><button data-a="info|${d}"><b>${+d.slice(8)}</b><div>${x.wins.map((w) => `<p class="w">${icon("star")}${esc(w)}</p>`).join("")}${x.note.trim() ? `<p>${esc(x.note.trim().length > 220 ? x.note.trim().slice(0, 220) + "…" : x.note.trim())}</p>` : ""}</div></button></li>`; }).join("")}</ol>` : `<p class="none">Noch keine Notizen und Erfolge in diesem Monat.</p>`}</section>
    <section><div class="head"><h2>Gewohnheiten</h2><span class="sub">seit Beginn</span></div>${habitTable()}</section></div>`;
}

/** Balken je Tag: über null gut, unter null schlecht. Antippen zeigt den Wert. */
function chart(ds) {
  const { ev } = app, v = ds.map((d) => ev.days[d]?.total ?? null), has = v.filter((x) => x != null); if (!has.length) return `<p class="none">Keine Daten.</p>`;
  const goal = ev.days[ds.findLast((d) => ev.days[d])]?.goal || 70, step = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find((x) => Math.max(goal * 1.2, ...has) / x <= 4) || 2000, hi = Math.ceil(Math.max(goal * 1.2, ...has) / step) * step, lo = Math.min(0, ...has) < 0 ? -Math.ceil(-Math.min(...has) / step) * step : 0, W = 340, H = 168, L = 30, y = (q) => 8 + ((hi - q) / (hi - lo)) * (H - 26), bw = (W - L) / ds.length;
  let g = ""; for (let q = lo; q <= hi; q += step) g += `<line x1="${L}" x2="${W}" y1="${y(q)}" y2="${y(q)}" class="${q === 0 ? "zero" : ""}"/><text x="${L - 6}" y="${y(q) + 3.5}" class="ax">${n(q)}</text>`;
  const bars = ds.map((d, i) => { const q = v[i], x = L + i * bw + 1, w = Math.max(2, bw - 2.5); let p = ""; if (q) { const y0 = y(0), y1 = y(q), h = Math.abs(y1 - y0), r = Math.min(3, h, w / 2); p = q > 0 ? `<path class="pos" d="M${x},${y0}V${y1 + r}q0,${-r} ${r},${-r}h${w - 2 * r}q${r},0 ${r},${r}V${y0}Z"/>` : `<path class="neg" d="M${x},${y0}V${y1 - r}q0,${r} ${r},${r}h${w - 2 * r}q${r},0 ${r},${-r}V${y0}Z"/>`; } return `<g class="b${ui.pick === d ? " on" : ""}">${p}${q != null ? `<rect x="${x - 1}" y="0" width="${bw}" height="${H}" data-a="bar|${d}" class="hit"/>` : ""}</g>`; }).join("");
  const pk = ui.pick && ds.includes(ui.pick) && ev.days[ui.pick] ? ui.pick : null, x = pk && ev.days[pk];
  return `<div class="chart"><p class="read">${x ? `<b>${longDate(pk)}</b> ${n(x.total)} Punkte bei Ziel ${x.goal}` : `Tippe auf einen Balken. Die gestrichelte Linie ist dein Ziel.`}</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Punkte je Tag im ${monthName(ds[0].slice(0, 7))}">${g}<line x1="${L}" x2="${W}" y1="${y(goal)}" y2="${y(goal)}" class="goal"/>${bars}${ds.map((d, i) => ((i + 1) % 5 === 0 || i === 0 ? `<text x="${L + i * bw + bw / 2}" y="${H - 3}" class="ax mid">${i + 1}</text>` : "")).join("")}</svg></div>`;
}
function habitTable() {
  const { s, ev } = app, rows = s.habits.map((h) => ({ h, st: ev.habitStats[h.id] })).filter((r) => r.st).sort((a, b) => (a.h.k === b.h.k ? b.st.n - a.st.n : a.h.k === "pos" ? -1 : 1)); if (!rows.length) return `<p class="none">Sobald du etwas abhakst, steht es hier.</p>`; const max = Math.max(...rows.map((r) => r.st.n));
  return `<table class="habits"><thead><tr><th>Was</th><th>Mal</th><th>Beste Serie</th></tr></thead><tbody>${rows.map(({ h, st }) => `<tr class="${h.k}"><td>${icon(h.icon)}<span>${esc(h.name)}<i style="width:${(st.n / max) * 100}%"></i></span></td><td>${n(st.n)}</td><td>${plural(st.best, "Tag", "Tage")}</td></tr>`).join("")}</tbody></table>`;
}
export function dayInfo(d) {
  sheet("dayinfo", () => {
    const { s, ev } = app, x = ev.days[d], r = dayOf(s, d), get = (k) => r.log.map((e) => ({ e, h: s.habits.find((h) => h.id === e.h) })).filter((q) => q.h?.k === k), li = (q, sg) => `<li>${icon(q.h.icon)}<span>${esc(q.h.name)}${q.e.n > 1 ? ` (${q.e.n}×)` : ""}</span><b>${sg}${q.e.p * q.e.n}</b></li>`;
    if (!x) return `<p class="none">Kein Eintrag.</p>`;
    return `<div class="dsum${x.met ? " met" : ""}"><b class="big">${n(x.total)}</b><span>von ${x.goal} Punkten${x.met ? ", Ziel erreicht" : ""}${x.streak > 1 && x.met ? `, Tag ${x.streak} der Serie` : ""}</span>${r.mood ? icon(MOOD[r.mood]) : ""}</div>
      ${get("pos").length ? `<ul class="dl">${get("pos").map((q) => li(q, "+")).join("")}</ul>` : `<p class="none">Nichts Gutes abgehakt.</p>`}${get("neg").length ? `<h3>Ausrutscher</h3><ul class="dl neg">${get("neg").map((q) => li(q, "−")).join("")}</ul>` : ""}
      ${r.wins.length ? `<h3>Erfolge</h3><ul class="dw">${r.wins.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}${r.note.trim() ? `<h3>Notiz</h3><p class="dn">${esc(r.note)}</p>` : ""}${r.eur ? `<h3>Verdient</h3><p>${eur(r.eur)}</p>` : ""}${canEdit(d, app.today) ? `<button class="btn wide" data-a="editDay|${d}">Diesen Tag bearbeiten</button>` : ""}`;
  }, { title: longDate(d) });
}
on({
  jm: (k) => { ui.m = k; ui.pick = null; app.render(); }, info: (d) => dayInfo(d), bar: (d) => { ui.pick = ui.pick === d ? null : d; app.render(); }, editDay: (d) => { app.sel = d; app.go("heute"); },
  moneyAll: () => sheet("money", () => { const ms = Object.values(app.ev.months).sort((a, b) => (a.key < b.key ? 1 : -1)), max = Math.max(1, ...ms.map((m) => m.eur)); return `<p class="hugeeur">${eur(app.ev.counters.eur)}</p><p class="sub">insgesamt eingetragen</p><ul class="mbars">${ms.map((m) => `<li><span>${monthName(m.key).slice(0, 3)} ${m.key.slice(2, 4)}</span><i><u style="width:${(m.eur / max) * 100}%"></u></i><b>${eur(m.eur)}</b></li>`).join("")}</ul>`; }, { title: "Verdient" }),
});
export const reset = () => { ui.m = null; ui.pick = null; };
