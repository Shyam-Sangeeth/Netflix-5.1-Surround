# Netflix 5.1 Surround Sound for Edge

A Microsoft Edge browser extension that enables 5.1 surround sound audio playback on Netflix in both the Edge browser and Windows Netflix app.

## Overview

Netflix typically limits audio playback to stereo (2.0) on desktop browsers and the Windows app, even if you have a surround sound system. This extension bypasses that limitation, allowing you to enjoy Netflix content with full 5.1 channel surround sound in Microsoft Edge browser and the Windows Netflix application.

Netflix's audio menu for *Extraction 2* in Edge, without and with the extension:

| Without the extension | With the extension |
|---|---|
| ![Audio menu listing English, Telugu, Tamil and Hindi tracks with no 5.1 option](docs/screenshots/audio-menu-without-extension.png) | ![Audio menu listing 5.1 versions of the English, Telugu, Tamil and Hindi tracks, with English (5.1) selected](docs/screenshots/audio-menu-with-extension.png) |

## Features

- Enables 5.1 surround sound audio on Netflix
- Works in both Microsoft Edge browser and Windows Netflix app
- Lightweight and easy to install
- No configuration required

## Requirements

- Microsoft Edge browser (Chromium-based) and/or Windows Netflix app
- Active Netflix subscription
- 5.1 surround sound capable audio system or headphones

## Installation

### Method 1: Install from Edge Add-ons Store (Recommended)

1. Open [5.1 Surround for Netflix](https://microsoftedge.microsoft.com/addons/detail/51-surround-for-netflix/binkliomfaficonojepgobcoekpfapnj) on the Edge Add-ons store
2. Click **Get**, then **Add extension**
3. The extension is ready to use. There's nothing to set up

### Method 2: Install from source (Developer mode)

1. Download or clone this repository to your computer
2. Extract the files to a permanent location on your computer
3. Open Microsoft Edge and navigate to `edge://extensions/`
4. Turn on **Developer mode** with the toggle in the bottom-left corner (1)
5. Click **Load unpacked** at the top of the page (2)
6. Select the extracted folder from step 2

![edge://extensions with Developer mode turned on and the Load unpacked button marked](docs/screenshots/load-unpacked.png)

The extension now appears in your extensions list:

![The 5.1 Surround for Netflix card on edge://extensions, version 1.3.0, turned on](docs/screenshots/extension-installed.png)

## Usage

Once installed, the extension works automatically in both platforms:

### In Microsoft Edge Browser

1. Navigate to [Netflix](https://www.netflix.com) in Edge
2. Play any video with 5.1 audio support
3. Press **Ctrl+Alt+Shift+D** during playback to show Netflix's stats overlay. The `Audio Track` line should say `Channels: 5.1`. Press the same keys again to hide it.

![Netflix stats overlay in Edge showing the patched player version and a 5.1 audio track](docs/screenshots/netflix-edge-5.1.png)

### In Windows Netflix App

The Windows Netflix app is an Edge web app that uses Edge's default profile, so the extension works there when it's installed in that profile.

1. Launch the Windows Netflix app
2. Play any video with 5.1 audio support
3. Press **Ctrl+Alt+Shift+D** during playback and check that the `Audio Track` line says `Channels: 5.1`

![Netflix stats overlay in the Windows Netflix app showing a 5.1 audio track](docs/screenshots/netflix-app-5.1.png)

The screenshots above are from *Extraction 2*, cropped to the player version and the audio and video track lines.

## Troubleshooting

### No 5.1 audio after installation

- Ensure the extension is enabled in `edge://extensions/`
- Verify the Netflix content supports 5.1 audio (not all titles do)
- Check that your audio system is properly configured for 5.1 output
- Try refreshing the Netflix page or restarting the browser

### Extension not loading

- Make sure Developer mode is enabled in Edge extensions settings
- If installed from source, verify the folder location hasn't been moved or deleted
- Check the browser console for any error messages

## Updating the Netflix player

The extension replaces Netflix's player script with a patched copy, `cadmium-playercore.js`. When Netflix releases a new player, rebuild that copy:

1. Download the new `cadmium-playercore-<version>.js` from Netflix (open a title in Edge, then find the file in the Network tab of DevTools).
2. Run `node tools/patch-player.js <path-to-downloaded-file>`. This needs Node.js.
3. Reload the extension in `edge://extensions/` and check that a 5.1 title plays in 5.1. Press Ctrl+Alt+Shift+D during playback to show Netflix's stats overlay, which lists the audio format.

The script formats the download with Prettier and then makes these changes:

- Adds `heaac-5.1-dash` to the audio formats the player requests.
- Sets the buffering values used since version 1.2.0 (`maxPrebufSize`, `minPrebufSize`, `minRequiredBuffer`, `defaultThroughput`, `minInitVideoBitrate`, `minAcceptableVideoBitrate`, `paceRateSelectorAlgorithm` and `clientPacingParams`).

If Netflix changes any of that code, the script stops and names the change it couldn't make, rather than writing a partly patched file.

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Disclaimer

This extension is not affiliated with, endorsed by, or sponsored by Netflix, Inc. Use at your own discretion. This tool is provided for educational and personal use purposes only.

## Author

Shyam Sangeeth

## Version

1.3.0