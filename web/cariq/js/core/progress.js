// Alles, was die App über den Spieler weiß, als einfaches Objekt, und die Regeln dazu. Gespeichert wird woanders (store.js).
import { sum, startOfWeek, seeded, pick, shuffle, int } from "./util.js";
import { NEEDED } from "./catalog.js";
import { TOPICS, SILENT, isAvailable, isTopic, keyPrefix, knownItems, xpOf, masteryKey, isRecognition } from "./round.js";

export const ECONOMY = { perCorrect: 5, perfectXP: 30, perfectCredits: 20, lives: 3, daily: [50, 60, 75, 90, 110, 130, 200] };
const INTERVALS = [0, 1, 3, 7, 16, 35];

export const newProgress = () => ({
  format: 1, xp: 0, credits: 0, streak: 0, bestStreak: 0, lastLearningDay: null, lastRewardDay: null, lastRewardStep: null, lastFocus: null,
  difficulty: "advanced", mastery: {}, unlocked: {}, achievements: {}, days: {}, bestEndless: 0,
  workshop: { levels: { engine: 1 }, jobs: [], nextJobID: 1, finishedJobs: 0, earned: 0 },
});
const newStats = () => ({ xp: 0, answered: 0, correct: 0, rounds: 0, perfect: 0, makers: {}, topics: {}, jobs: 0, claimed: [] });
export const stats = (p, day) => p.days[day] || newStats();
const touch = (p, day) => (p.days[day] ||= newStats());

/* ---------- Level ---------- */
export const TITLES = [[1, "Fahrschüler"], [3, "Autofan"], [6, "Schrauber"], [10, "Gutachter"], [15, "Werksfahrer"], [20, "Testpilot"], [30, "Chefingenieur"], [45, "Legende"]];
/** Level n kostet 100 + 50·(n−1) XP: Die ersten kommen schnell, spätere brauchen ein paar gute Tage. */
export function level(xp) {
  let number = 1, into = Math.max(0, xp); const cost = () => 100 + 50 * (number - 1);
  while (into >= cost()) { into -= cost(); number++; }
  return { number, into, need: cost(), fraction: into / cost(), title: TITLES.findLast((t) => t[0] <= number)[1], next: TITLES.find((t) => t[0] > number) || null };
}

/* ---------- Lesen ---------- */
const all = (p) => Object.values(p.days);
export const answered = (p) => sum(all(p), (d) => d.answered);
export const correct = (p) => sum(all(p), (d) => d.correct);
export const perfectRounds = (p) => sum(all(p), (d) => d.perfect);
export const cars = (p) => Object.entries(p.mastery).filter(([k]) => !k.includes("/")).map((e) => e[1]);
export const isMastered = (m) => m.box >= 4;
export const recognised = (p, id) => (p.mastery[id]?.correct || 0) > 0;
export const unlocked = (p) => Object.entries(p.unlocked).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? 1 : -1)).map((e) => e[0]);
/** Richtige und alle Antworten eines Themas; bei allem anderen das Erkennen von Autos. */
export function score(p, focus) {
  const own = isTopic(focus) ? Object.entries(p.mastery).filter(([k]) => k.startsWith(keyPrefix(focus))).map((e) => e[1]) : cars(p);
  const right = sum(own, (m) => m.correct);
  return { correct: right, answered: right + sum(own, (m) => m.wrong) };
}
/** Die Serie, wie sie heute steht: Ein ausgelassener Tag zählt schon vor der nächsten Antwort als Unterbrechung. */
export const currentStreak = (p, day) => (p.lastLearningDay != null && day - p.lastLearningDay <= 1 ? p.streak : 0);
export function makerProgress(cat, p, maker) {
  const list = cat.of(maker.id), m = list.map((c) => p.mastery[c.id]).filter(Boolean), right = sum(m, (x) => x.correct);
  return { maker, recognised: m.filter((x) => x.correct > 0).length, total: list.length, correct: right, answered: right + sum(m, (x) => x.wrong) };
}

