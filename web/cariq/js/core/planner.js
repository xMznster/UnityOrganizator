// Vorschläge für die Startseite, abgeleitet aus Katalog und Fortschritt. Speichert selbst nichts.
import { seeded, shuffle } from "./util.js";
import { LENGTH, SILENT, due, pool } from "./round.js";
import { makerProgress, score } from "./progress.js";

/** Die Runde hinter „Weiterlernen“: das letzte Thema, außer es hat sich genug zum Wiederholen angesammelt. */
export function nextFocus(cat, p, day) {
  if (due(cat, p, day).length >= LENGTH) return "review";
  const f = p.lastFocus;
  if (!f || f === "review" || f === "endless" || f.startsWith("job:") || (f.startsWith("maker:") && !cat.of(f.slice(6)).length)) return "mixed";
  return f.startsWith("lesson:") ? "technology" : f;
}
export function cover(cat, focus, p, day) {
  if (focus === "technology") return cat.lessons[day % cat.lessons.length]?.photo;
  if (focus.startsWith("lesson:")) return cat.lesson(focus.slice(7))?.photo;
  const list = pool(cat, focus, p, day);
  return list.length ? list[day % list.length].hero : null;
}
export function recommendations(cat, p, day, limit = 5) {
  const result = [], add = (focus, reason) => { const photo = cover(cat, focus, p, day); if (photo && !result.some((r) => r.focus === focus)) result.push({ focus, reason, cover: photo }); };
  const open = due(cat, p, day).length;
  if (open) add("review", open === 1 ? "1 Auto ist fällig" : `${open} Autos sind fällig`);
  const all = cat.makers.map((m) => makerProgress(cat, p, m)).filter((m) => m.total), quota = (m) => m.correct / m.answered, part = (m) => m.recognised / m.total;
  const weak = all.filter((m) => m.answered >= 4 && quota(m) < 0.75).sort((a, b) => quota(a) - quota(b))[0];
  if (weak) add(`maker:${weak.maker.id}`, `Trefferquote ${Math.round(quota(weak) * 100)} %`);
  const close = all.filter((m) => part(m) >= 0.5 && m.recognised < m.total).sort((a, b) => part(b) - part(a))[0];
  if (close) { const n = close.total - close.recognised; add(`maker:${close.maker.id}`, n === 1 ? "Noch 1 Auto fehlt" : `Noch ${n} Autos fehlen`); }
  // Neue Themen erst, wenn die ersten Autos sitzen; vorher sind Marken der bessere Einstieg.
  if (all.reduce((s, m) => s + m.recognised, 0) >= 5) for (const t of SILENT) if (!score(p, t).answered) add(t, "Noch nicht begonnen");
  for (const m of shuffle(all.filter((x) => !x.answered && x.total >= 3), seeded(day * 31337))) if (result.length < limit) add(`maker:${m.maker.id}`, "Noch nicht begonnen");
  return result.slice(0, limit);
}
