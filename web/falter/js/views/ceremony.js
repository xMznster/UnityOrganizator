// Falter – große Momente: Level-up, neuer Falter, Aufstieg, Plage besiegt, Wochen-, Monats- und Jahresabschluss.
import { app } from "../ctx.js";
import { icon, count, plural, closeAll, calm } from "../ui.js";
import { sfx } from "../sfx.js";
import { rankMark, falter, pinwheel, rings, price, bloom } from "../emblems.js";
import { monthName, weekNumber, addDays } from "../model.js";
import { FALTER, titleOf } from "../score.js";

const queue = []; let live = null, timer = 0;
/** Genau ein Weckruf, sonst überspringen sich mehrere Feiern gegenseitig. */
const wake = (ms) => { clearTimeout(timer); timer = setTimeout(next, ms); };
export const enqueue = (...x) => { queue.push(...x); if (!live) wake(420); };
export const busy = () => !!live || queue.length > 0;
const n = (v) => Math.round(v).toLocaleString("de-DE"), d2 = (d) => `${+d.slice(8)}. ${monthName(d)}`;
const facts = (l) => `<div class="facts">${l.map(([v, t]) => `<div><b>${v}</b><span>${t}</span></div>`).join("")}</div>`;

const V = {
  level: (x) => ({ cls: "lv", snd: "up", top: "Level geschafft", art: `<div class="lvbig">${bloom("level" + x.n)}<b>${x.n}</b></div>`, h: titleOf(x.n), p: `Du hast einen Talentpunkt bekommen${x.unlock ? ` und im Laden ist Neues freigeschaltet: ${x.unlock}` : ""}.`, btn: "Weiter" }),
  falter: (x) => { const f = FALTER.find((q) => q.id === x.id); return { cls: "fa", snd: "goal", top: "Besuch im Garten", art: `<div class="fin">${falter(x.id, { flap: true })}</div>`, h: f.name, p: `${f.how}: geschafft. Er bleibt jetzt bei dir und fliegt im Garten mit.`, btn: "Willkommen" }; },
  up: (x) => ({ cls: `ra t${x.rank.ti}`, snd: "up", top: "Aufstieg", art: rankMark(x.rank, { cls: "xl", flap: true }), h: x.rank.name, p: x.rank.tier === "one" ? "Es gibt keinen zweiten Platz neben dir. Eine geheime Farbwelt und der Garten des Einen stehen dir jetzt offen." : x.rank.next ? `${n(x.rank.missing)} Punkte bis ${x.rank.next.name}.` : "", btn: "Weiter" }),
  swarm: (x) => ({ cls: "lv", snd: "up", top: "Ausgeschwärmt", art: `<div class="lvbig">${bloom("swarm" + x.all)}<b>${n(x.q)}</b></div>`, h: x.q === 1 ? "Eine neue Königin" : "Neue Königinnen", p: `Dein Hofstaat zählt jetzt ${plural(x.all, "Königin", "Königinnen")}. Deine Betriebe bringen dadurch dauerhaft ${Math.round(x.all * 4)} % mehr. Verteil sie im Hofstaat und bau neu auf.`, btn: "Neu anfangen" }),
  boss: (x) => ({ cls: "bo", snd: "goal", top: "Plage besiegt", art: `<div class="sword">${icon("sword")}</div>`, h: x.week.boss.name, p: `„${x.week.boss.line}“ Nicht mit dir.`, rew: x.value, btn: "Beute einsammeln" }),
  week: (x) => ({ cls: "we", snd: "gong", top: `Woche ${weekNumber(x.key)}, bis ${d2(addDays(x.key, 6))}`, art: pinwheel(x.week.blades, -1, x.week.force), h: x.week.rank.name, p: x.week.rank.i ? `Windstärke ${x.week.force} von 21. In die Folgewoche nimmst du ${Math.round(x.week.rank.boost * 100)} % Rückenwind mit.` : "Kaum Wind. Kein Rückenwind, aber auch kein Gegenwind. Neue Woche, neues Windrad.", rew: x.value, btn: x.value ? "Einsammeln" : "Weiter" }),
  month: (x) => { const m = x.month; return { cls: `mo t${m.rank.ti}`, snd: "gong", big: true, top: `${monthName(x.key)} ${x.key.slice(0, 4)}`, count: m.points, art: rankMark(m.rank, { cls: "xl", flap: true }), h: m.rank.name, p: m.rank.ti >= 5 ? "Das schaffen die wenigsten." : m.rank.ti >= 3 ? "Ein starker Monat. Er hängt jetzt im Schaukasten." : m.good ? "Er hängt jetzt im Schaukasten. Nächsten Monat höher." : "Auch das gehört in den Schaukasten. Ab heute zählt der neue Monat.", extra: facts([[m.good, "Zieltage"], [n(m.deeds), "gute Dinge"], [m.slips, "Ausrutschertage"]]), rew: x.value, btn: "Belohnung holen" }; },
  year: (x) => ({ cls: "ye", snd: "gong", big: true, top: `Das Jahr ${x.key}`, art: rings(x.year, x.key, "9999"), h: x.year.rank.name, p: `${plural(x.year.good, "Tag", "Tage")} mit erreichtem Ziel stecken in diesem Holz. Das neue Jahr beginnt mit einem Samen.`, rew: x.value, btn: "Belohnung holen" }),
};
function next() {
  const x = queue.shift(), box = document.getElementById("ceremony"); if (!x) { live = null; box.className = ""; box.innerHTML = ""; app.render(); return; }
  live = x; closeAll(); const v = V[x.kind](x); const bits = calm() ? "" : Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 9) * 0.22}s;--r:${(i * 83) % 360}deg;--s:${0.6 + (i % 5) * 0.18}" class="q${i % 4}"></i>`).join("");
  box.className = `on ${v.cls}`; box.innerHTML = `<div class="petals">${bits}</div><div class="cx"><p class="ct">${v.top}</p>${v.count != null ? `<p class="cnt"><b>0</b> Punkte</p>` : ""}<div class="ca${v.big ? " late" : ""}">${v.art}</div><h1>${v.h}</h1><p class="cp">${v.p}</p>${v.extra || ""}${v.rew ? `<p class="rew">+${price(v.rew)}</p>` : ""}<button class="btn wide">${v.btn}</button></div>`;
  if (v.count != null) { count(box.querySelector(".cnt b"), 0, v.count, 1500); setTimeout(() => sfx("up"), 1500); } sfx(v.snd); const b = box.querySelector(".btn"); b.focus({ preventScroll: true });
  b.onclick = () => { if (live !== x) return; if (x.claim) { app.commit((s) => { s.claims[x.claim] = x.value; }); if (x.value) sfx("coin"); } box.classList.remove("on"); wake(300); };
}
