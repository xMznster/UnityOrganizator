import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { seeded, dayOf, weekday, startOfWeek } from "../cariq/js/core/util.js";
import { loadCatalog, matches, NEEDED } from "../cariq/js/core/catalog.js";
import * as R from "../cariq/js/core/round.js";
import * as P from "../cariq/js/core/progress.js";
import * as L from "../cariq/js/core/planner.js";
import * as S from "../cariq/js/core/store.js";

const FOLDER = new URL("../../cariq/App/Resources/Catalog/", import.meta.url);
const file = () => JSON.parse(fs.readFileSync(new URL("catalog.json", FOLDER)));
const cat = loadCatalog(file()), DAY = 20800;
const fresh = (x = {}) => Object.assign(P.newProgress(), x);
let dice = 1;
/** Spielt eine Runde; wrong: Nummern der falsch beantworteten Fragen. */
function play(p, focus, day = DAY, wrong = []) {
  const r = P.newResult(), qs = R.buildRound(cat, focus, p, day, seeded(dice++));
  qs.forEach((q, i) => P.answer(p, q, wrong.includes(i) ? q.options.find((o) => o.id !== q.answerID).id : q.answerID, day, dice, r));
  P.finishRound(cat, p, focus, day, dice, r);
  return r;
}
const wellFormed = (q, n) => {
  assert.equal(new Set(q.options.map((o) => o.id)).size, n); assert.equal(q.options.length, n);
  assert.ok(q.options.some((o) => o.id === q.answerID)); assert.ok(q.photo?.file);
};
const each = (focus, seeds, fn) => { for (const difficulty of R.DIFFICULTIES) for (let s = 0; s < seeds; s++) { const qs = R.buildRound(cat, focus, fresh({ difficulty }), DAY, seeded(s * 31 + 7)); assert.equal(qs.length, R.LENGTH, focus); qs.forEach((q) => fn(q, difficulty)); } };

test("CARIQ: Tage, Wochen und Zeitumstellung", () => {
  assert.equal(dayOf(new Date(1970, 0, 1)), 0);
  assert.equal(weekday(dayOf(new Date(2026, 11, 28))), 0);
  assert.equal(startOfWeek(dayOf(new Date(2027, 0, 3))), dayOf(new Date(2026, 11, 28)));
  assert.equal(dayOf(new Date(2026, 2, 30, 0, 5)) - dayOf(new Date(2026, 2, 28, 23, 55)), 2);
});

test("CARIQ: Katalog ist vollständig, jede Datei ist da", () => {
  assert.ok(cat.vehicles.length >= 122 && cat.lessons.length >= 32);
  const photos = [...cat.vehicles.flatMap((c) => [...c.g.photos, ...(c.g.details || [])]), ...cat.lessons.map((l) => l.photo), ...Object.values(cat.workshop), ...cat.makers.map((m) => m.logo).filter(Boolean)];
  for (const p of photos) { assert.ok(fs.existsSync(new URL(`photos/${p.file}`, FOLDER)), p.file); assert.ok(p.author && p.license && p.pageURL.startsWith("https://")); }
  for (const c of cat.vehicles.filter((x) => x.g.sound)) assert.ok(fs.existsSync(new URL(`sounds/${c.g.sound.file}`, FOLDER)));
  for (const a of ["hall", ...P.AREAS]) assert.ok(cat.workshop[a], a);
  const broken = file(); broken.generations[0].modelID = "nichts"; assert.throws(() => loadCatalog(broken), /verweist/);
  const twice = file(); twice.engines.push(twice.engines[0]); assert.throws(() => loadCatalog(twice), /doppelt/);
});

test("CARIQ: Levelkurve und Titel", () => {
  assert.equal(P.level(0).number, 1); assert.equal(P.level(99).number, 1); assert.equal(P.level(100).number, 2);
  assert.deepEqual([P.level(250).number, P.level(250).into, P.level(250).need], [3, 0, 200]);
  assert.equal(P.level(250).title, "Autofan"); assert.equal(P.level(1e6).title, "Legende"); assert.equal(P.level(1e6).next, null);
});

test("CARIQ: Autos erkennen, faire Antworten je Schwierigkeit", () => {
  each("mixed", 20, (q, d) => { wellFormed(q, 4); assert.equal(q.kind, d === "expert" ? "generation" : "manufacturer"); if (d === "expert") assert.ok(q.options.every((o) => !o.subtitle)); });
  for (const m of cat.makers) { const qs = R.buildRound(cat, `maker:${m.id}`, fresh(), DAY, seeded(3)); assert.equal(qs.length, 8); assert.ok(qs.every((q) => q.kind === "generation" && q.vehicle.maker.id === m.id)); }
});

