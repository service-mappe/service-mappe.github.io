// Offline-Betrieb: die Seite selbst wird zwischengespeichert, damit sie auch ohne Netz am Ladegerät startet.
const NAME = "lp-v1", DATEIEN = ["./", "index.html", "manifest.webmanifest", "icon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // erst Netz (immer die neueste Seite), sonst die gespeicherte
  e.respondWith(fetch(e.request).then(r => { const k = r.clone(); caches.open(NAME).then(c => c.put(e.request, k)); return r; }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
