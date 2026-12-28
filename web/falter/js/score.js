// Falter – Punkte-Engine. Alles wird aus dem Zustand abgeleitet: keine doppelt gespeicherten Summen, nichts kann auseinanderlaufen.
import { addDays, weekday, monday, monthKey, yearKey, goalFor, dayOf, hash, rng, activeHabits, START_CAPITAL, clamp } from "./model.js";

/* ---------- Monatsrang: Falter-Leiter ---------- */
export const TIERS = [
  { id: "eisen", name: "Eisen", at: [0, 120, 250], reward: 40 },
  { id: "bronze", name: "Bronze", at: [400, 600, 800], reward: 90 },
  { id: "silber", name: "Silber", at: [1000, 1250, 1500], reward: 180 },
  { id: "gold", name: "Gold", at: [2000, 2400, 2800], reward: 350 },
  { id: "platin", name: "Platin", at: [3300, 3800, 4300], reward: 600 },
  { id: "diamant", name: "Diamant", at: [5000, 5800, 6600], reward: 1000 },
  { id: "one", name: "The One and Only One", at: [7500], reward: 2500 },
];
export const ONE_RULES = { goodDays: 24, slips: 4 };
const ROMAN = ["III", "II", "I"];
/** Alle 19 Stufen, von unten nach oben. */
export const STEPS = TIERS.flatMap((t, ti) => t.at.map((at, i) => ({ tier: t.id, ti, div: t.id === "one" ? "" : ROMAN[i], pips: t.id === "one" ? 0 : i + 1, at, name: t.id === "one" ? t.name : `${t.name} ${ROMAN[i]}` })));

export function monthRank(points, goodDays = 0, slips = 0) {
  const oneOk = goodDays >= ONE_RULES.goodDays && slips <= ONE_RULES.slips;
  let i = 0;
  while (i + 1 < STEPS.length && points >= STEPS[i + 1].at && (STEPS[i + 1].tier !== "one" || oneOk)) i++;
  const step = STEPS[i], next = STEPS[i + 1] || null;
  const prog = next ? clamp((points - step.at) / (next.at - step.at), 0, 1) : 1;
  return { i, ...step, next, prog, missing: next ? Math.max(0, next.at - points) : 0, oneOk, reward: TIERS[step.ti].reward };
}

/* ---------- Wochenrang: Windrad (Beständigkeit, 0–21 Windstärke) ---------- */
export const WINDS = [
  { name: "Flaute", at: 0, boost: 0 },
  { name: "Lufthauch", at: 3, boost: 0.01 },
  { name: "Brise", at: 7, boost: 0.03 },
  { name: "Böe", at: 11, boost: 0.05 },
  { name: "Sturm", at: 15, boost: 0.07 },
  { name: "Orkan", at: 18, boost: 0.1 },
  { name: "Naturgewalt", at: 21, boost: 0.15 },
];
export function weekRank(force) {
  let i = 0;
  while (i + 1 < WINDS.length && force >= WINDS[i + 1].at) i++;
  return { i, ...WINDS[i], force, next: WINDS[i + 1] || null };
}

/* ---------- Jahresrang: Baum mit Jahresringen (wächst nur, schrumpft nie) ---------- */
export const TREES = [
  { name: "Samen", at: 0 },
  { name: "Keimling", at: 25 },
  { name: "Setzling", at: 110 },
  { name: "Jungbaum", at: 280 },
  { name: "Stattlicher Baum", at: 600 },
  { name: "Riese", at: 1000 },
  { name: "Mammutbaum", at: 1500 },
  { name: "Weltenbaum", at: 2100 },
];
export function yearRank(score) {
  let i = 0;
  while (i + 1 < TREES.length && score >= TREES[i + 1].at) i++;
  const t = TREES[i], next = TREES[i + 1] || null;
  return { i, ...t, score, next, prog: next ? (score - t.at) / (next.at - t.at) : 1 };
}