test("CARIQ: Motorfragen haben genau eine richtige Antwort", () => {
  const kinds = new Set(), pool = R.pool(cat, "engines"); assert.ok(pool.length > 90);
  for (const car of pool) for (let s = 0; s < 6; s++) {
    // Eine Runde nur mit diesem Auto.
    const q = R.buildRound({ ...cat, vehicles: [car], makers: [] }, "engines", fresh(), DAY, seeded(pool.indexOf(car) * 131 + s))[0];
    assert.ok(q, car.id); wellFormed(q, 4); assert.equal(new Set(q.options.map((o) => o.title)).size, 4);
    if (q.kind === "strongest") { kinds.add("strongest"); assert.equal(q.options.find((o) => o.id === q.answerID).variant.ps, Math.max(...q.options.map((o) => o.variant.ps))); continue; }
    kinds.add(q.topic);
    const same = car.variants.filter((v) => v.badge === q.variant.badge), wrong = q.options.map((o) => o.id).filter((x) => x !== q.answerID);
    if (q.topic === "power") { assert.ok(same.every((v) => String(v.ps) === q.answerID)); assert.notEqual(car.id, "mclaren-720s"); }
    if (q.topic === "displacement") assert.ok(same.every((v) => String(v.e.displacementCC) === q.answerID));
    if (q.topic === "layout") assert.ok(same.every((v) => v.e.layout === q.answerID));
    if (q.topic === "code") assert.ok(same.every((v) => v.e.codes.every((c) => !wrong.includes(c))));
  }
  assert.deepEqual([...kinds].sort(), ["code", "displacement", "layout", "power", "strongest"]);
});

test("CARIQ: Facelift, Details, Datenblätter, Sounds, Vergleiche", () => {
  const sides = { before: 0, after: 0 };
  each("facelift", 15, (q) => { wellFormed(q, 2); assert.equal(q.photo.facelift, q.answerID === "after"); sides[q.answerID]++; });
  assert.ok(Math.min(sides.before, sides.after) > 100, JSON.stringify(sides));
  const views = new Set();
  each("details", 20, (q) => { wellFormed(q, 4); assert.ok(q.vehicle.g.details.includes(q.photo)); assert.ok(["front", "rear"].includes(R.wholePhoto(q).view)); assert.equal(R.masteryKey(q), `details/${q.vehicle.id}`); views.add(q.photo.view); });
  assert.equal(views.size, 3);
  each("specs", 20, (q) => { wellFormed(q, 4); assert.equal(q.variant.p.generationID, q.answerID); for (const o of q.options) if (o.id !== q.answerID) assert.ok(!cat.vehicle(o.id).variants.some((v) => v.ps === q.variant.ps && v.e.displacementCC === q.variant.e.displacementCC && v.e.layout === q.variant.e.layout)); });
  each("sounds", 10, (q, d) => { wellFormed(q, 4); const l = q.options.map((o) => cat.vehicle(o.id).g.sound.layout); if (d !== "expert") assert.equal(new Set(l).size, 4); });
  each("compare", 15, (q) => {
    wellFormed(q, 2); const [a, b] = q.options.map((o) => R.metricValue(q.metric, o.variant)); assert.ok(a > 0 && b > 0 && a !== b);
    assert.equal(q.answerID, q.options[R.wins(q.metric, a, b) ? 0 : 1].id);
  });
});

test("CARIQ: Lektionen und Wissensquiz", () => {
  const p = fresh();
  for (const l of cat.lessons) { const r = play(p, `lesson:${l.id}`); assert.equal(r.total, l.questions.length); assert.equal(R.knownItems(p, l), l.questions.length); }
  assert.equal(P.cars(p).length, 0); assert.ok(P.score(p, "technology").answered > 100);
  each("technology", 5, (q) => { assert.equal(q.kind, "lesson"); assert.ok(q.options.some((o) => o.id === q.answerID)); assert.equal(new Set(q.options.map((o) => o.id)).size, q.options.length); });
});

