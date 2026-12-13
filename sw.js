// Offline support. Network first (so updates show up straight away), falling back to the
// cached copy when offline or the network is slow. Bump CACHE when releasing.
// Only this app's own caches are cleared: other apps on the same site keep theirs.
const CACHE = 'aier-v1.0.1';
const UNITS = ["u01", "u02", "u03", "u04", "u05", "u06", "u07", "u08", "u09", "u10"];
const SHELL = ['./', './index.html', './store.js', './py-worker.js', './data/plan.json', './manifest.webmanifest',
  './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/icon.svg', './icons/favicon-32.png',
  ...UNITS.map(u => `./lessons/${u}.json`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('aier-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

function fromNetwork(url, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  return fetch(url, {cache: 'no-cache', signal: ctrl.signal}).finally(() => clearTimeout(timer));
}

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // the Google font: cache it the first time so the app looks the same offline
  const font = /^https:\/\/fonts\.(googleapis|gstatic)\.com$/.test(url.origin);
  if (url.origin !== location.origin && !font) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (font) { const hit = await cache.match(e.request); if (hit) return hit; }
    try {
      const res = await fromNetwork(url.href, 3000);
      if (res.ok || res.type === 'opaque') cache.put(e.request, res.clone());
      return res;
    } catch {
      const cached = await cache.match(e.request, {ignoreSearch: true});
      if (cached) return cached;
      if (e.request.mode === 'navigate') return (await cache.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
