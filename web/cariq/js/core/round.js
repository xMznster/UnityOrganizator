// Fragen und Runden. Ein Thema ("focus") ist eine Zeichenkette: mixed, review, endless, eins aus TOPICS, maker:<id>, lesson:<id>, job:<nummer>.
import { by, pick, shuffle, int } from "./util.js";
import { CATEGORIES } from "./catalog.js";

export const LENGTH = 8, PER_JOB = 4;
export const TOPICS = ["technology", "details", "specs", "sounds", "engines", "compare", "facelift"];
/** Themen, die ungefragt drankommen dürfen. Nicht jeder kann gerade einen Motor anhören. */
export const SILENT = TOPICS.filter((t) => t !== "sounds");
export const DIFFICULTIES = ["beginner", "advanced", "expert"];
export const isTopic = (focus) => TOPICS.includes(focus) || focus.startsWith("lesson:");
export const keyPrefix = (focus) => (focus.startsWith("lesson:") ? `technology/${focus.slice(7)}/` : isTopic(focus) ? `${focus}/` : "");
const itemKey = (lesson, i) => `technology/${lesson.id}/${i}`;
export const knownItems = (p, lesson) => lesson.questions.filter((_, i) => (p.mastery[itemKey(lesson, i)]?.correct || 0) > 0).length;

/** Nur ein Auto auf dem Foto zu erkennen bringt es der Garage näher. */
export const isRecognition = (q) => q.kind === "manufacturer" || q.kind === "generation";
const XP = { manufacturer: 8, facelift: 10, compare: 10, lesson: 10, generation: 12, detail: 12, engine: 15, strongest: 15, specs: 15, sound: 15 };
export const xpOf = (q) => (q.difficulty === "expert" ? Math.floor((XP[q.kind] * 3) / 2) : XP[q.kind]);
const TOPIC_OF = { detail: "details", specs: "specs", sound: "sounds", facelift: "facelift", engine: "engines", strongest: "engines", compare: "compare" };
/** Jede Art von Wissen über ein Auto wird nach eigenem Plan wiederholt. */
export const masteryKey = (q) => (q.kind === "lesson" ? itemKey(q.lesson, q.item) : isRecognition(q) ? q.vehicle.id : `${TOPIC_OF[q.kind]}/${q.vehicle.id}`);
/** Das ganze Auto hinter Nahaufnahme, Datenblatt oder Aufnahme, zu sehen nach der Antwort. */
export const wholePhoto = (q) => (q.kind === "detail" ? q.vehicle.g.photos.find((p) => p.pageURL === q.photo.pageURL) || q.photo : q.photo);

const carOption = (c, subtitle) => ({ id: c.id, title: c.fullName, subtitle });
/** Je näher verwandt, desto besser die falsche Antwort. */
const similarity = (a, b) => (a.model.id === b.model.id ? 4 : 0) + (a.maker.id === b.maker.id ? 2 : 0) + (a.g.segment === b.g.segment ? 1 : 0);
/** Für Einsteiger: ein anderes Modell und, außer in Markenrunden, eine andere Marke. */
const contrast = (a, b, oneBrand) => (a.model.id !== b.model.id ? 4 : 0) + ((a.maker.id === b.maker.id) === oneBrand ? 2 : 0);
const rivals = (cat, car, rng, rank) => by(shuffle(cat.vehicles.filter((c) => c.id !== car.id), rng), (c) => -rank(c)).slice(0, 3);
const mix = (car, others, rng, subtitle) => shuffle([car, ...others], rng).map((c) => carOption(c, subtitle(c)));