test("CARIQ: Eine Runde zahlt genau, was sie meldet", () => {
  for (const wrong of [[], [2]]) {
    const p = fresh(), r = play(p, "mixed", DAY, wrong);
    assert.equal(p.xp, r.xp); assert.equal(p.credits, r.credits); assert.equal(p.days[DAY].xp, r.xp); assert.equal(p.days[DAY].perfect, wrong.length ? 0 : 1);
    assert.equal(r.correct, 8 - wrong.length); assert.equal(P.answered(p), 8);
  }
});

test("CARIQ: Wiederholung in wachsenden Abständen, Fälliges zuerst", () => {
  const p = fresh(), car = cat.vehicles[5], q = { kind: "generation", vehicle: car, answerID: car.id, difficulty: "advanced" }, hit = (day, ok = true) => P.answer(p, q, ok ? car.id : "x", day, 1, P.newResult());
  hit(DAY); assert.equal(p.mastery[car.id].due, DAY + 1); hit(DAY); assert.equal(p.mastery[car.id].box, 1, "am selben Tag zählt es einmal");
  hit(DAY + 1); assert.equal(p.mastery[car.id].due, DAY + 4); hit(DAY + 4); assert.equal(p.mastery[car.id].due, DAY + 11);
  hit(DAY + 5, false); assert.equal(p.mastery[car.id].due, DAY + 5);
  assert.equal(R.buildRound(cat, "mixed", p, DAY + 5, seeded(9))[0].vehicle.id, car.id);
  assert.equal(R.buildRound(cat, "review", p, DAY + 5, seeded(9))[0].vehicle.id, car.id);
});

test("CARIQ: Serie wächst, reißt und zählt den Tag einmal", () => {
  const p = fresh(); play(p, "mixed", DAY); play(p, "mixed", DAY); assert.equal(p.streak, 1); play(p, "mixed", DAY + 1); assert.equal(p.streak, 2);
  assert.equal(P.currentStreak(p, DAY + 2), 2); assert.equal(P.currentStreak(p, DAY + 3), 0); play(p, "mixed", DAY + 5); assert.equal(p.streak, 1); assert.equal(p.bestStreak, 2);
});

test("CARIQ: Garage braucht wiederholtes Erkennen, Themen zählen nicht", () => {
  const p = fresh(); for (let i = 0; i < 6; i++) assert.equal(play(p, "engines").unlocked.length, 0);
  assert.equal(P.score(p, "engines").answered, 48); assert.equal(P.score(p, "mixed").answered, 0);
  for (let i = 0; i < 12; i++) play(p, "maker:mclaren");
  assert.ok(p.mastery["mclaren-f1"].correct > 6); assert.ok(!p.unlocked["mclaren-f1"]); assert.ok(p.unlocked["mclaren-720s"]);
  for (const id of Object.keys(p.unlocked)) assert.ok(p.mastery[id].correct >= NEEDED[cat.vehicle(id).g.rarity]);
});

test("CARIQ: Besondere Autos brauchen Ziel und Foto", () => {
  assert.deepEqual(Object.keys(P.SPECIAL).sort(), cat.vehicles.filter((c) => c.g.rarity === "mythic").map((c) => c.id).sort());
  for (const g of Object.values(P.SPECIAL)) { const { value, goal } = P.specialProgress(cat, fresh(), g); assert.ok(value === 0 && goal > 0); }
  const p = fresh(); for (const l of cat.lessons.filter((x) => x.category === "motorsport")) play(p, `lesson:${l.id}`);
  assert.ok(!p.unlocked["mclaren-f1"]); const r = play(p, "maker:mclaren"); assert.ok(r.unlocked.includes("mclaren-f1")); assert.deepEqual(P.collectSpecial(cat, p, 1), []);
});

test("CARIQ: Tagesbonus läuft sieben Tage und beginnt nach einer Lücke neu", () => {
  const p = fresh(); let sum = 0;
  P.ECONOMY.daily.forEach((c, i) => { assert.ok(P.claimDaily(p, DAY + i)); assert.ok(!P.claimDaily(p, DAY + i)); sum += c; assert.equal(p.credits, sum); });
  assert.ok(!P.claimDaily(p, DAY)); assert.equal(P.dailyReward(p, DAY + 7).step, 0); assert.ok(P.claimDaily(p, DAY + 7)); assert.equal(P.dailyReward(p, DAY + 9).step, 0); assert.equal(P.dailyReward(p, DAY + 8).step, 1);
});

