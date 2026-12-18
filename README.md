# Netflix 5.1 Surround Sound for Edge and Chrome

A browser extension for Microsoft Edge and Google Chrome that enables 5.1 surround sound on Netflix in Edge, Chrome and the Windows Netflix app.

## Overview

Netflix typically limits audio playback to stereo (2.0) on desktop browsers and the Windows app, even if you have a surround sound system. This extension bypasses that limitation, allowing you to enjoy Netflix content with full 5.1 channel surround sound in Microsoft Edge, Google Chrome and the Windows Netflix application.

Netflix's audio menu for *Extraction 2* in Edge, without and with the extension:

| Without the extension | With the extension |
|---|---|
| ![Audio menu listing English, Telugu, Tamil and Hindi tracks with no 5.1 option](docs/screenshots/audio-menu-without-extension.png) | ![Audio menu listing 5.1 versions of the English, Telugu, Tamil and Hindi tracks, with English (5.1) selected](docs/screenshots/audio-menu-with-extension.png) |

## Features

- Enables 5.1 surround sound audio on Netflix
- Lets you switch between 5.1 and stereo audio tracks while a title plays
- Works in Microsoft Edge, Google Chrome and the Windows Netflix app
- Lightweight and easy to install
- No configuration required

## Requirements

- Microsoft Edge or Google Chrome, and/or the Windows Netflix app
- Active Netflix subscription
- 5.1 surround sound capable audio system or headphones

## Installation

### Method 1: Install from the Edge Add-ons store (Edge)

