// Einfacher Service Worker: erst Netzwerk (damit Änderungen sofort ankommen),
// bei fehlender Verbindung aus dem Cache. So läuft die App auch offline,
// sobald alle Seiten einmal geladen wurden.
const CACHE = "russisch-v7";

self.addEventListener("install", () => self.skipWaiting());
// Alte Cache-Versionen aufräumen, dann sofort die offenen Seiten übernehmen
self.addEventListener("activate", (event) => event.waitUntil(
  caches.keys()
    .then((namen) => Promise.all(namen.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim())
));

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    // no-cache: beim Server nachfragen statt eine alte Datei aus dem HTTP-Cache zu nehmen
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        const kopie = res.clone();
        caches.open(CACHE).then((c) => c.put(req, kopie));
        return res;
      })
      .catch(() => caches.match(req))
  );
});
