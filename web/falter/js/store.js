// Falter – Speicher. IndexedDB, damit auch der Service Worker (Benachrichtigungen) eine kurze Zusammenfassung lesen kann.
import { today as day } from "./model.js";
const DB = "falter", ST = "kv"; let db = null, mem = null, last = 0, timer = 0, pending = null;
const req = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function open() {
  if (db || mem) return;
  try { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST); db = await Promise.race([req(r), new Promise((_, no) => setTimeout(() => no(new Error("Zeit")), 4000))]); db.onversionchange = () => { db.close(); db = null; }; }
  catch { mem = new Map(); }
}
export async function get(k) { await open(); if (mem) return mem.get(k); return req(db.transaction(ST).objectStore(ST).get(k)); }
export async function put(entries) {
  await open(); if (mem) { for (const [k, v] of Object.entries(entries)) v === undefined ? mem.delete(k) : mem.set(k, v); return; }
  const t = db.transaction(ST, "readwrite"), o = t.objectStore(ST); for (const [k, v] of Object.entries(entries)) v === undefined ? o.delete(k) : o.put(v, k); await new Promise((ok, no) => { t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); });
}
export async function keys() { await open(); return mem ? [...mem.keys()] : req(db.transaction(ST).objectStore(ST).getAllKeys()); }
export const volatile = () => !!mem;

/** Notfach: Beim Verlassen wird sofort in localStorage geschrieben, weil IndexedDB dafür zu langsam sein kann. */
const FAST = "falter.last"; let busy = null, first = null;
const stash = (r) => { try { localStorage.setItem(FAST, JSON.stringify(r)); } catch {} };
const unstash = () => { try { return JSON.parse(localStorage.getItem(FAST)); } catch { return null; } };
export async function load() { let r = (first = (await get("state")) || null); const f = unstash(); if (f?.s && f.t > (r?.t || 0)) r = f; if (r) last = r.t; return r?.s || null; }
/** Neuerer Stand aus einem anderen Fenster? */
export async function newer() { const r = await get("state"); if (r && r.t > last) { last = r.t; return r.s; } return null; }
let onError = () => {}; export const setErrorHandler = (f) => (onError = f);
let chain = Promise.resolve();
/** Immer nacheinander, sonst kann ein älterer Stand einen neueren überholen. */
const write = () => { clearTimeout(timer); timer = 0; return (chain = chain.then(writeNow)); };
async function writeNow() {
  if (!pending) return; const { s, sum } = pending; pending = null; const t = Date.now(); last = t; busy = { t, s };
  try {
    const rec = { t, s: structuredClone(s) }, b = `backup:${day(0)}`, prev = writeNow.day !== b ? first : null; await put({ state: rec, summary: sum }); first = rec; if ((unstash()?.t || 0) <= t) try { localStorage.removeItem(FAST); } catch {} if (busy?.t === t) busy = null;
    if (writeNow.day !== b) { writeNow.day = b; const e = prev ? { [b]: prev } : {}, old = (await keys()).filter((k) => String(k).startsWith("backup:") && k !== b).sort().slice(0, -6); for (const k of old) e[k] = undefined; await put(e); }
  } catch (e) { onError(e); }
}
/** Speichert kurz nach der letzten Änderung; flush() sofort (beim Verlassen). */
export function save(s, sum) { pending = { s, sum }; timer ||= setTimeout(write, 250); }
export function flush() { if (pending) stash({ t: Date.now(), s: pending.s }); else if (busy) stash(busy); return pending ? write() : chain; }
export async function backups() { return Promise.all((await keys()).filter((k) => String(k).startsWith("backup:")).sort().reverse().map(async (k) => ({ d: k.slice(7), ...(await get(k)) }))); }
