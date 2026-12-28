// Falter – Betriebe: der Tycoon-Teil. Reine Rechnung ohne DOM und 3D.
// Nektar entsteht mit der Zeit, auch bei geschlossener App. Wie schnell, hängt von der Disziplin ab (Antrieb).
// Er ist eine eigene Währung: Ränge, Serien und verdiente Punkte bleiben davon unberührt.

/* ---------- Betriebe ---------- */
const B = (id, name, cost, rate, size, attr, weather, tint, c, helper, text, ups) => ({ id, name, base: cost, rate, attr, weather, helper, text, ups, size, tint, c, farm: true, cat: "farm", cost: 0, need: 1, max: 5 });
export const BETRIEBE = [
  B("f_beet", "Kräuterbeet", 15, 0.1, [1, 1], "koerper", "regen", "laub", 0, "Igel Ignaz", "Minze, Thymian, Salbei. Der ehrliche Anfang.", ["Komposthaufen", "Tröpfchenschlauch", "Mondkalender", "Singende Gießkanne", "Kräuter, die sich selbst pflücken"]),
  B("f_stock", "Bienenstock", 160, 0.4, [1, 1], "herz", "blueten", "bau", 2, "Imkerin Isolde", "Vierzigtausend Angestellte, keine Krankmeldung.", ["Zweite Etage", "Tanzstunde", "Blütenkarte", "Honigautobahn", "Schwarmintelligenz"]),
  B("f_pilz", "Pilzzucht", 2000, 1.5, [1, 1], "wille", "nebel", "bluete", 0, "Maulwurf Mo", "Wächst im Dunkeln, während du schläfst.", ["Feuchte Tücher", "Alte Eiche", "Myzel-Netz", "Sporenorgel", "Der Pilz denkt mit"]),
  B("f_saft", "Saftpresse", 30000, 8, [2, 1], "koerper", "klar", "bau", 0, "Dachs Detlef", "Oben Obst, unten Nektar. Dazwischen Muskeln.", ["Größere Kurbel", "Zwei Kurbeln", "Dampfantrieb", "Saft-Pipeline", "Presst auch Ausreden"]),
  B("f_back", "Backstube", 500000, 40, [2, 2], "herz", "schnee", "bau", 5, "Bärin Berta", "Honigkuchen ab vier Uhr früh.", ["Holzofen", "Sauerteig Siegfried", "Nachtschicht", "Laufendes Blech", "Kuchen aus reiner Vorfreude"]),
  B("f_tee", "Teehaus", 9e6, 220, [2, 2], "geist", "laub", "bau", 3, "Kranich Kenji", "Hier wird in Ruhe viel verdient.", ["Gutes Wasser", "Erste Pflückung", "Stille Stunde", "Zehntausend Tassen", "Tee, der Fragen beantwortet"]),
  B("f_code", "Code-Schmiede", 1.6e8, 1200, [2, 1], "werk", "gewitter", "glow", 0, "Roboter Rolf", "Schreibt Programme, die Blumen gießen.", ["Zweiter Bildschirm", "Automatische Tests", "Alles in die Wolke", "Quanten-Rasenmäher", "Kompiliert beim ersten Mal"]),
  B("f_mine", "Kristallmine", 3e9, 7000, [2, 2], "wille", "glut", "glow", 3, "Zwergin Zora", "Tief unter der Insel summt es.", ["Neue Spitzhacke", "Schienen", "Tiefer", "Noch tiefer", "Die andere Seite"]),
  B("f_haus", "Falterhaus", 5.5e10, 40000, [2, 2], "herz", "regenbogen", "bluete", 2, "Professorin Pfau", "Lauf ihnen nicht nach. Bau ihnen ein Haus.", ["Nektarbar", "Tropennacht", "Seltene Puppen", "Flügelschlag-Kraftwerk", "Ein Orkan am anderen Ende der Welt"]),
  B("f_wolke", "Wolkenfabrik", 1e12, 240000, [2, 2], "geist", "wolken", "bau", 8, "Windhund Wotan", "Macht Regen auf Bestellung.", ["Größerer Schornstein", "Schäfchenwolken", "Regen in Flaschen", "Blitzableiter mit Abo", "Eigener Himmel"]),
  B("f_rakete", "Sternenhafen", 1.8e13, 1.5e6, [2, 2], "werk", "schnuppen", "bau", 0, "Kapitän Käuzchen", "Liefert Nektar an andere Inseln. Weit oben.", ["Zweite Stufe", "Rückflugticket", "Mondlager", "Warpkern", "Lieferung vor Bestellung"]),
  B("f_sonne", "Sonnenschmiede", 3.2e14, 9e6, [2, 2], "wille", "polarlicht", "glow", 2, "Phönix Philippa", "Hier werden kleine Sonnen gemacht. Handarbeit.", ["Hitzeschild", "Sonnenflecken-Politur", "Zwei Sonnen", "Dunkle Materie, hell gestrichen", "Es werde Garten"]),
];
export const betrieb = (id) => BETRIEBE.find((b) => b.id === id);

