/* Aros Doc : copie hors ligne (la page est toujours rechargée en priorité depuis le réseau) */
const CACHE = "aros-doc-v6";
const FILES = ["./", "index.html", "cours.js", "schemas.js", "questions.js", "plus.js", "exam.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "../gate.js", "../fonts/fonts.css"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r, { cache: "no-cache" }).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match("index.html")))
  );
});
