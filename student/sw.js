/* Aros Student : copie hors ligne (la page est toujours rechargée en priorité depuis le réseau) */
const CACHE = "aros-student-v1";
const FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "../gate.js", "../fonts/fonts.css", "d1.js", "d2.js", "d3.js", "d4.js", "d5.js", "fc1.js", "fc2.js", "fc3.js", "fc4.js", "fc5.js", "fc6.js", "fc7.js", "fig.js", "fig2.js", "fx1.js", "fx10.js", "fx11.js", "fx12.js", "fx13.js", "fx14.js", "fx15.js", "fx16.js", "fx2.js", "fx3.js", "fx4.js", "fx5.js", "fx6.js", "fx7.js", "fx8.js", "fx9.js", "qart.js", "qbio.js", "qen.js", "qeps.js", "qfr.js", "qg.js", "qg2.js", "qgo.js", "qhg.js", "qhlp.js", "qllca.js", "qma1.js", "qmat.js", "qnsi.js", "qpc.js", "qph.js", "qses.js", "qsi.js", "qsvt.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.indexOf("aros-student") === 0).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
