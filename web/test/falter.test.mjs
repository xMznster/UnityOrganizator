import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import crypto from "node:crypto";
import * as M from "../falter/js/model.js";
import * as S from "../falter/js/score.js";
import * as C from "../falter/js/catalog.js";
import * as F from "../falter/js/farm.js";
import { PATHS } from "../falter/js/icons.js";
import "../falter/js/messages.js";
import { encrypt, vapid, due, config } from "../../tools/falter-push/send.mjs";

const root = new URL("../falter/", import.meta.url), at = (d, h) => M.parse(d).getTime() + (h - 12) * 36e5;
const START = "2026-03-02"; // ein Montag
/** Hakt an einem Tag Gewohnheiten ab. */
const tap = (s, d, ids, h = 12) => ids.forEach((id) => M.tapHabit(s, d, id, at(d, h)));
const GOOD = ["trainieren", "programmieren", "lesen", "diaet", "bett"];
const ids = (s, k) => s.habits.filter((h) => h.k === k).map((h) => h.id);

test("Vorgaben: Alle gewünschten Dinge sind dabei, IDs eindeutig, Symbole vorhanden", () => {
  const s = M.createState(START), names = s.habits.map((h) => h.name).join("|");
  for (const w of ["Gelesen", "Trainiert", "Programmiert", "Rausgegangen", "Freunden", "Frauenkontakt", "Weitergebildet", "Bett gemacht", "Push-ups", "Sozialisiert", "Diät", "Gut geschlafen", "Schlecht gegessen", "TikTok", "Gegoont", "Serie"]) assert.match(names, new RegExp(w), w);
  const all = M.allPresets(); assert.equal(new Set(all.map((h) => h.id)).size, all.length); for (const h of all) assert.ok(PATHS[h.icon], `Symbol ${h.icon}`);
});

test("Punkte: Tippen zählt, nochmal tippen nimmt zurück, Ausrutscher ziehen ab", () => {
  const s = M.createState(START), p = ids(s, "pos")[0], n = ids(s, "neg")[0], val = (id) => s.habits.find((h) => h.id === id).p;
  tap(s, START, [p]); let ev = S.evaluate(s, START); const plus = ev.day.total; assert.ok(plus >= val(p));
  tap(s, START, [n]); ev = S.evaluate(s, START); assert.equal(ev.day.total, plus - val(n));
  tap(s, START, [p]); ev = S.evaluate(s, START); assert.equal(M.countOf(s, START, p), 0); assert.ok(ev.day.total < 0);
});

test("Punkte bleiben, wie sie waren, wenn man eine Gewohnheit später ändert", () => {
  const s = M.createState(START), p = ids(s, "pos")[0]; tap(s, START, [p]); const a = S.evaluate(s, START).day.total;
  s.habits.find((h) => h.id === p).p = 50; assert.equal(S.evaluate(s, START).day.total, a);
});

test("Ausgegebene Punkte sind weg, zählen für den Rang aber weiter", () => {
  const s = M.createState(START); tap(s, START, ids(s, "pos").slice(0, 8)); const a = S.evaluate(s, START); s.spent += 100; const b = S.evaluate(s, START);
  assert.equal(b.wallet, a.wallet - 100); assert.equal(b.months["2026-03"].points, a.months["2026-03"].points); assert.equal(b.level.n, a.level.n);
});

test("Serie: wächst mit erreichtem Ziel, reißt bei einer Lücke", () => {
  const s = M.createState(START), all = ids(s, "pos").slice(0, 8); for (let i = 0; i < 5; i++) tap(s, M.addDays(START, i), all);
  assert.equal(S.evaluate(s, M.addDays(START, 4)).streak, 5); assert.equal(S.evaluate(s, M.addDays(START, 5)).streak, 5, "heute darf noch offen sein"); assert.equal(S.evaluate(s, M.addDays(START, 6)).streak, 0); assert.equal(S.evaluate(s, M.addDays(START, 6)).best, 5);
});

