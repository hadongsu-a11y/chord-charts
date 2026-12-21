# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v3.87) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 --> <!-- [v3.86 by Pickle] 현재 앱 버전 문자열을 v3.86로 갱신 --> <!-- [v3.87 by Pickle] 현재 앱 버전 문자열을 v3.87로 갱신 -->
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

Build 2026-12-21 13:33 UTC, app version v3.87 (by Pickle: Now Playing full-screen background visualizer with top/bottom fades, cross removed — [v3.87 by Pickle] Now Playing 비주얼라이저 전체 배경 전환: 정사각 .np-art 박스와 오른쪽 위 작은 십자가(svg.xc)를 제거하고, 캔버스(#npViz)를 #np 전체(100lvh)를 덮는 .np-viz 레이어로 옮겼다. .np-viz는 z-index:1(.np-bg 위, .np-in z-index:2 아래) · opacity:.75로 은은하게 받치고, 상단 .np-top 아랫변과 하단 .np-side 윗변에 맞춘 상·하단 페이드 mask-image(--np-vt/--np-vb0/--np-vb1, npVizMask()가 실제 레이아웃을 재어 px로 설정, 기본값은 % 폴백)를 적용했다. 가로 화면(orientation:landscape and min-width:700px)은 상단 페이드 + 오른쪽 .np-side 컬럼 쪽 가로 페이드(--np-mh0/--np-mh1)를 겹쳐 왼쪽 빈 칸에서 부드럽게 퍼지는 배경으로 만든다. .np-artwrap은 내용 없는 flex:1 자리 지킴이로 남아 .np-side를 세로에서는 맨 아래, 가로에서는 오른쪽 칸에 그대로 고정해 v3.86 상·하단 여백 대칭을 유지한다. 빈 배경을 누르면 예전 정사각 커버처럼 비주얼라이저 모양이 바뀐다. 20종 테마 모두 min(w,h)/360 균일 스케일 그대로라 가로세로 비율이 찌그러지지 않는다. index.html `<span class="ver">v3.87</span>`, VERSION 파일(v3.87)), cache version `3.87-e5aef41c02`.
