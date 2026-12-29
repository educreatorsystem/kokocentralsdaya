// Tukar nombor versi setiap kali fail dalam repo dikemas kini
const VERSI = 'koko-central-v2';
const ASAS = ['./', 'index.html', 'takwim-salinan.js', 'manifest.webmanifest', 'lencana.png', 'icon-192.png'];
// Fail telefon disimpan awal. Fail saiz komputer hanya disimpan apabila digunakan pada komputer
const TELEFON = ['mula-telefon.jpg', 'bina-telefon-1.webp', 'bina-telefon-2.webp', 'sekolah-3d-telefon.jpg', 'sekolah-atas-telefon.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASAS.map(f => new Request(f, {cache: 'reload'}))).then(() => c.addAll(TELEFON))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('koko-central-') && n !== VERSI).map(n => caches.delete(n)))).then(() => self.clients.claim())));

// Safari meminta video sebahagian demi sebahagian, jadi jawab dengan 206
async function sebahagian(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m || res.status !== 200) return res;
  const b = await res.arrayBuffer(), n = b.byteLength;
  const a = m[1] ? +m[1] : Math.max(0, n - +m[2]), z = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  return new Response(b.slice(a, z + 1), {status: 206, headers: {'Content-Type': res.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${a}-${z}/${n}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes'}});
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (r.mode === 'navigate') {
      e.respondWith(fetch(r).catch(() => caches.match('index.html')));
      return;
    }
    e.respondWith(caches.match(r, {ignoreSearch: true, ignoreVary: true}).then(c => {
      if (c) return sebahagian(r, c);
      return fetch(r).then(x => {
        if (x.status === 200) { const y = x.clone(); e.waitUntil(caches.open(VERSI).then(k => k.put(r, y))); }
        return x;
      });
    }));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(VERSI).then(async c => (await c.match(r)) || fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; })));
  }
  // Google Sheet sentiasa dibaca terus dari internet, tidak disimpan di sini
});
