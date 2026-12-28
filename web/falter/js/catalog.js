// Falter – Gartenkatalog: was man pflanzen, bauen, halten und am Himmel aufhängen kann. Nur Daten und Preise, kein 3D.
import { perkRank } from "./score.js";
import { BETRIEBE, betrieb } from "./farm.js";

/* ---------- Farbtöne, die sich an jedem Objekt umstellen lassen ---------- */
export const TINTS = {
  laub: ["#5fa83c", "#2f7d3b", "#a5c93f", "#1f6b5c", "#d8a326", "#d8572a", "#c13347", "#e88bb4", "#8d5bc4", "#3f86d6", "#e9e6da", "#30343f"],
  bluete: ["#e8371e", "#ffb800", "#ff7fa8", "#ffffff", "#8a4fd3", "#3f6fe8", "#ff8a2b", "#c21f5b", "#37c4b4", "#1e1a26"],
  bau: ["#e8371e", "#f4efe2", "#ffb800", "#2f7d6b", "#3158c9", "#ee8fb0", "#6b4a34", "#39404f", "#8fc9d9", "#8d5bc4"],
  fell: ["#c98a4b", "#f3eee3", "#3a3230", "#8f8a86", "#e8662a", "#7a4b2a", "#efc983", "#8d9bd6", "#ee9fbd", "#5fbf9f"],
  glow: ["#7ff0e0", "#ff8ad8", "#ffe36b", "#9f8cff", "#8bff8a", "#ff7a4a", "#ffffff", "#5ab4ff"],
};