test("CARIQ: Tagesaufgaben und Missionen zahlen einmal", () => {
  for (let d = DAY; d < DAY + 60; d++) {
    const c = P.challenges(cat, d), m = P.missions(d); assert.equal(c.length, 3); assert.equal(m.length, 3); assert.ok(c.every((x) => x.focus && x.goal > 0 && x.focus !== "sounds"));
    assert.deepEqual(m, P.missions(startOfWeek(d))); assert.equal(new Set(m.map((x) => x.kind)).size, 3);
  }
  const p = fresh(), perfect = P.challenges(cat, DAY).find((c) => c.kind === "perfect"); assert.ok(!P.claimGoal(p, perfect, DAY)); play(p, "mixed");
  const before = p.credits; assert.ok(P.claimGoal(p, perfect, DAY)); assert.ok(!P.claimGoal(p, perfect, DAY)); assert.equal(p.credits, before + perfect.credits);
  const topic = P.challenges(cat, DAY).find((c) => c.kind === "topic"); play(p, topic.focus); assert.equal(P.goalValue(p, topic, DAY), 1);
  const mission = { id: "week-days", kind: "days", goal: 2, xp: 100, credits: 120, week: true }, monday = startOfWeek(DAY) + 7;
  play(p, "mixed", monday); assert.ok(!P.claimGoal(p, mission, monday)); play(p, "mixed", monday + 3); assert.ok(P.claimGoal(p, mission, monday + 3)); assert.ok(!P.claimGoal(p, mission, monday + 4)); assert.ok(!P.isClaimed(p, mission, monday + 7));
});

test("CARIQ: Platz der Woche", () => {
  const p = fresh(); play(p, "mixed", DAY); play(p, "mixed", DAY); play(p, "mixed", DAY + 7);
  const w = P.week(p, DAY + 7); assert.equal(w.weeks, 2); assert.equal(w.rank, 2); assert.equal(P.week(p, DAY).rank, 1); assert.equal(w.perDay[weekday(DAY)], w.total);
});

test("CARIQ: Erfolge zahlen einmal", () => {
  assert.equal(P.ACHIEVEMENTS.length, 44); assert.equal(new Set(P.ACHIEVEMENTS.map((a) => a.id)).size, 44);
  const p = fresh(), r = play(p, "mixed"); assert.deepEqual(r.achievements.map((a) => a.id), ["perfect-1"]); assert.equal(p.credits, r.credits); assert.deepEqual(P.collectAchievements(cat, p, 1), []);
  for (const a of P.ACHIEVEMENTS) assert.equal(typeof P.achievementValue(cat, p, a), "number");
});

test("CARIQ: Werkstatt: Ausbau nur mit Geld, Level und Voraussetzung", () => {
  const p = fresh(); assert.equal(P.price(p, "engine"), 400); assert.ok(!P.upgrade(p, "wheels")); p.credits = 1000; assert.ok(P.upgrade(p, "wheels")); assert.equal(p.credits, 880);
  assert.deepEqual(P.obstacles(p, "paint"), [{ kind: "area", area: "exhaust", level: 1 }]); assert.deepEqual(P.obstacles(p, "engine"), [{ kind: "level", level: 2 }]);
  Object.assign(p, { xp: 1e6, credits: 1e6 }); for (let i = 0; i < 6; i++) for (const a of P.AREAS) P.upgrade(p, a);
  assert.ok(P.AREAS.every((a) => P.areaLevel(p, a) === 5 && P.price(p, a) === null));
});

test("CARIQ: Jeder Auftrag hat vier passende Fragen", () => {
  const p = fresh();
  for (const area of P.AREAS) for (const car of cat.vehicles.filter((c) => P.suits(area, c))) {
    p.workshop.jobs = [{ id: 1, area, level: 1, vehicleID: car.id }];
    const qs = R.buildRound(cat, "job:1", p, DAY, seeded(dice++)); assert.equal(qs.length, 4, `${area} ${car.id}`); qs.forEach((q) => assert.ok(q.options.some((o) => o.id === q.answerID)));
  }
});

test("CARIQ: Aufträge zahlen einmal und nach Leistung", () => {
  for (const [wrong, part] of [[[], 1], [[0], 0.75], [[0, 1], 0.5], [[0, 1, 2], 0]]) {
    const p = fresh(); P.refillJobs(cat, p, seeded(dice++)); assert.equal(p.workshop.jobs.length, 3); assert.equal(new Set(p.workshop.jobs.map((j) => j.vehicleID)).size, 3);
    const job = p.workshop.jobs[1], r = play(p, `job:${job.id}`, DAY, wrong);
    assert.equal(r.jobPay, 60 * part); assert.equal(p.credits, r.credits); assert.equal(p.workshop.finishedJobs, part ? 1 : 0); assert.equal(p.workshop.jobs.length, 2); assert.equal(p.lastFocus, null);
    assert.equal(R.buildRound(cat, `job:${job.id}`, p, DAY, seeded(1)).length, 0);
  }
});

