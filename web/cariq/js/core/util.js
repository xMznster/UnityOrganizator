// Kleine Helfer. Zufall kommt immer als Funktion rng() → [0, 1) herein, damit Tests und Tagesaufgaben reproduzierbar sind.

/** Kleiner Generator mit festem Startwert: gleicher Tag, gleiche Aufgaben auf jedem Gerät. */
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const int = (n, rng) => Math.floor(rng() * n);
export const pick = (list, rng) => (list.length ? list[int(list.length, rng)] : undefined);
export function shuffle(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = int(i + 1, rng); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/** Stabil sortiert nach einer Zahl, kleinste zuerst. */
export const by = (list, key) => list.map((x) => [key(x), x]).sort((a, b) => a[0] - b[0]).map((e) => e[1]);
export const sum = (list, key = (x) => x) => list.reduce((s, x) => s + key(x), 0);

/** Kalendertag in der Zeitzone des Geräts, als Tage seit dem 1.1.1970. */
export const dayOf = (date) => Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
/** 0 = Montag … 6 = Sonntag; der 1.1.1970 war ein Donnerstag. */
export const weekday = (day) => (((day + 3) % 7) + 7) % 7;
export const startOfWeek = (day) => day - weekday(day);