/* ---------- Level ---------- */
export const xpNeed = (lvl) => 120 + 60 * (lvl - 1);
export function levelOf(xp) {
  let n = 1, rest = Math.max(0, xp);
  while (rest >= xpNeed(n)) rest -= xpNeed(n++);
  return { n, into: Math.round(rest), need: xpNeed(n), prog: rest / xpNeed(n) };
}
export const TITLES = [[1, "Unkrautzupfer"], [3, "Gießkannenträger"], [5, "Beetmeister"], [8, "Heckenschneider"], [12, "Landschaftsgärtner"], [16, "Baumflüsterer"], [20, "Gartenarchitekt"], [25, "Hüter der Insel"], [30, "Dimensionsgärtner"], [40, "Weltenpflanzer"], [50, "Der Gärtner"]];
export const titleOf = (lvl) => TITLES.filter(([l]) => l <= lvl).pop()[1];
const attrLevel = (xp) => { let n = 1, rest = xp; while (rest >= 60 + 30 * (n - 1)) rest -= 60 + 30 * (n++ - 1); return { n, prog: rest / (60 + 30 * (n - 1)), xp }; };

/* ---------- Talente ---------- */
export const PERKS = [
  { id: "frueh", name: "Frühaufsteher", max: 5, icon: "sun-horizon", text: (r) => `Gutes vor 9 Uhr zählt ${8 * r} % mehr` },
  { id: "glut", name: "Glutkern", max: 5, icon: "flame", text: (r) => `Jeder Serientag bringt ${fmt1(1.5 + 0.3 * r)} % statt 1,5 %` },
  { id: "kombo", name: "Kombo-Meister", max: 5, icon: "lightning", text: (r) => `Kombo-Bonus plus ${3 * r} %` },
  { id: "haut", name: "Dicke Haut", max: 5, icon: "shield", text: (r) => `Ausrutscher kosten ${6 * r} % weniger` },
  { id: "schirm", name: "Regenschirm", max: 3, icon: "umbrella", text: (r) => `${r} verpasste${r === 1 ? "r Tag" : " Tage"} im Monat, ohne dass die Serie reißt` },
  { id: "geld", name: "Geschäftssinn", max: 5, icon: "coins", text: (r) => `Punkte aus Geld plus ${15 * r} %` },
  { id: "chronik", name: "Chronist", max: 5, icon: "note-pencil", text: (r) => `Notizen und Erfolge plus ${20 * r} %` },
  { id: "daumen", name: "Grüner Daumen", max: 5, icon: "plant", text: (r) => `Alles im Garten ${4 * r} % günstiger` },
  { id: "ernte", name: "Erntezeit", max: 5, icon: "grains", text: (r) => `Ernte plus ${10 * r} %` },
  { id: "jagd", name: "Plagenjäger", max: 5, icon: "sword", text: (r) => `${10 * r} % mehr Schaden gegen Plagen` },
];
const fmt1 = (n) => n.toFixed(1).replace(".", ",").replace(",0", "");
export const perkRank = (s, id, d = "9999") => s.perks.filter((p) => p.id === id && p.d <= d).length;

