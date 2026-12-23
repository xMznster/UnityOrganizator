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

export async function load() { const r = await get("state"); if (r) last = r.t; return r?.s || null; }
/** Neuerer Stand aus einem anderen Fenster? */
export async function newer() { const r = await get("state"); if (r && r.t > last) { last = r.t; return r.s; } return null; }
let onError = () => {}; export const setErrorHandler = (f) => (onError = f);
async function write() {
  const { s, sum } = pending; pending = null; const t = Date.now(); last = t;
  try { const rec = { t, s: structuredClone(s) }, b = `backup:${day(0)}`; const e = { state: rec, summary: sum }; if (!write.day || write.day !== b) { const prev = await get("state"); if (prev) e[b] = prev; write.day = b; const old = (await keys()).filter((k) => String(k).startsWith("backup:")).sort().slice(0, -7); for (const k of old) e[k] = undefined; } await put(e); }
  catch (e) { onError(e); }
}
/** Speichert kurz nach der letzten Änderung; flush() sofort (beim Verlassen). */
export function save(s, sum) { pending = { s, sum }; clearTimeout(timer); timer = setTimeout(write, 250); }
export function flush() { if (pending) { clearTimeout(timer); return write(); } }
export async function backups() { return Promise.all((await keys()).filter((k) => String(k).startsWith("backup:")).sort().reverse().map(async (k) => ({ d: k.slice(7), ...(await get(k)) }))); }
