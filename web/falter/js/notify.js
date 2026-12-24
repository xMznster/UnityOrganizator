// Falter – Erinnerungen: Kalenderdatei (geht sofort) und echte Push-Nachrichten (über GitHub Actions, ohne eigenen Server).
import "./messages.js";
import * as store from "./store.js";
const b64u = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

export const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
export const supported = () => "Notification" in window && "serviceWorker" in navigator && "PushManager" in window;
export const permission = () => (supported() ? Notification.permission : "unsupported");
export const message = (sum, now) => self.falterMessage(sum, now);
const reg = () => Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(() => no(new Error("Der Service Worker ist noch nicht bereit. Lade die App einmal neu.")), 6000))]);

export async function allow() { if (!supported()) return "unsupported"; return Notification.requestPermission(); }
export async function test(sum) { const m = message(sum), r = await reg(); await r.showNotification(m.title, { body: m.body, icon: `icons/logos/${sum.logo || "falter"}.png`, badge: "icons/icon-192.png", tag: "falter", data: { url: "./" } }); }

/** Meldet das Gerät für Push an und liefert den Text für das GitHub-Secret. Der private Schlüssel wird nur auf dem Gerät erzeugt. */
export async function pushConfig(times) {
  if ((await allow()) !== "granted") throw new Error("Benachrichtigungen sind nicht erlaubt.");
  let keys = await store.get("vapid");
  if (!keys) { const p = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]); keys = { pub: b64u(await crypto.subtle.exportKey("raw", p.publicKey)), priv: (await crypto.subtle.exportKey("jwk", p.privateKey)).d }; await store.put({ vapid: keys }); }
  const r = await reg(); let sub = await r.pushManager.getSubscription();
  if (sub && sub.options?.applicationServerKey && b64u(sub.options.applicationServerKey) !== keys.pub) { await sub.unsubscribe(); sub = null; }
  sub ||= await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: unb64u(keys.pub) }); const j = sub.toJSON();
  return JSON.stringify({ v: 1, sub: { endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth }, vapid: keys, times, tz: Intl.DateTimeFormat().resolvedOptions().timeZone });
}
export async function pushState() { try { return !!(supported() && (await (await reg()).pushManager.getSubscription())); } catch { return false; } }

const TEXTS = [["Falter: Morgenrunde", "Bett, Push-ups, los. Der erste Haken macht den Rest leicht."], ["Falter: Zwischenstand", "Handy weg. Eine Sache erledigen und abhaken."], ["Falter: Tag abschließen", "Ehrlich eintragen, Notiz schreiben, Ernte einholen."], ["Falter: Erinnerung", "Lauf nichts hinterher. Bau deinen Garten."]];
/** Tägliche Kalendertermine mit Alarm. */
export function ics(times, date = new Date()) {
  const p = (n) => String(n).padStart(2, "0"), day = `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}`, stamp = date.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
  const ev = times.map((t, i) => { const [h, m] = t.split(":").map(Number), [s, d] = TEXTS[h < 11 ? 0 : h < 18 ? 1 : h < 24 ? 2 : 3]; return ["BEGIN:VEVENT", `UID:falter-${i}-${t.replace(":", "")}@falter`, `DTSTAMP:${stamp}`, `DTSTART:${day}T${p(h)}${p(m)}00`, "DURATION:PT5M", "RRULE:FREQ=DAILY", `SUMMARY:${s}`, `DESCRIPTION:${d.replace(/,/g, "\\,")}`, "TRANSP:TRANSPARENT", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${d.replace(/,/g, "\\,")}`, "TRIGGER:PT0M", "END:VALARM", "END:VEVENT"]; });
  return new File([["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Falter//DE", "CALSCALE:GREGORIAN", ...ev.flat(), "END:VCALENDAR", ""].join("\r\n")], "falter-erinnerungen.ics", { type: "text/calendar" });
}
export function badge(n) { try { n ? navigator.setAppBadge?.(n) : navigator.clearAppBadge?.(); } catch {} }