/* ---------- Tagesaufgaben ---------- */
const QUESTS = [
  { id: "sechs", name: "Halbes Dutzend", text: "Erledige sechs gute Dinge", p: 20, ok: (c) => c.pos.length >= 6, prog: (c) => [c.pos.length, 6] },
  { id: "neun", name: "Vor neun", text: "Hake etwas Gutes vor 9 Uhr ab", p: 15, ok: (c) => c.pos.some((e) => c.hour(e) < 9) },
  { id: "weste", name: "Weiße Weste", text: "Kein Ausrutscher bis zum Tagesende", p: 20, ok: (c) => c.over && !c.negN && c.pos.length > 0, fail: (c) => c.negN > 0 },
  { id: "kater", name: "Muskelkater", text: "Zwei Dinge für den Körper", p: 15, need: ["koerper", 2], ok: (c) => c.attr("koerper") >= 2, prog: (c) => [c.attr("koerper"), 2] },
  { id: "kopf", name: "Kopfarbeit", text: "Zwei Dinge für Geist oder Werk", p: 15, need: ["geist", 1], ok: (c) => c.attr("geist") + c.attr("werk") >= 2, prog: (c) => [c.attr("geist") + c.attr("werk"), 2] },
  { id: "leute", name: "Unter Leuten", text: "Tu etwas fürs Herz", p: 12, need: ["herz", 1], ok: (c) => c.attr("herz") >= 1 },
  { id: "siege", name: "Drei Siege", text: "Schreib drei Erfolgsmomente auf", p: 15, ok: (c) => c.day.wins.length >= 3, prog: (c) => [c.day.wins.length, 3] },
  { id: "klartext", name: "Klartext", text: "Schreib eine Notiz mit 120 Zeichen", p: 12, ok: (c) => c.day.note.trim().length >= 120, prog: (c) => [c.day.note.trim().length, 120] },
  { id: "nachgeholt", name: "Nachgeholt", text: "Mach etwas, das gestern liegen blieb", p: 15, ok: (c) => c.pos.some((e) => !c.yesterday.has(e.h)) },
  { id: "doppelt", name: "Doppelte Portion", text: "Schaffe 150 % vom Tagesziel", p: 25, ok: (c) => c.base >= c.goal * 1.5, prog: (c) => [Math.max(0, c.base), Math.round(c.goal * 1.5)] },
  { id: "palette", name: "Volle Palette", text: "Bediene vier verschiedene Attribute", p: 20, ok: (c) => c.kinds >= 4, prog: (c) => [c.kinds, 4] },
  { id: "halbzeit", name: "Halbzeit", text: "Drei gute Dinge vor 13 Uhr", p: 15, ok: (c) => c.pos.filter((e) => c.hour(e) < 13).length >= 3, prog: (c) => [c.pos.filter((e) => c.hour(e) < 13).length, 3] },
  { id: "schwer", name: "Der dicke Brocken", text: "Erledige etwas mit mindestens 20 Punkten", p: 15, ok: (c) => c.pos.some((e) => e.p >= 20) },
];
export function questsFor(s, d) {
  const act = activeHabits(s, "pos");
  const pool = QUESTS.filter((q) => (!q.need || act.filter((h) => h.a === q.need[0]).length >= q.need[1]) && (q.id !== "schwer" || act.some((h) => h.p >= 20)) && (q.id !== "sechs" || act.length >= 6) && (q.id !== "palette" || new Set(act.map((h) => h.a)).size >= 4));
  const r = rng(hash("quest" + d));
  return pool.map((q) => [r(), q]).sort((a, b) => a[0] - b[0]).slice(0, 3).map((x) => x[1]);
}

/* ---------- Plagen: der Wochengegner ---------- */
export const BOSSES = [
  { id: "wurm", name: "Scrollwurm", line: "Nur noch ein Video." },
  { id: "kroete", name: "Sofakröte", line: "Heute zählt nicht." },
  { id: "motte", name: "Zuckermotte", line: "Ein Stück geht doch." },
  { id: "schnecke", name: "Morgenschnecke", line: "Mach ich morgen." },
  { id: "kraehe", name: "Nebelkrähe", line: "Bringt doch eh nichts." },
];
export const bossOf = (mon) => BOSSES[Math.round(Date.UTC(...mon.split("-").map((v, i) => (i === 1 ? v - 1 : +v))) / 6048e5) % BOSSES.length];

/* ---------- Falter: die Sammlung ---------- */
// Falter kann man nicht kaufen. Sie kommen, wenn der Garten stimmt.
export const FALTER = [
  { id: "zitrone", name: "Zitronenfalter", how: "Erreiche zum ersten Mal dein Tagesziel", of: (c) => [c.good, 1] },
  { id: "weissling", name: "Kohlweißling", how: "Halte eine Serie von 3 Tagen", of: (c) => [c.best, 3] },
  { id: "pfauenauge", name: "Tagpfauenauge", how: "Halte eine Serie von 7 Tagen", of: (c) => [c.best, 7] },
  { id: "schwalbe", name: "Schwalbenschwanz", how: "Halte eine Serie von 14 Tagen", of: (c) => [c.best, 14] },
  { id: "monarch", name: "Monarch", how: "Halte eine Serie von 30 Tagen", of: (c) => [c.best, 30] },
  { id: "blaeuling", name: "Bläuling", how: "Schreib an 10 Tagen eine Notiz", of: (c) => [c.notes, 10] },
  { id: "aurora", name: "Aurorafalter", how: "Sei 10 Mal vor 9 Uhr fleißig", of: (c) => [c.early, 10] },
  { id: "admiral", name: "Admiral", how: "Tu 25 Mal etwas für den Körper", of: (c) => [c.body, 25] },
  { id: "distel", name: "Distelfalter", how: "Sammle 100 gute Dinge", of: (c) => [c.deeds, 100] },
  { id: "trauermantel", name: "Trauermantel", how: "Schaffe dein Ziel direkt nach einem Tag im Minus", of: (c) => [c.comeback, 1] },
  { id: "gold", name: "Goldfalter", how: "Trag insgesamt 1.000 € ein", of: (c) => [Math.floor(c.eur), 1000] },
  { id: "totenkopf", name: "Totenkopfschwärmer", how: "Besiege 3 Plagen", of: (c) => [c.kills, 3] },
  { id: "atlas", name: "Atlasspinner", how: "Lass deinen Jahresbaum zum Jungbaum wachsen", of: (c) => [c.tree, 3] },
  { id: "kaiser", name: "Kaisermantel", how: "Erreiche Gold im Monat", of: (c) => [c.tier, 3] },
  { id: "apollo", name: "Apollofalter", how: "Erreiche Platin im Monat", of: (c) => [c.tier, 4] },
  { id: "morpho", name: "Blauer Morpho", how: "Erreiche Diamant im Monat", of: (c) => [c.tier, 5] },
  { id: "eine", name: "Der Eine", how: "Werde The One and Only One", of: (c) => [c.tier, 6] },
];