/* ---------- Autos erkennen ---------- */
function recognise(cat, car, turn, focus, p, rng) {
  const known = p.mastery[car.id]?.correct || 0, first = known === 0 && turn === 0, brandRound = focus.startsWith("maker:");
  // Beim ersten Mal die Front, später jede Ansicht.
  const photo = first ? car.hero : pick(car.g.photos, rng);
  // Ein unbekanntes Auto beginnt mit der leichten Frage, außer die Runde verrät die Marke schon.
  if (first && p.difficulty !== "expert" && !brandRound) {
    // Gleiches Land zuerst: Audi gegen BMW ist eine bessere Frage als Audi gegen Dodge.
    const others = by(shuffle(cat.makers.filter((m) => m.id !== car.maker.id), rng), (m) => (m.country === car.maker.country ? 0 : 1)).slice(0, 3);
    return { kind: "manufacturer", vehicle: car, photo, options: shuffle([car.maker, ...others], rng).map((m) => ({ id: m.id, title: m.name })), answerID: car.maker.id };
  }
  const others = rivals(cat, car, rng, (c) => (p.difficulty === "beginner" ? contrast(c, car, brandRound) : similarity(c, car)));
  return { kind: "generation", vehicle: car, photo, options: mix(car, others, rng, (c) => (p.difficulty === "expert" ? null : c.years)), answerID: car.id };
}
/** Welche Generation steht im Hof? Wechselnde Fotos, die nächsten Verwandten als Antworten. */
function inTheYard(cat, car, rng) {
  return { kind: "generation", vehicle: car, photo: pick(car.g.photos, rng), options: mix(car, rivals(cat, car, rng, (c) => similarity(c, car)), rng, (c) => c.years), answerID: car.id };
}
function detail(cat, car, difficulty, rng) {
  const photo = pick(car.g.details || [], rng); if (!photo) return null;
  // Das Emblem im Grill würde sonst die Marke verraten.
  const others = rivals(cat, car, rng, (c) => (difficulty === "beginner" ? contrast(c, car, photo.view === "grille") : similarity(c, car)));
  return { kind: "detail", vehicle: car, photo, options: mix(car, others, rng, (c) => (difficulty === "expert" ? null : c.years)), answerID: car.id };
}
/** Erst Profis müssen zwei Motoren gleicher Bauform unterscheiden. */
function sound(cat, car, difficulty, rng) {
  const own = car.g.sound; if (!own || !car.hero) return null;
  const layouts = new Set([own.layout]), others = [];
  for (const c of shuffle(cat.vehicles.filter((x) => x.g.sound && x.id !== car.id), rng)) {
    if (others.length === 3) break;
    if (difficulty === "expert" || !layouts.has(c.g.sound.layout)) { layouts.add(c.g.sound.layout); others.push(c); }
  }
  if (others.length < 3) return null;
  return { kind: "sound", sound: own, vehicle: car, photo: car.hero, options: mix(car, others, rng, (c) => (difficulty === "expert" ? null : c.g.sound.version)), answerID: car.id };
}
const faceliftPhotos = (car) => (car.g.faceliftYear == null ? [] : car.g.photos.filter((p) => p.facelift != null));
function facelift(car, rng) {
  const photos = faceliftPhotos(car), wanted = rng() < 0.5;
  // Beide Antworten gleich wahrscheinlich, egal wie viele Fotos es von welcher gibt.
  const photo = pick(photos.filter((p) => p.facelift === wanted), rng) || pick(photos, rng); if (!photo) return null;
  return { kind: "facelift", vehicle: car, photo, options: [{ id: "before", title: "Vor dem Facelift" }, { id: "after", title: "Nach dem Facelift" }], answerID: photo.facelift ? "after" : "before" };
}

