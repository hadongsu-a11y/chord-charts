/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
const APP_VERSION = '4.12'; // [v4.12 by Pickle] 곡별 메모(Note) 버튼·팝업 추가 (기기 localStorage wtc.notes에 곡별 저장, 메모가 있는 곡은 Note 버튼에 작은 점)
const VERSION = '4.12-2ee0e74ba5'; // [v4.12 by Pickle] index.html sha256 앞 10자
const CACHE = 'chord-charts-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './pitch-worklet.js', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './nota/holy-holy-holy.json', './nota/i-love-you-lord.json', './nota/jesus-loves-me.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('chord-charts-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
  if (e.data === 'GET_VERSION' && e.ports && e.ports[0]) e.ports[0].postMessage({ version: APP_VERSION });
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (req.mode === 'navigate') {
      const page = await cache.match('./index.html');
      if (page) return page;
      return fetch(req);
    }
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try { return await fetch(req); }
    catch (err) { return new Response('', { status: 504, statusText: 'Offline' }); }
  })());
});
