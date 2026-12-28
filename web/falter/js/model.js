// Falter – Datenmodell: Zustand, Vorlagen, Datumsrechnung. Reine Funktionen, ohne DOM (siehe web/test/falter.test.mjs).
import { newFarm, normalizeFarm } from "./farm.js";

export const SCHEMA = 1;
export const EDIT_DAYS = 3;          // so viele Tage rückwirkend darf nachgetragen werden
export const START_CAPITAL = 200;    // damit am ersten Tag schon etwas wachsen kann

/* ---------- Datum ---------- */
const pad = (n) => String(n).padStart(2, "0");
export const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parse = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return iso(d); };
export const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
export const monthKey = (s) => s.slice(0, 7);
export const yearKey = (s) => s.slice(0, 4);
export const weekday = (s) => (parse(s).getDay() + 6) % 7;            // 0 = Montag
export const monday = (s) => addDays(s, -weekday(s));
export const daysInMonth = (mk) => { const [y, m] = mk.split("-").map(Number); return new Date(y, m, 0).getDate(); };
export const prevMonth = (mk) => { const [y, m] = mk.split("-").map(Number); return m === 1 ? `${y - 1}-12` : `${y}-${pad(m - 1)}`; };
export const nextMonth = (mk) => { const [y, m] = mk.split("-").map(Number); return m === 12 ? `${y + 1}-01` : `${y}-${pad(m + 1)}`; };
export const MONTHS = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
export const WEEKDAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
export const monthName = (mk) => MONTHS[+mk.slice(5, 7) - 1];
export const longDate = (s) => `${WEEKDAYS[weekday(s)]}, ${+s.slice(8)}. ${MONTHS[+s.slice(5, 7) - 1]}`;

/** ISO-Kalenderwoche eines Datums. */
export function weekNumber(s) {
  const th = parse(addDays(monday(s), 3));
  const first = new Date(th.getFullYear(), 0, 4, 12);
  return 1 + Math.round((parse(monday(iso(th))) - parse(monday(iso(first)))) / 6048e5);
}

/** Der "gefühlte" Tag: vor dayStart Uhr zählt noch gestern. */
export const today = (dayStart = 3, now = new Date()) => iso(new Date(now.getTime() - dayStart * 36e5));