1. Open [5.1 Surround for Netflix](https://microsoftedge.microsoft.com/addons/detail/51-surround-for-netflix/binkliomfaficonojepgobcoekpfapnj) on the Edge Add-ons store
2. Click **Get**, then **Add extension**
3. The extension is ready to use. There's nothing to set up

### Method 2: Install from the Chrome Web Store (Chrome)

1. Open [5.1 Surround for Netflix](https://chromewebstore.google.com/detail/51-surround-for-netflix/cllnkgdfinglhhajmjnjohpinioklfde) on the Chrome Web Store
2. Click **Add to Chrome**, then **Add extension**
3. The extension is ready to use. There's nothing to set up

### Method 3: Install from a GitHub release (Edge or Chrome)

1. Download `Netflix-5.1-Surround-v<version>.zip` from the latest release on the [Releases page](https://github.com/Shyam-Sangeeth/Netflix-5.1-Surround/releases)
2. Extract it to a permanent location on your computer. The browser loads the extension from that folder, so don't delete or move it
3. Open `edge://extensions/` in Edge or `chrome://extensions/` in Chrome
4. Turn on **Developer mode**. In Edge the toggle is in the bottom-left corner (1); in Chrome it's in the top-right corner
5. Click **Load unpacked** (2)
6. Select the folder you extracted in step 2

### Method 4: Install from source

Clone or download this repository, then follow steps 3 to 6 of Method 3, selecting the repository folder.

![edge://extensions with Developer mode turned on and the Load unpacked button marked](docs/screenshots/load-unpacked.png)

The extension now appears in your extensions list:

![The 5.1 Surround for Netflix card on edge://extensions, version 1.3.1, turned on](docs/screenshots/extension-installed.png)

## Usage

Once installed, the extension works automatically in Edge, Chrome and the Windows Netflix app:

### In Microsoft Edge Browser

1. Navigate to [Netflix](https://www.netflix.com) in Edge
2. Play any video with 5.1 audio support
3. Press **Ctrl+Alt+Shift+D** during playback to show Netflix's stats overlay. The `Audio Track` line should say `Channels: 5.1`. Press the same keys again to hide it.

![Netflix stats overlay in Edge showing the patched player version and a 5.1 audio track](docs/screenshots/netflix-edge-5.1.png)

### In Google Chrome

1. Navigate to [Netflix](https://www.netflix.com) in Chrome
2. Play any video with 5.1 audio support
3. Press **Ctrl+Alt+Shift+D** during playback and check that the `Audio Track` line says `Channels: 5.1`

### In Windows Netflix App

The Windows Netflix app is an Edge web app that uses Edge's default profile, so the extension works there when it's installed in that profile.

1. Launch the Windows Netflix app
2. Play any video with 5.1 audio support
3. Press **Ctrl+Alt+Shift+D** during playback and check that the `Audio Track` line says `Channels: 5.1`

![Netflix stats overlay in the Windows Netflix app showing a 5.1 audio track](docs/screenshots/netflix-app-5.1.png)

The screenshots above are from *Extraction 2*, cropped to the player version and the audio and video track lines.

## Troubleshooting

### No 5.1 audio after installation

- Ensure the extension is enabled in `edge://extensions/` or `chrome://extensions/`
- Verify the Netflix content supports 5.1 audio (not all titles do)
- Check that your audio system is properly configured for 5.1 output
- Try refreshing the Netflix page or restarting the browser

### Extension not loading

- If you installed it unpacked, make sure Developer mode is still on in the browser's extensions page
- If you installed it unpacked, check that its folder hasn't been moved or deleted
- Check the browser console for any error messages

### Netflix error page after switching audio tracks

- Update to version 1.3.3 or later. Earlier versions stopped playback when you picked a stereo track during a 5.1 title ([#3](https://github.com/Shyam-Sangeeth/Netflix-5.1-Surround/issues/3))

### More than one copy installed

- Keep only one copy of the extension turned on. If you have a store copy and an unpacked copy, turn one of them off in `edge://extensions/` or `chrome://extensions/`

## Updating the Netflix player

The extension replaces Netflix's player script with a patched copy, `cadmium-playercore.js`. When Netflix releases a new player, rebuild that copy:

1. Find the current player version: the page source of [netflix.com/login](https://www.netflix.com/login) names it, as in `cadmium-playercore-6.0067.142.911.js`. Download that file from `https://assets.nflxext.com/player/html/ffe/cadmium-playercore-<version>.js`, or open a title in Edge and find it in the Network tab of DevTools.
2. Run `node tools/patch-player.js <path-to-downloaded-file>`. This needs Node.js.
3. Reload the extension in `edge://extensions/` and `chrome://extensions/`, and check in both browsers that a 5.1 title plays in 5.1, that you can switch to a stereo track and back without an error page, and that subtitles are normal size. Press Ctrl+Alt+Shift+D during playback to show Netflix's stats overlay, which lists the player version and the audio format.
4. To release, bump `version` in `manifest.json` and under **Version** at the end of this README, then run `node tools/package.js`. It builds `dist/Netflix-5.1-Surround-v<version>.zip` for the stores and GitHub releases, containing only the files the extension needs, without the `_metadata` folder the browser creates, which the Chrome Web Store rejects. It also removes the zips of earlier versions from `dist`, since each one is attached to its GitHub release.

The script formats the download with Prettier and then makes these changes:

- Adds `heaac-5.1-dash` to the audio formats the player requests, and removes `xheaac-dash`, so stereo and 5.1 tracks use the same codec and you can switch between them during playback.
- Sets the buffering values used since version 1.2.0 (`maxPrebufSize`, `minPrebufSize`, `minRequiredBuffer`, `defaultThroughput`, `minInitVideoBitrate`, `minAcceptableVideoBitrate`, `paceRateSelectorAlgorithm` and `clientPacingParams`).

If Netflix changes any of that code, the script stops and names the change it couldn't make, rather than writing a partly patched file.

## Contributing

Contributions are welcome. Report a problem or suggest a change in [Issues](https://github.com/Shyam-Sangeeth/Netflix-5.1-Surround/issues), or open a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This extension is not affiliated with, endorsed by, or sponsored by Netflix, Inc. Use at your own discretion. This tool is provided for educational and personal use purposes only.

## Author

Shyam Sangeeth

## Version

1.3.3