/* ---------- Motoren ---------- */
// Gefragt wird nur, was der Katalog eindeutig beantwortet: Den Golf V 2.0 TDI gibt es mit mehreren Leistungen, also fragt niemand danach.
const ENGINE_TOPICS = ["power", "displacement", "code", "layout"];
/** "720S" hat 721 PS: Eine Zahl im Namen nahe der Leistung verrät sie. */
export const names = (text, power) => (text.match(/\d+/g) || []).some((n) => Math.abs(n - power) * 50 <= power);
const engineValue = (topic, v) => ({ power: () => String(v.ps), displacement: () => (v.e.displacementCC == null ? null : String(v.e.displacementCC)), code: () => (v.e.codes.length === 1 ? v.e.codes[0] : null), layout: () => v.e.layout ?? null }[topic]());
export function isClear(topic, v, car) {
  const value = engineValue(topic, v);
  if (value == null || car.variants.some((o) => o.badge === v.badge && engineValue(topic, o) !== value)) return false;
  const badge = v.badge.replaceAll(",", ".");
  if (topic === "displacement") return !badge.includes((Math.round(v.e.displacementCC / 100) / 10).toFixed(1));
  if (topic === "power") return !names(`${car.fullName} ${badge}`, v.ps);
  return !badge.includes(value);
}
function wrongValues(cat, topic, v, answer, car, rng) {
  const others = () => cat.variants.filter((o) => o.e.fuel === v.e.fuel);
  if (topic === "power" || topic === "displacement") {
    // Echte Werte aus dem Katalog: nah genug, um zu locken, und weit genug auseinander, um fair zu sein.
    const target = Number(answer), gap = topic === "power" ? Math.max(8, Math.floor(target / 12)) : Math.max(90, Math.floor(target / 20)), chosen = [target];
    const values = [...new Set(others().map((o) => engineValue(topic, o)).filter((x) => x != null).map(Number))].filter((x) => x !== target && x > target * 0.55 && x < target * 1.7);
    for (const n of shuffle(values, rng)) if (chosen.length < 4 && chosen.every((c) => Math.abs(c - n) >= gap)) chosen.push(n);
    return chosen.slice(1).map(String);
  }
  if (topic === "code") {
    const taken = new Set([answer, ...car.variants.filter((o) => o.badge === v.badge).flatMap((o) => o.e.codes)]), size = v.e.displacementCC || 0, chosen = [];
    const pool = shuffle(others().filter((o) => o.e.codes.length && !o.e.codes.some((c) => taken.has(c))), rng);
    for (const o of by(pool, (x) => (x.e.manufacturerID === v.e.manufacturerID ? 0 : 10000) + Math.floor(Math.abs((x.e.displacementCC || 0) - size) / 400))) if (chosen.length < 3 && !chosen.includes(o.e.codes[0])) chosen.push(o.e.codes[0]);
    return chosen;
  }
  const cylinders = v.e.cylinders || 4;
  return by(shuffle(["R3", "R4", "R5", "R6", "V6", "V8", "V10", "V12", "B4", "B6"].filter((l) => l !== answer), rng), (l) => Math.floor(Math.abs(Number(l.slice(1)) - cylinders) / 2)).slice(0, 3);
}
function engine(cat, car, rng) {
  if (!car.hero) return null;
  if (int(4, rng) === 0) {
    const four = [];
    for (const v of shuffle(car.variants, rng)) if (four.length < 4 && isClear("power", v, car) && four.every((o) => o.badge !== v.badge && Math.abs(o.ps - v.ps) * 20 >= v.ps)) four.push(v);
    if (four.length === 4) return { kind: "strongest", vehicle: car, photo: car.hero, options: four.map((v) => ({ id: v.id, title: v.badge, variant: v })), answerID: four.reduce((a, b) => (b.p.powerKW > a.p.powerKW ? b : a)).id };
  }
  for (const topic of shuffle(ENGINE_TOPICS, rng)) {
    const v = pick(car.variants.filter((x) => isClear(topic, x, car)), rng); if (!v) continue;
    const answer = engineValue(topic, v), wrong = wrongValues(cat, topic, v, answer, car, rng); if (wrong.length < 3) continue;
    return { kind: "engine", topic, variant: v, vehicle: car, photo: car.hero, options: shuffle([answer, ...wrong], rng).map((x) => ({ id: x, title: x })), answerID: answer };
  }
  return null;
}

/* ---------- Vergleiche ---------- */
export const METRICS = ["power", "torque", "displacement", "sprint", "topSpeed"];
export const metricValue = (m, v) => ({ power: v.ps, torque: v.p.torqueNm, displacement: v.e.displacementCC, sprint: v.p.zeroToHundred, topSpeed: v.p.topSpeedKmh }[m] ?? null);
export const wins = (m, a, b) => (m === "sprint" ? a < b : a > b);
function gap(metric, difficulty) {
  const r = { beginner: [1.35, 2.5], advanced: [1.1, 1.6], expert: [1.05, 1.25] }[difficulty];
  // Höchstgeschwindigkeiten liegen enger beisammen als alles andere.
  return metric === "topSpeed" ? r.map(Math.sqrt) : r;
}
/** Versionen mit genau einem Wert, die stärksten zuerst. */
const candidates = (metric, car) => by(car.variants.filter((v) => metricValue(metric, v) != null && car.variants.every((o) => o.badge !== v.badge || metricValue(metric, o) === metricValue(metric, v))), (v) => -v.p.powerKW);
function compare(cat, car, difficulty, rng) {
  if (!car.hero) return null;
  const option = (c, v) => ({ id: v.id, title: c.fullName, subtitle: c.fullName.includes(v.badge) ? null : v.badge, variant: v, photo: c.hero });
  for (const metric of shuffle(METRICS, rng)) {
    const own = pick(candidates(metric, car).slice(0, 3), rng); if (!own) continue;
    const value = metricValue(metric, own), [low, high] = gap(metric, difficulty);
    for (const other of by(shuffle(cat.vehicles.filter((c) => c.id !== car.id && c.hero), rng), (c) => (c.g.segment === car.g.segment ? 0 : 1))) {
      const rival = pick(candidates(metric, other).slice(0, 3).filter((v) => { const x = metricValue(metric, v), ratio = Math.max(x, value) / Math.min(x, value); return ratio >= low && ratio <= high; }), rng);
      if (rival) return { kind: "compare", metric, vehicle: car, photo: car.hero, options: shuffle([option(car, own), option(other, rival)], rng), answerID: wins(metric, value, metricValue(metric, rival)) ? own.id : rival.id };
    }
  }
  return null;
}

