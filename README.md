# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v4.77) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 --> <!-- [v3.86 by Pickle] 현재 앱 버전 문자열을 v3.86로 갱신 --> <!-- [v3.87 by Pickle] 현재 앱 버전 문자열을 v3.87로 갱신 --> <!-- [v3.88 by Pickle] 현재 앱 버전 문자열을 v3.88로 갱신 --> <!-- [v3.91 by Pickle] 현재 앱 버전 문자열을 v3.91로 갱신 --> <!-- [v3.92 by Pickle] 현재 앱 버전 문자열을 v3.92로 갱신 --> <!-- [v3.93 by Claude] 현재 앱 버전 문자열을 v3.93로 갱신 --> <!-- [v3.94 by Claude] 현재 앱 버전 문자열을 v3.94로 갱신 --> <!-- [v3.95 by Claude] 현재 앱 버전 문자열을 v3.95로 갱신 --> <!-- [v3.96 by Claude] 현재 앱 버전 문자열을 v3.96로 갱신 --> <!-- [v4.12 by Pickle] 현재 앱 버전 문자열을 v4.12로 갱신 --> <!-- [v4.13 by Pickle] 현재 앱 버전 문자열을 v4.13로 갱신 -->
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

Build 2026-12-28 01:43 UTC, app version v4.77 (Audio tab Now Playing key transpose: a glass -/+ semitone stepper under the song title changes the recording's key live through the same stereo WSOLA engine (pitch-worklet.js) the chord chart uses, stores each recording's semitones in localStorage `wtc.v1` `state.asemis` like the chart, and resetting to Original is one tap on the centre; Audio and Playlist Now Playing share the same layout; by Pickle), cache version `4.77-a9da542eec`. <!-- [v3.92 by Pickle] 캐시 버전 = index.html sha256 앞 10자 --> <!-- [v4.12 by Pickle] 곡별 메모(Note) 기능 추가(v4.12): 캐시 버전과 빌드 줄을 index.html 새 sha256 앞 10자로 갱신 --> <!-- [v4.76 by Pickle] Audio 탭 즐겨찾기(v4.76): 빌드 줄과 캐시 버전을 새 index.html sha256 앞 10자로 갱신 --> <!-- [v4.13 by Pickle] 메모 동기화(v4.13): 빌드 줄과 캐시 버전을 새 index.html sha256 앞 10자로 갱신 -->

<!-- [v3.97 by Claude] 현재 앱 버전 문자열을 v3.97로 갱신 -->

<!-- [v3.98 by Claude] 현재 앱 버전 문자열을 v3.98로 갱신 -->

<!-- [v3.99 by Claude] 현재 앱 버전 문자열을 v3.99로 갱신 -->

<!-- [v4.00 by Claude] 현재 앱 버전 문자열을 v4.00으로 갱신 -->

<!-- [v4.01 by Claude] 현재 앱 버전 문자열을 v4.01로 갱신 -->

<!-- [v4.02 by Claude] 현재 앱 버전 문자열을 v4.02로 갱신 -->

<!-- [v4.03 by Claude] 현재 앱 버전 문자열을 v4.03로 갱신 -->

<!-- [v4.04 by Claude] 현재 앱 버전 문자열을 v4.04로 갱신 -->

<!-- [v4.05 by Claude] 현재 앱 버전 문자열을 v4.05로 갱신 -->

<!-- [v4.06 by Claude] 현재 앱 버전 문자열을 v4.06로 갱신 -->

<!-- [v4.07 by Claude] 현재 앱 버전 문자열을 v4.07로 갱신 -->

<!-- [v4.08 by Claude] 현재 앱 버전 문자열을 v4.08로 갱신 -->

<!-- [v4.09 by Claude] 현재 앱 버전 문자열을 v4.09로 갱신 -->

<!-- [v4.10 by Claude] 현재 앱 버전 문자열을 v4.10로 갱신 -->

<!-- [v4.11 by Claude] 현재 앱 버전 문자열을 v4.11로 갱신 -->

<!-- [v4.12 by Pickle] 현재 앱 버전 문자열을 v4.12로 갱신 -->

<!-- [v4.13 by Pickle] 현재 앱 버전 문자열을 v4.13로 갱신 -->

<!-- [v4.14 by Claude] 현재 앱 버전 문자열을 v4.14로 갱신 -->

<!-- [v4.15 by Claude] 현재 앱 버전 문자열을 v4.15로 갱신 -->

<!-- [v4.16 by Claude] 현재 앱 버전 문자열을 v4.16로 갱신 -->

<!-- [v4.17 by Claude] 현재 앱 버전 문자열을 v4.17로 갱신 -->

<!-- [v4.18 by Claude] 현재 앱 버전 문자열을 v4.18로 갱신 -->

<!-- [v4.19 by Claude] 현재 앱 버전 문자열을 v4.19로 갱신 -->

<!-- [v4.20 by Claude] 현재 앱 버전 문자열을 v4.20로 갱신 -->

<!-- [v4.21 by Claude] 현재 앱 버전 문자열을 v4.21로 갱신 -->

<!-- [v4.22 by Claude] 현재 앱 버전 문자열을 v4.22로 갱신 -->

<!-- [v4.23 by Claude] 현재 앱 버전 문자열을 v4.23로 갱신 -->

<!-- [v4.24 by Claude] 현재 앱 버전 문자열을 v4.24로 갱신 -->

