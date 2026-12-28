/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
const APP_VERSION = '5.16'; // [v5.16 by Pickle] Practice 탭에서 Song Library 곡을 처음 R2에서 받을 때 Audio 탭 'Save offline'과 같은 OFFC('wtc-offline')·OFF.idx('wtc.offline')에 자동 오프라인 저장(prLoadRec, prDecode 전에 ab.slice(0) 복사본 저장, QuotaExceededError 등은 무시해 재생을 막지 않음) · 이전 값 5.15 (Claude v5.12~v5.15)
const VERSION = '5.16-71df6d26ff'; // [v5.16 by Pickle] index.html sha256 앞 10자 (71df6d26ff0b8a140d78543e6bcf178a859d677bc72956ff4874dea61588520e) · 이전 값 5.15-1547aeea10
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
