// Falter – Service Worker: App komplett offline und Push-Nachrichten.
// VERSION wird beim Veröffentlichen vom Pages-Workflow gesetzt, damit iPhones Updates bekommen.
const VERSION = "fal-1.0.0";
const ASSETS = [
  "./", "index.html", "styles.css", "manifest.webmanifest",
  "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/splash.svg",
  "icons/logos/falter.png", "icons/logos/faust.png", "icons/logos/hantel.png", "icons/logos/gipfel.png", "icons/logos/flamme.png", "icons/logos/blitz.png", "icons/logos/schwert.png", "icons/logos/schild.png", "icons/logos/krone.png", "icons/logos/ziel.png", "icons/logos/schaedel.png", "icons/logos/haken.png",
  "fonts/bagel-fat-one.woff2", "fonts/big-shoulders-display.woff2", "fonts/caprasimo.woff2", "fonts/chonburi.woff2", "fonts/dela-gothic-one.woff2", "fonts/gasoek-one.woff2", "fonts/limelight.woff2", "fonts/martian-mono.woff2", "fonts/onest.woff2", "fonts/pixelify-sans.woff2",
  "vendor/three.core.min.js", "vendor/three.module.min.js",
  "js/app.js", "js/catalog.js", "js/ctx.js", "js/emblems.js", "js/falter.js", "js/farm.js", "js/icons.js", "js/logos.js", "js/messages.js", "js/model.js", "js/notify.js", "js/score.js", "js/sfx.js", "js/store.js", "js/themes.js", "js/ui.js",
  "js/views/ceremony.js", "js/views/farm.js", "js/views/garden.js", "js/views/intro.js", "js/views/journal.js", "js/views/me.js", "js/views/rank.js", "js/views/settings.js", "js/views/today.js",
  "js/world/creatures.js", "js/world/items.js", "js/world/kit.js", "js/world/sky.js", "js/world/works.js", "js/world/world.js",
];

self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" }))))));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("fal-") && n !== VERSION).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });

// Erst der Zwischenspeicher, dann das Netz: Jede Version ist in sich vollständig und passt zusammen.
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async (c) => {
    const hit = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === "navigate" && (await c.match("index.html")));
    return hit || fetch(e.request);
  }));
});

/* ---------- Push: Der Text entsteht hier auf dem Gerät, der Server kennt keine Einträge. ---------- */
importScripts("js/messages.js");
const summary = () => new Promise((ok) => {
  const r = indexedDB.open("falter", 1); r.onupgradeneeded = () => r.result.createObjectStore("kv"); r.onerror = () => ok(null);
  r.onsuccess = () => { try { const db = r.result, q = db.transaction("kv").objectStore("kv").get("summary"); q.onsuccess = () => { db.close(); ok(q.result || null); }; q.onerror = () => { db.close(); ok(null); }; } catch { ok(null); } };
});
self.addEventListener("push", (e) => e.waitUntil((async () => {
  const x = await summary(), m = self.falterMessage(x, new Date());
  await self.registration.showNotification(m.title, { body: m.body, icon: `icons/logos/${x?.logo || "falter"}.png`, badge: "icons/icon-192.png", tag: "falter", renotify: true, data: { url: "./" } });
  try { await self.navigator.setAppBadge?.(1); } catch {}
})()));
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((l) => { const w = l.find((c) => c.url.startsWith(self.registration.scope)); if (w) { w.postMessage({ go: "heute" }); return w.focus(); } return self.clients.openWindow("./"); }));
});