<!-- [v4.25 by Claude] 현재 앱 버전 문자열을 v4.25로 갱신 -->

<!-- [v4.26 by Claude] 현재 앱 버전 문자열을 v4.26로 갱신 -->

<!-- [v4.27 by Claude] 현재 앱 버전 문자열을 v4.27로 갱신 -->

<!-- [v4.28 by Claude] 현재 앱 버전 문자열을 v4.28로 갱신 -->

<!-- [v4.29 by Claude] 현재 앱 버전 문자열을 v4.29로 갱신 -->

<!-- [v4.30 by Claude] 현재 앱 버전 문자열을 v4.30로 갱신 -->

<!-- [v4.31 by Claude] 현재 앱 버전 문자열을 v4.31로 갱신 -->

<!-- [v4.33 by Claude] 현재 앱 버전 문자열을 v4.33로 갱신 -->

<!-- [v4.34 by Claude] 현재 앱 버전 문자열을 v4.34로 갱신 -->

<!-- [v4.35 by Claude] 현재 앱 버전 문자열을 v4.35로 갱신 -->

<!-- [v4.36 by Claude] 현재 앱 버전 문자열을 v4.36로 갱신 -->

<!-- [v4.37 by Claude] 현재 앱 버전 문자열을 v4.37로 갱신 -->

<!-- [v4.38 by Claude] 현재 앱 버전 문자열을 v4.38로 갱신 -->

<!-- [v4.39 by Claude] 현재 앱 버전 문자열을 v4.39로 갱신 -->

<!-- [v4.40 by Claude] 현재 앱 버전 문자열을 v4.40로 갱신 -->

<!-- [v4.41 by Claude] 현재 앱 버전 문자열을 v4.41로 갱신 -->

<!-- [v4.42 by Claude] 현재 앱 버전 문자열을 v4.42로 갱신 -->

<!-- [v4.43 by Claude] 현재 앱 버전 문자열을 v4.43로 갱신 -->

<!-- [v4.44 by Claude] 현재 앱 버전 문자열을 v4.44로 갱신 -->

<!-- [v4.45 by Claude] 현재 앱 버전 문자열을 v4.45로 갱신 -->

<!-- [v4.46 by Claude] 현재 앱 버전 문자열을 v4.46로 갱신 -->

<!-- [v4.47 by Claude] 현재 앱 버전 문자열을 v4.47로 갱신 -->

<!-- [v4.48 by Claude] 현재 앱 버전 문자열을 v4.48로 갱신 -->

<!-- [v4.49 by Claude] 현재 앱 버전 문자열을 v4.49로 갱신 -->

<!-- [v4.50 by Claude] 현재 앱 버전 문자열을 v4.50로 갱신 -->

<!-- [v4.51 by Claude] 현재 앱 버전 문자열을 v4.51로 갱신 -->

<!-- [v4.52 by Claude] 현재 앱 버전 문자열을 v4.52로 갱신 -->

<!-- [v4.53 by Claude] 현재 앱 버전 문자열을 v4.53로 갱신 -->

<!-- [v4.54 by Claude] 현재 앱 버전 문자열을 v4.54로 갱신 -->

<!-- [v4.55 by Claude] 현재 앱 버전 문자열을 v4.55로 갱신 -->

<!-- [v4.56 by Claude] 현재 앱 버전 문자열을 v4.56로 갱신 -->

<!-- [v4.57 by Claude] 현재 앱 버전 문자열을 v4.57로 갱신 -->

<!-- [v4.58 by Claude] 현재 앱 버전 문자열을 v4.58로 갱신 -->

<!-- [v4.59 by Claude] 현재 앱 버전 문자열을 v4.59로 갱신 -->

<!-- [v4.60 by Claude] 현재 앱 버전 문자열을 v4.60로 갱신 -->

<!-- [v4.62 by Claude] 현재 앱 버전 문자열을 v4.62로 갱신 -->

<!-- [v4.63 by Claude] 현재 앱 버전 문자열을 v4.63로 갱신 -->

<!-- [v4.65 by Claude] 현재 앱 버전 문자열을 v4.65로 갱신 -->

<!-- [v4.66 by Claude] 현재 앱 버전 문자열을 v4.66로 갱신 -->

<!-- [v4.67 by Claude] 현재 앱 버전 문자열을 v4.67로 갱신 -->

<!-- [v4.68 by Claude] 현재 앱 버전 문자열을 v4.68로 갱신 -->

<!-- [v4.70 by Claude] 현재 앱 버전 문자열을 v4.70로 갱신 -->

<!-- [v4.71 by Claude] 현재 앱 버전 문자열을 v4.71로 갱신 -->

<!-- [v4.72 by Claude] 현재 앱 버전 문자열을 v4.72로 갱신 -->

<!-- [v4.73 by Claude] 현재 앱 버전 문자열을 v4.73로 갱신 -->

<!-- [v4.74 by Claude] 현재 앱 버전 문자열을 v4.74로 갱신 -->

<!-- [v4.75 by Claude] 현재 앱 버전 문자열을 v4.75로 갱신 -->

<!-- [v4.76 by Pickle] 현재 앱 버전 문자열을 v4.76로 갱신 (Audio 탭 즐겨찾기 추가) -->

<!-- [v4.77 by Pickle] 현재 앱 버전 문자열을 v4.77로 갱신 (Audio Now Playing 키 변환 스텝퍼 추가) -->