export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const hash = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
export const rng = (seed) => { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const fmt = (n) => Math.round(n).toLocaleString("de-DE");

/* ---------- Attribute ---------- */
export const ATTRS = {
  koerper: { name: "Körper", icon: "barbell" },
  geist: { name: "Geist", icon: "book-open" },
  herz: { name: "Herz", icon: "heart" },
  wille: { name: "Wille", icon: "flame" },
  werk: { name: "Werk", icon: "hammer" },
};

/* ---------- Vorlagen ---------- */
// [id, Name, Punkte, Symbol, Attribut, mehrmals täglich]
const POS = [
  ["bett", "Bett gemacht", 5, "bed", "wille"],
  ["pushups", "Push-ups nach dem Aufstehen", 10, "hand-fist", "koerper"],
  ["training", "Trainiert", 25, "barbell", "koerper"],
  ["code", "Programmiert", 25, "code", "werk"],
  ["lesen", "Gelesen", 10, "book-open", "geist"],
  ["bildung", "Weitergebildet", 15, "graduation-cap", "geist"],
  ["diaet", "Diät eingehalten", 20, "carrot", "wille"],
  ["raus", "Rausgegangen", 10, "tree", "koerper"],
  ["freunde", "Zeit mit Freunden", 15, "users-three", "herz"],
  ["frauen", "Frauenkontakt", 15, "heart", "herz"],
  ["sozial", "Sozialisiert", 10, "chats-circle", "herz"],
  ["schlaf", "Gut geschlafen", 15, "moon-stars", "koerper"],
];
const NEG = [
  ["fastfood", "Schlecht gegessen", 15, "hamburger", "wille", 3],
  ["scrollen", "Zu viel TikTok, YouTube, Insta", 20, "device-mobile", "wille", 3],
  ["gegoont", "Gegoont", 25, "eyes", "wille", 3],
  ["serie", "Serie gebinged", 12, "television", "wille", 2],
];
const MORE_POS = [
  ["wasser", "Zwei Liter Wasser", 5, "drop", "koerper"],
  ["kalt", "Kalt geduscht", 10, "shower", "wille"],
  ["frueh", "Früh aufgestanden", 10, "sun-horizon", "wille"],
  ["schritte", "10.000 Schritte", 12, "footprints", "koerper"],
  ["morgenfrei", "Erste Stunde ohne Handy", 12, "device-mobile-slash", "wille"],
  ["meditation", "Meditiert", 10, "person-simple-tai-chi", "geist"],
  ["plan", "Morgen geplant", 6, "list-checks", "werk"],
  ["aufraeumen", "Aufgeräumt", 8, "broom", "werk"],
  ["kochen", "Selbst gekocht", 10, "cooking-pot", "werk"],
  ["familie", "Familie angerufen", 8, "phone-call", "herz"],
  ["gutetat", "Jemandem geholfen", 12, "hand-heart", "herz"],
  ["mut", "Etwas getan, wovor ich Angst hatte", 25, "mountains", "herz"],
  ["sparen", "Geld zurückgelegt", 10, "piggy-bank", "wille"],
  ["arbeit", "Tiefe Arbeit, 90 Minuten", 20, "target", "werk", 3],
  ["sprache", "Sprache gelernt", 10, "translate", "geist"],
  ["musik", "Instrument geübt", 10, "guitar", "geist"],
  ["dehnen", "Gedehnt", 6, "flower-lotus", "koerper"],
  ["pflege", "Haut und Zähne gepflegt", 5, "tooth", "wille"],
];
const MORE_NEG = [
  ["snooze", "Verschlafen", 8, "alarm", "wille"],
  ["spaet", "Zu spät ins Bett", 10, "moon", "koerper"],
  ["geschwaenzt", "Training geschwänzt", 15, "heart-break", "koerper"],
  ["aufschieben", "Wichtiges aufgeschoben", 12, "hourglass", "werk", 3],
  ["zocken", "Zu lange gezockt", 12, "game-controller", "wille"],
  ["kaufen", "Geld verschwendet", 12, "shopping-cart", "wille", 3],
  ["rauchen", "Geraucht oder gevaped", 12, "cigarette", "koerper", 5],
  ["alkohol", "Getrunken", 15, "beer-bottle", "koerper"],
  ["luege", "Gelogen", 15, "warning", "herz", 3],
  ["streit", "Ausgerastet", 12, "smiley-angry", "herz", 3],
  ["zucker", "Süßkram", 8, "cookie", "wille", 3],
  ["ausrede", "Verabredung abgesagt", 10, "phone-call", "herz"],
];
const mk = (k) => ([id, name, p, icon, a, max = 1]) => ({ id, name, k, p, icon, a, max });
export const PRESETS = { pos: POS.map(mk("pos")), neg: NEG.map(mk("neg")), morePos: MORE_POS.map(mk("pos")), moreNeg: MORE_NEG.map(mk("neg")) };
export const allPresets = () => [...PRESETS.pos, ...PRESETS.neg, ...PRESETS.morePos, ...PRESETS.moreNeg];

export const DEFAULT_ENV = { sky: "heimat", weather: "wolken", power: 1, orb: "sonne", floats: ["voegel"], grass: "wiese", rock: "erde", custom: { top: "#2a4fd0", mid: "#f3a6c8", low: "#ffe08a", grass: "#7bc043" } };

export function createState(date = today()) {
  return {
    v: SCHEMA,
    created: date,
    profile: { name: "", look: { skin: 1, hair: "kurz", hairColor: "#3b2417", hat: "stroh", top: "#e8371e", legs: "#2c4a7c", tool: "kanne" } },
    habits: [...PRESETS.pos, ...PRESETS.neg].map((h) => ({ ...h })),
    days: {},
    goals: [{ d: date, v: 70 }],
    perks: [],
    claims: {},
    spent: 0,
    garden: {
      size: 0,
      items: [
        { id: "start1", type: "kugel", lvl: 1, x: -2, z: 1, r: 0, c: 0 },
        { id: "start2", type: "margerite", lvl: 1, x: 2, z: 2, r: 0, c: 0 },
      ],
      own: { sky: ["heimat"], weather: ["klar", "wolken"], orb: ["sonne", "keins"], floats: ["voegel"], grass: ["wiese"], rock: ["erde"], dim: ["heimat"] },
      env: structuredClone(DEFAULT_ENV),
    },
    farm: newFarm(),
    seen: { intro: false, level: 1, falter: [], month: null, week: null, year: null },
    settings: { theme: "mohn", logo: "falter", sound: true, dayStart: 3, euroPer: 5, euroCap: 50, quality: "auto", times: ["08:00", "13:30", "21:00"], push: null },
  };
}

/* ---------- Normalisieren (Import, ältere Stände) ---------- */
const str = (v, max, d = "") => (typeof v === "string" ? v.slice(0, max) : d);
const num = (v, a, b, d) => (Number.isFinite(+v) && v !== null && v !== "" ? clamp(+v, a, b) : d);
const isDate = (s) => /^\d{4}-\d\d-\d\d$/.test(s) && iso(parse(s)) === s;

export function normalizeHabit(h, i = 0) {
  if (!h || typeof h !== "object") return null;
  return {
    id: str(h.id, 40) || `h${i}${uid()}`,
    name: str(h.name, 60).trim() || "Ohne Namen",
    k: h.k === "neg" ? "neg" : "pos",
    p: Math.round(num(h.p, 1, 50, 10)),
    icon: str(h.icon, 40, "star"),
    a: ATTRS[h.a] ? h.a : "wille",
    max: Math.round(num(h.max, 1, 10, 1)),
    ...(h.off ? { off: true } : {}),
  };
}

export function normalize(raw, date = today()) {
  if (!raw || typeof raw !== "object" || !raw.days || !Array.isArray(raw.habits)) throw new Error("Das ist keine Falter-Datei.");
  if (raw.v > SCHEMA) throw new Error("Die Datei stammt aus einer neueren Version. Bitte die App erst aktualisieren.");
  const base = createState(date);
  const s = { ...base, ...raw, v: SCHEMA };
  s.created = isDate(raw.created) ? raw.created : date;
  s.profile = { ...base.profile, ...raw.profile, look: { ...base.profile.look, ...raw.profile?.look } };
  s.profile.name = str(s.profile.name, 24);
  const ids = new Set();
  s.habits = raw.habits.map(normalizeHabit).filter((h) => h && !ids.has(h.id) && ids.add(h.id));
  s.days = {};
  for (const [d, day] of Object.entries(raw.days)) {
    if (!isDate(d) || !day || typeof day !== "object") continue;
    s.days[d] = {
      log: (Array.isArray(day.log) ? day.log : []).filter((e) => e && ids.has(e.h)).map((e) => ({ h: e.h, n: Math.round(num(e.n, 1, 10, 1)), p: num(e.p, 1, 50, 10), t: num(e.t, 0, 4e12, 0) })),
      note: str(day.note, 20000),
      wins: (Array.isArray(day.wins) ? day.wins : []).map((w) => str(w, 300)).filter(Boolean).slice(0, 20),
      eur: num(day.eur, 0, 1e6, 0),
      mood: Math.round(num(day.mood, 0, 5, 0)),
      ...(day.hv ? { hv: num(day.hv, 0, 1e5, 0) } : {}),
    };
  }
  s.goals = (Array.isArray(raw.goals) ? raw.goals : base.goals).filter((g) => isDate(g?.d)).map((g) => ({ d: g.d, v: num(g.v, 10, 500, 70) }));
  if (!s.goals.length) s.goals = [{ d: s.created, v: 70 }];
  s.perks = (Array.isArray(raw.perks) ? raw.perks : []).filter((p) => p && isDate(p.d));
  s.claims = Object.fromEntries(Object.entries(raw.claims || {}).filter(([, v]) => Number.isFinite(v)));
  s.spent = num(raw.spent, -1e9, 1e9, 0);
  const g = raw.garden || {};
  s.garden = { ...base.garden, ...g, own: { ...base.garden.own, ...g.own }, env: { ...base.garden.env, ...g.env, custom: { ...base.garden.env.custom, ...g.env?.custom } } };
  s.garden.size = Math.round(num(g.size, 0, 6, 0));
  s.garden.items = (Array.isArray(s.garden.items) ? s.garden.items : []).filter((i) => i && typeof i.type === "string")
    .map((i) => ({ id: str(i.id, 40) || uid(), type: i.type, lvl: Math.round(num(i.lvl, 1, 5, 1)), x: num(i.x, -20, 20, 0), z: num(i.z, -20, 20, 0), r: Math.round(num(i.r, 0, 3, 0)), c: /^#[0-9a-f]{6}$/i.test(i.c) ? i.c : Math.round(num(i.c, 0, 30, 0)) }));
  s.farm = normalizeFarm(raw.farm);
  s.seen = { ...base.seen, ...raw.seen };
  s.settings = { ...base.settings, ...raw.settings };
  return s;
}

/* ---------- Änderungen ---------- */
export const emptyDay = () => ({ log: [], note: "", wins: [], eur: 0, mood: 0 });
export const dayOf = (s, d) => s.days[d] || emptyDay();
export const ensureDay = (s, d) => (s.days[d] ||= emptyDay());
export const canEdit = (d, now) => { const n = diffDays(d, now); return n >= 0 && n <= EDIT_DAYS; };
export const countOf = (s, d, id) => s.days[d]?.log.find((e) => e.h === id)?.n || 0;

/** Antippen: eins mehr, nach dem Maximum wieder auf null. Gibt die neue Anzahl zurück. */
export function tapHabit(s, d, id, now = Date.now()) {
  const h = s.habits.find((x) => x.id === id);
  if (!h) return 0;
  const day = ensureDay(s, d);
  const e = day.log.find((x) => x.h === id);
  if (!e) { day.log.push({ h: id, n: 1, p: h.p, t: now }); return 1; }
  if (e.n < h.max) return ++e.n;
  day.log = day.log.filter((x) => x !== e);
  return 0;
}

export const goalFor = (s, d) => { let v = s.goals[0]?.v ?? 70; for (const g of s.goals) if (g.d <= d) v = g.v; return v; };
export function setGoal(s, d, v) {
  s.goals = [...s.goals.filter((g) => g.d < d), { d, v: Math.round(clamp(v, 10, 500)) }];
}
export const activeHabits = (s, k) => s.habits.filter((h) => h.k === k && !h.off);