/* ---------- Antworten ---------- */
export const newResult = () => ({ correct: 0, total: 0, xp: 0, credits: 0, unlocked: [], achievements: [], jobPay: null, record: null, isRecord: false });
export const isPerfect = (r) => r.total > 0 && r.correct === r.total;

/** Hält jede Antwort sofort fest, damit nichts verloren geht, wenn die App mitten in der Runde geschlossen wird. */
export function answer(p, q, optionID, day, now, r) {
  const right = optionID === q.answerID, s = touch(p, day), key = masteryKey(q);
  if (p.lastLearningDay == null || day > p.lastLearningDay) {
    p.streak = p.lastLearningDay != null && day - p.lastLearningDay === 1 ? p.streak + 1 : 1;
    p.lastLearningDay = day; p.bestStreak = Math.max(p.bestStreak, p.streak);
  }
  s.answered++; r.total++;
  const m = (p.mastery[key] ||= { correct: 0, wrong: 0, box: 0, due: day });
  if (right) {
    m.correct++;
    // Mehrere richtige Antworten an einem Tag sind ein Schritt: Erst der Abstand lässt etwas hängen bleiben.
    if (m.due <= day || m.box === 0) m.box = Math.min(m.box + 1, INTERVALS.length - 1);
  } else { m.wrong++; m.box = 0; }
  m.due = day + INTERVALS[m.box];
  if (right) {
    const xp = xpOf(q);
    s.correct++; s.xp += xp; p.xp += xp; p.credits += ECONOMY.perCorrect;
    r.correct++; r.xp += xp; r.credits += ECONOMY.perCorrect;
    const car = q.vehicle;
    if (isRecognition(q) && !p.unlocked[car.id] && !SPECIAL[car.id] && m.correct >= NEEDED[car.g.rarity]) { p.unlocked[car.id] = now; r.unlocked.push(car.id); }
  }
  return right;
}

export function finishRound(cat, p, focus, day, now, r) {
  if (!r.total) return;
  const s = touch(p, day);
  s.rounds++;
  if (focus.startsWith("maker:")) { const id = focus.slice(6); s.makers[id] = (s.makers[id] || 0) + 1; }
  if (isTopic(focus)) s.topics[focus] = (s.topics[focus] || 0) + 1;
  if (focus === "endless") {
    r.isRecord = r.correct > p.bestEndless; p.bestEndless = Math.max(p.bestEndless, r.correct); r.record = p.bestEndless;
  } else if (isPerfect(r)) {
    s.perfect++; s.xp += ECONOMY.perfectXP; p.xp += ECONOMY.perfectXP; p.credits += ECONOMY.perfectCredits;
    r.xp += ECONOMY.perfectXP; r.credits += ECONOMY.perfectCredits;
  }
  if (focus.startsWith("job:")) {
    r.jobPay = finishJob(p, Number(focus.slice(4)), r); r.credits += r.jobPay;
    if (r.jobPay > 0) s.jobs++;
  } else p.lastFocus = focus;
  // Vor den Erfolgen, denn manche davon zählen die Autos in der Garage.
  r.unlocked.push(...collectSpecial(cat, p, now));
  r.achievements = collectAchievements(cat, p, now);
  r.credits += sum(r.achievements, (a) => a.credits);
}

/* ---------- Tagesbonus, Aufgaben, Missionen ---------- */
export function dailyReward(p, day) {
  if (p.lastRewardDay === day) return { step: p.lastRewardStep, credits: ECONOMY.daily[p.lastRewardStep], claimed: true };
  const step = p.lastRewardDay != null && day - p.lastRewardDay === 1 ? (p.lastRewardStep + 1) % ECONOMY.daily.length : 0;
  return { step, credits: ECONOMY.daily[step], claimed: false };
}
export function claimDaily(p, day) {
  // Zurückgestellte Uhr: nichts doppelt auszahlen.
  if (p.lastRewardDay != null && day <= p.lastRewardDay) return false;
  const { step, credits } = dailyReward(p, day);
  p.lastRewardDay = day; p.lastRewardStep = step; p.credits += credits;
  return true;
}

