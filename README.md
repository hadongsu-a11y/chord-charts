# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v3.88) <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 --> <!-- [v3.86 by Pickle] 현재 앱 버전 문자열을 v3.86로 갱신 --> <!-- [v3.87 by Pickle] 현재 앱 버전 문자열을 v3.87로 갱신 --> <!-- [v3.88 by Pickle] 현재 앱 버전 문자열을 v3.88로 갱신 -->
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

Build 2026-12-21 17:45 UTC, app version v3.88 (by Pickle: Now Playing background visualizers rebuilt for the full-screen ratio — 15 object/scene themes removed, 5 kept, 5 new — [v3.88 by Pickle] Now Playing 배경 비주얼라이저(NPV)를 전체 화면+상·하단 페이드 비율(v3.87)에 맞게 20종→10종으로 개편했다. 삭제(15종, 정사각 액자용 사물·고정 실루엣·치우친 도형·장면형): Northern Lights(구버전 오로라), Falling Petals(꽃잎), Kaleidoscope Bloom(중앙 만화경 꽃), Orbit Garden(중앙 궤도), Mountain Dawn(산·일출 실루엣·새, IMG_1549), Galaxy Swirl(중앙 은하 소용돌이, IMG_1550), Candle Flame(촛불·촛대가 하단 컨트롤 뒤에 잘림, IMG_1551), Still Waters(호수 물방울 — Water Ripples로 대체), Breathing Rose(중앙 꽃, IMG_1552), Incense Smoke(중앙 향대·연기 기둥), Floating Lanterns(등불), Moonlit Sea(달·수평선 장면), Dandelion Seeds(민들레 씨), Tree of Life(나무가 치우쳐 잘림, IMG_1553), Wheat Field(밀밭 실루엣). 유지(5종, 전체 화면에 은은하게 퍼지는 추상·분위기형): Gentle Snowfall, Liquid Light(보케, IMG_1554 — 드리프트 범위·개수 확대), Ocean Caustics, Fireflies, Morning Clouds. 신설(5종, w×h 전체 화면·저대비·은은한 빛·곡별 팔레트 P·60fps): Aurora Veil(화면 전체를 가로지르는 4겹 오로라 빛줄기), Silk Ribbons(대각선·곡선으로 교차하는 반투명 실크 리본 6겹과 광택선), Starlight Drift(별빛 170개와 성운 안개 4겹이 깊이를 두고 유유히 떠다니는 딥 스페이스), Water Ripples(화면 여러 지점에서 번졌다 사라지는 잔잔한 동심원 물결), Amber Embers(아래에서 아지랑이처럼 피어오르다 사라지는 따뜻한 빛가루 90개). 테마 인덱스는 localStorage에 저장하지 않으며(무작위 · `% TH.length`), choose()에 모듈로 범위 보정을 추가해 테마 수가 줄어도 TH/NAMES 밖을 가리키지 않는다. index.html `<span class="ver">v3.88</span>`, VERSION 파일(v3.88)), cache version `3.88-dc4f739451`.
