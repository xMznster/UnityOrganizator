// Fortschritt speichern, sichern und wiederherstellen. Alles bleibt auf dem Gerät.
import { newProgress } from "./progress.js";
import { DIFFICULTIES } from "./round.js";
const KEY = "cariq.progress", BROKEN = "cariq.progress.defekt";

const num = (x, fallback = 0) => (Number.isFinite(x) && x >= 0 ? x : fallback), obj = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
const counts = (x) => Object.fromEntries(Object.entries(obj(x)).filter((e) => Number.isFinite(e[1])));
/** Prüft fremde Daten Feld für Feld, damit eine beschädigte Sicherung die App nicht lahmlegt. */
export function readProgress(raw) {
  if (!raw || raw.format !== 1 || typeof raw.mastery !== "object" || typeof raw.days !== "object") throw new Error("Das ist keine CARIQ-Sicherung.");
  const p = newProgress(), day = (x) => (Number.isInteger(x) ? x : null), w = obj(raw.workshop);
  for (const k of ["xp", "credits", "streak", "bestStreak", "bestEndless"]) p[k] = num(raw[k]);
  p.lastLearningDay = day(raw.lastLearningDay); p.lastRewardDay = day(raw.lastRewardDay);
  p.lastRewardStep = Number.isInteger(raw.lastRewardStep) && raw.lastRewardStep >= 0 && raw.lastRewardStep < 7 ? raw.lastRewardStep : 0;
  p.lastFocus = typeof raw.lastFocus === "string" ? raw.lastFocus : null;
  if (DIFFICULTIES.includes(raw.difficulty)) p.difficulty = raw.difficulty;
  for (const [k, m] of Object.entries(obj(raw.mastery))) if (Number.isInteger(m?.due)) p.mastery[k] = { correct: num(m.correct), wrong: num(m.wrong), box: Math.min(5, num(m.box)), due: m.due };
  p.unlocked = counts(raw.unlocked); p.achievements = counts(raw.achievements);
  for (const [d, s] of Object.entries(obj(raw.days))) if (/^\d+$/.test(d)) p.days[d] = { xp: num(s?.xp), answered: num(s?.answered), correct: num(s?.correct), rounds: num(s?.rounds), perfect: num(s?.perfect), jobs: num(s?.jobs), makers: counts(s?.makers), topics: counts(s?.topics), claimed: Array.isArray(s?.claimed) ? s.claimed.filter((x) => typeof x === "string") : [] };
  p.workshop.levels = { engine: 1 };
  for (const a of ["engine", "exhaust", "wheels", "diagnostics", "paint", "testing", "dyno"]) { const l = obj(w.levels)[a]; if (Number.isInteger(l) && l > 0) p.workshop.levels[a] = Math.min(5, l); }
  for (const k of ["finishedJobs", "earned"]) p.workshop[k] = num(w[k]);
  p.workshop.nextJobID = Math.max(1, num(w.nextJobID, 1));
  p.workshop.jobs = (Array.isArray(w.jobs) ? w.jobs : []).filter((j) => Number.isInteger(j?.id) && p.workshop.levels[j.area] && j.level >= 1 && j.level <= 5 && typeof j.vehicleID === "string").map(({ id, area, level, vehicleID }) => ({ id, area, level, vehicleID }));
  return p;
}
/** Liest den Stand. Ein unlesbarer wird beiseitegelegt statt überschrieben. */
export function load(storage) {
  const text = storage.getItem(KEY);
  if (text == null) return { progress: newProgress(), broken: false };
  try { return { progress: readProgress(JSON.parse(text)), broken: false }; }
  catch { storage.setItem(BROKEN, text); return { progress: newProgress(), broken: true }; }
}
export const save = (storage, p) => storage.setItem(KEY, JSON.stringify(p));
export const backup = (p) => JSON.stringify({ app: "CARIQ", ...p });
