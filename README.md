# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
- `VERSION` - the app version string shown at the top of this list (v5.35) <!-- [v5.17 by Pickle] 현재 앱 버전 문자열을 v5.17로 갱신 (Practice 탭 Natural Tone 기본값 ON → OFF, UI·디자인 변화 없음) --> <!-- [v5.16 by Pickle] 현재 앱 버전 문자열을 v5.16로 갱신 (Practice 탭에서 Song Library 곡을 처음 받을 때 OFFC·OFF.idx에 자동 오프라인 저장, UI·디자인 변화 없음) --> <!-- [v5.11 by Pickle] 현재 앱 버전 문자열을 v5.11로 갱신 (Practice 재생 줄 오른쪽 +5s 옆에 '다음 곡' 버튼 #pracNext ⏭ 추가 — 5버튼 대칭 [⏮][−5s] ▶ [+5s][⏭]) --> <!-- [v5.10 by Pickle] 현재 앱 버전 문자열을 v5.10로 갱신 (Practice 재생 줄 3열 대칭 격자: ▶ 정중앙, 양옆 ±5s) --> <!-- [v5.09 by Pickle] 현재 앱 버전 문자열을 v5.09로 갱신 (Practice 재생 줄 '처음으로' 버튼 추가 + 'Changed key' 줄을 원키 박스 바로 아래 가운데로 이동) --> <!-- [v5.08 by Pickle] 현재 앱 버전 문자열을 v5.08로 갱신 (Practice KEY 박스: 오디오 원키는 그대로, 바꾼 키는 'Changed key' 별도 줄에 따로 표시) --> <!-- [v5.07 by Pickle] 현재 앱 버전 문자열을 v5.07로 갱신 (Chord Chart 키 시트: −/+ 세미톤 스텝퍼 → 12키 직접 선택 그리드 6×2) --> <!-- [v5.06 by Pickle] 현재 앱 버전 문자열을 v5.06로 갱신 (Practice KEY 박스 오디오 키 감지 + 샵/플랫 이명동음 변조 키 표시 + 원키 선택 시트·수동 보정 곡별 저장) --> <!-- [v5.05 by Pickle] 현재 앱 버전 문자열을 v5.05로 갱신 (Song Library 시트 Reset·Done 버튼 + Max 10 songs 인라인 문구 제거) --> <!-- [v5.04 by Pickle] 현재 앱 버전 문자열을 v5.04로 갱신 (v5.03 Practice 컬러 코딩 원복 + 10곡 연습 리스트·곡별 설정 기억·시크바 A/B 루프 마커) --> <!-- [v3.84 by Pickle] VERSION 파일 추가: 현재 앱 버전 문자열(v3.84)만 담는 평문 파일. GitHub Pages 배포 확인용 https://hadongsu-a11y.github.io/chord-charts/VERSION 으로 읽을 수 있다 --> <!-- [v3.85 by Pickle] 현재 앱 버전 문자열을 v3.85로 갱신 --> <!-- [v3.86 by Pickle] 현재 앱 버전 문자열을 v3.86로 갱신 --> <!-- [v3.87 by Pickle] 현재 앱 버전 문자열을 v3.87로 갱신 --> <!-- [v3.88 by Pickle] 현재 앱 버전 문자열을 v3.88로 갱신 --> <!-- [v3.91 by Pickle] 현재 앱 버전 문자열을 v3.91로 갱신 --> <!-- [v3.92 by Pickle] 현재 앱 버전 문자열을 v3.92로 갱신 --> <!-- [v3.93 by Claude] 현재 앱 버전 문자열을 v3.93로 갱신 --> <!-- [v3.94 by Claude] 현재 앱 버전 문자열을 v3.94로 갱신 --> <!-- [v3.95 by Claude] 현재 앱 버전 문자열을 v3.95로 갱신 --> <!-- [v3.96 by Claude] 현재 앱 버전 문자열을 v3.96로 갱신 --> <!-- [v4.12 by Pickle] 현재 앱 버전 문자열을 v4.12로 갱신 --> <!-- [v4.13 by Pickle] 현재 앱 버전 문자열을 v4.13로 갱신 --> <!-- [v5.02 by Pickle] 현재 앱 버전 문자열을 v5.02로 갱신 (Practice 재생 횟수 통합·A-B 루프 재생 카드로 합침·Chord Chart 버튼 제목 매칭 확장) -->
- `rubberband.wasm` - Rubber Band Library 4.0.0 single-thread WASM (260,995 bytes, GPL-2.0-or-later, unmodified; loaded only in the Practice tab)
- `rubberband-processor.js` - the AudioWorklet for the Practice tab (Rubber Band High/Standard engine, A-B loop range, fades; GPL-2.0)
- `LICENSE-RUBBERBAND.txt` - GPL-2.0 licence text for the Rubber Band files above
- `pitch-worklet.js` - the old stereo WSOLA AudioWorklet (kept in the repo but no longer loaded by the app since v5.00)  <!-- [v5.00 by Pickle] Practice 탭 추가와 함께 Charts 차트 오디오·Audio 키 변환이 제거되어 앱이 더 이상 참조하지 않는다 -->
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

Build 2026-12-29 01:33 UTC, app version v5.35 (the Practice tab Natural Tone toggle now defaults to OFF instead of ON: the HTML toggle starts without the on class, aria-checked="false" and OFF, PR.formant defaults to false, and the per-song settings default prSongSet().naturalTone is false, plus the four reset places (empty Practice List in prQueueRemove and the library Reset, Open File in prDecode, and prLoadFile) reset formant to false; per-song naturalTone values already stored in localStorage wtc.prac.settings (true or false) are left untouched, so a song the user turned ON stays ON, while songs with no stored naturalTone value, a first visit or a freshly added song get the OFF default; toggling still saves per song; rubberband.wasm and rubberband-processor.js are unchanged; no song charts, DSP parameters or UI styles/layout changed by this commit; by Pickle), cache version `5.35-26434c3451`. <!-- [v5.17 by Pickle] Practice 탭 Natural Tone 기본값 ON → OFF, 빌드 줄·캐시 버전을 새 index.html sha256 앞 10자(626be7727a)로 갱신 -->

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

<!-- [v5.00 by Pickle] 현재 앱 버전 문자열을 v5.00로 갱신 (Practice 탭 추가·Charts 오디오 제거·Audio 루프/키 변환 제거) -->

<!-- [v5.01 by Pickle] 현재 앱 버전 문자열을 v5.01로 갱신 (Practice 탭 R2 Library → Song Library 문구 변경) -->

<!-- [v5.02 by Pickle] 현재 앱 버전 문자열을 v5.02로 갱신 (Practice 재생 횟수 통합·A-B 루프 재생 카드로 합침·Chord Chart 버튼 제목 매칭 확장) -->

<!-- [v5.04 by Pickle] 현재 앱 버전 문자열을 v5.04로 갱신 (v5.03 Practice 컬러 코딩 원복 + 10곡 연습 리스트·곡별 설정 기억·시크바 A/B 루프 마커) -->

<!-- [v5.05 by Pickle] 현재 앱 버전 문자열을 v5.05로 갱신 (Song Library 시트 Reset·Done 버튼 추가, 10곡 제한 문구는 클릭 시 토스트만) -->

<!-- [v5.06 by Pickle] 현재 앱 버전 문자열을 v5.06로 갱신 (Practice 오디오 키 감지·샵/플랫 변조 키 표시·원키 선택 시트) -->

<!-- [v5.07 by Pickle] 현재 앱 버전 문자열을 v5.07로 갱신 (Chord Chart 키 시트 −/+ 스텝퍼 → 12키 직접 선택 그리드) -->

<!-- [v5.08 by Pickle] 현재 앱 버전 문자열을 v5.08로 갱신 (Practice KEY 박스 오디오 원키는 그대로 + 바꾼 키는 별도 'Changed key' 줄에 따로 표시) -->

<!-- [v5.11 by Pickle] 현재 앱 버전 문자열을 v5.11로 갱신 (Practice 재생 줄 +5s 옆 '다음 곡' 버튼 #pracNext ⏭ — 5버튼 대칭) -->
<!-- [v5.10 by Pickle] 현재 앱 버전 문자열을 v5.10로 갱신 (Practice 재생 줄 3열 대칭 격자: ▶ 정중앙, 양옆 ±5s) -->
<!-- [v5.09 by Pickle] 현재 앱 버전 문자열을 v5.09로 갱신 (Practice 재생 줄 '처음으로' 버튼 + 'Changed key' 줄을 원키 박스 바로 아래 가운데로 이동) -->
<!-- [v5.12 by Claude] 현재 앱 버전 문자열을 v5.12로 갱신 -->

<!-- [v5.13 by Claude] 현재 앱 버전 문자열을 v5.13로 갱신 -->

<!-- [v5.14 by Claude] 현재 앱 버전 문자열을 v5.14로 갱신 -->

<!-- [v5.15 by Claude] 현재 앱 버전 문자열을 v5.15로 갱신 -->

<!-- [v5.16 by Pickle] 현재 앱 버전 문자열을 v5.16로 갱신 (Practice 탭에서 Song Library 곡을 처음 받을 때 오프라인 자동 저장) -->

<!-- [v5.17 by Pickle] 현재 앱 버전 문자열을 v5.17로 갱신 (Practice 탭 Natural Tone 기본값 OFF) -->

<!-- [v5.23 by Claude] 현재 앱 버전 문자열을 v5.23로 갱신 -->

<!-- [v5.24 by Claude] 현재 앱 버전 문자열을 v5.24로 갱신 -->

<!-- [v5.25 by Claude] 현재 앱 버전 문자열을 v5.25로 갱신 -->

<!-- [v5.26 by Claude] 현재 앱 버전 문자열을 v5.26로 갱신 -->

<!-- [v5.27 by Claude] 현재 앱 버전 문자열을 v5.27로 갱신 -->

<!-- [v5.28 by Claude] 현재 앱 버전 문자열을 v5.28로 갱신 -->

<!-- [v5.29 by Claude] 현재 앱 버전 문자열을 v5.29로 갱신 -->

<!-- [v5.30 by Claude] 현재 앱 버전 문자열을 v5.30로 갱신 -->

<!-- [v5.31 by Claude] 현재 앱 버전 문자열을 v5.31로 갱신 -->

<!-- [v5.32 by Claude] 현재 앱 버전 문자열을 v5.32로 갱신 -->

<!-- [v5.33 by Claude] 현재 앱 버전 문자열을 v5.33로 갱신 -->

<!-- [v5.34 by Claude] 현재 앱 버전 문자열을 v5.34로 갱신 -->

<!-- [v5.35 by Claude] 현재 앱 버전 문자열을 v5.35로 갱신 -->
