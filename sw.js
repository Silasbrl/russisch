// Service Worker: erst Netzwerk (damit Änderungen sofort ankommen),
// ohne Verbindung aus dem Cache. Die Kerndateien werden schon beim Installieren
// gespeichert, damit die App auch nach dem allerersten Besuch offline startet.
// Neue Lektionsdatei? Hier in KERN eintragen und CACHE hochzählen.
const CACHE = "russisch-v52";
const KERN = [
  "./",
  "index.html",
  "style.css",
  "app.js",
  "schreiben.js",
  "fonts/BadScript-Regular.ttf",
  "manifest.webmanifest",
  "lektionen/index.js",
  "lektionen/bloecke.js",
  "lektionen/lektion-01.js",
  "lektionen/lektion-02.js",
  "lektionen/lektion-03.js",
  "lektionen/lektion-04.js",
  "lektionen/lektion-d1.js",
  "lektionen/lektion-05.js",
  "lektionen/lektion-06.js",
  "lektionen/lektion-07.js",
  "lektionen/lektion-08.js",
  "lektionen/lektion-d2.js",
  "lektionen/lektion-09.js",
  "lektionen/lektion-10.js",
  "lektionen/lektion-11.js",
  "lektionen/lektion-12.js",
  "lektionen/lektion-d3.js",
  "lektionen/lektion-13.js",
  "lektionen/lektion-14.js",
  "lektionen/lektion-15.js",
  "lektionen/lektion-16.js",
  "lektionen/lektion-17.js",
  "lektionen/lektion-d4.js",
  "lektionen/lektion-18.js",
  "lektionen/lektion-19.js",
  "lektionen/lektion-20.js",
  "lektionen/lektion-21.js",
  "lektionen/lektion-d5.js",
  "lektionen/lektion-22.js",
  "lektionen/lektion-23.js",
  "lektionen/lektion-d6.js",
  "lektionen/lektion-d6b.js",
  "lektionen/lektion-24.js",
  "lektionen/lektion-25.js",
  "lektionen/lektion-26.js",
  "lektionen/lektion-27.js",
  "lektionen/lektion-28.js",
  "lektionen/lektion-28b.js",
  "lektionen/lektion-d7.js",
  "lektionen/lektion-29.js",
  "lektionen/lektion-30.js",
  "lektionen/lektion-31.js",
  "lektionen/lektion-31b.js",
  "lektionen/lektion-32.js",
  "lektionen/lektion-d8.js",
  "lektionen/lektion-d9.js",
  "lektionen/lektion-33.js",
  "lektionen/lektion-d10.js",
  "lektionen/lektion-34.js",
  "lektionen/lektion-35.js",
  "lektionen/lektion-36.js",
  "lektionen/lektion-37.js",
  "lektionen/lektion-38.js",
  "lektionen/lektion-39.js",
  "lektionen/lektion-40.js",
  "lektionen/lektion-41.js",
  "lektionen/lektion-42.js",
  "lektionen/lektion-43.js",
  "lektionen/lektion-44.js",
  "lektionen/lektion-45.js",
  "lektionen/lektion-46.js",
  "lektionen/lektion-47.js",
  "lektionen/lektion-48.js",
  "lektionen/lektion-49.js",
  "lektionen/lektion-50.js",
  "lektionen/lektion-51.js",
  "lektionen/lektion-52.js",
  "lektionen/lektion-53.js",
  "lektionen/lektion-54.js",
  "lektionen/lektion-55.js",
  "lektionen/lektion-56.js",
  "lektionen/lektion-57.js",
  "lektionen/lektion-58.js",
  "lektionen/lektion-59.js",
  "lektionen/lesetexte.js",
  "daten/anki_stand.json",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(KERN.map((u) => new Request(u, { cache: "no-cache" }))))
      .then(() => self.skipWaiting())
  );
});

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
        if (res.ok) {
          const kopie = res.clone();
          caches.open(CACHE).then((c) => c.put(req, kopie));
        }
        return res;
      })
      .catch(() =>
        caches.match(req, { ignoreSearch: true }).then((treffer) =>
          // Seitenaufruf ohne genauen Treffer (z. B. Startadresse mit Zusatz): Startseite liefern
          treffer || (req.mode === "navigate" ? caches.match("./") : undefined)))
  );
});