/* ---------- Objekte ---------- */
// id, Name, Preis, Grundfläche [b,t], Farbpalette, ab Level, Satz
export const CATS = [
  { id: "busch", name: "Büsche", icon: "plant" },
  { id: "blume", name: "Blumen", icon: "flower-tulip" },
  { id: "baum", name: "Bäume", icon: "tree" },
  { id: "bau", name: "Bauten", icon: "house-line" },
  { id: "deko", name: "Deko", icon: "armchair" },
  { id: "tier", name: "Tiere", icon: "paw-print" },
  { id: "exot", name: "Exoten", icon: "flying-saucer" },
];
const I = (cat, id, name, cost, size, tint, lvl, text, extra) => ({ cat, id, name, cost, size, tint, need: lvl, text, max: 5, ...extra });
export const ITEMS = [
  I("busch", "kugel", "Kugelbusch", 40, [1, 1], "laub", 1, "Rund und pflegeleicht. Jeder Garten fängt so an."),
  I("busch", "hecke", "Hecke", 25, [1, 1], "laub", 1, "Mehrere nebeneinander ergeben eine Wand."),
  I("busch", "kegel", "Kegelbusch", 45, [1, 1], "laub", 1, "Steht stramm."),
  I("busch", "wuerfel", "Würfelbusch", 45, [1, 1], "laub", 1, "Für Leute mit Ordnungssinn."),
  I("busch", "wolke", "Wolkenbusch", 60, [1, 1], "laub", 2, "Drei Ballen auf krummem Stamm."),
  I("busch", "spirale", "Spiralbusch", 90, [1, 1], "laub", 3, "Braucht Jahre. Oder ein paar Punkte."),
  I("busch", "herz", "Herzbusch", 110, [1, 1], "laub", 4, "Zeigt, wo du es trägst."),
  I("busch", "bogen", "Rosenbogen", 140, [2, 1], "bluete", 4, "Zum Durchgehen gedacht."),
  I("busch", "hasenbusch", "Hasenbusch", 160, [1, 1], "laub", 6, "Hoppelt nicht. Leider."),
  I("busch", "elefant", "Elefantenbusch", 260, [2, 2], "laub", 9, "Vergisst nie, was du geschafft hast."),

  I("blume", "margerite", "Margeriten", 30, [1, 1], "bluete", 1, "Unkompliziert und immer gut gelaunt."),
  I("blume", "tulpe", "Tulpen", 35, [1, 1], "bluete", 1, "In Reih und Glied."),
  I("blume", "mohn", "Klatschmohn", 35, [1, 1], "bluete", 1, "Wild und dünnhäutig."),
  I("blume", "lavendel", "Lavendel", 40, [1, 1], "bluete", 2, "Hilft beim Einschlafen.", { c: 4 }),
  I("blume", "sonnenblume", "Sonnenblumen", 55, [1, 1], "bluete", 3, "Größer als dein Gärtner.", { c: 1 }),
  I("blume", "rose", "Rosenstock", 70, [1, 1], "bluete", 4, "Schön, aber mit Dornen."),

  I("baum", "tanne", "Tanne", 100, [1, 1], "laub", 1, "Bleibt grün, egal was kommt.", { c: 3 }),
  I("baum", "birke", "Birke", 110, [1, 1], "laub", 2, "Weißer Stamm, leichte Krone."),
  I("baum", "apfel", "Apfelbaum", 120, [1, 1], "bluete", 2, "Mit jedem Level mehr Äpfel."),
  I("baum", "ahorn", "Ahorn", 130, [1, 1], "laub", 4, "Glüht das ganze Jahr.", { c: 5 }),
  I("baum", "palme", "Palme", 160, [1, 1], "laub", 5, "Urlaub, den du dir verdient hast."),
  I("baum", "kirsche", "Kirschblüte", 180, [1, 1], "laub", 6, "Lässt es schneien, nur in Rosa.", { c: 7 }),
  I("baum", "weide", "Trauerweide", 230, [2, 2], "laub", 8, "Darunter ist es immer still.", { c: 2 }),
  I("baum", "bonsai", "Riesenbonsai", 260, [2, 2], "laub", 10, "Geduld, in Holz gewachsen."),

  I("bau", "teich", "Koiteich", 280, [2, 2], "bluete", 2, "Mit jedem Level mehr Kois."),
  I("bau", "pool", "Pool", 500, [3, 2], "bau", 4, "Vom Becken bis zur Rutsche.", { c: 8 }),
  I("bau", "brunnen", "Brunnen", 380, [2, 2], "bau", 5, "Plätschert, auch wenn du es nicht hörst.", { c: 1 }),
  I("bau", "haus", "Häuschen", 600, [3, 3], "bau", 3, "Erst Hütte, dann Haus, dann Anwesen."),
  I("bau", "torii", "Torii", 420, [2, 1], "bau", 7, "Dahinter gelten andere Regeln."),
  I("bau", "pavillon", "Pavillon", 650, [2, 2], "bau", 8, "Für Gäste und Gewitter.", { c: 3 }),
  I("bau", "gewaechshaus", "Gewächshaus", 700, [2, 3], "bau", 9, "Hier drin ist immer Mai.", { c: 1 }),
  I("bau", "windmuehle", "Windmühle", 900, [2, 2], "bau", 11, "Dreht sich mit deiner Wochenform."),
  I("bau", "baumhaus", "Baumhaus", 1100, [2, 2], "bau", 13, "Der beste Platz der Insel.", { c: 6 }),
  I("bau", "turm", "Leuchtturm", 1300, [2, 2], "bau", 15, "Damit du den Weg zurück findest."),
  I("bau", "portal", "Portal", 1800, [2, 1], "glow", 18, "Führt irgendwohin. Vermutlich."),

  I("deko", "weg", "Trittstein", 6, [1, 1], "bau", 1, "Ein Schritt nach dem anderen.", { max: 1, flat: true, c: 1 }),
  I("deko", "zaun", "Zaun", 10, [1, 1], "bau", 1, "Hält Ablenkung draußen.", { max: 1, c: 1 }),
  I("deko", "laterne", "Laterne", 45, [1, 1], "glow", 1, "Leuchtet, wenn es dunkel wird.", { c: 2 }),
  I("deko", "flamingo", "Flamingo", 45, [1, 1], "bluete", 1, "Geschmack ist Ansichtssache.", { c: 2 }),
  I("deko", "zwerg", "Gartenzwerg", 50, [1, 1], "bau", 1, "Er sieht alles."),
  I("deko", "vogelhaus", "Vogelhaus", 55, [1, 1], "bau", 2, "Miete: ein Lied am Morgen."),
  I("deko", "bank", "Bank", 60, [1, 1], "bau", 2, "Kurz sitzen. Dann weiter.", { c: 6 }),
  I("deko", "windrad", "Windrad", 80, [1, 1], "bluete", 2, "Dreht sich mit deiner Wochenform."),
  I("deko", "feuer", "Lagerfeuer", 90, [1, 1], "bau", 3, "Wärmt auch an schlechten Tagen."),
  I("deko", "liege", "Sonnenliege", 110, [1, 1], "bau", 3, "Nur nach getaner Arbeit."),
  I("deko", "matte", "Hängematte", 130, [2, 1], "bau", 4, "Zwei Pfosten, ein Plan."),
  I("deko", "grill", "Grill", 150, [1, 1], "bau", 3, "Vom Kugelgrill zur Außenküche."),
  I("deko", "schaukel", "Schaukel", 150, [2, 1], "bau", 5, "Schwingt von allein.", { c: 6 }),
  I("deko", "trampolin", "Trampolin", 170, [2, 2], "bau", 6, "Zählt fast als Training.", { c: 4 }),
  I("deko", "gym", "Hantelbank", 200, [1, 1], "bau", 5, "Für Push-ups direkt nach dem Aufstehen.", { c: 7 }),
  I("deko", "schreibtisch", "Code-Ecke", 220, [1, 1], "glow", 5, "Schreibtisch, Bildschirme, frische Luft."),
  I("deko", "statue", "Falterstatue", 350, [1, 1], "bau", 10, "In Stein gehauen: lauf ihnen nicht nach.", { c: 1 }),

  I("tier", "huhn", "Huhn", 120, [1, 1], "fell", 2, "Steht früher auf als du.", { c: 1, walk: true }),
  I("tier", "igel", "Igel", 130, [1, 1], "fell", 2, "Frisst Schnecken. Auch Morgenschnecken.", { c: 5, walk: true }),
  I("tier", "ente", "Ente", 130, [1, 1], "fell", 2, "Watschelt durch alles durch.", { c: 6, walk: true }),
  I("tier", "hase", "Hase", 140, [1, 1], "fell", 3, "Schnell, wenn er will.", { c: 3, walk: true }),
  I("tier", "schaf", "Schaf", 240, [1, 1], "fell", 5, "Mäht umsonst.", { c: 1, walk: true }),
  I("tier", "katze", "Katze", 260, [1, 1], "fell", 5, "Du wohnst jetzt bei ihr.", { c: 4, walk: true }),
  I("tier", "hund", "Hund", 300, [1, 1], "fell", 6, "Freut sich über jeden guten Tag.", { walk: true }),
  I("tier", "schildkroete", "Schildkröte", 340, [1, 1], "fell", 7, "Langsam ist auch vorwärts.", { c: 9, walk: true }),
  I("tier", "fuchs", "Fuchs", 380, [1, 1], "fell", 8, "Kommt nur, wenn es ruhig ist.", { c: 4, walk: true }),
  I("tier", "pinguin", "Pinguin", 420, [1, 1], "fell", 9, "Hat sich verlaufen. Bleibt.", { c: 2, walk: true }),
  I("tier", "reh", "Reh", 480, [1, 1], "fell", 10, "Ein stilles Kompliment.", { walk: true }),
  I("tier", "axolotl", "Landaxolotl", 560, [1, 1], "fell", 12, "Lächelt immer.", { c: 8, walk: true }),
  I("tier", "roboter", "Mähroboter", 900, [1, 1], "bau", 14, "Piept, wenn er dich sieht.", { c: 1, walk: true }),
  I("tier", "einhorn", "Einhorn", 1500, [1, 1], "fell", 18, "Gibt es doch.", { c: 1, walk: true }),
  I("tier", "drache", "Minidrache", 2000, [1, 1], "fell", 22, "Zündet den Grill an.", { c: 9, walk: true }),

  I("exot", "kaktus", "Kaktus", 110, [1, 1], "laub", 3, "Umarmen auf eigene Gefahr.", { c: 1 }),
  I("exot", "farn", "Leuchtfarn", 240, [1, 1], "glow", 6, "Nachts am schönsten."),
  I("exot", "pilz", "Riesenpilz", 260, [1, 1], "bluete", 6, "Nicht essen."),
  I("exot", "koralle", "Landkoralle", 280, [1, 1], "bluete", 7, "Wächst ohne Wasser. Frag nicht.", { c: 2 }),
  I("exot", "zucker", "Zuckerbaum", 300, [1, 1], "bluete", 8, "Der einzige Zucker, der hier erlaubt ist.", { c: 2 }),
  I("exot", "kristall", "Kristall", 320, [1, 1], "glow", 8, "Summt leise in der Tonart deiner Serie.", { c: 3 }),
  I("exot", "auge", "Augenblume", 340, [1, 1], "bluete", 10, "Sieht dich scrollen.", { c: 4 }),
  I("exot", "falle", "Venusfalle", 360, [1, 1], "bluete", 10, "Schnappt nach schlechten Gewohnheiten."),
  I("exot", "schwebstein", "Schwebstein", 450, [1, 1], "glow", 12, "Schwerkraft ist verhandelbar."),
  I("exot", "goldbaum", "Goldener Apfelbaum", 700, [1, 1], "bluete", 1, "Nur für Gold im Monat.", { tier: 3, c: 1 }),
  I("exot", "diamantrose", "Diamantrose", 1500, [1, 1], "glow", 1, "Nur für Diamant im Monat.", { tier: 5, c: 6 }),
  I("exot", "thron", "Thron des Einen", 3000, [2, 2], "glow", 1, "Es kann nur einen geben.", { tier: 6, c: 2 }),
];
export const itemDef = (id) => ITEMS.find((i) => i.id === id) || betrieb(id);