test("Woche, Monat und Jahr rechnen unterschiedlich", () => {
  const s = M.createState(START), all = ids(s, "pos").slice(0, 8); for (let i = 0; i < 7; i++) tap(s, M.addDays(START, i), all);
  const ev = S.evaluate(s, M.addDays(START, 6)), w = ev.weeks[START]; assert.equal(w.force, 21); assert.equal(w.rank.name, "Naturgewalt");
  const m = ev.months["2026-03"], pts = Object.values(ev.days ?? {}).length; assert.ok(m.points > 0, String(pts)); assert.equal(m.good, 7);
  const y = ev.years["2026"]; assert.ok(y.score > 0 && y.score < m.points);
  // Doppelte Punkte ändern den Monat, nicht die Woche
  for (let i = 0; i < 7; i++) s.days[M.addDays(START, i)].log.forEach((e) => (e.p *= 2)); const e2 = S.evaluate(s, M.addDays(START, 6)); assert.equal(e2.weeks[START].force, 21); assert.ok(e2.months["2026-03"].points > m.points * 1.5);
});

test("Rangstufen: 19 Sprossen aufsteigend, oben „The One and Only One“ mit Bedingungen", () => {
  assert.equal(S.STEPS.length, 19); S.STEPS.forEach((x, i) => i && assert.ok(x.at > S.STEPS[i - 1].at)); assert.equal(S.STEPS.at(-1).name, "The One and Only One");
  assert.equal(S.monthRank(99999, 30, 0).tier, "one"); assert.notEqual(S.monthRank(99999, 10, 0).tier, "one"); assert.notEqual(S.monthRank(99999, 30, 9).tier, "one");
});

test("Abschlüsse kommen genau einmal", () => {
  const s = M.createState(START), all = ids(s, "pos").slice(0, 8); for (let i = 0; i < 31; i++) tap(s, M.addDays(START, i), all);
  const now = "2026-04-02", ev = S.evaluate(s, now), l = S.dueClosings(s, ev); assert.ok(l.some((c) => c.kind === "month") && l.some((c) => c.kind === "week")); assert.equal(new Set(l.map((c) => c.claim)).size, l.length);
  for (const c of l) s.claims[c.claim] = c.value; const e2 = S.evaluate(s, now); assert.equal(S.dueClosings(s, e2).length, 0); assert.equal(e2.wallet, ev.wallet + l.reduce((a, c) => a + c.value, 0));
});

test("Jahreswechsel: Das Jahr kommt nach seinem Dezember, nichts fehlt", () => {
  const s = M.createState("2026-11-20"), all = ids(s, "pos").slice(0, 8); for (let i = 0; i < 42; i++) tap(s, M.addDays("2026-11-20", i), all);
  const l = S.dueClosings(s, S.evaluate(s, "2027-01-01")).map((c) => c.claim); assert.equal(l.at(-1), "y:2026"); assert.ok(l.indexOf("m:2026-11") < l.indexOf("m:2026-12") && l.includes("w:2026-12-21"));
});

test("Bonus: Die Aufschlüsselung ergibt immer genau den Sprung", () => {
  let some = 0; for (let k = 0; k < 30; k++) { const s = M.createState(START), d = M.addDays(START, k); for (let i = 0; i < k; i++) tap(s, M.addDays(START, i), ids(s, "pos").slice(0, 8));
    for (const id of [...GOOD, ...ids(s, "pos").filter((x) => !GOOD.includes(x))]) { const h = s.habits.find((x) => x.id === id); if (!h) continue; const a = S.evaluate(s, d).day; tap(s, d, [id]); const b = S.evaluate(s, d).day, g = S.gainParts(a, b, h.p); assert.equal(h.p + g.parts.reduce((n, x) => n + x[1], 0), b.total - a.total); some += g.parts.length; } }
  assert.ok(some > 50);
});

test("Katalog: IDs eindeutig, Dimensionen verweisen auf Vorhandenes und sind im Paket günstiger", () => {
  for (const l of [C.ITEMS, C.DIMS, ...Object.values(C.ENV_LISTS)]) assert.equal(new Set(l.map((x) => x.id)).size, l.length);
  const cats = new Set(C.CATS.map((c) => c.id)); for (const i of C.ITEMS) { assert.ok(cats.has(i.cat), i.id); assert.ok(i.cost > 0 && i.max >= 1, i.id); }
  for (const d of C.DIMS) { for (const k of ["sky", "weather", "orb", "grass", "rock"]) assert.ok(C.ENV_LISTS[k].some((x) => x.id === d.env[k]), `${d.id} ${k} ${d.env[k]}`); for (const f of d.env.floats) assert.ok(C.FLOATS.some((x) => x.id === f), `${d.id} ${f}`); if (d.cost && C.dimParts(d)) assert.ok(d.cost <= C.dimParts(d), `${d.id}: ${d.cost} > ${C.dimParts(d)}`); }
});