/* ---------- Datenblätter ---------- */
/** Versionen mit genug Werten und ohne Hinweis im Namen, die stärksten zuerst. */
const sheets = (car) => by(car.variants.filter((v) => v.e.displacementCC != null && v.e.layout != null && [v.p.torqueNm, v.p.zeroToHundred, v.p.topSpeedKmh].filter((x) => x != null).length >= 2 && !names(car.fullName, v.ps)), (v) => -v.p.powerKW);
export const isSimilar = (a, b) => Math.abs(a.ps - b.ps) * 25 <= b.ps && Math.abs((a.e.displacementCC || 0) - (b.e.displacementCC || 0)) <= 60;
function specs(cat, car, difficulty, rng) {
  const v = pick(sheets(car).slice(0, 4), rng); if (!v || !car.hero) return null;
  // Keine andere Antwort darf eine Version haben, auf die das Blatt ebenfalls passt.
  const fair = shuffle(cat.vehicles.filter((c) => c.id !== car.id && c.variants.length && !c.variants.some((o) => isSimilar(o, v))), rng)
    .map((c) => ({ c, d: Math.min(...c.variants.map((o) => Math.max(o.ps, v.ps) / Math.min(o.ps, v.ps))) }));
  const others = { beginner: () => fair.filter((x) => x.d > 1.4), advanced: () => by(fair, (x) => (x.d < 1.35 ? 0 : 1)), expert: () => shuffle(by(fair, (x) => x.d).slice(0, 8), rng) }[difficulty]().slice(0, 3);
  if (others.length < 3) return null;
  return { kind: "specs", variant: v, vehicle: car, photo: car.hero, options: mix(car, others.map((x) => x.c), rng, () => null), answerID: car.id };
}

/* ---------- Runden ---------- */
// Was zu einem Thema gehört, hängt nur vom Katalog ab und wird einmal berechnet.
const pools = new WeakMap();
export function pool(cat, focus, p, day) {
  if (focus === "mixed" || focus === "endless") return cat.vehicles.filter((c) => c.g.photos.length);
  if (focus.startsWith("maker:")) return cat.of(focus.slice(6)).filter((c) => c.g.photos.length);
  if (focus === "review") return due(cat, p, day);
  if (!pools.has(cat)) pools.set(cat, {});
  const test = { facelift: (c) => faceliftPhotos(c).length, details: (c) => c.g.details?.length, specs: (c) => sheets(c).length, sounds: (c) => c.g.sound, engines: (c) => c.variants.some((v) => ENGINE_TOPICS.some((t) => isClear(t, v, c))), compare: (c) => METRICS.some((m) => candidates(m, c).length) }[focus];
  return (pools.get(cat)[focus] ||= test ? cat.vehicles.filter((c) => c.hero && test(c)) : []);
}
export const due = (cat, p, day) => cat.vehicles.filter((c) => p.mastery[c.id] && p.mastery[c.id].due <= day);
export const isAvailable = (cat, focus) => (focus === "technology" ? cat.lessons.length > 0 : pool(cat, focus).length > 0);

function lessonRound(lessons, p, day, rng) {
  const items = shuffle(lessons.flatMap((lesson) => lesson.questions.map((_, item) => ({ lesson, item }))), rng);
  return by(items, (x) => priority(p.mastery[itemKey(x.lesson, x.item)], day)).slice(0, LENGTH).map(({ lesson, item }) => {
    const q = lesson.questions[item];
    return { kind: "lesson", lesson, item, vehicle: null, photo: lesson.photo, options: shuffle([q.answer, ...q.wrong], rng).map((t) => ({ id: t, title: t })), answerID: q.answer };
  });
}
/** Erst was zur Wiederholung fällig ist, dann Neues, dann was als Nächstes fällig wird. */
const priority = (m, day) => (!m ? 1 : m.due <= day ? 0 : 2 + (m.due - day));