/* ---------- Himmel ---------- */
// top, mid, low = Verlauf; sun = Lichtfarbe, amb = Schattenfarbe, s = Lichtstärke, st = Sterne 0..1, cl = Wolkenfarbe
const S = (id, name, cost, top, mid, low, sun, amb, s, st, cl) => ({ id, name, cost, top, mid, low, sun, amb, s, st, cl });
export const SKIES = [
  { ...S("heimat", "Echte Uhrzeit", 0, "#2f7fd6", "#8cc8ef", "#e3f3f5", "#fff1d0", "#8fb8d8", 1, 0, "#ffffff"), live: true },
  S("mittag", "Sommermittag", 120, "#1f6fd1", "#6bb9ee", "#d6f0f4", "#fff3d2", "#8dbbe0", 1.1, 0, "#ffffff"),
  S("abend", "Abendrot", 180, "#4b3f91", "#e8707a", "#ffcf86", "#ffb27a", "#9a78b8", 0.95, 0.15, "#ffc9b0"),
  S("morgen", "Morgenröte", 180, "#6d9fd8", "#f6b7b2", "#fff0c4", "#ffd9ae", "#a9a5cf", 0.95, 0.05, "#fff0ea"),
  S("nacht", "Klare Nacht", 200, "#070d2c", "#16275c", "#3b5a93", "#a9c2ff", "#33467f", 0.55, 1, "#3f568e"),
  S("zitrone", "Zitronengelb", 260, "#ffc400", "#ffe14d", "#fff6b8", "#fff2b0", "#c9a53a", 1.05, 0, "#fffbe0"),
  S("tinte", "Tintenblau", 260, "#04103f", "#0b2f8f", "#2f7fd0", "#9fc6ff", "#24449c", 0.65, 0.6, "#2a55ad"),
  S("minze", "Minze", 220, "#3bb8a0", "#93e3c8", "#eafbe0", "#fff6d8", "#7fc4b4", 1, 0, "#ffffff"),
  S("zuckerwatte", "Zuckerwatte", 280, "#8fb8ff", "#ffb3da", "#fff0d6", "#ffe3e6", "#c3a4dc", 1, 0, "#ffe9f5"),
  S("lavendel", "Fliederfeld", 280, "#5d4bb0", "#a98be0", "#f5d9ee", "#ffe6f2", "#8f7fc8", 0.95, 0.2, "#efe2ff"),
  S("rost", "Rostplanet", 340, "#6b2412", "#cf6236", "#f7c283", "#ffc48c", "#9a4f3c", 0.95, 0.1, "#e79a68"),
  S("giftgruen", "Giftgrün", 340, "#0b3d1e", "#3fa34a", "#d6f26b", "#eaffa0", "#2f7a4a", 0.9, 0.2, "#b5e86a"),
  S("tiefsee", "Tiefsee", 380, "#01161f", "#04515f", "#1fa39a", "#8ff0e0", "#0f5a68", 0.7, 0.1, "#1c8a8a"),
  S("vulkan", "Vulkannacht", 420, "#14060a", "#5a1218", "#f2542a", "#ff8a52", "#5a1f2a", 0.8, 0.3, "#7a2a28"),
  S("polar", "Polarnacht", 420, "#050b22", "#0f3b55", "#58c7b0", "#b6f5e6", "#1f5470", 0.65, 0.9, "#2f7c86"),
  S("vapor", "Vaporwave", 460, "#1a0a4a", "#c2349b", "#ff9a5c", "#ff9ed8", "#6a3aa8", 0.85, 0.5, "#ff86c6"),
  S("sepia", "Altes Foto", 300, "#8a6a44", "#cfae7c", "#f4e3bf", "#ffe9c0", "#a08560", 0.95, 0, "#fbefd3"),
  S("schnee", "Schneeblind", 300, "#c3d2de", "#e4ecf0", "#ffffff", "#ffffff", "#aebfd0", 1.05, 0, "#ffffff"),
  S("kosmos", "Kosmos", 700, "#05030f", "#2b0f52", "#7a2f9a", "#d9b4ff", "#3d2470", 0.65, 1, "#5b2f86"),
  S("nichts", "Das Nichts", 1200, "#000000", "#050507", "#1c1c22", "#ffffff", "#2c2c36", 0.6, 0.35, "#1d1d24"),
  S("umkehr", "Umgedrehter Himmel", 600, "#ffd9a0", "#ff7f6b", "#3b2a7a", "#ffc6a0", "#7a4f9c", 0.9, 0.1, "#ff9f8a"),
  S("eine", "Der Eine", 2000, "#1b0a3a", "#c94f9a", "#ffe08a", "#fff0c8", "#7a4fb0", 1, 0.7, "#ffc4e8"),
  { ...S("eigen", "Eigene Farben", 800, "#2a4fd0", "#f3a6c8", "#ffe08a", "#fff0d8", "#9a90c0", 1, 0.2, "#ffffff"), custom: true },
];