test("Garten: Startplätze passen, nichts überlappt, freier Platz wird gefunden", () => {
  const g = M.createState(START).garden; for (const it of g.items) assert.ok(C.fits(g, it), it.type);
  for (let i = 0; i < 12; i++) { const p = C.findSpot(g, "kugel"); assert.ok(p); const it = { id: "t" + i, type: "kugel", lvl: 1, r: 0, ...p }; assert.ok(C.fits(g, it)); g.items.push(it); }
  assert.equal(C.fits(g, { id: "x", type: "kugel", lvl: 1, r: 0, x: 99, z: 99 }), false);
});

test("Sicherung: Laden und Speichern ergibt denselben Stand, Unsinn wird abgewehrt", () => {
  const s = M.createState(START); tap(s, START, ids(s, "pos").slice(0, 4)); Object.assign(M.ensureDay(s, START), { note: "Test <b>", eur: 12.5, mood: 4 }); s.spent = -40;
  const r = M.normalize(JSON.parse(JSON.stringify(s)), START); assert.deepEqual(r, s); assert.equal(S.evaluate(r, START).wallet, S.evaluate(s, START).wallet);
  for (const bad of [null, 5, [], {}, { days: 3 }]) assert.throws(() => M.normalize(bad), undefined, JSON.stringify(bad));
  const m = JSON.parse(JSON.stringify(s)); m.garden.items.push({ id: "z", type: "gibtsnicht" }, null); m.days["kaputt"] = 1; m.days[START].log.push({ h: 3 }); m.habits.push(null); m.goals = "x"; assert.ok(S.evaluate(M.normalize(m, START), START));
});

test("Nachrichten: immer Titel und Text, keine Gewohnheiten, passende Serie", () => {
  for (const x of [null, { d: "2026-03-02", total: 40, goal: 70, met: false, streak: 5, name: "Kim", dayStart: 3 }, { d: "2026-03-01", total: 90, goal: 70, met: true, streak: 5, dayStart: 3, boss: "Morgenschnecke" }, { d: "2026-02-20", streak: 9 }])
    for (let h = 0; h < 24; h++) for (let t = 0; t < 6; t++) { const m = globalThis.falterMessage(x, new Date(2026, 2, 2 + t, h, 5)); assert.ok(m.title && m.body); assert.doesNotMatch((m.title + m.body).replace("null Punkte", ""), /undefined|NaN|null/); }
});

test("Service Worker: Dateiliste ist vollständig und stimmt mit den Dateien überein", () => {
  const src = fs.readFileSync(new URL("sw.js", root), "utf8"), list = [...src.slice(src.indexOf("ASSETS = ["), src.indexOf("];")).matchAll(/"([^"]+)"/g)].map((m) => m[1]).filter((x) => x !== "./");
  for (const f of list) assert.ok(fs.existsSync(new URL(f, root)), f);
  for (const d of ["js", "js/views", "js/world", "fonts", "vendor", "icons", "icons/logos"]) for (const f of fs.readdirSync(new URL(d + "/", root))) if (/\.(js|woff2|svg|png)$/.test(f)) assert.ok(list.includes(`${d}/${f}`), `${d}/${f} fehlt in sw.js`);
  assert.match(src, /const VERSION = "fal-[^"]+";/);
});

