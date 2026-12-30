// Alle Seiten außer der Lernrunde. Jede Funktion bekommt die App und gibt HTML zurück.
import { html, icon, photo, track, head, out, credits, gauge, tile, logo, soundButton } from "./ui.js";
import * as R from "./core/round.js";
import * as P from "./core/progress.js";
import * as L from "./core/planner.js";
import * as T from "./text.js";
import { RARITIES, CATEGORIES, NEEDED, plain, matches } from "./core/catalog.js";
import { weekday } from "./core/util.js";
import { player } from "./sound.js";
import { effects } from "./effects.js";

export const roundLink = (focus) => `#/runde/${encodeURIComponent(focus)}`;
const grid = (cars) => html`<div class="grid">${cars.map((c) => tile(c, T.RARITY[c.g.rarity]))}</div>`;
const title = (text) => html`<h1 class="title">${text}</h1>`;
const page = (name, body, cls = "") => html`<header class="bar"><button class="round" data-act="back" aria-label="Zurück">${icon("back")}</button><b>${name}</b></header><div class="page sub-page ${cls}">${body}</div>`;
const more = (href, text) => html`<a class="more" href="${href}">${text}${icon("next")}</a>`;

/* ---------- Start ---------- */
export function start(app) {
  const { cat, p, day } = app, lv = P.level(p.xp), streak = P.currentStreak(p, day), focus = L.nextFocus(cat, p, day), reward = P.dailyReward(p, day);
  const today = P.challenges(cat, day), left = 7 - weekday(day), cars = P.unlocked(p).map(cat.vehicle).filter(Boolean), w = P.week(p, day), peak = Math.max(1, ...w.perDay), known = P.cars(p), total = cat.vehicles.length;
  return html`<div class="page">
    <section class="status">${gauge(lv)}<div><h1>CARIQ</h1><p>Noch ${T.num(lv.need - lv.into)} XP bis Level ${lv.number + 1}</p><p class="nums"><span class="${streak ? "hot" : ""}" aria-label="Lernserie ${streak} Tage">${icon("flame", "fill")}<b class="num">${streak === 1 ? "1 Tag" : `${streak} Tage`}</b></span>${credits(p.credits)}</p></div></section>
    ${app.installHint && html`<section class="card hint">${icon("share")}<div><b>Als App installieren</b><p>Tippe in Safari auf „Teilen“ und dann auf „Zum Home-Bildschirm“.</p></div><button class="round" data-act="hideHint" aria-label="Hinweis ausblenden">${icon("x")}</button></section>`}
    <section class="hero">${photo(L.cover(cat, focus, p, day), { eager: true })}<div><h2>${T.topicTitle(cat, focus)}</h2><p>${T.topicText(focus)}</p><a class="btn" href="${roundLink(focus)}">${P.answered(p) ? "Weiterlernen" : "Erste Runde starten"}</a></div></section>
    <section class="card reward"><div class="line"><div><h2>Tagesbonus</h2><p>${reward.claimed ? "Morgen gibt es den nächsten." : `Tag ${reward.step + 1} von 7`}</p></div>${reward.claimed ? html`<span class="good">${icon("check")} Abgeholt</span>` : html`<button class="btn small" data-act="daily">${reward.credits} Credits abholen</button>`}</div>
      <div class="seven" aria-hidden="true">${P.ECONOMY.daily.map((c, i) => html`<span class="${i < reward.step || (i === reward.step && reward.claimed) ? "on" : ""} ${i === reward.step ? "now" : ""}"><i></i>${c}</span>`)}</div></section>
    <section>${head("Heute", `${today.filter((g) => P.isClaimed(p, g, day)).length} von ${today.length}`)}<div class="card list">${today.map((g) => goal(app, g))}</div></section>
    <section>${head("Wochenmissionen", left === 1 ? "Endet heute" : `Noch ${left} Tage`)}<div class="card list">${P.missions(day).map((g) => goal(app, g))}</div></section>
    <section>${head("Empfohlen")}<div class="shelf">${L.recommendations(cat, p, day).map((r) => html`<a class="tile wide" data-key="${r.focus}" href="${roundLink(r.focus)}">${photo(r.cover)}<span class="cap"><b>${T.topicTitle(cat, r.focus)}</b><small>${r.reason}</small></span></a>`)}</div></section>
    <section>${head("Neu in der Garage", null, cars.length > 0 && html`<a href="#/garage">Alle ansehen</a>`)}${cars.length ? html`<div class="shelf">${cars.slice(0, 8).map((c) => tile(c, T.RARITY[c.g.rarity]))}</div>` : html`<p class="card sub">Erkenne ein Auto mehrmals richtig, dann steht es in deiner Garage.</p>`}</section>
    <section>${head("Diese Woche", `${T.num(w.total)} XP`)}<div class="card"><div class="week">${w.perDay.map((x, i) => html`<span class="${i === weekday(day) ? "now" : ""} ${x ? "" : "zero"}" role="img" aria-label="${["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"][i]}: ${x} XP"><i style="height:${Math.max(4, (72 * x) / peak)}px"></i>${["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][i]}</span>`)}</div><p class="sub">${w.weeks === 1 ? "Ab der zweiten Woche siehst du hier deinen Platz unter deinen eigenen Wochen." : `Platz ${w.rank} von ${w.weeks} deiner Wochen`}</p></div></section>
    <section>${head("Dein Stand")}<div class="card rows">${[["Autos erkannt", known.filter((m) => m.correct).length], ["Sicher gemerkt", known.filter(P.isMastered).length], ["In der Garage", cars.length]].map(([n, v]) => bar(n, `${v} von ${total}`, v, total))}</div></section>
  </div>`;
}
const bar = (name, text, value, of) => html`<div class="meter"><span>${name}</span><span class="num">${text}</span>${track(value, of)}</div>`;
function goal(app, g) {
  const { cat, p, day } = app, value = P.goalValue(p, g, day), claimed = P.isClaimed(p, g, day), name = T.goalTitle(cat, g);
  return html`<div class="goal ${claimed ? "claimed" : ""}" data-key="${g.id}">${icon(claimed ? "check" : T.goalIcon(g))}<div><b>${name}</b>${claimed || g.goal === 1 ? html`<small>+${g.xp} XP, +${g.credits} Credits</small>` : html`<span class="with">${track(value, g.goal)}<small class="num">${value}/${g.goal}</small></span>`}</div>
    ${claimed ? "" : value >= g.goal ? html`<button class="btn small" data-act="claim" data-arg="${g.id}">Abholen</button>` : html`<a class="round raised" href="${roundLink(T.goalFocus(g, p))}" aria-label="${name} starten">${icon("play", "fill")}</a>`}</div>`;
}

/* ---------- Lernen ---------- */
export function learn(app) {
  const { cat, p, day } = app, words = plain(app.query).split(/\s+/).filter(Boolean), done = (l) => R.knownItems(p, l) === l.questions.length;
  const field = html`<label class="search">${icon("search")}<input type="search" data-input="search" placeholder="Marke, Modell oder Baureihe" aria-label="Autos suchen" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></label>`;
  if (words.length) {
    const hits = cat.vehicles.filter((c) => matches(words, c.fullName));
    return html`<div class="page">${title("Lernen")}${field}<section data-key="hits">${hits.length ? grid(hits) : html`<div class="empty">${icon("search")}<h2>Nichts gefunden</h2><p>Zu „${app.query}“ gibt es kein Auto im Katalog.</p></div>`}</section></div>`;
  }
  const topic = (f) => {
    const s = P.score(p, f), note = f === "endless" ? p.bestEndless > 0 && `Rekord: ${p.bestEndless} richtig` : s.answered > 0 && `Trefferquote ${T.percent(s.correct / s.answered)}`;
    return html`<a class="topic" data-key="${f}" href="${roundLink(f)}">${photo(L.cover(cat, f, p, day))}<span><b>${T.topicTitle(cat, f)}</b><small>${T.topicText(f)}</small>${note && html`<small class="hot">${note}</small>`}</span>${icon("play", "fill hot")}</a>`;
  };
  return html`<div class="page">${title("Lernen")}${field}
    <section data-key="level">${head("Schwierigkeit")}<div class="seg" role="radiogroup" aria-label="Schwierigkeit">${R.DIFFICULTIES.map((d) => html`<button role="radio" aria-checked="${String(p.difficulty === d)}" data-act="difficulty" data-arg="${d}">${T.DIFFICULTY[d][0]}</button>`)}</div><p class="sub fine">${T.DIFFICULTY[p.difficulty][1]}</p></section>
    <section data-key="lessons">${head("Lektionen", `${cat.lessons.filter(done).length} von ${cat.lessons.length}`, html`<a href="#/lektionen">Alle ansehen</a>`)}<div class="shelf">${[...cat.lessons.filter((l) => !done(l)), ...cat.lessons.filter(done)].map((l) => lessonTile(app, l))}</div></section>
    <section data-key="quiz">${head("Quiz")}<div class="card list">${[...R.TOPICS.filter((t) => R.isAvailable(cat, t)), "endless"].map(topic)}</div></section>
    <section data-key="brands">${head("Marken", `${cat.vehicles.length} Autos`)}<div class="card list">${cat.makers.map((m) => { const x = P.makerProgress(cat, p, m); return html`<a class="maker" href="#/marke/${m.id}">${logo(m)}<span><b>${m.name}</b><small class="num">${x.recognised}/${x.total}</small>${track(x.recognised, x.total)}</span>${icon("next")}</a>`; })}</div></section></div>`;
}
function lessonTile(app, l) {
  const known = R.knownItems(app.p, l), n = l.questions.length;
  return html`<a class="tile" data-key="${l.id}" href="#/lektion/${l.id}" aria-label="${l.title}, ${known} von ${n} Fragen gewusst">${photo(l.photo)}${known === n && html`<i class="tick">${icon("check")}</i>`}<span class="cap"><b>${l.title}</b>${known > 0 && known < n && track(known, n)}</span></a>`;
}
export function maker(app, id) {
  const m = app.cat.maker(id); if (!m) return null;
  const x = P.makerProgress(app.cat, app.p, m);
  return page(m.name, html`<section class="about">${logo(m)}<div><p>${T.country(m)}, seit ${m.founded}</p><p><b>${x.recognised} von ${x.total} erkannt</b></p>${x.answered > 0 && html`<p>Trefferquote ${T.percent(x.correct / x.answered)}</p>`}</div></section><a class="btn" href="${roundLink(`maker:${id}`)}">${m.name} üben</a>${grid(app.cat.of(id))}`);
}
export const lessons = (app) => page("Lektionen", CATEGORIES.map((c) => { const l = app.cat.lessons.filter((x) => x.category === c); return l.length > 0 && html`<section>${head(T.CATEGORY[c])}<div class="grid">${l.map((x) => lessonTile(app, x))}</div></section>`; }));
const source = (s) => out(s.url, `${s.title}, abgerufen am ${s.retrieved}`);
export function lesson(app, id) {
  const l = app.cat.lesson(id); if (!l) return null;
  return page(l.title, html`<figure class="wide-photo">${photo(l.photo, { alt: "Foto zum Thema", eager: true })}<figcaption>${out(l.photo.pageURL, `Foto: ${l.photo.author}, ${l.photo.license}`)}</figcaption></figure><article><h1>${l.title}</h1><p class="lead">${l.summary}</p>${l.sections.map((s) => html`<h2>${s.heading}</h2><p>${s.text}</p>`)}<div class="sources"><span>Zum Nachlesen</span>${l.sources.map(source)}</div></article>
    <div class="dock"><a class="btn" href="${roundLink(`lesson:${id}`)}">${R.knownItems(app.p, l) === l.questions.length ? "Noch einmal abfragen" : `${l.questions.length} Fragen beantworten`}</a></div>`, "docked");
}

/* ---------- Auto ---------- */
export function car(app, id) {
  const { cat, p } = app, c = cat.vehicle(id); if (!c) return null;
  const g = c.g, ps = c.variants.map((v) => v.ps), low = Math.min(...ps), high = Math.max(...ps), n = g.photos.length, at = Math.min(app.slide, n - 1), shown = g.photos[at];
  const facts = [["Bauzeit", c.years], g.faceliftYear && ["Facelift", `ab ${g.faceliftYear}`], ["Karosserie", T.and(g.bodyStyles.map((b) => T.BODY[b]))], ["Klasse", T.SEGMENT[g.segment]], !ps.length && ["Motoren", "Noch nicht erfasst"]].filter(Boolean);
  const count = Math.min(p.mastery[id]?.correct || 0, NEEDED[g.rarity]);
  const step = (text, met, note) => html`<p class="step">${icon(met ? "done" : "circle", met ? "good" : "")}<span>${text}</span>${note && html`<span class="num">${note}</span>`}</p>`;
  let learning;
  if (p.unlocked[id]) learning = html`<p class="good">${icon("check")} Steht in deiner Garage</p>`;
  else if (P.SPECIAL[id]) { const { value, goal } = P.specialProgress(cat, p, P.SPECIAL[id]); learning = html`<p>Dieses Auto bekommst du für ein Lernziel.</p>${step(T.specialTitle(cat, P.SPECIAL[id]), value >= goal, `${value} von ${goal}`)}${track(value, goal)}${step("Erkenne ihn einmal auf einem Foto", P.recognised(p, id))}`; }
  else learning = html`<p>${count} von ${NEEDED[g.rarity]} Mal erkannt, dann steht er in deiner Garage.</p>${track(count, NEEDED[g.rarity])}`;
  return page(c.shortName, html`<div class="wide-photo"><div class="slides" data-slides="${id}" tabindex="0" aria-label="Fotos, seitlich wischen">${g.photos.map((x, i) => html`<div>${photo(x, { alt: x.view === "rear" ? "Foto von hinten" : "Foto von vorn", eager: i < 2 })}${x.facelift != null && html`<span class="plate">${x.facelift ? "Facelift" : "Vor dem Facelift"}</span>`}</div>`)}</div><p class="credit">${out(shown.pageURL, `Foto: ${shown.author}, ${shown.license}`)}${n > 1 && html`<span class="num">${at + 1}/${n}</span>`}</p></div>
    <section class="name"><p>${c.maker.name}</p><h1>${c.shortName}</h1><p><i class="dot r-${g.rarity}"></i> ${T.RARITY[g.rarity]}</p></section>
    <dl class="card facts">${facts.map(([a, b]) => html`<div><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>
    ${ps.length > 0 && html`<a class="card link" href="#/motoren/${id}">${icon("engine", "hot")}<span><b>Motoren</b><small>${ps.length === 1 ? "1 Version" : `${ps.length} Versionen`}, ${low === high ? "" : `${T.num(low)} bis `}${T.num(high)} PS</small></span>${icon("next")}</a>`}
    ${g.sound && html`<div class="card link">${soundButton(g.sound.file, player.playing === g.sound.file)}<span><b>Motorsound</b><small>${g.sound.version}, ${T.layout(g.sound.layout)}</small><small class="faint">${out(g.sound.pageURL, `Aufnahme: ${g.sound.author}, ${g.sound.license}`)}</small></span></div>`}
    <div class="card learning">${learning}<a class="btn" href="${roundLink(`maker:${c.maker.id}`)}">${c.maker.name} üben</a></div>
    <div class="sources"><span class="${g.verification === "verified" ? "good" : ""}">${icon(g.verification === "unverified" ? "help" : "verified")} ${T.CHECKED[g.verification]}</span>${g.verificationNote && html`<span>${g.verificationNote}</span>`}${g.sources.map(source)}</div>`, "car-page");
}
export function engines(app, id) {
  const c = app.cat.vehicle(id); if (!c) return null;
  const line = (list) => { const t = list.filter(Boolean); return t.length > 0 && html`<small class="num">${t.join(" · ")}</small>`; };
  return page(`Motoren ${c.shortName}`, html`${Object.keys(T.FUEL).map((f) => {
    const v = c.variants.filter((x) => x.e.fuel === f).sort((a, b) => a.p.powerKW - b.p.powerKW);
    return v.length > 0 && html`<section>${head(T.FUEL[f], v.length)}<div class="card list">${v.map(({ p, e, badge, ps }, i) => html`<div class="engine"><p><b>${badge}</b>${p.verification === "verified" && html`<span role="img" aria-label="in zwei Quellen gleich">${icon("verified")}</span>`}<b class="num hot">${T.num(ps)} PS</b></p>${line([e.displacementCC != null && `${T.num(e.displacementCC)} cm³`, e.layout, T.DRIVE[p.drive], T.variantYears(v[i])])}${line([p.torqueNm != null && `${T.num(p.torqueNm)} Nm`, p.zeroToHundred != null && `0–100 in ${T.one(p.zeroToHundred)} s`, p.topSpeedKmh != null && `${p.topSpeedKmh} km/h`])}${e.codes.length > 0 && html`<small class="faint">${e.codes.join(", ")}</small>`}</div>`)}</div></section>`;
  })}<div class="sources"><span>${icon("verified")} Werte stehen gleich in der deutschen und der englischen Wikipedia</span><span>Ohne Zeichen steht der Motor nur in einer davon. 0–100 und Spitze sind die besten Werte über alle Karosserien und Getriebe, bei Hybriden gilt die Systemleistung.</span>${c.g.engineSource && source(c.g.engineSource)}</div>`);
}

/* ---------- Garage ---------- */
export function garage(app) {
  const { cat, p } = app, cars = P.unlocked(p).map(cat.vehicle).filter(Boolean), open = cat.vehicles.filter((c) => P.SPECIAL[c.id] && !p.unlocked[c.id]);
  const chip = (value, name, n) => html`<button class="chip" aria-pressed="${String(app.rarity === value)}" data-act="rarity" data-arg="${value}">${value && html`<i class="dot r-${value}"></i>`}${name} ${n}</button>`;
  return html`<div class="page">${title("Garage")}
    ${cars.length ? html`<div class="chips">${chip("", "Alle", cars.length)}${[...RARITIES].reverse().map((r) => { const n = cars.filter((c) => c.g.rarity === r).length; return n > 0 && chip(r, T.RARITY[r], n); })}</div>${grid(cars.filter((c) => !app.rarity || c.g.rarity === app.rarity))}`
      : html`<div class="empty">${icon("garage")}<h2>Noch leer</h2><p>Ein Auto kommt in die Garage, wenn du es auf Fotos mehrmals richtig erkannt hast. Seltene Autos brauchen mehr Treffer.</p><a class="btn small" href="#/lernen">Zu den Marken</a></div>`}
    ${open.length > 0 && html`<section>${head("Besondere Autos")}<p class="sub">Diese Autos bekommst du für Lernziele.</p>${open.map((c) => { const { value, goal } = P.specialProgress(cat, p, P.SPECIAL[c.id]); return html`<a class="card special" data-key="${c.id}" href="#/auto/${c.id}">${photo(c.hero)}<span><b>${c.fullName}</b><small>${T.specialTitle(cat, P.SPECIAL[c.id])}</small><span class="with">${track(value, goal)}<small class="num">${value}/${goal}</small></span>${value >= goal && html`<small class="hot">Jetzt noch einmal auf einem Foto erkennen</small>`}</span></a>`; })}</section>`}</div>`;
}

/* ---------- Werkstatt ---------- */
export function workshop(app) {
  const { cat, p } = app, w = p.workshop;
  return html`<div class="page">${title("Werkstatt")}<section class="hero hall">${photo(cat.workshop.hall, { eager: true })}<div>${credits(p.credits)}<p>${w.finishedJobs ? `${T.num(w.finishedJobs)} ${w.finishedJobs === 1 ? "Auftrag" : "Aufträge"} erledigt, ${T.num(w.earned)} Credits verdient` : "Nimm deinen ersten Auftrag an"}</p></div></section>
    <section>${head("Aufträge")}${w.jobs.map((j) => { const c = cat.vehicle(j.vehicleID); return html`<a class="card job" data-key="${j.id}" href="${roundLink(`job:${j.id}`)}">${photo(c.hero)}<span><b>${T.jobTitle(j)}</b><small>${j.area === "paint" ? c.maker.name : c.fullName}</small><small class="faint">${T.AREA[j.area].topics}</small></span><span class="pay"><b class="num hot">+${T.num(P.fullPay(p, j))}</b><small>Credits</small></span></a>`; })}<p class="sub fine">Jeder Auftrag sind ${R.PER_JOB} Fragen. Je mehr richtig, desto mehr zahlt der Kunde. Unter der Hälfte zahlt er nichts.</p></section>
    <section>${head("Bereiche")}<div class="grid">${P.AREAS.map((a) => { const l = P.areaLevel(p, a), ready = P.price(p, a) != null && !P.obstacles(p, a).length; return html`<a class="tile area ${l ? "" : "off"}" href="#/bereich/${a}" aria-label="${T.AREA[a].title}, Stufe ${l} von 5${ready ? ", Ausbau möglich" : ""}">${photo(cat.workshop[a])}${ready && html`<i class="tick up">${icon("up")}</i>`}<span class="cap"><b>${T.AREA[a].title}</b>${l ? html`<span class="levels">${[1, 2, 3, 4, 5].map((s) => html`<i class="${s <= l ? "on" : ""}"></i>`)}</span>` : html`<small>Noch nicht gebaut</small>`}</span></a>`; })}</div></section></div>`;
}
export function area(app, id) {
  const t = T.AREA[id]; if (!t) return null;
  const { p } = app, l = P.areaLevel(p, id), cost = P.price(p, id), wait = P.obstacles(p, id);
  return page(t.title, html`<div class="wide-photo">${photo(app.cat.workshop[id], { eager: true })}</div><section class="name"><h1>${t.title}</h1><p>Aufträge hier fragen nach: ${t.topics}</p></section>
    <div class="card rows">${t.equipment.map((e, i) => html`<p class="step ${i <= l ? "" : "faint"}">${icon(i < l ? "done" : i === l ? "circle" : "lock", i < l ? "good" : "")}<span>${e}</span><small>Stufe ${i + 1}</small></p>`)}</div>
    ${app.reached.length > 0 && html`<div class="card rows">${app.reached.map((a) => achievementRow(app, a))}</div>`}
    <p class="sub fine">${l ? "Höhere Stufen bringen schwierigere Aufträge, die besser bezahlt werden. Einfache Aufträge bringen 10 % mehr je Stufe darüber." : "Mit Stufe 1 kommen Kunden für diesen Bereich."}</p>
    <div class="dock">${cost == null ? html`<p class="hot"><b>Voll ausgebaut</b></p>` : html`${wait.length > 0 && html`<p class="sub">${wait.map(T.obstacle).join(". ")}</p>`}<button class="btn" data-act="upgrade" data-arg="${id}" ${wait.length ? html`disabled` : ""}>${l ? "Ausbauen" : "Bauen"} für ${T.num(cost)} Credits</button>`}</div>`, "docked");
}

/* ---------- Profil ---------- */
export function achievementRow(app, a) {
  const got = app.p.achievements[a.id], value = Math.min(P.achievementValue(app.cat, app.p, a), a.goal);
  return html`<div class="ach ${got ? "got" : ""}" data-key="${a.id}"><i>${icon(T.achievementIcon(a))}</i><div><b>${T.achievementTitle(a)}</b>${got ? html`<small>+${a.credits} Credits erhalten</small>` : html`<span class="with">${track(value, a.goal)}<small class="num">${T.num(value)}/${T.num(a.goal)}</small></span>`}</div></div>`;
}
export function me(app) {
  const { cat, p } = app, lv = P.level(p.xp), n = P.answered(p), open = P.ACHIEVEMENTS.filter((a) => !p.achievements[a.id]).map((a) => [a, P.achievementValue(cat, p, a) / a.goal]).sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]);
  const topics = ["mixed", ...R.TOPICS].map((t) => [t, P.score(p, t)]).filter((x) => x[1].answered), brands = cat.makers.map((m) => P.makerProgress(cat, p, m)).filter((m) => m.answered).sort((a, b) => b.answered - a.answered), o = app.offline;
  const quota = (name, right, all) => bar(name, T.percent(right / all), right, all);
  return html`<div class="page">${title("Profil")}<section class="status">${gauge(lv)}<div><h2>${lv.title}</h2><p>${T.num(p.xp)} XP gesammelt</p>${lv.next && html`<p class="faint">${T.nextTitle(lv)}</p>`}</div></section>
    <div class="two">${[["Trefferquote", n ? T.percent(P.correct(p) / n) : "–"], ["Antworten", T.num(n)], ["Längste Serie", p.bestStreak === 1 ? "1 Tag" : `${p.bestStreak} Tage`], ["In der Garage", `${Object.keys(p.unlocked).length} von ${cat.vehicles.length}`]].map(([a, b]) => html`<div class="card stat"><b class="num">${b}</b><span>${a}</span></div>`)}</div>
    <section>${head("Erfolge", `${Object.keys(p.achievements).length} von ${P.ACHIEVEMENTS.length}`)}<div class="card list"><div class="rows pad">${open.map((a) => achievementRow(app, a))}</div>${more("#/erfolge", "Alle Erfolge")}</div></section>
    ${topics.some((t) => t[0] !== "mixed") && html`<section data-key="topics">${head("Trefferquote nach Thema")}<div class="card rows">${topics.map(([t, s]) => quota(t === "mixed" ? "Autos erkennen" : T.topicTitle(cat, t), s.correct, s.answered))}</div></section>`}
    ${brands.length > 0 && html`<section data-key="brands">${head("Trefferquote nach Marke")}<div class="card rows">${brands.map((m) => quota(m.maker.name, m.correct, m.answered))}</div></section>`}
    <section data-key="sound">${head("Ton")}<button class="card switch" role="switch" aria-checked="${String(effects.on)}" data-act="effects"><span><b>Soundeffekte</b><small>Der Stummschalter am iPhone schaltet sie auch aus.</small></span><i></i></button></section>
    <section data-key="offline">${head("Offline")}<div class="card rows"><p>${o == null ? "Speicher wird geprüft …" : o.error ? "Der Offline-Speicher ist hier nicht verfügbar." : o.have >= o.all ? "Alle Fotos und Sounds sind auf diesem Gerät." : `${T.num(o.have)} von ${T.num(o.all)} Fotos und Sounds sind auf diesem Gerät. Was du ansiehst, bleibt gespeichert.`}</p>${o && !o.error && o.have < o.all && html`${track(o.have, o.all)}${o.failed && html`<p class="bad">${o.failed}</p>`}<button class="btn soft" data-act="offline">${icon(o.busy ? "stop" : "download")}${o.busy ? "Anhalten" : "Alles laden, etwa 75 MB"}</button>`}</div></section>
    <section data-key="backup">${head("Sicherung")}<div class="card rows"><p>Dein Fortschritt liegt nur auf diesem Gerät. Eine Sicherung schützt ihn, falls Safari die Daten löscht oder du das iPhone wechselst.</p><div class="pair"><button class="btn soft" data-act="backup">${icon("download")}Sichern</button><label class="btn soft">${icon("upload")}Laden<input type="file" data-input="restore" accept=".json,application/json"></label></div></div></section>
    <div class="card list">${more("#/quellen", "Quellen und Lizenzen")}${more("#/daten", "Stand der Fahrzeugdaten")}</div><button class="plain bad" data-act="reset">Fortschritt löschen</button></div>`;
}
export function achievements(app) {
  const part = (name, list) => list.length > 0 && html`<section data-key="${name}">${head(name, list.length)}<div class="card rows">${list.map((a) => achievementRow(app, a))}</div></section>`;
  return page("Erfolge", [part("Erreicht", P.ACHIEVEMENTS.filter((a) => app.p.achievements[a.id])), part("Offen", P.ACHIEVEMENTS.filter((a) => !app.p.achievements[a.id]))]);
}
/** Die Lizenzen verlangen die Nennung der Urheber, also steht jedes Bild hier. */
export function sources({ cat }) {
  const row = (name, x) => html`<p><b>${name}</b>${out(x.pageURL, x.author)}, ${x.licenseURL ? out(x.licenseURL, x.license) : x.license}</p>`;
  const part = (name, note, rows) => html`<section>${head(name)}${note && html`<p class="sub fine">${note}</p>`}<div class="card legal">${rows}</div></section>`;
  return page("Quellen und Lizenzen", [
    part("Autos", "Alle Fotos stammen von Wikimedia Commons und wurden verkleinert. Nahaufnahmen sind Ausschnitte daraus.", cat.vehicles.map((c) => c.g.photos.map((x) => row(c.fullName, x)))),
    part("Motorsounds", "Von Wikimedia Commons und archive.org, gekürzt und in der Lautstärke angeglichen.", cat.vehicles.filter((c) => c.g.sound).map((c) => row(c.fullName, c.g.sound))),
    part("Lektionen", null, cat.lessons.map((l) => row(l.title, l.photo))), part("Werkstatt", null, [...P.AREAS.map((a) => row(T.AREA[a].title, cat.workshop[a])), row("Übersicht", cat.workshop.hall)]),
    part("Markenlogos", null, cat.makers.filter((m) => m.logo).map((m) => row(m.name, m.logo))),
    part("Schrift und Symbole", null, html`<p><b>Archivo</b>The Archivo Project Authors, ${out("https://openfontlicense.org", "SIL Open Font License 1.1")}</p><p><b>Lucide</b>${out("https://lucide.dev/license", "ISC-Lizenz")}</p>`),
  ]);
}
export function data({ cat }) {
  const rows = (list) => html`<dl class="card facts">${list.map(([a, b]) => html`<div><dt>${a}</dt><dd class="num">${T.num(b)}</dd></div>`)}</dl>`, state = (s) => cat.vehicles.filter((c) => c.g.verification === s).length, same = cat.variants.filter((v) => v.p.verification === "verified").length;
  return page("Fahrzeugdaten", html`<section>${head("Autos")}${rows(Object.keys(T.CHECKED).map((s) => [T.CHECKED[s], state(s)]))}<p class="sub fine">Abgeglichen wird die Bauzeit mit der Wikipedia. Facelift-Jahr, Karosserien und Klasse sind von Hand eingetragen. Katalog ${cat.version}.</p></section><section>${head("Motoren")}${rows([["In zwei Wikipedias gleich", same], ["Nur in einer Wikipedia", cat.variants.length - same], ["Autos ohne Motordaten", cat.vehicles.filter((c) => !c.variants.length).length]])}</section>`);
}
