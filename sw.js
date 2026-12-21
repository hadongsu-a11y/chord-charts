/* Kutaisi Church Chord Charts: offline copy. Written by build.py; do not edit by hand. */
// [v3.83 by Pickle] Now Playing 하단 단색 띠 잘림 수정(그라데이션 하단=root 배경색 단색 마감, .np-bg fixed inset:0, #np 100vh→100dvh→100%→max(100%,100lvh), .np-in min(100%,100dvh)+max-height:100%, html.npon overscroll-behavior:none, theme-color 곡별 npBase — 아이폰·아이패드·안드로이드 공통)에 따른 앱/캐시 버전(3.83) 갱신 — (v3.83 by Pickle: seamless Now Playing bottom band)
// [v3.84 by Pickle] Now Playing 높이 일치 수정(.np-in의 dvh 기준 높이 제거 → height:100%; max-height:100%로 #np 100lvh를 꽉 채워 Playlists·Audio·Chord Chart 어디서 열든 내용 위치 일치)에 따른 앱/캐시 버전(3.84) 갱신 — (v3.84 by Pickle: Now Playing height match between Playlist and Audio tabs; hash = index.html sha256 앞 10자)
// [v3.85 by Pickle] 모든 메뉴 검색창 상단 고정 수정(Charts #q·Audio #recQ: .srching일 때 .searchwrap sticky + ::before 노치 배경 + ::after 100lvh 여백 / Setlists·Playlists Add songs #aq·#prQ: .searchwrap sticky + .sheet.srching 높이 고정 / visualViewport --vvh·--vvtop로 시트 .scrim을 키보드 위에 맞춤, html.kbd)에 따른 앱/캐시 버전(3.85) 갱신 — (v3.85 by Pickle: search box stays pinned on top in every menu; hash = index.html sha256 앞 10자)
// [v3.88 by Pickle] Now Playing 배경 비주얼라이저 개편(NPV 20종→10종: 사물·장면·중앙 고정형 15종 삭제, 전체 화면 은은한 추상·분위기형 5종 유지, 전체 화면 배경용 5종 신설 Aurora Veil·Silk Ribbons·Starlight Drift·Water Ripples·Amber Embers, 테마 인덱스 모듈로 방어)에 따른 앱/캐시 버전(3.88) 갱신 — (v3.88 by Pickle: Now Playing background visualizers rebuilt for full-screen ratio — 15 object/scene themes removed, 5 kept, 5 new; hash = index.html sha256 앞 10자)
// [v3.87 by Pickle] Now Playing 비주얼라이저 전체 배경 전환(정사각 .np-art·십자가 .xc 제거, 캔버스를 #np 전체 .np-viz(z-index:1, opacity:.75)로 이동, 상·하단 페이드 mask-image(--np-vt/--np-vb0/--np-vb1) + 가로 화면 오른쪽 컬럼 가로 페이드(--np-mh0/--np-mh1), .np-artwrap은 flex:1 자리 지킴이로 .np-side 하단/오른쪽 고정 유지, 빈 배경 탭으로 모양 변경)에 따른 앱/캐시 버전(3.87) 갱신 — (v3.87 by Pickle: Now Playing full-screen background visualizer with top/bottom fades, cross removed; hash = index.html sha256 앞 10자)
// [v3.86 by Pickle] Now Playing 상하단 여백 대칭·중앙 아트 비율 수정(#np --np-v=max(safe-t,safe-b)+8px를 위·아래 패딩에 동일 적용, .np-top min-height 44px, .np-main justify-content:center 제거→하단 .np-side 고정, .np-art를 .np-artwrap(flex:1, container-type:size)으로 감싸 .np-art width:min(100cqw,100cqh) 정사각 중앙 배치(고정 360px 상한 제거), .np-side flex:none, 가로 2단·아이패드 미디어쿼리를 같은 원칙으로 정리)에 따른 앱/캐시 버전(3.86) 갱신 — (v3.86 by Pickle: Now Playing top/bottom margins equal, centered square art scales to the screen; hash = index.html sha256 앞 10자)
const APP_VERSION = '3.88';
const VERSION = '3.88-dc4f739451';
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