export function challenges(cat, day) {
  const rng = seeded(day * 7919), goal = pick([10, 15, 20], rng);
  const result = [{ id: "correct", kind: "correct", focus: "mixed", goal, xp: goal * 3, credits: goal * 2 }];
  // Jeden zweiten Tag geht es um ein Thema statt um eine Marke.
  if (day % 2 === 0) result.push({ id: "topic", kind: "topic", focus: pick(SILENT.filter((t) => isAvailable(cat, t)), rng), goal: 1, xp: 40, credits: 30 });
  else result.push({ id: "maker", kind: "maker", focus: `maker:${pick(cat.makers.filter((m) => cat.of(m.id).length >= 3), rng).id}`, goal: 1, xp: 30, credits: 25 });
  result.push({ id: "perfect", kind: "perfect", focus: "mixed", goal: 1, xp: 50, credits: 40 });
  return result;
}
export function challengeValue(p, c, day) {
  const s = stats(p, day);
  return Math.min(c.goal, { correct: () => s.correct, perfect: () => s.perfect, maker: () => s.makers[c.focus.slice(6)] || 0, topic: () => s.topics[c.focus] || 0 }[c.kind]());
}
const MISSIONS = { correct: [60, 80, 100], days: [4, 5], topics: [4, 6], jobs: [5, 8], perfect: [2, 3] };
/** Drei Ziele von Montag bis Sonntag. Auch sie folgen allein aus dem Datum. */
export function missions(day) {
  const rng = seeded(startOfWeek(day) * 104729);
  return ["correct", ...shuffle(["days", "topics", "jobs", "perfect"], rng).slice(0, 2)].map((kind) => ({ id: `week-${kind}`, kind, goal: pick(MISSIONS[kind], rng), xp: 100, credits: 120, week: true }));
}
export function missionValue(p, m, day) {
  const week = Array.from({ length: 7 }, (_, i) => p.days[startOfWeek(day) + i]).filter(Boolean);
  return Math.min(m.goal, sum(week, { correct: (d) => d.correct, days: (d) => (d.answered > 0 ? 1 : 0), topics: (d) => sum(Object.values(d.topics)), jobs: (d) => d.jobs, perfect: (d) => d.perfect }[m.kind]));
}
export const goalValue = (p, g, day) => (g.week ? missionValue : challengeValue)(p, g, day);
export const isClaimed = (p, g, day) => stats(p, g.week ? startOfWeek(day) : day).claimed.includes(g.id);
export function claimGoal(p, g, day) {
  if (goalValue(p, g, day) < g.goal || isClaimed(p, g, day)) return false;
  touch(p, g.week ? startOfWeek(day) : day).claimed.push(g.id);
  touch(p, day).xp += g.xp; p.xp += g.xp; p.credits += g.credits;
  return true;
}
export function week(p, day) {
  const start = startOfWeek(day), totals = new Map([[start, 0]]);
  for (const [d, s] of Object.entries(p.days)) { const w = startOfWeek(Number(d)); totals.set(w, (totals.get(w) || 0) + s.xp); }
  const own = totals.get(start);
  return { perDay: Array.from({ length: 7 }, (_, i) => p.days[start + i]?.xp || 0), total: own, rank: 1 + [...totals.values()].filter((v) => v > own).length, weeks: totals.size };
}