/* ---------- Forschung ---------- */
const NEED = [5, 25, 50, 100, 150], UPCOST = [100, 6000, 2e6, 2e10, 2e14];
const G = (id, name, cost, icon, text, need) => ({ id, name, cost, icon, text, need });
export const FORSCHUNG = [
  ...BETRIEBE.flatMap((b) => b.ups.map((n, i) => ({ id: `${b.id}:${i}`, b: b.id, name: n, cost: b.base * UPCOST[i], lvl: NEED[i], text: `${b.name} bringt doppelt so viel` }))),
  G("lager1", "Holzfässer", 600, "shopping-bag", "Lager fassen 4 statt 2 Stunden"),
  G("lager2", "Kühlkeller", 60000, "shopping-bag", "Lager fassen 8 Stunden", "lager1"),
  G("lager3", "Silos", 2e7, "shopping-bag", "Lager fassen 16 Stunden", "lager2"),
  G("lager4", "Bodenloses Fass", 2e10, "shopping-bag", "Lager fassen 30 Stunden", "lager3"),
  G("nacht1", "Nachtlicht", 25000, "moon", "Helfer arbeiten 14 statt 8 Stunden allein weiter"),
  G("nacht2", "Schichtplan", 8e6, "moon", "Helfer arbeiten 24 Stunden allein weiter", "nacht1"),
  G("nacht3", "Ewige Lampe", 4e10, "moon", "Helfer arbeiten 48 Stunden allein weiter", "nacht2"),
  G("ernst1", "Kein Snooze", 4000, "alarm", "Jeder Serientag gibt 5 statt 4 % Antrieb"),
  G("ernst2", "Keine Ausrede", 3e6, "alarm", "Jeder Serientag gibt 7 % Antrieb", "ernst1"),
  G("ernst3", "Kein Zurück", 6e10, "alarm", "Jeder Serientag gibt 10 % Antrieb", "ernst2"),
  G("ziel1", "Klares Ziel", 9000, "target", "Tagesfortschritt treibt 50 % stärker an"),
  G("ziel2", "Tunnelblick", 5e7, "target", "Tagesfortschritt treibt doppelt so stark an", "ziel1"),
  G("lohn1", "Lohn der Arbeit", 1500, "hand-coins", "Jede gute Sache bringt sofort doppelt so viel Nektar"),
  G("lohn2", "Akkord", 9e6, "hand-coins", "Jede gute Sache bringt sofort viermal so viel", "lohn1"),
  G("wetter1", "Wetterfrosch", 15000, "cloud-sun", "Lieblingswetter gibt 60 statt 30 %"),
  G("wetter2", "Wettervertrag", 7e8, "cloud-sun", "Lieblingswetter verdoppelt", "wetter1"),
  G("schoen1", "Gartenführung", 40000, "flower-tulip", "Schönheit deines Gartens zählt doppelt"),
  G("schoen2", "Weltausstellung", 3e9, "flower-tulip", "Schönheit deines Gartens zählt vierfach", "schoen1"),
  G("biene1", "Blumige Einladung", 7000, "sparkle", "Goldbienen kommen doppelt so oft"),
  G("biene2", "Roter Teppich", 1e8, "sparkle", "Goldbienen bringen doppelt so viel", "biene1"),
  G("attr1", "Starke Seiten", 1e5, "barbell", "Deine Eigenschaften wirken doppelt auf die Betriebe"),
  G("attr2", "Rundum stark", 9e9, "barbell", "Deine Eigenschaften wirken vierfach", "attr1"),
  G("alles1", "Fahrradkurier", 5e5, "path", "Alle Betriebe +25 %"),
  G("alles2", "Seilbahn", 5e8, "path", "Alle Betriebe +50 %", "alles1"),
  G("alles3", "Rohrpost", 5e11, "path", "Alle Betriebe doppelt", "alles2"),
  G("alles4", "Teleporter", 5e14, "path", "Alle Betriebe dreifach", "alles3"),
];
const forsch = new Map(FORSCHUNG.map((f) => [f.id, f]));

