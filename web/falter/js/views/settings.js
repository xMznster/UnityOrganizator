// Falter – Einstellungen: Gewohnheiten, Ziel, Farbwelt, Erinnerungen, Daten.
import { app } from "../ctx.js";
import { icon, esc, on, sheet, close, toast, ask, giveFile, $, refreshSheets, closeAll } from "../ui.js";
import { sfx, setSound } from "../sfx.js";
import { HABIT_ICONS } from "../icons.js";
import { ATTRS, PRESETS, activeHabits, goalFor, setGoal, normalize, uid, createState } from "../model.js";
import { bloom } from "../emblems.js";
import { THEMES, applyTheme } from "../themes.js";
import { LOGOS, logoOf, logoSvg, applyLogo } from "../logos.js";
import * as store from "../store.js";
import * as notify from "../notify.js";

const REPO = "https://github.com/xMznster/UnityOrganizator";
const GOALS = [[40, "Locker", "Zum Reinkommen"], [70, "Ernst", "Vier bis sechs Dinge am Tag"], [100, "Hart", "Kaum Platz für Ausreden"], [140, "Wahnsinn", "Nur, wenn du es wirklich willst"]];
const sw = (act, v, label, sub = "") => `<button class="srow" role="switch" aria-checked="${!!v}" data-a="${act}"><span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</span><i class="switch${v ? " on" : ""}"></i></button>`;
const row = (act, ic, label, sub = "") => `<button class="srow" data-a="${act}">${icon(ic)}<span><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</span>${icon("caret-right", "car")}</button>`;