test("CARIQ: Endlos wird schwerer, ohne Sounds, und merkt sich den Rekord", () => {
  const p = fresh();
  for (let b = 0; b < 5; b++) { const qs = R.endless(cat, b, p, DAY, seeded(b)); assert.equal(qs.length, 8); assert.equal(qs[0].id, b * 8); assert.ok(qs.every((q) => q.kind !== "sound" && q.difficulty === R.DIFFICULTIES[Math.min(b, 2)])); assert.ok(new Set(qs.map((q) => q.kind)).size > 3); }
  const r = play(p, "endless"); assert.equal(r.record, 8); assert.ok(r.isRecord); assert.equal(p.days[DAY].perfect, 0); assert.ok(!play(p, "endless", DAY, [1]).isRecord); assert.equal(p.bestEndless, 8);
});

test("CARIQ: Vorschläge der Startseite", () => {
  const p = fresh(); assert.equal(L.nextFocus(cat, p, DAY), "mixed"); assert.equal(L.recommendations(cat, p, DAY).length, 5); assert.ok(L.cover(cat, "mixed", p, DAY));
  play(p, "engines"); assert.equal(L.nextFocus(cat, p, DAY), "engines"); play(p, "lesson:turbolader"); assert.equal(L.nextFocus(cat, p, DAY), "technology");
  play(p, "maker:audi"); assert.equal(L.nextFocus(cat, p, DAY), "maker:audi"); assert.equal(L.nextFocus(cat, p, DAY + 40), "review"); assert.equal(L.recommendations(cat, p, DAY + 40)[0].focus, "review");
  for (const t of [...R.TOPICS, "endless"]) assert.ok(L.cover(cat, t, p, DAY), t);
});

test("CARIQ: Speichern, Sichern, Beschädigtes erkennen", () => {
  const m = new Map(), storage = { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }, p = fresh();
  P.refillJobs(cat, p, seeded(4)); play(p, "mixed"); play(p, "facelift"); P.claimDaily(p, DAY); S.save(storage, p);
  assert.deepEqual(S.load(storage).progress, JSON.parse(JSON.stringify(p))); assert.deepEqual(S.readProgress(JSON.parse(S.backup(p))), JSON.parse(JSON.stringify(p)));
  assert.throws(() => S.readProgress({ foo: 1 })); assert.throws(() => S.readProgress(null));
  const odd = S.readProgress({ format: 1, mastery: { a: null, b: { due: 3, box: 99 } }, days: { 5: null, x: {} }, xp: "viel", workshop: { levels: { engine: 9, x: 3 }, jobs: [null, { id: 1 }] } });
  assert.equal(odd.xp, 0); assert.deepEqual(Object.keys(odd.mastery), ["b"]); assert.equal(odd.workshop.levels.engine, 5); assert.equal(P.answered(odd), 0);
  storage.setItem("cariq.progress", "{kaputt"); assert.ok(S.load(storage).broken); assert.equal(m.get("cariq.progress.defekt"), "{kaputt");
});

test("CARIQ: Suche findet „Golf 7“ als Golf VII", () => {
  const hits = (s) => cat.vehicles.filter((c) => matches(s.split(" "), c.fullName)).map((c) => c.shortName);
  assert.deepEqual(hits("golf 7"), ["Golf VII"]); assert.equal(hits("golf").length, 8); assert.equal(hits("nichts").length, 0);
});

test("CARIQ: Der Offline-Speicher kennt jede Datei der App", () => {
  const dir = new URL("../cariq/", import.meta.url), sw = fs.readFileSync(new URL("sw.js", dir), "utf8");
  const listed = [...sw.match(/const ASSETS = \[([\s\S]*?)\];/)[1].matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((f) => f !== "./" && !f.startsWith("catalog/"));
  const found = fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`.replaceAll("//", "/").split("web/cariq/")[1]).filter((f) => !f.startsWith("catalog") && !["sw.js", "fonts/LICENSE.txt"].includes(f));
  assert.deepEqual(listed.sort(), found.sort());
});