/* ---------- Wetter ---------- */
export const WEATHERS = [
  { id: "klar", name: "Klar", cost: 0, icon: "sun" },
  { id: "wolken", name: "Wolken", cost: 0, icon: "cloud-sun" },
  { id: "regen", name: "Regen", cost: 150, icon: "cloud-rain" },
  { id: "nebel", name: "Nebel", cost: 150, icon: "cloud-fog" },
  { id: "schnee", name: "Schnee", cost: 200, icon: "cloud-snow" },
  { id: "laub", name: "Laubfall", cost: 200, icon: "leaf" },
  { id: "blueten", name: "Blütenregen", cost: 240, icon: "flower-lotus" },
  { id: "gluehen", name: "Glühwürmchen", cost: 260, icon: "sparkle" },
  { id: "gewitter", name: "Gewitter", cost: 320, icon: "cloud-lightning" },
  { id: "regenbogen", name: "Regenbogen", cost: 340, icon: "rainbow" },
  { id: "blasen", name: "Seifenblasen", cost: 340, icon: "drop" },
  { id: "polarlicht", name: "Polarlicht", cost: 480, icon: "wind" },
  { id: "schnuppen", name: "Sternschnuppen", cost: 480, icon: "meteor" },
  { id: "glut", name: "Glutflug", cost: 420, icon: "fire" },
  { id: "konfetti", name: "Konfetti", cost: 400, icon: "confetti" },
  { id: "aufwaerts", name: "Regen nach oben", cost: 700, icon: "arrow-fat-up" },
  { id: "scherben", name: "Schwebende Scherben", cost: 800, icon: "magic-wand" },
];

