# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v3.85) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 -->
- `pitch-worklet.js` - the AudioWorklet that plays a recording with a live key change (WSOLA; stereo)
- `icons/` - app icons (192, 512, maskable 512, Apple 180)
- `.nojekyll` - tells GitHub Pages to serve the files as they are
- `robots.txt` and a noindex tag in `index.html` - ask search engines not to list the app

## Put it on GitHub Pages

1. Make a repository (for example `chord-charts`).
2. Upload everything in this folder to the top level of the repository.
3. Settings > Pages > Build and deployment: Deploy from a branch, `main`, folder `/ (root)`.
4. The app opens at `https://<user>.github.io/<repository>/`.

## Add it to an iPhone home screen

Open the link in Safari, tap Share, then Add to Home Screen.

## Updating songs

Run `python3 build.py --bump` (raises the app version shown on the home screen), then upload the new files from `pwa/` over the old ones.
Phones get the new version the next time they open the app online: a small
"New version ready" notice appears, and one tap reloads it.

Setlists are saved on each phone, separately from the claude.ai version.

Build 2026-12-21 12:52 UTC, app version v3.85 (by Pickle: search box stays pinned on top in every menu — [v3.85 by Pickle] 모든 메뉴 검색창 상단 고정: 검색어를 입력해 결과 목록이 줄어들 때 iOS가 포커스한 검색창을 위로 올렸다가 스크롤이 되돌아가며 검색창이 아래로 내려가 키보드에 가려지던 문제를 Charts(#q)·Audio(#recQ)·Setlists Add songs(#aq)·Playlists Add songs(#prQ) 4개 검색창 모두에서 고쳤다. v2.75의 #home.srchhold::after(홈 검색창만)를 모든 검색창으로 일반화·대체: 홈 검색창은 .srching일 때 .searchwrap을 position:sticky(top: safe-t+8px)로 상단 고정하고 맨 위에 붙으면(.stuck) ::before 배경으로 노치·상태표시줄을 덮으며 ::after 100lvh 여백으로 문서 높이를 유지한다. 시트 검색창은 .searchwrap(돋보기 아이콘 포함)으로 감싸 시트 스크롤 영역 안에서 sticky(top:0)로 고정하고, .sheet.srching은 높이를 고정해 결과가 1개로 줄어도 시트가 줄어들며 검색창이 내려가지 않게 한다. JS가 visualViewport의 --vvh/--vvtop/html.kbd를 반영해 .scrim·시트를 키보드 위 보이는 영역에 맞추고(아이폰·아이패드·안드로이드 공통), 검색어 변경 직후 결과 첫 줄이 검색창 밑에 가리지 않게 스크롤을 맞춘다. index.html `<span class="ver">v3.85</span>`, VERSION 파일(v3.85)), cache version `3.85-d6b958d30e`.
