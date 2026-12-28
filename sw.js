/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
const APP_VERSION = '5.01'; // [v5.01 by Pickle] Practice 탭 'R2 Library' 문구를 'Song Library'로 변경(버튼·시트 제목·불러온 곡 표시) · [v5.00 by Pickle] Practice 탭(5번째, High/Standard 엔진·키·속도·A-B 루프·Chord Chart 동시 재생) 추가 · Charts 오디오 제거 · Audio/Playlists 루프·키 변환 제거
const VERSION = '5.01-06ec35b433'; // [v5.01 by Pickle] index.html sha256 앞 10자
const CACHE = 'chord-charts-' + VERSION;
/* [v5.00 by Pickle] pitch-worklet.js를 ASSETS에서 제거(앱이 더 이상 WSOLA를 쓰지 않음). Practice의 rubberband.wasm·rubberband-processor.js는 이 탭에서 곡을 불러올 때만 지연 로드하므로 여기에 넣지 않는다 */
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