test("Push: Verschlüsselung entspricht dem Beispiel aus RFC 8291", () => {
  const u = (s) => Buffer.from(s, "base64url"), out = encrypt("When I grow up, I want to be a watermelon", "BCVxsr7N_eNgVRqvHtD0zTZsEc6-VV-JvLexhqUzORcxaOzi6-AYWXvTBHm4bjyPjs7Vd8pZGH6SRpkNtoIAiw4", "BTBZMqHH6r4Tts7J_aSIgg", { salt: u("DGv6ra1nlYgDCS1FRnbzlw"), priv: u("yfWPiYE-n46HLnH0KqZOF1fJJU3MYrct3AELtAQ-oRw") });
  assert.equal(out.toString("base64url"), "DGv6ra1nlYgDCS1FRnbzlwAAEABBBP4z9KsN6nGRTbVYI_c7VJSPQTBtkgcy27mlmlMoZIIgDll6e3vCYLocInmYWAmS6TlzAC8wEqKK6PBru3jl7A_yl95bQpu6cVPTpK4Mqgkf1CXztLVBSt2Ks3oZwbuwXPXLWyouBWLVWGNWQexSgSxsj_Qulcy4a-fN");
});

test("Push: Anmeldung ist gültig signiert, Zeiten treffen auch bei Zeitumstellung", async () => {
  const p = await crypto.webcrypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]), pub = Buffer.from(await crypto.webcrypto.subtle.exportKey("raw", p.publicKey)), priv = (await crypto.webcrypto.subtle.exportKey("jwk", p.privateKey)).d;
  const h = vapid("https://web.push.apple.com/abc", { pub: pub.toString("base64url"), priv }, "https://example.org/"), [, t, k] = h.match(/^vapid t=(.+), k=(.+)$/), [a, b, c] = t.split("."); assert.equal(k, pub.toString("base64url"));
  assert.ok(await crypto.webcrypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, p.publicKey, Buffer.from(c, "base64url"), Buffer.from(`${a}.${b}`))); assert.equal(JSON.parse(Buffer.from(b, "base64url")).aud, "https://web.push.apple.com");
  const T = ["08:00", "21:00"], z = "Europe/Berlin"; assert.deepEqual(due(T, z, Date.parse("2026-07-01T05:49:00Z"), Date.parse("2026-07-01T06:09:00Z")), ["08:00"]); assert.deepEqual(due(T, z, Date.parse("2026-12-01T06:49:00Z"), Date.parse("2026-12-01T07:09:00Z")), ["08:00"]); assert.deepEqual(due(T, z, Date.parse("2026-12-01T07:09:00Z"), Date.parse("2026-12-01T07:29:00Z")), []);
  assert.deepEqual(due(T, z, Date.parse("2026-12-01T07:00:00Z"), Date.parse("2026-12-01T07:01:00Z")), ["08:00"]); assert.deepEqual(due(T, z, Date.parse("2026-12-01T06:40:00Z"), Date.parse("2026-12-01T07:00:00Z")), [], "genau zum Start zählt erst im nächsten Lauf");
  assert.throws(() => config("{"), /unvollständig/); assert.throws(() => config("{}"), /passt nicht/);
});

test("Betriebe: Zeit, Lager, Helfer und Schub rechnen richtig", () => {
  const f = F.newFarm(), t = 1e12; f.t = t; f.lvl.f_beet = 10; const r = F.totalRate(f); assert.ok(Math.abs(r - 1) < 1e-9);
  let l = F.live(f, t + 60000); assert.ok(Math.abs(l.buf.f_beet - 60) < 1e-6); assert.equal(l.n, 0); assert.equal(f.t, t);
  l = F.live(f, t + 1e9); assert.ok(Math.abs(l.wait - 7200) < 1e-6); assert.equal(l.fill.f_beet, 1);
  F.settle(f, t + 1000); F.settle(f, t + 60000); assert.ok(Math.abs(F.reap(f) - 60) < 1e-6); assert.equal(F.settle(f, t), 0); // Uhr zurückgestellt
  f.hf.f_beet = 1; f.t = t; f.boost = { x: 5, until: t + 10000 }; assert.ok(Math.abs(F.live(f, t + 20000).made - 60) < 1e-6);
  f.boost.until = 0; assert.ok(Math.abs(F.live(f, t + 1e10).made - 8 * 3600) < 1e-3);
});