/* ---------- Gestirne ---------- */
export const ORBS = [
  { id: "keins", name: "Keins", cost: 0 },
  { id: "sonne", name: "Sonne", cost: 0 },
  { id: "mond", name: "Mond", cost: 180 },
  { id: "doppelmond", name: "Zwei Monde", cost: 360 },
  { id: "ring", name: "Ringplanet", cost: 520 },
  { id: "finsternis", name: "Sonnenfinsternis", cost: 640 },
  { id: "disko", name: "Diskokugel", cost: 560 },
  { id: "auge", name: "Das Auge", cost: 760 },
  { id: "loch", name: "Schwarzes Loch", cost: 1200 },
];

/* ---------- Himmelswesen (bis zu drei gleichzeitig) ---------- */
export const FLOATS = [
  { id: "voegel", name: "Vögel", cost: 0 },
  { id: "papier", name: "Papierflieger", cost: 160 },
  { id: "ballons", name: "Heißluftballons", cost: 260 },
  { id: "laternen", name: "Himmelslaternen", cost: 280 },
  { id: "quallen", name: "Quallen", cost: 420 },
  { id: "koi", name: "Luftkoi", cost: 420 },
  { id: "mantas", name: "Mantarochen", cost: 480 },
  { id: "inseln", name: "Nachbarinseln", cost: 520 },
  { id: "kristalle", name: "Kristallschwarm", cost: 540 },
  { id: "ufos", name: "Besucher", cost: 660 },
  { id: "wal", name: "Himmelswal", cost: 900 },
  { id: "drache", name: "Wolkendrache", cost: 1400 },
];
export const MAX_FLOATS = 3;