/* ---------- Schwarm: Neuanfang mit Dauerbonus ---------- */
export const KRONEN = [
  { id: "helfer", name: "Treue Helfer", max: 4, cost: 2, icon: "users-three", text: (r) => `Die ersten ${r * 3} Betriebe haben nach dem Schwärmen sofort ihren Helfer` },
  { id: "start", name: "Vorratskammer", max: 6, cost: 1, icon: "gift", text: (r) => `Jeder Schwarm beginnt mit ${fmt(100 * Math.pow(12, r))} Nektar` },
  { id: "einkauf", name: "Einkäufer", max: 1, cost: 5, icon: "shopping-cart", text: () => "Kauft von allein Stufen, wenn sie höchstens ein Viertel deines Nektars kosten" },
  { id: "labor", name: "Laborgeist", max: 1, cost: 8, icon: "magic-wand", text: () => "Erforscht von allein, was höchstens die Hälfte deines Nektars kostet" },
  { id: "biene", name: "Bienenflüsterer", max: 1, cost: 4, icon: "sparkle", text: () => "Goldbienen landen von allein bei dir" },
  { id: "antrieb", name: "Innerer Motor", max: 10, cost: 1, icon: "flame", text: (r) => `Antrieb aus Disziplin ${r * 10} % stärker` },
  { id: "bau", name: "Baumeister", max: 10, cost: 1, icon: "hammer", text: (r) => `Stufen kosten ${r * 3} % weniger` },
  { id: "jubel", name: "Jubiläum", max: 5, cost: 3, icon: "confetti", text: (r) => `Meilensteine bringen ×${fmt(2 + r * 0.1)} statt ×2` },
  { id: "markt", name: "Stammkunden", max: 2, cost: 3, icon: "coins", text: (r) => `${r === 1 ? "Ein Auftrag" : `${r} Aufträge`} mehr am Tag auf dem Markt` },
];
export const SWARM_AT = 1e8;
export const queensFor = (all) => Math.floor(Math.pow(Math.max(0, all) / SWARM_AT, 0.2));
export const krone = (f, id) => f.kr[id] || 0;
export const kroneCost = (f, k) => k.cost * (krone(f, k.id) + 1);
export const freeQueens = (f) => f.q - f.qs;