function main() {
  const { s, today } = app, t = THEMES.find((x) => x.id === s.settings.theme);
  return `<div class="group"><label class="srow"><span><b>Name</b></span><input id="pname" maxlength="24" value="${esc(s.profile.name)}" placeholder="Wie heißt du?" data-c="pname" autocomplete="off"></label>${row("habits|pos", "list-checks", "Gewohnheiten", `${activeHabits(s, "pos").length} gute, ${activeHabits(s, "neg").length} schlechte`)}${row("goal", "target", "Tagesziel", `${goalFor(s, today)} Punkte`)}</div>
  <div class="group">${row("themes", "palette", "Farbwelt", t.name)}<button class="srow" data-a="logos">${logoSvg(s.settings.logo)}<span><b>App-Logo</b><small>${logoOf(s.settings.logo).name}</small></span>${icon("caret-right", "car")}</button>${row("reminders", "bell", "Erinnerungen", notify.permission() === "granted" ? "erlaubt" : "Kalender oder Push")}${sw("sound", s.settings.sound, "Klänge")}</div>
  <div class="group"><h3>Regeln</h3><label class="srow"><span><b>Der Tag beginnt um</b><small>Davor zählt noch gestern</small></span><select data-c="dayStart">${[0, 1, 2, 3, 4, 5].map((h) => `<option value="${h}" ${s.settings.dayStart === h ? "selected" : ""}>${h} Uhr</option>`).join("")}</select></label>
    <label class="srow"><span><b>Ein Punkt je</b><small>beim verdienten Geld</small></span><select data-c="euroPer">${[1, 2, 5, 10, 20, 50].map((v) => `<option value="${v}" ${s.settings.euroPer === v ? "selected" : ""}>${v} €</option>`).join("")}</select></label>
    <label class="srow"><span><b>Höchstens am Tag</b><small>Punkte aus Geld</small></span><select data-c="euroCap">${[20, 50, 100, 200].map((v) => `<option value="${v}" ${s.settings.euroCap === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>
    <label class="srow"><span><b>Grafik</b></span><select data-c="quality">${[["auto", "Automatisch"], ["hoch", "Hoch"], ["sparsam", "Akku sparen"]].map(([v, n]) => `<option value="${v}" ${s.settings.quality === v ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>
  <div class="group"><h3>Daten</h3><p class="sub">Alles liegt nur auf diesem Gerät. Sichere es ab und zu, zum Beispiel in iCloud Drive.</p>${row("export", "download-simple", "Sicherung speichern", "eine Datei mit allem")}${row("import", "upload-simple", "Sicherung laden")}${row("restore", "clock-countdown", "Früheren Stand holen", "von den letzten Tagen")}${row("wipe", "trash", "Alles löschen")}</div>
  <p class="foot">Falter läuft ohne Konto und ohne Werbung.</p>`;
}

/* ---------- Gewohnheiten ---------- */
let kind = "pos", draft = null;
function habitList() {
  const list = app.s.habits.filter((h) => h.k === kind), act = list.filter((h) => !h.off), off = list.filter((h) => h.off), more = [...PRESETS[kind === "pos" ? "pos" : "neg"], ...PRESETS[kind === "pos" ? "morePos" : "moreNeg"]].filter((p) => !list.some((h) => h.id === p.id));
  const li = (h, i, l) => `<li data-k="${h.id}"><button class="hb" data-a="habitEdit|${h.id}">${icon(h.icon)}<span><b>${esc(h.name)}</b><small>${ATTRS[h.a].name}${h.max > 1 ? `, bis ${h.max}× am Tag` : ""}</small></span><em>${h.k === "neg" ? "−" : "+"}${h.p}</em></button>${h.off ? `<button class="round sm" data-a="habitOn|${h.id}" aria-label="Wieder aktivieren">${icon("arrow-counter-clockwise")}</button>` : `<button class="round sm" data-a="habitUp|${h.id}" ${i ? "" : "disabled"} aria-label="Nach oben">${icon("arrow-up")}</button>`}</li>`;
  return `<nav class="seg"><button class="${kind === "pos" ? "on" : ""}" data-a="hkind|pos">Gute</button><button class="${kind === "neg" ? "on" : ""}" data-a="hkind|neg">Ausrutscher</button></nav><ul class="hlist">${act.map(li).join("")}</ul><button class="btn wide" data-a="habitNew|${kind}">${icon("plus")}Eigenes anlegen</button>${more.length ? `<h3>Vorschläge</h3><div class="chips add">${more.map((p) => `<button data-a="preset|${p.id}">${icon(p.icon)}${p.name}<small>${p.k === "neg" ? "−" : "+"}${p.p}</small></button>`).join("")}</div>` : ""}${off.length ? `<h3>Pausiert</h3><ul class="hlist off">${off.map(li).join("")}</ul>` : ""}`;
}
function form() {
  const d = draft, neg = d.k === "neg"; return `<div class="hf"><div class="prev ${neg ? "neg" : "a-" + d.a}">${neg ? "" : bloom(d.id, "", 19)}<b>${neg ? "−" : "+"}${d.p}</b></div><input id="hname" value="${esc(d.name)}" maxlength="60" placeholder="${neg ? "Was willst du lassen?" : "Was willst du öfter tun?"}" data-i="hname" autocomplete="off" enterkeyhint="done"></div>
    <label class="rng big"><span>Punkte</span><input type="range" min="1" max="50" value="${d.p}" data-i="hp" aria-label="Punkte"><b>${d.p}</b></label><p class="sub">${neg ? "So viel kostet es dich jedes Mal." : d.p >= 25 ? "Das ist ein dicker Brocken. Passt für Training oder tiefe Arbeit." : d.p >= 10 ? "Normale Portion." : "Kleinigkeit, aber sie zählt."}</p>
    ${neg ? "" : `<h3>Zahlt ein auf</h3><div class="chips">${Object.entries(ATTRS).map(([k, a]) => `<button data-a="hattr|${k}" class="${d.a === k ? "on" : ""}">${icon(a.icon)}${a.name}</button>`).join("")}</div>`}
    <h3>Wie oft am Tag</h3><div class="stepper"><button class="round" data-a="hmax|-1" ${d.max <= 1 ? "disabled" : ""} aria-label="Weniger">${icon("minus")}</button><b>${d.max === 1 ? "einmal" : `bis zu ${d.max}×`}</b><button class="round" data-a="hmax|1" ${d.max >= 10 ? "disabled" : ""} aria-label="Mehr">${icon("plus")}</button></div>
    <h3>Symbol</h3><div class="icons">${HABIT_ICONS.map((i) => `<button data-a="hicon|${i}" class="${d.icon === i ? "on" : ""}" aria-label="${i}">${icon(i)}</button>`).join("")}</div>
    <div class="row2 stick">${d.isNew ? "" : `<button class="btn ghost" data-a="habitDel">${app.s.habits.find((h) => h.id === d.id)?.off ? "Löschen" : "Entfernen"}</button>`}<button class="btn" data-a="habitSave" ${d.name.trim() ? "" : `aria-disabled="true"`}>Sichern</button></div>`;
}
const openForm = () => sheet("habit", form, { title: draft.isNew ? (draft.k === "neg" ? "Neuer Ausrutscher" : "Neue Gewohnheit") : "Bearbeiten", tall: true });
const used = (id) => Object.values(app.s.days).some((d) => d.log.some((e) => e.h === id));

/* ---------- Erinnerungen ---------- */
let pushText = null, pushErr = "";
function reminders() {
  const { s } = app, per = notify.permission(), home = notify.standalone(), t = s.settings.times;
  return `<p class="lead">Wann soll Falter dich anstupsen? Danach wählst du den Weg, auf dem es ankommt.</p><div class="times">${t.map((x, i) => `<label><input type="time" value="${x}" data-c="time|${i}" aria-label="Zeit ${i + 1}"><button class="round sm" data-a="timeDel|${i}" aria-label="Entfernen" ${t.length > 1 ? "" : "disabled"}>${icon("x")}</button></label>`).join("")}${t.length < 6 ? `<button class="btn ghost sm" data-a="timeAdd">${icon("plus")}Zeit</button>` : ""}</div>
  <section class="way"><h3>${icon("calendar")}Über deinen Kalender</h3><p>Sofort startklar, geht immer, auch ohne Internet. Du bekommst jeden Tag denselben Text.</p><button class="btn wide" data-a="ics">In den Kalender eintragen</button><p class="sub">Im Teilen-Menü „Kalender“ wählen, oder die Datei sichern und antippen. Änderst du die Zeiten, lösch vorher die alten Termine.</p></section>
  <section class="way"><h3>${icon("bell-ringing")}Als echte Push-Nachricht</h3><p>Motiviert passend zu deinem Tag: Serie, fehlende Punkte, Ernte, Plage. Einmal einrichten, dauert etwa drei Minuten.</p>
  ${per === "unsupported" || (notify.isIOS() && !home) ? `<p class="hint">${icon("info")}Das geht am iPhone nur, wenn Falter auf dem Home-Bildschirm liegt: in Safari auf Teilen, dann „Zum Home-Bildschirm“. Öffne die App danach von dort und komm hierher zurück.</p>` : per === "denied" ? `<p class="hint">${icon("warning")}Benachrichtigungen sind blockiert. Erlaube sie in den iPhone-Einstellungen unter Mitteilungen, Falter.</p>` : `
    <ol class="steps"><li><b>Erlauben und testen</b><button class="btn ${per === "granted" ? "ghost" : ""} sm" data-a="pushTest">${per === "granted" ? "Testnachricht schicken" : "Erlauben"}</button></li>
    <li><b>Schlüssel erzeugen und kopieren</b><button class="btn ${pushText ? "ghost" : ""} sm" data-a="pushMake">${pushText ? "Kopiert. Nochmal kopieren" : "Erzeugen und kopieren"}</button>${pushText ? `<textarea readonly rows="3" class="code" aria-label="Schlüsseltext">${esc(pushText)}</textarea>` : ""}</li>
    <li><b>Bei GitHub einfügen</b><span>Name: <code>FALTER_PUSH</code>, bei Secret den kopierten Text einsetzen, dann „Add secret“.</span><a class="btn sm" href="${REPO}/settings/secrets/actions/new" target="_blank" rel="noopener">GitHub öffnen</a></li></ol><p class="sub">Danach schickt GitHub dir die Nachrichten, meist innerhalb einer halben Stunde nach der eingestellten Zeit, bei viel Betrieb auch später. Der Text ist wie ein Passwort: niemandem schicken, nirgends sonst einfügen. Neue Zeiten? Text neu kopieren und das Secret ersetzen.</p>`}${pushErr ? `<p class="hint">${icon("warning")}${esc(pushErr)}</p>` : ""}</section>`;
}
/* ---------- App-Logo ---------- */
const logoLink = () => `${location.origin}${location.pathname}?logo=${logoOf(app.s.settings.logo).id}`;
function logos() {
  const cur = logoOf(app.s.settings.logo).id;
  return `<div class="logos">${LOGOS.map((l) => `<button data-a="logo|${l.id}" class="${cur === l.id ? "on" : ""}" aria-pressed="${cur === l.id}">${logoSvg(l.id)}<b>${l.name}</b></button>`).join("")}</div>
  <section class="way"><h3>${icon("device-mobile")}Auch auf dem Home-Bildschirm</h3><p>In der App gilt dein Logo sofort. Das Symbol auf dem Home-Bildschirm legt das iPhone beim Hinzufügen fest, dafür musst du Falter neu hinzufügen.</p><p class="hint">${icon("warning")}Das neue Symbol startet leer. Lösch das alte erst, wenn deine Sicherung im neuen geladen ist, sonst ist alles weg.</p>
    <ol class="steps"><li><b>Sicherung speichern</b><button class="btn sm" data-a="export">Sicherung speichern</button></li><li><b>Link kopieren</b><button class="btn sm" data-a="logoCopy">Link kopieren</button></li><li><b>In Safari einfügen</b><span>Dann Teilen, „Zum Home-Bildschirm“.</span></li><li><b>Neue App öffnen</b><span>Beim Start auf „Ich habe schon eine Sicherung“ tippen und die Datei wählen.</span></li><li><b>Alles da? Altes Symbol löschen</b><span>Push-Nachrichten danach einmal neu einrichten.</span></li></ol></section>`;
}
const copy = async (t) => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };

on({
  settings: () => sheet("settings", main, { title: "Einstellungen", tall: true }),
  pname: (_, el) => app.commit((s) => { s.profile.name = el.value.trim().slice(0, 24); }),
  sound: () => { app.commit((s) => { s.settings.sound = !s.settings.sound; }); setSound(app.s.settings.sound); sfx("good", 3); },
  dayStart: (_, el) => app.commit((s) => { s.settings.dayStart = +el.value; }), euroPer: (_, el) => app.commit((s) => { s.settings.euroPer = +el.value; }), euroCap: (_, el) => app.commit((s) => { s.settings.euroCap = +el.value; }),
  quality: (_, el) => { app.commit((s) => { s.settings.quality = el.value; }); toast("Gilt ab dem nächsten Start.", { ic: "info", btn: "Neu starten", on: async () => { await store.flush(); location.reload(); } }); },
  goal: () => sheet("goal", () => { const v = goalFor(app.s, app.today); return `<p class="lead">So viele Punkte müssen es am Tag sein, damit deine Serie hält. Gilt ab heute, vergangene Tage bleiben, wie sie waren.</p><div class="goals">${GOALS.map(([g, n, t]) => `<button data-a="goalSet|${g}" class="${v === g ? "on" : ""}"><b>${g}</b><span><strong>${n}</strong>${t}</span></button>`).join("")}</div><label class="rng big"><span>Eigenes Ziel</span><input type="range" min="20" max="250" step="5" value="${v}" data-i="goalRange" data-c="goalSave" aria-label="Tagesziel"><b>${v}</b></label>`; }, { title: "Tagesziel" }),
  goalSet: (g) => { app.commit((s) => setGoal(s, app.today, +g)); sfx("tick"); }, goalRange: (_, el) => { el.nextElementSibling.textContent = el.value; }, goalSave: (_, el) => app.commit((s) => setGoal(s, app.today, +el.value)),
  themes: () => sheet("themes", () => `<div class="themes">${THEMES.map((t) => { const lock = t.secret && app.ev.topTier < 6; return `<button data-theme="${t.id}" data-a="theme|${t.id}" class="th-card${app.s.settings.theme === t.id ? " on" : ""}${lock ? " locked" : ""}" ${lock ? `aria-disabled="true"` : ""}><span class="demo"><b>87</b><i>${bloom("t" + t.id, "", 0)}</i></span><strong>${t.name}</strong><small>${lock ? "Gesperrt. " : ""}${t.text}</small></button>`; }).join("")}</div>`, { title: "Farbwelt", tall: true }),
  theme: (id) => { app.commit((s) => { s.settings.theme = id; }); applyTheme(id); sfx("tick"); },
  logos: () => sheet("logos", logos, { title: "App-Logo", tall: true }),
  logo: (id) => { app.commit((s) => { s.settings.logo = id; }); applyLogo(id); sfx("tick"); },
  logoCopy: async () => ((await copy(logoLink())) ? toast("Link kopiert. Jetzt in Safari einfügen.", { ic: "copy" }) : toast(logoLink(), { ic: "copy", ms: 15000 })),
  /* Gewohnheiten */
  habits: (k) => { kind = k || "pos"; sheet("habits", habitList, { title: "Gewohnheiten", tall: true }); }, hkind: (k) => { kind = k; refreshSheets(); },
  habitNew: (k) => { draft = { id: uid(), name: "", k: k || kind, p: k === "neg" ? 15 : 10, icon: k === "neg" ? "skull" : "star", a: "wille", max: 1, isNew: true }; openForm(); },
  habitEdit: (id) => { draft = { ...app.s.habits.find((h) => h.id === id) }; openForm(); },
  hname: (_, el) => { draft.name = el.value; const b = $('[data-a="habitSave"]'); el.value.trim() ? b.removeAttribute("aria-disabled") : b.setAttribute("aria-disabled", "true"); }, hp: (_, el) => { draft.p = +el.value; refreshSheets(); }, hattr: (a) => { draft.a = a; refreshSheets(); }, hmax: (d) => { draft.max = Math.max(1, Math.min(10, draft.max + +d)); refreshSheets(); }, hicon: (i) => { draft.icon = i; refreshSheets(); },
  habitSave: () => { const { isNew, ...h } = draft; h.name = h.name.trim(); if (!h.name) return; app.commit((s) => { const o = s.habits.find((x) => x.id === h.id); if (o) Object.assign(o, h); else s.habits.push(h); }); close("habit"); sfx("good", 2); if (isNew) toast(`${h.name} ist dabei.`, { ic: h.icon }); },
  habitDel: async () => { const h = app.s.habits.find((x) => x.id === draft.id); if (!used(h.id)) { app.commit((s) => { s.habits = s.habits.filter((x) => x.id !== h.id); }); close("habit"); return toast("Gelöscht."); } if (h.off) { if (!(await ask({ title: "Endgültig löschen?", text: `Dann verschwinden auch alle Punkte, die du mit „${esc(h.name)}“ gemacht hast, aus Rängen und Statistik.`, yes: "Löschen", danger: true }))) return; app.commit((s) => { s.habits = s.habits.filter((x) => x.id !== h.id); }); } else { app.commit((s) => { s.habits.find((x) => x.id === h.id).off = true; }); toast("Pausiert. Deine alten Punkte bleiben.", { btn: "Rückgängig", on: () => app.commit((s) => { delete s.habits.find((x) => x.id === h.id).off; }) }); } close("habit"); },
  habitOn: (id) => app.commit((s) => { delete s.habits.find((x) => x.id === id).off; }),
  habitUp: (id) => app.commit((s) => { const i = s.habits.findIndex((h) => h.id === id), h = s.habits[i]; let j = i - 1; while (j >= 0 && (s.habits[j].k !== h.k || s.habits[j].off)) j--; if (j >= 0) { s.habits.splice(i, 1); s.habits.splice(j, 0, h); } }),
  preset: (id) => { const p = [...PRESETS.pos, ...PRESETS.neg, ...PRESETS.morePos, ...PRESETS.moreNeg].find((x) => x.id === id); app.commit((s) => { if (!s.habits.some((h) => h.id === id)) s.habits.push({ ...p }); }); sfx("good", 1); },
  /* Erinnerungen */
  reminders: () => sheet("reminders", reminders, { title: "Erinnerungen", tall: true }),
  time: (i, el) => { if (/^\d\d:\d\d$/.test(el.value)) { pushText = null; app.commit((s) => { s.settings.times[+i] = el.value; }); } }, timeDel: (i) => { pushText = null; app.commit((s) => s.settings.times.splice(+i, 1)); }, timeAdd: () => { pushText = null; app.commit((s) => s.settings.times.push("18:00")); },
  ics: () => giveFile(notify.ics(app.s.settings.times)),
  pushTest: async () => { pushErr = ""; try { if ((await notify.allow()) === "granted") await notify.test(app.sum); } catch (e) { pushErr = e.message; } refreshSheets(); },
  pushMake: async () => { pushErr = ""; try { pushText = await notify.pushConfig(app.s.settings.times); if (!(await copy(pushText))) pushErr = "Automatisch kopieren ging nicht. Halte den Text gedrückt und kopiere ihn von Hand."; else toast("Kopiert. Jetzt bei GitHub einfügen.", { ic: "copy" }); } catch (e) { pushErr = `Das hat nicht geklappt: ${e.message}`; } refreshSheets(); },
  /* Daten */
  export: async () => { const r = await giveFile(new File([JSON.stringify(app.s, null, 1)], `falter-${app.today}.json`, { type: "application/json" })); if (r === "geladen") toast("Sicherung gespeichert.", { ic: "check" }); }, import: () => $("#file").click(),
  file: async (_, el) => { const f = el.files[0]; el.value = ""; if (!f) return; try { const s = normalize(JSON.parse(await f.text()), app.today), n = Object.keys(s.days).length; if (await ask({ title: "Sicherung laden?", text: `Sie enthält ${n} ${n === 1 ? "Tag" : "Tage"} und ${s.garden.items.length} Objekte. Dein jetziger Stand wird ersetzt.`, yes: "Ersetzen", danger: true })) { app.replace(s); closeAll(); toast("Sicherung geladen.", { ic: "check" }); } } catch (e) { toast(e instanceof SyntaxError ? "Die Datei lässt sich nicht lesen." : e.message, { ic: "warning", ms: 5000 }); } },
  restore: async () => { const l = await store.backups(); sheet("restore", () => (l.length ? `<p class="lead">Falter merkt sich den Stand vom Beginn der letzten Tage, an denen du die App benutzt hast.</p><ul class="hlist">${l.map((b, i) => `<li><button class="hb" data-a="restoreDo|${i}">${icon("clock-countdown")}<span><b>${b.d.split("-").reverse().join(".")}</b><small>${Object.keys(b.s.days).length} Tage, ${b.s.garden.items.length} Objekte</small></span></button></li>`).join("")}</ul>` : `<p class="none">Noch kein früherer Stand vorhanden.</p>`), { title: "Früherer Stand" }); on({ restoreDo: async (i) => { if (await ask({ title: "Diesen Stand holen?", text: "Alles, was danach kam, geht verloren.", yes: "Holen", danger: true })) { app.replace(normalize(l[+i].s, app.today)); closeAll(); } } }); },
  wipe: async () => { if (await ask({ title: "Alles löschen?", text: "Punkte, Ränge, Garten, Notizen: alles weg. Speichere vorher eine Sicherung, wenn du unsicher bist.", yes: "Alles löschen", danger: true })) { app.replace(createState(app.today)); closeAll(); location.reload(); } },
});
