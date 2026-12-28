/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
const APP_VERSION = '5.05'; // [v5.05 by Pickle] Song Library 시트 헤더에 Reset·Done 버튼 추가(Reset=시트 세션 스냅샷 복원, Done=시트 닫고 Practice로) + 10곡 꽉 찼을 때 화면에 계속 남던 'Max 10 songs. Remove one to add more.' 문구 제거(Add를 실제로 누를 때만 토스트) · [v5.04 by Pickle] v5.03 Practice 컬러 코딩 제거(v5.02 디자인 원복) + 최대 10곡 연습 리스트 + 시크바 A/B 루프 지점 마커 · [v5.02 by Pickle] Practice 재생 횟수 통합 · A-B 루프 카드 합침 · Chord Chart 버튼 제목 매칭 · [v5.01 by Pickle] 'R2 Library' → 'Song Library' · [v5.00 by Pickle] Practice 탭 추가 · Charts 오디오 제거 · Audio/Playlists 루프·키 변환 제거
const VERSION = '5.05-51f51ffe4b'; // [v5.05 by Pickle] index.html sha256 앞 10자 (51f51ffe4bb231ea4448fb70e9cac8aa52a6197a9fb4302dcfde299783c8cf7d) · [v5.04 by Pickle] 이전 값 5.04-89d5060399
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