/* ---------- Besondere Autos ---------- */
/** Die mythischen Autos bekommt man nicht durch häufiges Erkennen, sondern für ein Lernziel, das zu ihnen passt. */
export const SPECIAL = {
  "mercedes-300-sl-w198": ["topic", "compare", 60], "porsche-918-spyder": ["endless", null, 30], "ferrari-f40-f120": ["lessons", "boost"],
  "ferrari-enzo-f140": ["topic", "technology", 80], "ferrari-laferrari-f150": ["maker", "ferrari"], "lamborghini-miura": ["lessons", "history"],
  "mclaren-f1": ["lessons", "motorsport"], "mclaren-p1": ["perfect", null, 10], "toyota-2000gt": ["streak", null, 7],
  "bugatti-veyron-16-4": ["lessons", "engine"], "bugatti-chiron": ["topic", "engines", 100], "astonmartin-db5": ["topic", "details", 60],
  "pagani-zonda": ["lessons", "exhaust"], "pagani-huayra": ["jobs", null, 20],
};
export function specialProgress(cat, p, [kind, what, target]) {
  let value, goal = target;
  if (kind === "lessons") { const l = cat.lessons.filter((x) => x.category === what); goal = l.length; value = l.filter((x) => knownItems(p, x) === x.questions.length).length; }
  else if (kind === "maker") { const l = cat.of(what); goal = l.length; value = l.filter((c) => recognised(p, c.id)).length; }
  else value = { topic: () => score(p, what).correct, endless: () => p.bestEndless, perfect: () => perfectRounds(p), streak: () => p.bestStreak, jobs: () => p.workshop.finishedJobs }[kind]();
  return { value: Math.min(value, goal), goal };
}
export function collectSpecial(cat, p, now) {
  const earned = cat.vehicles.filter((c) => {
    if (!SPECIAL[c.id] || p.unlocked[c.id] || !recognised(p, c.id)) return false;
    const { value, goal } = specialProgress(cat, p, SPECIAL[c.id]);
    return goal > 0 && value >= goal;
  }).map((c) => c.id);
  for (const id of earned) p.unlocked[id] = now;
  return earned;
}

/* ---------- Erfolge ---------- */
const LADDER = [["cars", 10, 50, 100], ["garage", 1, 10, 50], ["legends", 1, 10], ["brands", 1, 5, 15], ["answers", 50, 500, 2500], ["perfect", 1, 10, 50], ["streak", 3, 7, 30], ["lessons", 1, 10, 20], ["endless", 15, 40, 80], ["jobs", 1, 25, 150], ["workshop", 5, 20, 35],
  ["details", 20, 150], ["specs", 20, 150], ["sounds", 10, 60], ["engines", 20, 150], ["compare", 20, 150], ["facelift", 20, 100]];
export const ACHIEVEMENTS = LADDER.flatMap(([kind, ...goals]) => goals.map((goal, i) => ({ id: `${kind}-${goal}`, kind, goal, credits: [50, 150, 400][i] })));
export function achievementValue(cat, p, a) {
  if (TOPICS.includes(a.kind)) return score(p, a.kind).correct;
  return {
    cars: () => cars(p).filter((m) => m.correct > 0).length,
    garage: () => Object.keys(p.unlocked).length,
    legends: () => Object.keys(p.unlocked).filter((id) => ["legendary", "mythic"].includes(cat.vehicle(id)?.g.rarity)).length,
    // Marken mit einem einzigen Auto wären geschenkt.
    brands: () => cat.makers.map((m) => makerProgress(cat, p, m)).filter((m) => m.total > 1 && m.recognised === m.total).length,
    answers: () => correct(p), perfect: () => perfectRounds(p), streak: () => p.bestStreak, endless: () => p.bestEndless,
    lessons: () => cat.lessons.filter((l) => knownItems(p, l) === l.questions.length).length,
    jobs: () => p.workshop.finishedJobs, workshop: () => sum(Object.values(p.workshop.levels)),
  }[a.kind]();
}
export function collectAchievements(cat, p, now) {
  const reached = ACHIEVEMENTS.filter((a) => !p.achievements[a.id] && achievementValue(cat, p, a) >= a.goal);
  for (const a of reached) { p.achievements[a.id] = now; p.credits += a.credits; }
  return reached;
}

