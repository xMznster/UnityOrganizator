// CARIQ – Service Worker. VERSION setzt der Pages-Workflow beim Veröffentlichen, damit iPhones Updates bekommen.
const VERSION = "cariq-1.0.0";
// Fotos und Sounds liegen getrennt und überstehen Updates. Ändert sich eine Datei bei gleichem Namen, hier hochzählen.
const MEDIA = "cariqmedia-1";
const ASSETS = [
  "./", "index.html", "styles.css", "manifest.webmanifest", "catalog/catalog.json",
  "fonts/archivo.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png",
  "js/app.js", "js/effects.js", "js/game.js", "js/icons.js", "js/sound.js", "js/text.js", "js/ui.js", "js/views.js",
  "js/core/catalog.js", "js/core/planner.js", "js/core/progress.js", "js/core/round.js", "js/core/store.js", "js/core/util.js",
];
self.addEventListener("install", (e) => e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: "reload" }))))));
// Nur eigene Speicher aufräumen: Andere Apps teilen sich diese Adresse.
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => (n.startsWith("cariq-") && n !== VERSION) || (n.startsWith("cariqmedia-") && n !== MEDIA)).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener("message", (e) => { if (e.data === "skip") self.skipWaiting(); });

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // „?laden“ kommt vom Knopf im Profil, der die Dateien selbst ablegt.
  if (e.request.method !== "GET" || url.origin !== location.origin || url.search === "?laden") return;
  if (/\/catalog\/(photos|sounds)\//.test(url.pathname)) {
    return e.respondWith(caches.open(MEDIA).then(async (c) => {
      const hit = await c.match(url.pathname); if (hit) return hit;
      const res = await fetch(url.pathname);
      // Voller Speicher ist kein Grund, das Foto nicht zu zeigen.
      if (res.ok) e.waitUntil(c.put(url.pathname, res.clone()).catch(() => {}));
      return res;
    }));
  }
  e.respondWith(caches.open(VERSION).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" && (await c.match("index.html"))) || fetch(e.request)));
});