/* ---------- Gras und Fels ---------- */
export const GRASSES = [
  { id: "wiese", name: "Wiese", cost: 0, a: "#6db33f", b: "#3f8f3a" },
  { id: "limette", name: "Limette", cost: 80, a: "#c3e04a", b: "#7fb82f" },
  { id: "smaragd", name: "Smaragd", cost: 100, a: "#2fa86a", b: "#0f6e52" },
  { id: "herbst", name: "Herbstgras", cost: 120, a: "#e0a63a", b: "#a8662a" },
  { id: "heide", name: "Heide", cost: 140, a: "#b586d8", b: "#6f4aa0" },
  { id: "rosa", name: "Rosa", cost: 160, a: "#ffa9c9", b: "#d9638f" },
  { id: "schnee", name: "Schneegras", cost: 160, a: "#f7fbff", b: "#b5cbe0" },
  { id: "mohnrot", name: "Klatschrot", cost: 180, a: "#f0553a", b: "#a81f2c" },
  { id: "himmel", name: "Himmelblau", cost: 180, a: "#7cc4f5", b: "#3474c4" },
  { id: "tuerkis", name: "Lagune", cost: 200, a: "#4fe0cf", b: "#148a92" },
  { id: "asche", name: "Asche", cost: 200, a: "#77727c", b: "#3b3742" },
  { id: "gold", name: "Weizengold", cost: 320, a: "#ffd84a", b: "#d18f1a" },
  { id: "nacht", name: "Mitternacht", cost: 320, a: "#4a55c4", b: "#1d2468" },
  { id: "leucht", name: "Leuchtgras", cost: 520, a: "#8dffc0", b: "#0b8f7a", glow: 0.55 },
  { id: "schachbrett", name: "Schachbrett", cost: 450, a: "#f4f1e6", b: "#2a2a33", check: true },
  { id: "eigen", name: "Eigene Farbe", cost: 500, a: "#7bc043", b: "#3f7f2a", custom: true },
];
export const ROCKS = [
  { id: "erde", name: "Erde", cost: 0, a: "#8a5a3a", b: "#5a3a30" },
  { id: "sand", name: "Sandstein", cost: 120, a: "#e3b878", b: "#b27a4c" },
  { id: "basalt", name: "Basalt", cost: 160, a: "#4b4a57", b: "#24232d" },
  { id: "marmor", name: "Marmor", cost: 220, a: "#f1ede6", b: "#b7b3b8" },
  { id: "eis", name: "Eis", cost: 260, a: "#c9f0ff", b: "#6fb4de" },
  { id: "koralle", name: "Koralle", cost: 260, a: "#ff9f91", b: "#c9507a" },
  { id: "kristall", name: "Amethyst", cost: 380, a: "#b78cff", b: "#5a34b0", glow: 0.25 },
  { id: "lava", name: "Lava", cost: 480, a: "#3a2228", b: "#ff5a22", glow: 0.8 },
  { id: "goldader", name: "Gold", cost: 900, a: "#ffd45e", b: "#b87818" },
];