/* ---------- Werkstatt ---------- */
// Credits aus dem Lernen kaufen Ausbauten, Aufträge werden mit passenden Fragen erledigt. Es gibt kein Einkommen ohne Wissen.
export const AREAS = ["engine", "exhaust", "wheels", "diagnostics", "paint", "testing", "dyno"];
export const MAX_LEVEL = 5;
const PRICES = [150, 400, 900, 1800, 3500], FACTOR = { engine: 100, exhaust: 100, paint: 100, wheels: 80, diagnostics: 80, testing: 130, dyno: 160 };
const PLAYER_LEVELS = [1, 2, 4, 7, 10], PAY = [60, 110, 180, 280, 420], OPEN_JOBS = 3;
const REQUIRES = { paint: ["exhaust", 1], testing: ["wheels", 2], dyno: ["engine", 3] };
export const areaLevel = (p, area) => p.workshop.levels[area] || 0;
export const price = (p, area) => { const l = areaLevel(p, area); return l < MAX_LEVEL ? (PRICES[l] * FACTOR[area]) / 100 : null; };
/** Was zwischen dem Spieler und der nächsten Stufe steht. Leer: kann gebaut werden. */
export function obstacles(p, area) {
  const cost = price(p, area), result = []; if (cost == null) return result;
  const need = PLAYER_LEVELS[areaLevel(p, area)], req = REQUIRES[area];
  if (level(p.xp).number < need) result.push({ kind: "level", level: need });
  if (req && areaLevel(p, req[0]) < req[1]) result.push({ kind: "area", area: req[0], level: req[1] });
  if (p.credits < cost) result.push({ kind: "credits", missing: cost - p.credits });
  return result;
}
export function upgrade(p, area) {
  const cost = price(p, area);
  if (cost == null || obstacles(p, area).length) return false;
  p.credits -= cost; p.workshop.levels[area] = areaLevel(p, area) + 1;
  return true;
}
/** Voller Lohn; bessere Ausrüstung als nötig bringt 10 % je Stufe. */
export const fullPay = (p, job) => (PAY[job.level - 1] * (10 + Math.max(0, areaLevel(p, job.area) - job.level))) / 10;
function finishJob(p, id, r) {
  const i = p.workshop.jobs.findIndex((j) => j.id === id); if (i < 0) return 0;
  const [job] = p.workshop.jobs.splice(i, 1);
  // Drei von vier zahlen drei Viertel. Unter der Hälfte geht der Kunde, ohne zu zahlen.
  const pay = r.total && r.correct * 2 >= r.total ? Math.floor((fullPay(p, job) * r.correct) / r.total) : 0;
  if (pay > 0) p.workshop.finishedJobs++;
  p.workshop.earned += pay; p.credits += pay;
  return pay;
}
/** Kein Ölwechsel am Elektroauto, kein Fehlerspeicher am Klassiker. */
export function suits(area, car) {
  if (!car.hero) return false;
  if (area === "engine" || area === "exhaust") return car.variants.some((v) => v.e.fuel !== "electric");
  if (area === "diagnostics") return car.g.productionStart >= 1998;
  return area === "testing" || area === "dyno" ? car.variants.length > 0 : true;
}
export function refillJobs(cat, p, rng) {
  const w = p.workshop;
  w.jobs = w.jobs.filter((j) => cat.vehicle(j.vehicleID));
  while (w.jobs.length < OPEN_JOBS) {
    const owned = AREAS.filter((a) => areaLevel(p, a) > 0), fresh = owned.filter((a) => !w.jobs.some((j) => j.area === a));
    const area = pick(fresh.length ? fresh : owned, rng);
    const car = area && pick(cat.vehicles.filter((c) => suits(area, c) && !w.jobs.some((j) => j.vehicleID === c.id)), rng);
    if (!car) return;
    w.jobs.push({ id: w.nextJobID++, area, level: 1 + int(areaLevel(p, area), rng), vehicleID: car.id });
  }
}
