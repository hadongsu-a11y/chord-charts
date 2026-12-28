/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
const APP_VERSION = '5.11'; // [v5.11 by Pickle] Practice 재생 줄 오른쪽(+5s 옆)에 '다음 곡' 버튼(#pracNext ⏭) 추가 — 5버튼 대칭 [⏮][−5s] ▶ [+5s][⏭] · Practice List 다음 곡(마지막이면 첫 곡 wrap), 0~1곡·Open File 단독 disabled · [v5.10 by Pickle] Practice 재생 줄을 좌우 대칭 3열 격자로 바꿔 ▶(#pracPlay)을 카드 정중앙(50%)에 고정(왼쪽 [⏮][−5s] · 가운데 ▶ · 오른쪽 [+5s]) · [v5.09 by Pickle] Practice 재생 줄에 '처음으로' 버튼(#pracStart ⏮, 0:00으로 — A-B 루프 중이면 루프를 잠시 풀어 A로 바로 튕기지 않음) + 'Changed key' 줄(#pracKeyOut)을 원키 박스(#pracKeyVal) 바로 아래 가운데로 이동 · [v5.08 by Pickle] Practice KEY 박스는 키를 바꿔도 항상 오디오 원키 그대로 + 바꾼 경우에만 박스 아래 'Changed key' 별도 줄(#pracKeyOut)에 바뀐 키·세미톤 표시 + Practice List 행·미니 연습 바 'G → A (+2)' · [v5.07 by Pickle] Chord Chart 키 시트의 −/+ 세미톤 스텝퍼를 12키 직접 선택 그리드(6×2, #sheetHost .k12)로 교체 · [v5.06 by Pickle] Practice KEY 박스에 오디오 자체의 키 감지(0 KB 추가 다운로드, 코드차트 키 미참조, Krumhansl-Schmuckler+Temperley 프로파일) + +/− 방향별 이명동음(샵 # / 플랫 b) 변조 키 표시 + 가운데 탭 원키 선택 시트(수동 보정 곡별 저장·Re-detect·Reset to 0 st·Return to Original Key) + Practice List 행·미니 연습 바 현재 키 표시 · [v5.05 by Pickle] Song Library 시트 Reset·Done 버튼 + Max 10 곡 문구 토스트만 · [v5.04 by Pickle] Practice 컬러 코딩 원복 + 10곡 리스트 + A/B 루프 마커 · [v5.02 by Pickle] 재생 횟수 통합 · A-B 루프 카드 합침 · [v5.01 by Pickle] 'R2 Library' → 'Song Library' · [v5.00 by Pickle] Practice 탭 추가
const VERSION = '5.11-a8f80ffacd'; // [v5.11 by Pickle] index.html sha256 앞 10자 (a8f80ffacd1536874a4467bae4f95b94feb8a2ee841920b809d6fca9c130f5f3) · [v5.10 by Pickle] 이전 값 5.10-65652b1776 · [v5.09 by Pickle] 이전 값 5.09-cc61032b34 · [v5.08 by Pickle] 이전 값 5.08-05fa516f57 · [v5.07 by Pickle] 이전 값 5.07-1be2ed28e6 · [v5.06 by Pickle] 이전 값 5.06-5bbb27e50e · [v5.05 by Pickle] 이전 값 5.05-51f51ffe4b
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