/* ---------- Titel und Abzeichen ---------- */
export const TITEL = [[0, "Kräuterkind"], [1e3, "Beetbesitz"], [2e4, "Hofladen"], [5e5, "Kleinbetrieb"], [1e7, "Gärtnerei"], [2.5e8, "Handelshaus"], [5e9, "Nektarkontor"], [1e11, "Gartenkonzern"], [2e12, "Inselimperium"], [5e13, "Himmelsmonopol"], [1e15, "Sternenkartell"], [1e17, "Galaktische Gärtnerei"], [1e19, "Nektar-Orden"], [1e21, "Süßer als die Sonne"], [1e24, "Das Ende der Nachfrage"]];
export const titel = (f) => { let i = 0; while (TITEL[i + 1] && f.ever >= TITEL[i + 1][0]) i++; return { i, name: TITEL[i][1], next: TITEL[i + 1] || null }; };
const sumLvl = (f) => BETRIEBE.reduce((n, b) => n + lvl(f, b.id), 0), helpers = (f) => Object.keys(f.hf).length;
const A = (id, name, text, of) => ({ id, name, text, of });
export const ABZEICHEN = [
  A("e1", "Erster Eimer", "1.000 Nektar insgesamt", (f) => [f.ever, 1e3]), A("e2", "Volle Wanne", "1 Million insgesamt", (f) => [f.ever, 1e6]), A("e3", "Eigener See", "1 Milliarde insgesamt", (f) => [f.ever, 1e9]), A("e4", "Ozean", "1 Billion insgesamt", (f) => [f.ever, 1e12]), A("e5", "Regenzeit", "1 Billiarde insgesamt", (f) => [f.ever, 1e15]),
  A("b1", "Dreigestirn", "3 verschiedene Betriebe", (f) => [Object.keys(f.lvl).length, 3]), A("b2", "Halbe Sache", "6 verschiedene Betriebe", (f) => [Object.keys(f.lvl).length, 6]), A("b3", "Volles Dutzend", "Alle 12 Betriebe", (f) => [Object.keys(f.lvl).length, 12]),
  A("l1", "Aufbauarbeit", "50 Stufen zusammen", (f) => [sumLvl(f), 50]), A("l2", "Hochbau", "250 Stufen zusammen", (f) => [sumLvl(f), 250]), A("l3", "Wolkenkratzer", "750 Stufen zusammen", (f) => [sumLvl(f), 750]), A("l4", "Hundert voll", "Ein Betrieb auf Stufe 100", (f) => [Math.max(0, ...Object.values(f.lvl)), 100]), A("l5", "Zweihundert Sachen", "Ein Betrieb auf Stufe 200", (f) => [Math.max(0, ...Object.values(f.lvl)), 200]),
  A("h1", "Nicht mehr allein", "Ersten Helfer einstellen", (f) => [helpers(f), 1]), A("h2", "Betriebsausflug", "6 Helfer", (f) => [helpers(f), 6]), A("h3", "Läuft von allein", "12 Helfer", (f) => [helpers(f), 12]),
  A("f1", "Neugierig", "5 Forschungen", (f) => [f.up.length, 5]), A("f2", "Doktorwürde", "25 Forschungen", (f) => [f.up.length, 25]), A("f3", "Alles verstanden", "60 Forschungen", (f) => [f.up.length, 60]),
  A("g1", "Goldrausch", "10 Goldbienen", (f) => [f.st.bee, 10]), A("g2", "Goldhändchen", "100 Goldbienen", (f) => [f.st.bee, 100]),
  A("m1", "Handschlag", "Ersten Auftrag liefern", (f) => [f.st.deal, 1]), A("m2", "Marktmacht", "50 Aufträge liefern", (f) => [f.st.deal, 50]),
  A("k1", "Verdient", "7 Zielkisten öffnen", (f) => [f.st.chest, 7]), A("k2", "Eisern", "60 Zielkisten öffnen", (f) => [f.st.chest, 60]),
  A("s1", "Ausgeflogen", "Zum ersten Mal schwärmen", (f) => [f.runs, 1]), A("s2", "Zugvogel", "5 Schwärme", (f) => [f.runs, 5]), A("s3", "Hofstaat", "100 Königinnen", (f) => [f.q, 100]),
  A("d1", "Rückenwind", "Antrieb ×3 erreichen", (f) => [f.st.drive, 3]), A("d2", "Sturm im Rücken", "Antrieb ×5 erreichen", (f) => [f.st.drive, 5]),
];