/* ---------- Dimensionen: fertige Welten. Der Kauf schaltet alle Bestandteile frei. ---------- */
const D = (id, name, cost, need, text, sky, weather, orb, floats, grass, rock, tier) => ({ id, name, cost, need, text, tier, env: { sky, weather, orb, floats, grass, rock } });
export const DIMS = [
  D("heimat", "Heimat", 0, 1, "Der Himmel folgt deiner echten Uhrzeit.", "heimat", "wolken", "sonne", ["voegel"], "wiese", "erde"),
  D("herbst", "Ewiger Herbst", 700, 3, "Es ist immer der letzte warme Nachmittag.", "abend", "laub", "sonne", ["voegel", "ballons"], "herbst", "erde"),
  D("schwefel", "Zitronenmeer", 1100, 4, "Der Himmel ist gelb und jemand hat ihn geflutet.", "zitrone", "blasen", "keins", ["quallen", "wal"], "tuerkis", "sand"),
  D("watte", "Zuckerwatte", 1100, 5, "Riecht nach Jahrmarkt.", "zuckerwatte", "blueten", "sonne", ["ballons", "papier"], "rosa", "marmor"),
  D("tiefsee", "Quallennacht", 1300, 6, "Dunkelblau bis zum Grund.", "tinte", "gluehen", "mond", ["quallen", "mantas"], "nacht", "basalt"),
  D("polar", "Polarnacht", 1400, 7, "Kalt, klar, still.", "polar", "polarlicht", "mond", ["wal"], "schnee", "eis"),
  D("markt", "Laternenfest", 1200, 8, "Tausend Wünsche, alle unterwegs.", "nacht", "gluehen", "mond", ["laternen", "koi"], "smaragd", "erde"),
  D("mars", "Rostplanet", 1700, 10, "Zwei Lichtjahre bis zum nächsten Feed.", "rost", "glut", "ring", ["ufos", "inseln"], "mohnrot", "sand"),
  D("vulkan", "Drachenschlund", 2000, 12, "Hier wird Disziplin geschmiedet.", "vulkan", "glut", "finsternis", ["drache"], "asche", "lava"),
  D("vapor", "Vaporwave", 2200, 14, "1989, aber mit Selbstkontrolle.", "vapor", "schnuppen", "disko", ["mantas", "kristalle"], "heide", "kristall"),
  D("kosmos", "Zwischen den Sternen", 2800, 16, "Kein Empfang. Endlich.", "kosmos", "scherben", "auge", ["inseln", "kristalle", "wal"], "leucht", "kristall"),
  D("nichts", "Das Nichts", 3600, 20, "Alles weg, was dich ablenkt.", "nichts", "aufwaerts", "loch", ["papier"], "schachbrett", "marmor"),
  D("eine", "Der Garten des Einen", 5000, 1, "Nur für The One and Only One.", "eine", "konfetti", "ring", ["drache", "wal", "laternen"], "gold", "goldader", 6),
];

/* ---------- Inselgröße ---------- */
export const SIZES = [
  { r: 4.6, cost: 0 },
  { r: 5.6, cost: 500 },
  { r: 6.6, cost: 1200 },
  { r: 7.8, cost: 2600 },
  { r: 9.0, cost: 5000 },
  { r: 10.4, cost: 9000 },
  { r: 11.8, cost: 16000 },
];

/* ---------- Platz auf der Insel ---------- */
/** Umriss der Insel: weiches Quadrat, damit man das Raster gut nutzen kann. */
export const inside = (r, x, z, margin = 0) => Math.pow(Math.abs(x), 2.6) + Math.pow(Math.abs(z), 2.6) <= Math.pow(r - margin, 2.6);
/** Der Jahresbaum steht immer hinten auf der Insel. */
export const treeSpot = (size) => ({ x: 0, z: -Math.round(SIZES[size].r - 2) });

/** Belegte Zellen eines Objekts. Die Zelle (x,z) ist die Ecke mit den kleinsten Koordinaten. */
export function cells(item, def = itemDef(item.type)) {
  const [w, h] = item.r % 2 ? [def.size[1], def.size[0]] : def.size;
  const out = [];
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) out.push([item.x + i, item.z + j]);
  return out;
}
export const center = (item, def = itemDef(item.type)) => { const [w, h] = item.r % 2 ? [def.size[1], def.size[0]] : def.size; return { x: item.x + (w - 1) / 2, z: item.z + (h - 1) / 2 }; };

export function occupancy(garden, skip = null) {
  const map = new Map();
  for (const it of garden.items) {
    const def = itemDef(it.type);
    if (!def || def.walk || it.id === skip) continue;
    for (const [x, z] of cells(it, def)) map.set(`${x},${z}`, it);
  }
  const t = treeSpot(garden.size);
  for (const [x, z] of [[t.x, t.z]]) map.set(`${x},${z}`, { id: "jahresbaum", type: "jahresbaum" });
  return map;
}
export function fits(garden, item, occ = occupancy(garden, item.id)) {
  const r = SIZES[garden.size].r;
  return cells(item).every(([x, z]) => inside(r, x, z, 0.75) && !occ.has(`${x},${z}`));
}
/** Erster freier Platz, von der Mitte nach außen. */
export function findSpot(garden, type) {
  const r = Math.ceil(SIZES[garden.size].r), occ = occupancy(garden), list = [];
  for (let x = -r; x <= r; x++) for (let z = -r; z <= r; z++) list.push([x * x + (z - 1) * (z - 1), x, z]);
  for (const [, x, z] of list.sort((a, b) => a[0] - b[0])) for (const rot of [0, 1]) if (fits(garden, { type, x, z, r: rot }, occ)) return { x, z, r: rot };
  return null;
}

