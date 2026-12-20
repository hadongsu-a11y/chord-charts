# Kutaisi Church Chord Charts

The worship team's chord chart app. It opens from a link, can be added to
the home screen, and works offline after one visit while online.

## Files

- `index.html` - the whole app, with every song inside it
- `manifest.webmanifest` - name, colours and icons for the home screen
- `sw.js` - keeps a copy on the phone so the app works offline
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

Build 2026-12-20 03:16 UTC, app version v3.74 (by Pickle: move favorite star slightly closer to song title — (v3.74 by Pickle: 별표 아이콘 왼쪽 한 칸 당김 및 크기 16px로 축소, vertical-align:-1px 세로 중앙 정렬)), cache version `3.74-17c99fbc5b`.
