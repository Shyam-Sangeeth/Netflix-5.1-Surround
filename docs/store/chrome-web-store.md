# Chrome Web Store listing

Listing: https://chromewebstore.google.com/detail/51-surround-for-netflix/cllnkgdfinglhhajmjnjohpinioklfde

Text and answers for the Chrome Web Store developer dashboard. Upload `dist/Netflix-5.1-Surround-v<version>.zip`, built
with `node tools/package.js`.

## Store listing tab

**Description**

```
Netflix plays only stereo audio in Chrome, even when the title has a 5.1 soundtrack. This extension makes the Netflix player ask for the 5.1 audio track, so you hear full 5.1 surround sound on a 5.1 speaker system or headphones.

How it works: the extension replaces Netflix's player script with a copy that also requests the 5.1 (HE-AAC) audio format, and uses HE-AAC for stereo tracks too, so you can switch between 5.1 and stereo while a title plays. Nothing else about Netflix changes, and there is nothing to set up.

To check it's working, press Ctrl+Alt+Shift+D while a title plays. Netflix's stats overlay opens, and its Audio Track line should say Channels: 5.1. Not every title has 5.1 audio.

It also works in Microsoft Edge and the Windows Netflix app.

The extension collects no data and makes no network requests of its own.

This extension is not affiliated with, endorsed by, or sponsored by Netflix, Inc.

Source code: https://github.com/Shyam-Sangeeth/Netflix-5.1-Surround
```

- **Category:** Entertainment
- **Language:** English
- **Store icon:** `icons/icon128.png`
- **Screenshots (1280x800):** `docs/store/screenshot-*.png`
- **Small promo tile (440x280):** `docs/store/promo-tile-440x280.png`
- **Marquee promo tile (1400x560):** `docs/store/promo-tile-1400x560.png`
- **Homepage URL:** https://github.com/Shyam-Sangeeth/Netflix-5.1-Surround
- **Support URL:** https://github.com/Shyam-Sangeeth/Netflix-5.1-Surround/issues

## Privacy practices tab

**Single purpose**

```
Enables 5.1 surround sound audio on Netflix by making the Netflix player request the 5.1 audio track.
```

**declarativeNetRequest and declarativeNetRequestWithHostAccess**

```
Used to redirect Netflix's player script (cadmium-playercore) to the patched copy packaged with the extension, which requests the 5.1 audio format. These are the extension's only network rules.
```

**Host permissions** (`assets.nflxext.com`, `a.nflxso.net`, `www.netflix.com`)

```
assets.nflxext.com and a.nflxso.net are the servers Netflix loads its player script from; the redirect rule needs access to them. www.netflix.com is where the patched player runs and where the content script reloads the page once when a title opens, so subtitles are sized correctly.
```

**Remote code:** No, I am not using remote code. All code, including the patched player script, is in the package.

**Data usage:** don't tick any of the data types. Tick all three certifications (no selling, no unrelated use, no creditworthiness use).

**Privacy policy URL:** not needed, because no user data is collected.
