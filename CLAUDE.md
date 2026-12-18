# Netflix 5.1 Surround

An MV3 extension for Edge and Chrome. A declarativeNetRequest rule (`redirect_rules.json`) swaps Netflix's player
script, `cadmium-playercore-*.js`, for the patched copy in this repo, `cadmium-playercore.js`. Branch: `main`.

## Store listings

- Edge Add-ons: https://microsoftedge.microsoft.com/addons/detail/51-surround-for-netflix/binkliomfaficonojepgobcoekpfapnj
- Chrome Web Store: https://chromewebstore.google.com/detail/51-surround-for-netflix/cllnkgdfinglhhajmjnjohpinioklfde
- Store text and privacy answers for Chrome: `docs/store/chrome-web-store.md`. The user submits to both stores himself.

## Updating the Netflix player

Never edit `cadmium-playercore.js` by hand. It is always rebuilt from Netflix's file by `tools/patch-player.js`, so
every change to the player belongs in that script.

1. **Find Netflix's current version.** `https://www.netflix.com/login` (public, no sign-in) names the player in its
   HTML, e.g. `cadmium-playercore-6.0067.142.911.js`. Compare with the version in our copy:
   `grep -om1 '6\.[0-9]\{4\}\.[0-9]*\.[0-9]*' cadmium-playercore.js`.
2. **Ask before downloading.** The file is at
   `https://assets.nflxext.com/player/html/ffe/cadmium-playercore-<version>.js` (about 3.5 MB). Save it in its own new
   folder in the scratchpad, never in the repo.
3. **Patch:** `node tools/patch-player.js <downloaded file>`. It formats the file with Prettier (`npx prettier@3.3.3`)
   and applies every patch. If Netflix changed code one of them relies on, it stops and names that patch without
   writing anything; then work out the new shape and update that regex.
4. **Check the result:**
   - `node --check cadmium-playercore.js`
   - The audio patch is there: `` .filter((p) => p !== `xheaac-dash`) `` followed by `` .concat([`heaac-5.1-dash`]) ``.
   - Compare the old and new player's config defaults and profile lists, and tell the user what changed. Look in
     particular for changes around `enableXHEAAC` and `changeType`/`changeProfile`, which caused the stereo-switch
     crash (issue #3).
5. **Version:** bump `version` in `manifest.json` and the number under `## Version` at the end of `README.md`.
6. **Package:** `node tools/package.js` builds `dist/Netflix-5.1-Surround-v<version>.zip` and removes older zips and
   folders. Then extract the zip to `dist/Netflix-5.1-Surround-v<version>/` for testing, with
   `python -m zipfile -e <zip> <folder>` (Git Bash's tar can't read zips).
7. **The user tests it himself.** Edge won't open a remote-debugging port on his main profile, so don't try to drive
   it. He loads the `dist` folder unpacked (switching the store copy off) and checks:
   - a 5.1 title (Extraction 2) plays in 5.1, and Ctrl+Alt+Shift+D shows the new player version and `Channels: 5.1`
   - switching to a stereo track and back works without a Netflix error page
   - subtitles are normal size
8. **Release, only when he asks:** commit (`cadmium-playercore.js`, `tools/patch-player.js` if changed,
   `manifest.json`, `README.md`), push, then `gh release create <version> dist/Netflix-5.1-Surround-v<version>.zip`
   with notes in the same format as the previous release (`gh release view`). Tags are bare versions, like `1.3.3`.
   He uploads the zip to the Edge Add-ons and Chrome Web Store dashboards himself.

## What the patches do

- **Audio:** adds `heaac-5.1-dash` to the requested profiles and removes `xheaac-dash`. On Windows the player asks for
  xHE-AAC (`mp4a.40.42`) for stereo, while the 5.1 tracks are HE-AAC (`mp4a.40.5`), so switching tracks changed
  the codec mid-stream and playback stopped. With every track HE-AAC, switching works.
- **Buffering** (since 1.2.0): `maxPrebufSize`, `minPrebufSize`, `minRequiredBuffer`, `defaultThroughput`,
  `minInitVideoBitrate`, `minAcceptableVideoBitrate`, `paceRateSelectorAlgorithm`, `clientPacingParams`.

Keep the README's "Updating the Netflix player" section in step with this file and the script.