test("Betriebe: Kaufen zieht genau den Preis ab, nie ins Minus, Belohnung nur einmal", () => {
  const f = F.newFarm(); assert.equal(F.buy(f, "f_beet"), false); F.earn(f, 5000); const b = F.BETRIEBE[0], m = F.maxBuy(f, b), c = F.buyCost(f, b, m);
  assert.ok(c <= f.n && F.buyCost(f, b, m + 1) > f.n); assert.ok(F.buy(f, "f_beet", m)); assert.equal(f.n, 5000 - c); assert.equal(F.lvl(f, "f_beet"), m);
  assert.ok(F.reward(f, START, "lesen", 1, 10) > 0); assert.equal(F.reward(f, START, "lesen", 1, 10), 0); assert.ok(F.reward(f, START, "lesen", 2, 10) > 0);
  F.earn(f, 1e12); F.market(f, START); assert.equal(F.deliver(f, 2, false), 0); assert.equal(F.deliver(f, 0, false), 10); assert.equal(F.deliver(f, 0, true), 0);
});

test("Betriebe: Disziplin treibt an, Unkraut bremst, Schwärmen lässt den Rest in Ruhe", () => {
  const s = M.createState(START); tap(s, START, GOOD); const ev = S.evaluate(s, START), f = s.farm, lazy = F.drive(f).x; f.ctx = C.farmCtx(s, ev); assert.ok(F.drive(f).x > lazy + 0.5); assert.ok(F.drive(f, { ...f.ctx, weeds: 5 }).x < F.drive(f).x);
  const w = ev.wallet; f.pts = 25; assert.equal(S.evaluate(s, START).wallet, w + 25); assert.equal(S.evaluate(s, START).months["2026-03"].points, ev.months["2026-03"].points);
  F.earn(f, 1e12); f.lvl.f_beet = 30; const days = JSON.stringify(s.days), q = F.swarm(f, 1e12); assert.ok(q > 0); assert.equal(f.q, q); assert.deepEqual(f.lvl, {}); assert.equal(JSON.stringify(s.days), days); assert.equal(F.swarm(f, 1e12), 0);
});

test("Betriebe: Alte Spielstände bleiben erhalten, kaputte Werte werden abgefangen", () => {
  const s = M.createState(START); tap(s, START, GOOD); s.spent = 77; const old = JSON.parse(JSON.stringify(s)); delete old.farm; const r = M.normalize(old, START);
  assert.deepEqual({ ...r, farm: 0 }, { ...s, farm: 0 }); assert.deepEqual(r.farm, F.newFarm()); assert.equal(S.evaluate(r, START).wallet, S.evaluate(s, START).wallet);
  const f = F.normalizeFarm({ n: "viel", all: -3, lvl: { f_beet: 1e99, quatsch: 4, f_stock: "x" }, up: ["a", "lager1", "lager1"], kr: 7, boost: null, got: [], mkt: { done: "x" }, ctx: { attrs: 3 }, pos: { f_beet: { x: "a" } } }); assert.ok(Number.isFinite(F.totalRate(f)) && F.live(f).n === 0); assert.deepEqual(f.up, ["lager1"]);
  for (const b of F.BETRIEBE) f.lvl[b.id] = 60; f.pos.f_beet = { x: 1, z: 2, r: 1, c: "#ff0000" }; f.ctx = C.farmCtx(r, S.evaluate(r, START)); assert.deepEqual(F.normalizeFarm(JSON.parse(JSON.stringify(f))), f);
});

test("Betriebe: Verweise, Symbole und Zahlen", () => {
  for (const x of [...F.FORSCHUNG, ...F.KRONEN]) assert.ok(!x.icon || PATHS[x.icon], x.icon); for (const b of F.BETRIEBE) { assert.ok(C.WEATHERS.some((w) => w.id === b.weather) && M.ATTRS[b.attr] && C.TINTS[b.tint][b.c]); assert.equal(C.itemDef(b.id), b); }
  for (const l of [F.FORSCHUNG, F.KRONEN, F.ABZEICHEN, F.BETRIEBE]) assert.equal(new Set(l.map((x) => x.id)).size, l.length);
  assert.deepEqual([0, 5.25, 999, 12345, 1e6, 1.239e9, 1e12, 1e15].map(F.fmt), ["0", "5,3", "999", "12.345", "1 Mio.", "1,23 Mrd.", "1 Bio.", "1 Brd."]);
});
