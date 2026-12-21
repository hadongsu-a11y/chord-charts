# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v3.84) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 -->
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

Build 2026-12-21 10:17 UTC, app version v3.84 (by Pickle: Now Playing height match — [v3.84 by Pickle] Now Playing 높이 일치 수정: Playlists에서 열면 Audio 탭보다 내용이 약 30pt(72px) 위로 올라가던 문제. .np-in에서 dvh 기준 높이(height:100vh; height:min(100%,100dvh))를 제거하고 height:100%; max-height:100%만 남겨 #np(100lvh)를 정확히 100% 채운다. 이제 Playlists·Audio·Chord Chart 어디서 열든 .np-main 위치가 같고, 아이폰·아이패드(세로/가로)·안드로이드 공통이다. iPad 가로 미디어쿼리 주석 갱신, VERSION 파일(v3.84) 추가, index.html `<span class="ver">v3.84</span>`), cache version `3.84-386defa50c`.
