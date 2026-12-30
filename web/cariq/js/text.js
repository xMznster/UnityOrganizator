// Deutsche Bezeichnungen für Katalogwerte, Fragen, Ziele und Werkstatt. Die Spiellogik selbst kommt ohne Anzeigetexte aus.
import { TITLES, ECONOMY } from "./core/progress.js";
import { metricValue } from "./core/round.js";

const nf = new Intl.NumberFormat("de-DE"), n1 = new Intl.NumberFormat("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
export const num = (x) => nf.format(x), one = (x) => n1.format(x), percent = (x) => `${Math.round(x * 100)} %`;
const regions = new Intl.DisplayNames("de", { type: "region" });
export const country = (m) => regions.of(m.country);
export const and = (list) => new Intl.ListFormat("de", { type: "conjunction" }).format(list);

export const BODY = { sedan: "Limousine", wagon: "Kombi", hatchback: "Schrägheck", liftback: "Fließheck", coupe: "Coupé", convertible: "Cabrio", suv: "SUV" };
export const SEGMENT = { compact: "Kompaktklasse", midsize: "Mittelklasse", executive: "Obere Mittelklasse", sports: "Sportwagen", muscle: "Muscle Car", supercar: "Supersportwagen", suv: "SUV" };
export const RARITY = { common: "Gewöhnlich", uncommon: "Ungewöhnlich", rare: "Selten", epic: "Episch", legendary: "Legendär", mythic: "Mythisch" };
export const CHECKED = { verified: "Mit Quelle abgeglichen", partial: "Teilweise abgeglichen", unverified: "Nicht geprüft" };
export const FUEL = { petrol: "Benziner", diesel: "Diesel", hybrid: "Hybrid", plugInHybrid: "Plug-in-Hybrid", electric: "Elektro" };
export const DRIVE = { front: "Vorderrad", rear: "Hinterrad", all: "Allrad" };
export const CATEGORY = { engine: "Motor", boost: "Aufladung", exhaust: "Abgas", gearbox: "Getriebe", drive: "Antrieb", chassis: "Fahrwerk und Bremsen", tuning: "Tuning", history: "Geschichte", motorsport: "Motorsport" };
export const VIEW = { front: "Foto des Autos von vorn", rear: "Foto des Autos von hinten", headlight: "Nahaufnahme eines Scheinwerfers", grille: "Nahaufnahme eines Grills", taillight: "Nahaufnahme einer Rückleuchte", detail: "Foto zum Thema" };
export const DIFFICULTY = {
  beginner: ["Einsteiger", "Neue Autos zuerst nach Marke. Die Antworten unterscheiden sich deutlich."],
  advanced: ["Kenner", "Neue Autos zuerst nach Marke. Danach stehen die nächsten Verwandten zur Wahl."],
  expert: ["Profi", "Immer die genaue Baureihe, ohne Baujahre. Die anderen Themen mischen sich dazu, 50 % mehr XP."],
};

/** "R4" wird "Reihenmotor, 4 Zylinder"; V6, VR6 und W16 sind eigene Namen. */
export const layout = (l) => (l[0] === "R" ? `Reihenmotor, ${l.slice(1)} Zylinder` : l[0] === "B" ? `Boxer, ${l.slice(1)} Zylinder` : l);
export const variantYears = (v) => { const a = v.p.productionStart, b = v.p.productionEnd; return a == null ? null : b == null ? `seit ${a}` : a === b ? `${a}` : `${a}–${b}`; };
/** Name und Wert fürs Datenblatt; was die Quelle nicht nennt, fehlt. */
export const sheet = (v) => [["Leistung", `${num(v.ps)} PS`], ["Drehmoment", v.p.torqueNm != null && `${num(v.p.torqueNm)} Nm`], ["Hubraum", v.e.displacementCC != null && `${num(v.e.displacementCC)} cm³`], ["Motor", v.e.layout && layout(v.e.layout)],
  ["0 auf 100", v.p.zeroToHundred != null && `${one(v.p.zeroToHundred)} s`], ["Spitze", v.p.topSpeedKmh != null && `${v.p.topSpeedKmh} km/h`], ["Antrieb", v.p.drive && DRIVE[v.p.drive]]].filter((r) => r[1]);

/* ---------- Themen ---------- */
const TOPIC = {
  engines: ["Motor-Experte", "Leistung, Hubraum, Bauform und Motorcode", "engine"], compare: ["Vergleiche", "Zwei Autos: Welches ist stärker oder schneller?", "versus"],
  technology: ["Wissensquiz", "Fragen aus allen Lektionen", "cog"], facelift: ["Facelift oder nicht?", "Erkenne die Modellpflege am Foto", "cycle"],
  details: ["Details erkennen", "Scheinwerfer, Grill und Rückleuchten", "light"], specs: ["Technische Daten", "Leistung, Hubraum und Tempo: Finde das Auto", "table"],
  sounds: ["Motorsound", "Erkenne Autos am Klang, mit echten Aufnahmen", "sound"], endless: ["Endlos", `Fragen aus allem, bis ${ECONOMY.lives} Antworten falsch sind`, "endless"],
  mixed: ["Alle Marken", "8 Fotos: Welches Auto ist das?", "car"], review: ["Wiederholen", "8 Fotos: Welches Auto ist das?", "car"],
};
export function topicTitle(cat, focus) {
  if (focus.startsWith("maker:")) return cat.maker(focus.slice(6))?.name || "";
  if (focus.startsWith("lesson:")) return cat.lesson(focus.slice(7))?.title || "";
  return TOPIC[focus][0];
}
export const topicText = (focus) => (TOPIC[focus] || TOPIC.mixed)[1], topicIcon = (focus) => (TOPIC[focus] || TOPIC.mixed)[2];

/* ---------- Fragen ---------- */
const METRIC = { power: ["Welches hat mehr PS?", "PS"], torque: ["Welches hat mehr Drehmoment?", "Nm"], displacement: ["Welches hat mehr Hubraum?", "cm³"], sprint: ["Welches ist schneller auf 100?", "s"], topSpeed: ["Welches fährt schneller?", "km/h"] };
export const metricText = (m, v) => `${m === "sprint" ? one(metricValue(m, v)) : num(metricValue(m, v))} ${METRIC[m][1]}`;
export function prompt(q) {
  if (q.kind === "detail") return `Zu welchem Auto gehört ${{ grille: "dieser Grill", taillight: "diese Rückleuchte" }[q.photo.view] || "dieser Scheinwerfer"}?`;
  if (q.kind === "compare") return METRIC[q.metric][0];
  if (q.kind === "lesson") return q.lesson.questions[q.item].prompt;
  if (q.kind === "engine") return { power: "Wie viel PS hat diese Version?", displacement: "Wie viel Hubraum hat der Motor?", code: "Welcher Motorcode passt?", layout: "Wie ist der Motor gebaut?" }[q.topic];
  return { manufacturer: "Von welcher Marke ist es?", generation: "Welches Auto ist das?", specs: "Welches Auto hat diese Daten?", sound: "Welches Auto klingt so?", facelift: "Vor oder nach dem Facelift?", strongest: "Welche Version hat am meisten PS?" }[q.kind];
}
/** Das Auto, wo die Frage nicht nach ihm fragt. */
export function context(q) {
  if (q.kind === "lesson") return q.lesson.title;
  if (q.kind === "facelift" || q.kind === "strongest") return q.vehicle.fullName;
  return q.kind === "engine" ? (q.vehicle.fullName.includes(q.variant.badge) ? q.vehicle.fullName : `${q.vehicle.fullName}, ${q.variant.badge}`) : null;
}
export function optionTitle(q, o) {
  if (q.kind !== "engine") return o.title;
  return { power: () => `${num(Number(o.title))} PS`, displacement: () => `${num(Number(o.title))} cm³`, layout: () => layout(o.title), code: () => o.title }[q.topic]();
}
export function verdict(q, right, xp) {
  if (right) return `Richtig, +${xp} XP`;
  if (q.kind === "manufacturer" || q.kind === "generation") return `Das ist der ${q.vehicle.fullName}, ${q.vehicle.years}.`;
  return `Richtig wäre: ${optionTitle(q, q.options.find((o) => o.id === q.answerID))}`;
}
export function explanation(q, right) {
  const v = q.variant;
  switch (q.kind) {
    case "manufacturer": return right ? `${q.vehicle.fullName}, ${q.vehicle.years}` : null;
    case "specs": return `Die Daten gehören zur Version ${v.badge}${variantYears(v) ? `, ${variantYears(v)}` : ""}.`;
    case "sound": return `Aufgenommen wurde: ${q.sound.version}, ${layout(q.sound.layout)}.`;
    case "lesson": return q.lesson.questions[q.item].explanation;
    case "facelift": return `Das Facelift kam ${q.vehicle.g.faceliftYear}.`;
    case "engine": return [`${num(v.ps)} PS`, v.e.displacementCC != null && `${num(v.e.displacementCC)} cm³`, v.e.layout && layout(v.e.layout), v.e.codes.join(", ")].filter(Boolean).join(" · ");
    default: return null;
  }
}

/* ---------- Ziele ---------- */
export function goalTitle(cat, g) {
  const n = g.goal;
  return { correct: () => `${n} Fragen richtig beantworten`, days: () => `An ${n} Tagen lernen`, topics: () => `${n} Runden zu Themen wie Wissen, Motoren oder Details`, jobs: () => `${n} Aufträge in der Werkstatt erledigen`,
    perfect: () => (g.week ? `${n} Runden ohne Fehler` : "Eine Runde ohne Fehler"), maker: () => `Eine Runde ${topicTitle(cat, g.focus)}`, topic: () => `Eine Runde „${topicTitle(cat, g.focus)}“` }[g.kind]();
}
export const goalIcon = (g) => ({ correct: "target", days: "calendar", topics: "cog", jobs: "key", perfect: "award", maker: "flag" }[g.kind] || topicIcon(g.focus));
export const goalFocus = (g, p) => g.focus || { topics: "technology", jobs: p.workshop.jobs[0] ? `job:${p.workshop.jobs[0].id}` : "mixed" }[g.kind] || "mixed";

export function achievementTitle({ kind, goal: n }) {
  const first = n === 1;
  return { cars: `${n} Autos erkannt`, garage: first ? "Erstes Auto in der Garage" : `${n} Autos in der Garage`, legends: first ? "Eine Legende in der Garage" : `${n} Legenden in der Garage`, brands: first ? "Eine Marke komplett erkannt" : `${n} Marken komplett erkannt`,
    answers: `${num(n)} richtige Antworten`, perfect: first ? "Erste fehlerfreie Runde" : `${n} fehlerfreie Runden`, streak: `${n} Tage in Folge gelernt`, engines: `${n} Motorfragen richtig`, compare: `${n} Vergleiche richtig`, facelift: `${n} Facelifts richtig`, details: `${n} Details richtig`,
    specs: `${n} Datenblätter richtig`, sounds: `${n} Autos am Klang erkannt`, jobs: first ? "Erster Auftrag erledigt" : `${n} Aufträge erledigt`, endless: `${n} richtig im Endlos-Modus`, workshop: `Werkstatt mit ${n} Ausbaustufen`, lessons: first ? "Erste Lektion geschafft" : `${n} Lektionen geschafft` }[kind];
}
export const achievementIcon = ({ kind }) => ({ cars: "eye", garage: "garage", legends: "crown", brands: "verified", answers: "target", perfect: "award", streak: "flame", lessons: "learn", jobs: "key", workshop: "workshop" }[kind] || topicIcon(kind));
export function specialTitle(cat, [kind, what, n]) {
  return { lessons: () => `Schaffe alle Lektionen im Bereich „${CATEGORY[what]}“`, maker: () => `Erkenne alle Autos von ${cat.maker(what).name}`, topic: () => `Beantworte ${n} ${{ details: "Detailfragen", engines: "Motorfragen", compare: "Vergleiche", technology: "Wissensfragen" }[what]} richtig`,
    endless: () => `Schaffe ${n} richtige Antworten in einer Endlos-Runde`, perfect: () => `Schaffe ${n} fehlerfreie Runden`, streak: () => `Lerne ${n} Tage in Folge`, jobs: () => `Erledige ${n} Aufträge in der Werkstatt` }[kind]();
}
export const nextTitle = (l) => (l.next ? `${l.next[1]} ab Level ${l.next[0]}` : null);
export const titleAt = (n) => TITLES.findLast((t) => t[0] <= n)[1];

/* ---------- Werkstatt ---------- */
export const AREA = {
  engine: { title: "Motorenwerkstatt", topics: "Motoren und Aufladung", equipment: ["Werkzeugwagen", "Hebebühne", "Motorkran", "Zylinderkopfbank", "Motorenbau"], jobs: ["Ölwechsel", "Kühlsystem spülen", "Motorlager tauschen", "Zylinderkopf überholen", "Motor revidieren"] },
  exhaust: { title: "Auspuffwerkstatt", topics: "Abgastechnik", equipment: ["Schweißgerät", "Rohrbieger", "Abgastester", "WIG-Schweißplatz", "Eigene Anlagen"], jobs: ["Auspuff abdichten", "Endschalldämpfer tauschen", "Krümmer erneuern", "Abgasanlage anpassen", "Edelstahlanlage bauen"] },
  wheels: { title: "Räder und Fahrwerk", topics: "Fahrwerk, Bremsen, Antrieb", equipment: ["Montiermaschine", "Wuchtmaschine", "Achsvermessung", "Bremsenprüfstand", "Fahrwerksabstimmung"], jobs: ["Reifen wechseln", "Räder auswuchten", "Achsen vermessen", "Bremsen erneuern", "Sportfahrwerk abstimmen"] },
  diagnostics: { title: "Diagnose", topics: "Getriebe, Abgas, Aufladung", equipment: ["Lesegerät", "Diagnose-Laptop", "Oszilloskop", "Steuergeräteplatz", "Elektroniklabor"], jobs: ["Fehlerspeicher auslesen", "Sensoren prüfen", "Kabelbaum prüfen", "Steuergerät tauschen", "Sporadischen Fehler finden"] },
  paint: { title: "Lackiererei", topics: "Generationen und Facelifts", equipment: ["Poliermaschine", "Smart-Repair-Platz", "Lackierkabine", "Mischanlage", "Trockenkammer"], jobs: ["Kratzer polieren", "Steinschläge ausbessern", "Stoßstange lackieren", "Kotflügel lackieren", "Komplett lackieren"] },
  testing: { title: "Testfahrten", topics: "Fahrleistungen und Fahrwerk", equipment: ["GPS-Messgerät", "Teststrecke gemietet", "Telemetrie", "Boxengasse", "Eigene Teststrecke"], jobs: ["Probefahrt", "Beschleunigung messen", "Bremsweg messen", "Rundenzeit fahren", "Auto für die Rennstrecke abstimmen"] },
  dyno: { title: "Leistungsprüfstand", topics: "Motoren und Leistung", equipment: ["Rollenprüfstand", "Kühlgebläse", "Allradprüfstand", "Kennfeldplatz", "Klimakammer"], jobs: ["Leistung messen", "Drehmoment aufzeichnen", "Leistungsverlust suchen", "Kennfeld abstimmen", "Volllastlauf fahren"] },
};
// Eine neue Werkstatt hat nur diese Art Auftrag; dreimal derselbe Name sähe kaputt aus.
export const jobTitle = (j) => (j.area === "engine" && j.level === 1 ? ["Ölwechsel", "Luftfilter tauschen", "Motorlauf prüfen"][j.id % 3] : AREA[j.area].jobs[j.level - 1]);
export const obstacle = (o) => ({ level: `Ab Level ${o.level}`, area: `Erst ${AREA[o.area]?.title} auf Stufe ${o.level}`, credits: `Es fehlen ${num(o.missing || 0)} Credits` }[o.kind]);
