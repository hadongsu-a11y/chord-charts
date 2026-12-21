# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v3.86) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 --> <!-- [v3.86 by Pickle] 현재 앱 버전 문자열을 v3.86로 갱신 -->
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

Build 2026-12-21 13:02 UTC, app version v3.86 (by Pickle: Now Playing top/bottom margins equal, centered square art scales to the screen — [v3.86 by Pickle] Now Playing 상하단 여백 대칭·중앙 아트 비율 수정: 상단 정보줄(.np-top)과 하단 정보·컨트롤 블록(.np-side)을 화면 위·아래에 각각 고정하고, 양쪽 패딩을 --np-v = max(safe-area-inset-top, safe-area-inset-bottom) + 8px 하나로 똑같이 써서 어떤 기기(긴/보통 아이폰·안드로이드·아이패드 세로/가로)에서도 화면 끝에서 잰 상단·하단 여백이 같아지게 했다. 이전에는 .np-main이 내용 전체를 세로 가운데 정렬해 세로가 긴 폰일수록 하단 블록만 위로 떠올랐다(스크린샷: 상단 78pt vs 하단 98pt). .np-top min-height 54→44px로 버튼 위 5px 빈틈을 없애 정보줄 윗변=패딩 윗선. 정사각 비주얼라이저(.np-art)는 .np-artwrap(flex:1, container-type:size) 안에서 빈 공간 정중앙에 놓고 width:min(100cqw,100cqh)로 좌우 패딩 안쪽 너비와 남는 높이 중 작은 쪽에 맞춰 화면이 크면 커지고 작으면 작아진다(고정 360px 상한 제거, 좌우 여백은 같은 20px 패딩). 가로 화면(아이패드 가로+눕힌 휴대폰, orientation:landscape·min-width:700px)은 2단 유지하되 고정 상한(min(40vw,62vh,460px), max-width:1040px)을 없애 아트가 칸 너비·높이에 맞춰 커지고, 아이패드 세로 컨테이너는 max-width:min(760px,86vw)로 화면에 비례해 넓어짐. #np는 오디오·플레이리스트·차트 어디서 열든 같은 단일 요소/스타일이라 진입 경로에 따른 차이가 없다. index.html `<span class="ver">v3.86</span>`, VERSION 파일(v3.86)), cache version `3.86-0baae9c76d`.