/* ---------- Preise und Ernte ---------- */
const r5 = (n) => Math.max(1, n < 20 ? Math.round(n) : Math.round(n / 5) * 5);
export const discount = (s) => 1 - 0.04 * perkRank(s, "daumen");
export const priceOf = (s, cost) => (cost ? r5(cost * discount(s)) : 0);
export const upgradeBase = (def, lvl) => def.cost * 0.7 * Math.pow(1.65, lvl - 1);
export const upgradeCost = (s, item) => { const def = itemDef(item.type); return item.lvl >= def.max ? null : priceOf(s, upgradeBase(def, item.lvl)); };
export const investedIn = (item) => { const def = itemDef(item.type); let sum = def?.cost || 0; for (let l = 1; l < item.lvl; l++) sum += upgradeBase(def, l); return sum; };
export const sellValue = (item) => Math.floor(investedIn(item) * 0.6);
export const gardenValue = (s) => Math.round(s.garden.items.reduce((sum, i) => sum + investedIn(i), 0) + SIZES.slice(1, s.garden.size + 1).reduce((a, b) => a + b.cost, 0));
/** Ernte pro Tag, an dem das Tagesziel erreicht ist: 1,2 % vom Wert aller Objekte. */
export const harvestOf = (s) => Math.max(1, Math.round(s.garden.items.reduce((sum, i) => sum + investedIn(i), 0) * 0.012 * (1 + 0.1 * perkRank(s, "ernte"))));

/** Was die Betriebe über Disziplin und Garten wissen müssen. */
export const farmCtx = (s, ev) => ({ prog: Math.min(1.5, Math.max(0, ev.day.total / ev.day.goal)), streak: ev.streak, weeds: ev.weeds, beauty: gardenValue(s), weather: s.garden.env.weather, attrs: Object.fromEntries(Object.entries(ev.attrs).map(([k, a]) => [k, a.n])) });
export { BETRIEBE };

export const ENV_LISTS = { sky: SKIES, weather: WEATHERS, orb: ORBS, floats: FLOATS, grass: GRASSES, rock: ROCKS };
export const envDef = (kind, id) => ENV_LISTS[kind].find((x) => x.id === id) || ENV_LISTS[kind][0];
export const owns = (s, kind, id) => (s.garden.own[kind] || []).includes(id);
export const lockOf = (def, ev) => (def.tier && ev.topTier < def.tier ? { tier: def.tier } : (def.need || 1) > ev.level.n ? { lvl: def.need } : null);

/** Kaufen: zieht den Preis ab und gibt true zurück, wenn genug Punkte da sind. */
export function pay(s, ev, cost) {
  if (cost > 0 && ev.wallet < cost) return false;
  s.spent += cost;
  return true;
}
export function buyEnv(s, ev, kind, id) {
  const def = envDef(kind, id);
  if (owns(s, kind, id)) return true;
  if (!pay(s, ev, priceOf(s, def.cost))) return false;
  s.garden.own[kind].push(id);
  return true;
}
export function buyDim(s, ev, id) {
  const d = DIMS.find((x) => x.id === id);
  if (owns(s, "dim", id)) return true;
  if (lockOf(d, ev) || !pay(s, ev, priceOf(s, d.cost))) return false;
  s.garden.own.dim.push(id);
  for (const k of ["sky", "weather", "orb", "grass", "rock"]) if (!owns(s, k, d.env[k])) s.garden.own[k].push(d.env[k]);
  for (const f of d.env.floats) if (!owns(s, "floats", f)) s.garden.own.floats.push(f);
  return true;
}
/** Preis einer Dimension, wenn man alle Teile einzeln kaufen würde (zeigt die Ersparnis). */
export const dimParts = (d) => ["sky", "weather", "orb", "grass", "rock"].reduce((n, k) => n + envDef(k, d.env[k]).cost, 0) + d.env.floats.reduce((n, f) => n + envDef("floats", f).cost, 0);
