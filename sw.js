/* KOKO CENTRAL: cache khusus untuk laluan repository ini. */
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'koko-central-sktd-' + SCOPE.pathname + '-';
const CACHE = PREFIX + 'v3';
const APP_SHELL = [
  './index.html','./manifest.webmanifest','./assets/lencana.webp',
  './assets/jata-negara.svg','./assets/sekolah.webp',
  './assets/icons/koko-sdaya-32.png','./assets/icons/koko-sdaya-180.png',
  './assets/icons/koko-sdaya-192.png','./assets/icons/koko-sdaya-512.png',
  './assets/icons/koko-sdaya-maskable-512.png'
].map(p => new URL(p, SCOPE).href);
const HOME = new URL('./index.html', SCOPE).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(APP_SHELL.map(url => new Request(url, {cache: 'reload'})))
  ).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if(req.method !== 'GET' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;

  // Navigation: network first, then the cached dashboard with built-in calendar.
  if(req.mode === 'navigate'){
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const response = await fetch(req);
        if(response.ok && (url.pathname === SCOPE.pathname || url.pathname === new URL(HOME).pathname)){
          await cache.put(HOME, response.clone());
        }
        return response;
      } catch {
        return (await cache.match(HOME)) || Response.error();
      }
    })());
    return;
  }
  // App assets only; never cache the Google Sheets / Apps Script live endpoints.
  if(APP_SHELL.includes(url.href)){
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      if(cached) return cached;
      const response = await fetch(req);
      if(response.ok) await cache.put(req, response.clone());
      return response;
    })());
  }
});
