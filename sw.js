// Keeps the app's own files on the device so it opens at once, even on a weak signal.
// County answers (owners, parcels, outlines) are never stored here: they pass straight through.
const SHELL = 'parcels-shell-v1';
const APP = ['./', 'index.html', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];
const FIXED = ['https://unpkg.com/leaflet@1.9.4/', 'https://fonts.gstatic.com/'];   // never change at these addresses
const FRESHEN = ['https://fonts.googleapis.com/'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(APP)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== SHELL).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

async function fetchAndKeep(req) {
  const res = await fetch(req);
  if (res.ok) (await caches.open(SHELL)).put(req, res.clone());
  return res;
}
self.addEventListener('fetch', e => {
  const req = e.request, url = req.url;
  if (req.method !== 'GET') return;
  const own = url.startsWith(self.location.origin + '/');
  if (FIXED.some(p => url.startsWith(p))) {
    e.respondWith(caches.match(req).then(hit => hit || fetchAndKeep(req)));
  } else if (own || FRESHEN.some(p => url.startsWith(p))) {
    // Show the kept copy now and fetch a new one for next time, so a new version shows on the following open.
    e.respondWith(caches.match(req, { ignoreSearch: own }).then(hit => {
      const fresh = fetchAndKeep(req).catch(() => hit);
      if (hit) { e.waitUntil(fresh); return hit; }
      return fresh;
    }));
  }
});