/* ---------- Auswertung ---------- */
export const comboBonus = (n) => (n >= 10 ? 0.35 : n >= 8 ? 0.25 : n >= 6 ? 0.15 : n >= 4 ? 0.05 : 0);
export const nextCombo = (n) => [4, 6, 8, 10].find((x) => x > n) || null;
/** Woher kommt der Sprung zwischen zwei Ständen desselben Tages? p = was auf der Kachel steht. */
export function gainParts(a, b, p) {
  const parts = b.quests.filter((q) => q.done && !a.quests.some((x) => x.id === q.id && x.done)).map((q) => [`Aufgabe „${q.name}“`, q.p]);
  if (b.clean > a.clean) parts.push(["Weiße Weste", b.clean - a.clean]);
  const all = b.total - a.total, rest = all - p - parts.reduce((n, x) => n + x[1], 0);
  if (rest) parts.unshift([rest > 0 ? "Multiplikator" : "Abzug", rest]);
  return { all, parts };
}
export const CLEAN_BONUS = 15;
export const JOURNAL = { win: 6, winMax: 5, note: 8 };
export const STREAK_CAP = 20;

/**
 * Faltet alle Tage vom Start bis heute auf.
 * @param now  Zeitstempel; entscheidet, ob "heute" schon als beendet gilt (ab 21 Uhr, für Weiße Weste).
 */
