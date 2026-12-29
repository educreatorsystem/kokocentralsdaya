// Tukar nombor versi setiap kali fail dalam repo dikemas kini
const VERSI = 'koko-central-v1';
const FAIL = ['./', 'index.html', 'takwim-salinan.js', 'manifest.webmanifest', 'sekolah-3d.jpg', 'sekolah-atas.jpg', 'mula.jpg', 'bina.mp4', 'lencana.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(FAIL.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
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
    e.respondWith(caches.match(r, {ignoreSearch: true, ignoreVary: true}).then(c => c ? sebahagian(r, c) : fetch(r)));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(VERSI).then(async c => (await c.match(r)) || fetch(r).then(x => { if (x.ok || x.type === 'opaque') c.put(r, x.clone()); return x; })));
  }
  // Google Sheet sentiasa dibaca terus dari internet, tidak disimpan di sini
});
