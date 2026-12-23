// Falter – der Einstieg: vier kurze Schritte über dem eigenen, noch leeren Garten.
import { app } from "../ctx.js";
import { icon, esc, on, $ } from "../ui.js";
import { sfx } from "../sfx.js";
import { PRESETS, setGoal } from "../model.js";
import { isIOS, standalone } from "../notify.js";

let step = 0, pick = null; const all = [...PRESETS.pos, ...PRESETS.morePos.slice(0, 8), ...PRESETS.neg, ...PRESETS.moreNeg.slice(0, 6)];
const chips = (k) => all.filter((p) => p.k === k).map((p) => `<button data-a="iPick|${p.id}" class="${pick.has(p.id) ? "on" : ""}" aria-pressed="${pick.has(p.id)}">${icon(p.icon)}${p.name}</button>`).join("");
const STEPS = [
  () => `<h1>Lauf keinen Schmetterlingen nach.</h1><p class="lead">Bau einen schönen Garten, dann kommen sie von allein. Hier wächst er mit dem, was du jeden Tag tust.</p>${isIOS() && !standalone() ? `<p class="hint">${icon("info")}Leg Falter zuerst auf den Home-Bildschirm: Teilen, dann „Zum Home-Bildschirm“. Was du hier in Safari einträgst, taucht in der App sonst nicht auf.</p>` : ""}<button class="btn wide" data-a="iNext">Anfangen</button><button class="link" data-a="import">Ich habe schon eine Sicherung</button>`,
  () => `<h1>Wer gärtnert hier?</h1><label class="field"><span>Dein Name</span><input id="iname" maxlength="24" value="${esc(app.s.profile.name)}" placeholder="Name oder Spitzname" autocomplete="off" enterkeyhint="done"></label><button class="btn ghost wide" data-a="wardrobe">${icon("t-shirt")}Aussehen ändern</button><button class="btn wide" data-a="iNext">Weiter</button>`,
  () => `<h1>Was willst du öfter tun?</h1><p class="sub">Eigene Punkte und eigene Sachen kannst du später jederzeit anlegen.</p><div class="chips">${chips("pos")}</div><h2>Und was soll weniger werden?</h2><div class="chips neg">${chips("neg")}</div><div class="stick"><button class="btn wide" data-a="iNext">Weiter</button></div>`,
  () => `<h1>Wie ernst meinst du es?</h1><p class="sub">Dein Tagesziel. Schaffst du es jeden Tag, wächst deine Serie.</p><div class="goals">${[[40, "Locker", "Zum Reinkommen"], [70, "Ernst", "Vier bis sechs Dinge am Tag"], [100, "Hart", "Kaum Platz für Ausreden"], [140, "Wahnsinn", "Nur, wenn du es wirklich willst"]].map(([g, n, t]) => `<button data-a="iGoal|${g}" class="${app.s.goals.at(-1).v === g ? "on" : ""}"><b>${g}</b><span><strong>${n}</strong>${t}</span></button>`).join("")}</div><button class="btn wide" data-a="iDone">Garten betreten</button>`,
];
export function render() { pick ||= new Set(app.s.habits.map((h) => h.id)); return `<div class="stage tall"></div><div class="panel intro" data-k="i${step}"><ol class="dots">${STEPS.map((_, i) => `<li class="${i === step ? "on" : ""}"></li>`).join("")}</ol>${STEPS[step]()}</div>`; }
const keep = () => { const i = $("#iname"); if (i) app.s.profile.name = i.value.trim(); };
on({
  iNext: () => { keep(); step++; sfx("good", step); app.world?.setMode(step === 1 ? "me" : "today"); app.render(); $("#view").scrollTop = 0; app.world?.gard?.wave(); },
  iPick: (id) => { pick.has(id) ? pick.delete(id) : pick.add(id); sfx("tick"); app.render(); },
  iGoal: (g) => { app.commit((s) => setGoal(s, app.today, +g)); sfx("tick"); },
  iDone: () => { const own = app.s.habits.filter((h) => !all.some((p) => p.id === h.id)); app.commit((s) => { s.habits = [...all.filter((p) => pick.has(p.id)).map((p) => ({ ...p })), ...own]; s.seen.intro = true; }); sfx("goal"); app.go("heute"); app.world?.party(); },
});