export function evaluate(s, today, now = Date.now()) {
  const habits = new Map(s.habits.map((h) => [h.id, h]));
  const keys = Object.keys(s.days).filter((d) => d <= today).sort();
  const start = keys[0] && keys[0] < s.created ? keys[0] : s.created <= today ? s.created : today;
  const days = {}, months = {}, weeks = {}, years = {}, found = {};
  const c = { good: 0, best: 0, notes: 0, early: 0, body: 0, deeds: 0, comeback: 0, eur: 0, kills: 0, tree: 0, tier: 0 };
  const attrXp = { koerper: 0, geist: 0, herz: 0, wille: 0, werk: 0 };
  const habitStats = {};
  let streak = 0, xp = 0, net = 0, harvest = 0, weeds = 0, jokers = 0, jokerMonth = "", prev = null, yesterday = new Set();

  for (let d = start; d <= today; d = addDays(d, 1)) {
    const day = dayOf(s, d), goal = goalFor(s, d), isToday = d === today;
    const pr = (id) => perkRank(s, id, d);
    const mkey = monthKey(d), wkey = monday(d), ykey = yearKey(d);
    if (mkey !== jokerMonth) { jokerMonth = mkey; jokers = 0; }

    // Wochenwind der Vorwoche: Rückenwind
    const week = (weeks[wkey] ||= newWeek(wkey, weeks[addDays(wkey, -7)], goal, c.kills));
    const month = (months[mkey] ||= { key: mkey, points: 0, good: 0, slips: 0, eur: 0, deeds: 0, days: 0, neg: 0 });
    const year = (years[ykey] ||= { key: ykey, good: 0, months: {} });

    const pos = [], neg = [];
    for (const e of day.log) { const h = habits.get(e.h); if (h) (h.k === "neg" ? neg : pos).push(e); }
    const hour = (e) => { const t = new Date(e.t); const early = addDays(d, 0) === isoLocal(t); return early ? t.getHours() + t.getMinutes() / 60 : 24; };
    const early = pr("frueh");
    let habitPts = 0, negPts = 0;
    for (const e of pos) {
      const h = habits.get(e.h), isEarly = hour(e) < 9;
      const v = e.n * e.p * (isEarly ? 1 + 0.08 * early : 1);
      habitPts += v;
      attrXp[h.a] += e.n * e.p;
      c.deeds += e.n;
      if (isEarly) c.early++;
      if (h.a === "koerper") c.body += e.n;
      (habitStats[e.h] ||= { n: 0, days: 0, streak: 0, best: 0, last: null }).n += e.n;
    }
    for (const e of neg) { negPts += e.n * e.p; (habitStats[e.h] ||= { n: 0, days: 0, streak: 0, best: 0, last: null }).n += e.n; }
    for (const e of [...pos, ...neg]) {
      const st = habitStats[e.h];
      st.days++;
      st.streak = st.last === addDays(d, -1) ? st.streak + 1 : 1;
      st.best = Math.max(st.best, st.streak);
      st.last = d;
    }
    negPts = Math.round(negPts * (1 - 0.06 * pr("haut")));
    const negN = neg.reduce((n, e) => n + e.n, 0);
    const hasNote = day.note.trim().length >= 20;
    const journal = (Math.min(JOURNAL.winMax, day.wins.length) * JOURNAL.win + (hasNote ? JOURNAL.note : 0)) * (1 + 0.2 * pr("chronik"));
    const money = Math.min(s.settings.euroCap, Math.floor(day.eur / Math.max(1, s.settings.euroPer))) * (1 + 0.15 * pr("geld"));

    const n = pos.length;
    const comboB = comboBonus(n) + (n >= 4 ? 0.03 * pr("kombo") : 0);
    const streakB = Math.min(streak, STREAK_CAP) * (0.015 + 0.003 * pr("glut"));
    const mult = 1 + streakB + comboB + week.boost;
    const good = Math.round((habitPts + journal + money) * mult);
    const clean = negN === 0 && n >= 4 ? CLEAN_BONUS : 0;
    const base = good + clean - negPts;

    const over = !isToday || new Date(now).getHours() >= 21 || new Date(now).getHours() < (s.settings.dayStart ?? 3);
    const ctx = { day, pos, negN, goal, base, hour, over, yesterday, attr: (a) => pos.filter((e) => habits.get(e.h).a === a).length, kinds: new Set(pos.map((e) => habits.get(e.h).a)).size };
    const quests = (n || negN || day.wins.length || day.note || day.eur || isToday ? questsFor(s, d) : []).map((q) => ({ id: q.id, name: q.name, text: q.text, p: q.p, done: q.ok(ctx), failed: !!q.fail?.(ctx), prog: q.prog?.(ctx) || null }));
    const questPts = quests.reduce((sum, q) => sum + (q.done ? q.p : 0), 0);
    const total = base + questPts;
    const met = total >= goal;
    const active = n + negN + day.wins.length + (day.note ? 1 : 0) + (day.eur ? 1 : 0) > 0;

    // Serie: heute zählt erst, wenn das Ziel steht; verpasst wird erst mit dem nächsten Tag.
    const before = streak;
    let joker = false;
    if (met) streak++;
    else if (!isToday) {
      if (streak > 0 && jokers < pr("schirm")) { jokers++; joker = true; } else streak = 0;
    }
    c.best = Math.max(c.best, streak);

    // Windrad: ein Flügel je Tag, drei Stufen
    const blade = [met, n >= 5, active && negN === 0 && n > 0].filter(Boolean).length;
    week.blades[weekday(d)] = blade;
    week.force += blade;
    week.points += total;
    // Plage
    const b = week.boss;
    if (!b.dead) {
      const hit = Math.round((good + clean + questPts) * (1 + 0.1 * pr("jagd")));
      b.hp = Math.min(b.max, b.hp - hit + (hit < b.hp ? negPts : 0));
      b.log.push({ d, hit, heal: negPts });
      if (b.hp <= 0) { b.hp = 0; b.dead = d; c.kills++; }
    }

    weeds = clamp(weeds + negN * 3 - n, 0, 14);
    if (met) { c.good++; month.good++; year.good++; }
    if (negN) month.slips++;
    if (hasNote) c.notes++;
    if (met && prev && prev.total < 0) c.comeback = 1;
    c.eur += day.eur;
    month.points += total;
    month.eur += day.eur;
    month.deeds += n;
    month.neg += negPts;
    if (active) month.days++;
    month.rank = monthRank(month.points, month.good, month.slips);
    c.tier = Math.max(c.tier, month.rank.ti);
    year.months[mkey] = month;
    year.score = Math.max(year.score || 0, year.good * 2 + Object.values(year.months).reduce((sum, m) => sum + m.rank.i * 10, 0));
    year.rank = yearRank(year.score);
    c.tree = Math.max(c.tree, year.rank.i);
    week.rank = weekRank(week.force);

    xp += good + clean + questPts;
    net += total;
    harvest += day.hv || 0;
    for (const f of FALTER) if (!found[f.id]) { const [a, z] = f.of(c); if (a >= z) found[f.id] = d; }

    prev = days[d] = { d, habitPts: Math.round(habitPts), journal: Math.round(journal), money: Math.round(money), n, negN, negPts, comboB, streakB, wind: week.boost, mult, good, clean, quests, questPts, total, goal, met, active, blade, streak, before, joker, harvested: day.hv || 0 };
    yesterday = new Set(pos.map((e) => e.h));
  }

  const lvl = levelOf(xp);
  const claimed = Object.values(s.claims).reduce((a, b) => a + b, 0);
  const jokersLeft = perkRank(s, "schirm", today) - (jokerMonth === monthKey(today) ? jokers : 0);
  return {
    today, days, day: days[today], months, weeks, years, streak, best: c.best, xp, level: lvl, title: titleOf(lvl.n),
    attrs: Object.fromEntries(Object.entries(attrXp).map(([k, v]) => [k, attrLevel(v)])),
    talents: Math.max(0, lvl.n - 1 - s.perks.length),
    lifetime: net, harvest, claimed, wallet: Math.round(START_CAPITAL + net + harvest + claimed + (s.farm?.pts || 0) - s.spent),
    weeds, falter: found, counters: c, habitStats, jokersLeft, topTier: c.tier,
  };
}
const isoLocal = (t) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;

