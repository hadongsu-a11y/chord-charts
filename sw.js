/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
const APP_VERSION = '5.17'; // [v5.17 by Pickle] Practice 탭 Natural Tone 기본값 ON → OFF (HTML 초기 상태·PR.formant·곡별 설정 기본값·리스트/파일 초기화) · 이전 값 5.16 (오프라인 자동 저장)
const VERSION = '5.17-626be7727a'; // [v5.17 by Pickle] index.html sha256 앞 10자 (626be7727a6a2944a39cc3e1791f6775c73cfef50028b6818e031fb76428cb92) · 이전 값 5.16-71df6d26ff
const CACHE = 'chord-charts-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './nota/holy-holy-holy.json', './nota/how-great-thou-art.json', './nota/i-love-you-lord.json', './nota/jesus-loves-me.json', './nota/worthy-is-the-lamb.json'];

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