function ask(cat, car, turn, focus, p, rng) {
  const d = p.difficulty, make = { facelift: () => facelift(car, rng), details: () => detail(cat, car, d, rng), specs: () => specs(cat, car, d, rng), sounds: () => sound(cat, car, d, rng), engines: () => engine(cat, car, rng), compare: () => compare(cat, car, d, rng) };
  if (make[focus]) return make[focus]();
  // Profis bekommen bei bekannten Autos auch mal ein anderes Thema.
  if (focus === "mixed" && d === "expert" && p.mastery[car.id]?.correct && int(3, rng) === 0) {
    const extra = make[pick(["facelift", "compare", "details", "specs", "engines"], rng)](); if (extra) return extra;
  }
  return recognise(cat, car, turn, focus, p, rng);
}
const finish = (list, p, offset = 0) => list.map((q, i) => ({ ...q, id: offset + i, difficulty: p.difficulty }));

export function buildRound(cat, focus, p, day, rng) {
  if (focus === "technology") return finish(lessonRound(cat.lessons, p, day, rng), p);
  if (focus.startsWith("lesson:")) { const l = cat.lesson(focus.slice(7)); return finish(l ? lessonRound([l], p, day, rng) : [], p); }
  if (focus === "endless") return endless(cat, 0, p, day, rng);
  if (focus.startsWith("job:")) return jobRound(cat, p.workshop.jobs.find((j) => j.id === Number(focus.slice(4))), p, day, rng);
  const cars = pool(cat, focus, p, day), prefix = keyPrefix(focus);
  let picked = by(shuffle(cars, rng), (c) => priority(p.mastery[prefix + c.id], day)).slice(0, LENGTH);
  // Marken mit wenigen Autos wiederholen sie, wenn möglich mit einem anderen Foto.
  while (cars.length && picked.length < LENGTH) picked = picked.concat(shuffle(cars, rng).slice(0, LENGTH - picked.length));
  const used = new Map();
  return finish(picked.map((car) => { const turn = used.get(car.id) || 0; used.set(car.id, turn + 1); return ask(cat, car, turn, focus, p, rng); }).filter(Boolean), p);
}

/** Die nächsten Fragen im Endlos-Modus. Der erste Schwung ist leicht, ab dem dritten gilt Profi-Niveau. */
export function endless(cat, batch, progress, day, rng) {
  const p = { ...progress, difficulty: DIFFICULTIES[Math.min(batch, 2)] }, sources = ["mixed", ...SILENT].map((f) => buildRound(cat, f, p, day, rng)), result = [];
  // Autos zuerst und am häufigsten, dazwischen je eine Frage aus jedem Thema.
  for (let turn = 0; turn < LENGTH * sources.length && result.length < LENGTH; turn++) {
    const s = sources[turn % 2 === 0 ? 0 : 1 + ((Math.floor(turn / 2) + batch) % (sources.length - 1))];
    if (s.length) result.push(s.shift());
  }
  return finish(result, p, batch * LENGTH);
}

/** Fragen, die zur Arbeit passen: Auspuffaufträge fragen nach Abgastechnik, der Prüfstand nach Leistung. */
function jobRound(cat, job, p, day, rng) {
  const car = job && cat.vehicle(job.vehicleID); if (!car) return [];
  const theory = (list) => lessonRound(cat.lessons.filter((l) => list.includes(l.category)), p, day, rng), eight = (make) => Array.from({ length: 8 }, make).filter(Boolean);
  const engines = () => eight(() => engine(cat, car, rng)), duels = () => eight(() => compare(cat, car, p.difficulty, rng));
  // Die erste Liste eröffnet den Auftrag, danach wechseln sie sich ab.
  const sources = {
    engine: () => [engines(), theory(["engine", "boost"])], exhaust: () => [theory(["exhaust"])], wheels: () => [theory(["chassis", "drive"])],
    diagnostics: () => [theory(["gearbox", "exhaust", "boost"])], paint: () => [eight(() => inTheYard(cat, car, rng)), buildRound(cat, "facelift", p, day, rng)],
    testing: () => [duels(), theory(["chassis"])], dyno: () => [engines(), duels(), theory(["boost"])],
  }[job.area]();
  const result = [], asked = new Set();
  const add = (q) => {
    // Nach dem, was man sieht: dieselben zwei Autos mit anderen Motoren wirken wie eine Wiederholung.
    const key = [masteryKey(q), q.kind, q.topic, q.metric, q.variant?.id, ...q.options.map((o) => o.title).sort()].join("|");
    if (result.length < PER_JOB && !asked.has(key)) { asked.add(key); result.push(q); }
  };
  for (let turn = 0; turn < LENGTH; turn++) for (const s of sources) if (s[turn]) add(s[turn]);
  // Ein Auto mit wenigen Daten: mit Theorie auffüllen, damit jeder Auftrag gleich lang ist.
  if (result.length < PER_JOB) for (const q of theory(CATEGORIES)) add(q);
  return finish(result, p);
}