function newWeek(key, last, goal, kills) {
  const max = Math.round(goal * 12 * (1 + Math.min(kills, 15) * 0.06));
  return { key, blades: Array(7).fill(null), force: 0, points: 0, boost: last?.rank ? WINDS[last.rank.i].boost : 0, rank: weekRank(0), boss: { ...bossOf(key), max, hp: max, dead: null, log: [], reward: 100 + Math.min(kills, 15) * 10 } };
}

export const falterProgress = (ev, id) => FALTER.find((f) => f.id === id).of(ev.counters);

/* ---------- Fällige Abschlüsse (Woche, Monat, Jahr) ---------- */
export function dueClosings(s, ev) {
  const out = [];
  const curM = monthKey(ev.today), curW = monday(ev.today), curY = yearKey(ev.today);
  for (const [k, w] of Object.entries(ev.weeks)) {
    if (w.boss.dead && s.claims[`b:${k}`] == null) out.push({ kind: "boss", key: k, claim: `b:${k}`, value: w.boss.reward, week: w });
    if (k < curW && k >= addDays(curW, -14) && s.claims[`w:${k}`] == null && w.points !== 0) out.push({ kind: "week", key: k, claim: `w:${k}`, value: w.rank.i * 20, week: w });
  }
  for (const [k, m] of Object.entries(ev.months)) if (k < curM && s.claims[`m:${k}`] == null && m.days > 0) out.push({ kind: "month", key: k, claim: `m:${k}`, value: m.rank.reward, month: m });
  for (const [k, y] of Object.entries(ev.years)) if (k < curY && s.claims[`y:${k}`] == null && y.good > 0) out.push({ kind: "year", key: k, claim: `y:${k}`, value: y.rank.i * 200, year: y });
  const order = { boss: 0, week: 1, month: 2, year: 3 };
  const at = (c) => (c.kind === "year" ? `${c.key}-12` : c.key.slice(0, 7)); // das Jahr kommt nach seinem Dezember
  return out.sort((a, b) => (at(a) < at(b) ? -1 : at(a) > at(b) ? 1 : order[a.kind] - order[b.kind] || (a.key < b.key ? -1 : 1)));
}