/* ---------- Zustand ---------- */
export const newFarm = () => ({ n: 0, all: 0, ever: 0, t: 0, lvl: {}, buf: {}, hf: {}, up: [], kr: {}, q: 0, qs: 0, runs: 0, ab: [], pts: 0, gift: false, auto: true, qty: 1, boost: { x: 1, until: 0 }, chest: "", mkt: { d: "", r: 0, done: [] }, got: { d: "", m: {} }, pos: {}, st: { bee: 0, deal: 0, chest: 0, reap: 0, drive: 1 }, ctx: null });
const num = (v, max = 1e300, d = 0) => (typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(0, v)) : d), int = (v, max, d = 0) => Math.floor(num(v, max, d)), obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {}), txt = (v) => (typeof v === "string" ? v.slice(0, 40) : "");
export function normalizeFarm(raw) {
  const b = newFarm(), r = obj(raw), map = (o, f, ok = betrieb) => Object.fromEntries(Object.entries(obj(o)).filter(([k]) => ok(k)).map(([k, v]) => [k, f(v)]).filter(([, v]) => v));
  const p = (v) => (v && Number.isFinite(v.x) && Number.isFinite(v.z) ? { x: Math.round(v.x), z: Math.round(v.z), r: int(v.r, 3), c: typeof v.c === "string" && /^#[0-9a-f]{6}$/i.test(v.c) ? v.c : int(v.c, 30) } : null);
  const x = obj(r.ctx), at = obj(x.attrs);
  return {
    n: num(r.n), all: num(r.all), ever: num(r.ever), t: num(r.t, 4e12), lvl: map(r.lvl, (v) => int(v, 5000)), buf: map(r.buf, (v) => num(v)), hf: map(r.hf, (v) => int(v, HELFER_MAX)), up: [...new Set(Array.isArray(r.up) ? r.up : [])].filter((i) => forsch.has(i)),
    kr: map(r.kr, (v) => int(v, 10), (k) => KRONEN.some((q) => q.id === k)), q: int(r.q, 1e9), qs: int(r.qs, 1e9), runs: int(r.runs, 1e6), ab: (Array.isArray(r.ab) ? r.ab : []).filter((i) => ABZEICHEN.some((a) => a.id === i)), pts: num(r.pts, 1e9), gift: !!r.gift, auto: r.auto !== false, qty: ["10", "max"].includes(String(r.qty)) ? r.qty : 1,
    boost: { x: num(obj(r.boost).x, 100, 1) || 1, until: num(obj(r.boost).until, 4e12) }, chest: txt(r.chest), mkt: { d: txt(obj(r.mkt).d), r: num(obj(r.mkt).r), done: (Array.isArray(obj(r.mkt).done) ? r.mkt.done : []).map((i) => int(i, 9)) }, got: { d: txt(obj(r.got).d), m: Object.fromEntries(Object.entries(obj(obj(r.got).m)).map(([k, v]) => [k, int(v, 10)])) },
    pos: map(r.pos, p), st: Object.fromEntries(Object.entries(b.st).map(([k, d]) => [k, num(obj(r.st)[k], 1e9, d)])),
    ctx: r.ctx ? { prog: num(x.prog, 1.5), streak: int(x.streak, 1e5), weeds: int(x.weeds, 1000), beauty: num(x.beauty), weather: txt(x.weather), attrs: Object.fromEntries(Object.entries(at).map(([k, v]) => [k, int(v, 1e4, 1)])) } : null,
  };
}

/* ---------- Rechnen ---------- */
const NIL = { prog: 0, streak: 0, weeds: 0, beauty: 0, weather: "", attrs: {} };
export const MEILEN = [25, 50, 100, 150, 200, 300, 400, 500, 750, 1000];
export const HELFER_MAX = 10;
export const lvl = (f, id) => f.lvl[id] || 0;
export const has = (f, id) => f.up.includes(id);
const tier = (f, name, vals) => { let v = vals[0]; for (let i = 1; i < vals.length; i++) if (has(f, name + i)) v = vals[i]; return v; };
export const look = (n) => 1 + [10, 25, 50, 100].filter((x) => n >= x).length;
export const nextMile = (n) => MEILEN.find((x) => x > n) || null;
export const lastMile = (n) => MEILEN.filter((x) => x <= n).at(-1) || 0;

/** Antrieb: So wird aus Disziplin Tempo. */
export function drive(f, c = f.ctx || NIL) {
  const k = 1 + 0.1 * krone(f, "antrieb"), prog = c.prog * tier(f, "ziel", [1, 1.5, 2]) * k, streak = Math.min(30, c.streak) * tier(f, "ernst", [0.04, 0.05, 0.07, 0.1]) * k, weeds = Math.min(0.5, c.weeds * 0.03);
  return { prog, streak, weeds, x: (1 + prog + streak) * (1 - weeds) };
}
/** Alles, was für jeden Betrieb gilt. */
export function globalMult(f, c = f.ctx || NIL) {
  const d = drive(f, c), beauty = (Math.sqrt(c.beauty) / 100) * tier(f, "schoen", [1, 2, 4]), queens = f.q * 0.04, badges = f.ab.length * 0.03, lab = [1.25, 1.5, 2, 3].reduce((m, v, i) => (has(f, `alles${i + 1}`) ? m * v : m), 1);
  return { drive: d, beauty, queens, badges, lab, x: d.x * (1 + beauty) * (1 + queens) * (1 + badges) * lab };
}
export function parts(f, b, c = f.ctx || NIL) {
  const n = lvl(f, b.id), mile = Math.pow(2 + 0.1 * krone(f, "jubel"), MEILEN.filter((x) => n >= x).length), ups = Math.pow(2, b.ups.filter((_, i) => has(f, `${b.id}:${i}`)).length);
  const attr = 1 + Math.max(0, (c.attrs[b.attr] || 1) - 1) * 0.03 * tier(f, "attr", [1, 2, 4]), weather = c.weather === b.weather ? 1 + tier(f, "wetter", [0.3, 0.6, 1]) : 1, helper = 1 + 0.25 * Math.max(0, (f.hf[b.id] || 0) - 1);
  return { mile, ups, attr, weather, helper, x: mile * ups * attr * weather * helper };
}
/** Nektar pro Sekunde, ohne Goldbienen-Schub. */
export const rateOf = (f, b, g = globalMult(f)) => lvl(f, b.id) * b.rate * parts(f, b).x * g.x;
export const totalRate = (f) => { const g = globalMult(f); return BETRIEBE.reduce((n, b) => n + rateOf(f, b, g), 0); };
export const capHours = (f) => tier(f, "lager", [2, 4, 8, 16, 30]);
export const nightHours = (f) => tier(f, "nacht", [8, 14, 24, 48]);

/** Stand zum Zeitpunkt now, ohne etwas zu verändern. */
export function live(f, now = Date.now()) {
  const g = globalMult(f), dt = f.t ? Math.max(0, now - f.t) / 1000 : 0, bo = f.boost.until > f.t ? Math.max(0, Math.min(now, f.boost.until) - f.t) / 1000 : 0, boosted = f.boost.until > now ? f.boost.x : 1, limit = nightHours(f) * 3600;
  let made = 0, wait = 0, rate = 0; const buf = {}, fill = {};
  for (const b of BETRIEBE) {
    const r = lvl(f, b.id) ? rateOf(f, b, g) : 0; if (!r) continue; const old = f.buf[b.id] || 0, extra = bo * (f.boost.x - 1);
    rate += r * boosted;
    if (f.hf[b.id]) { made += r * (Math.min(dt, limit) + extra) + old; fill[b.id] = 0; }
    else { const cap = r * capHours(f) * 3600; buf[b.id] = Math.max(old, Math.min(cap, old + r * (dt + extra))); fill[b.id] = Math.min(1, buf[b.id] / cap); wait += buf[b.id]; }
  }
  return { n: f.n + made, made, buf, fill, wait, rate, boosted };
}
export function earn(f, x) { f.n += x; f.all += x; f.ever += x; }
/** Zeit bis now gutschreiben. Muss vor jeder Änderung laufen, die das Tempo beeinflusst. */
export function settle(f, now = Date.now()) { const l = live(f, now); earn(f, l.made); f.buf = l.buf; f.t = now; return l.made; }
export function reap(f, id) { let v = 0; for (const k of id ? [id] : Object.keys(f.buf)) { v += f.buf[k] || 0; delete f.buf[k]; } earn(f, v); if (v) f.st.reap++; return v; }

/* ---------- Kaufen ---------- */
const GROW = 1.2;
const unit = (f, b) => b.base * (1 - 0.03 * krone(f, "bau"));
export const buyCost = (f, b, k = 1) => Math.ceil((unit(f, b) * Math.pow(GROW, lvl(f, b.id)) * (Math.pow(GROW, k) - 1)) / (GROW - 1));
export const maxBuy = (f, b) => Math.max(0, Math.floor(Math.log(1 + (f.n * (GROW - 1)) / (unit(f, b) * Math.pow(GROW, lvl(f, b.id)))) / Math.log(GROW) + 1e-9));
export const amount = (f, b) => (f.qty === "max" ? Math.max(1, maxBuy(f, b)) : +f.qty);
const take = (f, cost) => { if (!(f.n >= cost)) return false; f.n = Math.max(0, f.n - cost); return true; };
export function buy(f, id, k = 1) { const b = betrieb(id); if (!take(f, buyCost(f, b, k))) return false; f.lvl[id] = lvl(f, id) + k; return true; }
/** Sichtbar sind alle gekauften Betriebe und der nächste. */
export const visible = (f, i) => i === 0 || lvl(f, BETRIEBE[i].id) > 0 || lvl(f, BETRIEBE[i - 1].id) > 0;
export const helperCost = (f, b) => { const n = f.hf[b.id] || 0; return n >= HELFER_MAX ? null : Math.ceil(b.base * 60 * Math.pow(12, n)); };
export function hire(f, id) { const b = betrieb(id), c = helperCost(f, b); if (c == null || !lvl(f, id) || !take(f, c)) return false; f.hf[id] = (f.hf[id] || 0) + 1; if (f.buf[id]) reap(f, id); return true; }
export const openResearch = (f) => FORSCHUNG.filter((r) => !has(f, r.id) && (r.b ? lvl(f, r.b) >= r.lvl : (!r.need || has(f, r.need)) && f.all >= r.cost * 0.1)).sort((a, b) => a.cost - b.cost);
export function research(f, id) { const r = forsch.get(id); if (!r || has(f, id) || !openResearch(f).includes(r) || !take(f, r.cost)) return false; f.up.push(id); return true; }
/** Einkäufer und Laborgeist. Gibt zurück, wie viel gekauft wurde. */
export function automate(f) {
  let n = 0; if (!f.auto) return 0;
  if (krone(f, "labor")) for (const r of openResearch(f)) if (r.cost <= f.n / 2 && research(f, r.id)) n++;
  if (krone(f, "einkauf")) for (let i = 0; i < 200; i++) {
    const g = globalMult(f), best = BETRIEBE.filter((b, j) => visible(f, j) && buyCost(f, b) <= f.n / 4).map((b) => [buyCost(f, b) / (b.rate * parts(f, b).x * g.x), b.id]).sort((a, b) => a[0] - b[0])[0]; if (!best) break; buy(f, best[1]); n++;
  }
  return n;
}

/* ---------- Belohnungen ---------- */
/** Sofort-Nektar für eine gute Sache: 30 Sekunden Ertrag je Punkt. Je Tag und Häkchen nur einmal. */
export function reward(f, day, id, count, p) {
  if (f.got.d !== day) f.got = { d: day, m: {} }; const old = f.got.m[id] || 0; if (count <= old) return 0; f.got.m[id] = count;
  const v = Math.round((count - old) * p * Math.max(2, totalRate(f) * 30) * tier(f, "lohn", [1, 2, 4])); earn(f, v); return v;
}
export const giftOf = (lifetime) => Math.max(120, Math.round(lifetime));
export const chestOf = (f, streak) => Math.round(Math.max(200, totalRate(f) * 7200) * (1 + Math.min(30, streak) / 10));
export const DEALS = [[0.25, 10], [1, 15], [4, 25], [8, 30], [16, 35]];
export function market(f, day) { if (f.mkt.d !== day) f.mkt = { d: day, r: Math.max(0.5, totalRate(f)), done: [] }; }
export const deals = (f) => DEALS.slice(0, 3 + krone(f, "markt")).map(([h, p], i) => ({ i, cost: Math.round(f.mkt.r * h * 3600), p, goal: i >= 2, done: f.mkt.done.includes(i) }));
export function deliver(f, i, met) { const d = deals(f)[i]; if (!d || d.done || (d.goal && !met) || !take(f, d.cost)) return 0; f.mkt.done.push(i); f.pts += d.p; f.st.deal++; return d.p; }
/** Goldbiene: Ertrag, Schub oder volle Lager. */
export function bee(f, roll, now = Date.now()) {
  f.st.bee++; const k = has(f, "biene2") ? 2 : 1;
  if (roll < 0.4) { f.boost = { x: 5, until: now + 60000 * k }; return { kind: "boost", s: 60 * k }; }
  const v = Math.round(Math.max(40, totalRate(f) * 900) * k); earn(f, v); return { kind: "nektar", v };
}
export function badges(f) { f.st.drive = Math.max(f.st.drive, drive(f).x); const neu = ABZEICHEN.filter((a) => { if (f.ab.includes(a.id)) return false; const [v, z] = a.of(f); return v >= z; }); f.ab.push(...neu.map((a) => a.id)); return neu; }

/** Schwärmen: Nektar, Stufen, Helfer und Forschung beginnen neu. Königinnen, Abzeichen und alles außerhalb der Betriebe bleiben. */
export function swarm(f, now = Date.now()) {
  settle(f, now); const q = queensFor(f.all); if (!q) return 0;
  Object.assign(f, { n: krone(f, "start") ? 100 * Math.pow(12, krone(f, "start")) : 60, all: 0, lvl: {}, buf: {}, hf: {}, up: [], q: f.q + q, runs: f.runs + 1, boost: { x: 1, until: 0 } });
  for (const b of BETRIEBE.slice(0, krone(f, "helfer") * 3)) f.hf[b.id] = 1; return q;
}
export function crown(f, id) { const k = KRONEN.find((x) => x.id === id), c = kroneCost(f, k); if (krone(f, id) >= k.max || freeQueens(f) < c) return false; f.qs += c; f.kr[id] = krone(f, id) + 1; return true; }

/* ---------- Zahlen ---------- */
const NAMES = ["", "", " Mio.", " Mrd.", " Bio.", " Brd.", " Trio.", " Trd.", " Quad.", " Qrd.", " Quint."];
export function fmt(n) {
  if (!(n > 0)) return "0"; if (n < 100) return n.toLocaleString("de-DE", { maximumFractionDigits: n < 10 ? 1 : 0 }); if (n < 1e6) return Math.floor(n).toLocaleString("de-DE");
  const e = Math.floor(Math.log10(n) / 3 + 1e-9); if (e >= NAMES.length) return n.toExponential(2).replace(".", ",").replace("e+", " · 10^"); const v = n / Math.pow(1000, e); return (Math.floor(v * 100) / 100).toLocaleString("de-DE", { maximumFractionDigits: v < 100 ? 2 : 0 }) + NAMES[e];
}
export const span = (s) => (s < 60 ? `${Math.ceil(s)} s` : s < 3600 ? `${Math.ceil(s / 60)} min` : s < 172800 ? `${(s / 3600).toLocaleString("de-DE", { maximumFractionDigits: 1 })} h` : `${Math.round(s / 86400)} Tage`);
