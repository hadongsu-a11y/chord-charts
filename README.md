# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v4.12) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 --> <!-- [v3.86 by Pickle] 현재 앱 버전 문자열을 v3.86로 갱신 --> <!-- [v3.87 by Pickle] 현재 앱 버전 문자열을 v3.87로 갱신 --> <!-- [v3.88 by Pickle] 현재 앱 버전 문자열을 v3.88로 갱신 --> <!-- [v3.91 by Pickle] 현재 앱 버전 문자열을 v3.91로 갱신 --> <!-- [v3.92 by Pickle] 현재 앱 버전 문자열을 v3.92로 갱신 --> <!-- [v3.93 by Claude] 현재 앱 버전 문자열을 v3.93로 갱신 --> <!-- [v3.94 by Claude] 현재 앱 버전 문자열을 v3.94로 갱신 --> <!-- [v3.95 by Claude] 현재 앱 버전 문자열을 v3.95로 갱신 --> <!-- [v3.96 by Claude] 현재 앱 버전 문자열을 v3.96로 갱신 --> <!-- [v4.12 by Pickle] 현재 앱 버전 문자열을 v4.12로 갱신 -->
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

Build 2026-12-26 11:02 UTC, app version v4.12 (song notes: a Note button in the chart controls opens a note popup; saved on this device in `wtc.notes`; a small dot marks songs with a note; by Pickle), cache version `4.12-2ee0e74ba5`. <!-- [v3.92 by Pickle] 캐시 버전 = index.html sha256 앞 10자 --> <!-- [v4.12 by Pickle] 곡별 메모(Note) 기능 추가(v4.12): 캐시 버전과 빌드 줄을 index.html 새 sha256 앞 10자로 갱신 -->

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
