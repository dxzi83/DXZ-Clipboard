# DXZ Clipboard

**Save what you copy. Find it when you need it.**

DXZ Clipboard is an extension for Chromium-based browsers (Brave, Chrome, Edge…) that keeps a local history of the text, code, links and images you copy. No accounts, no cloud and no telemetry: everything stays in your browser.

**Version 1.0** · Manifest V3 · **English** / [Español](README.es.md) · [GPL-3.0](LICENSE) + [trademark notice](TRADEMARK.md)

[**Install DXZ Clipboard**](https://chromewebstore.google.com/detail/oolcpekdondnkbnojhdhgidcijjelnmn)

<img src="docs/images/history-en.png" width="390" alt="DXZ Clipboard history in English, with text, link and image cards, tags and search">

## Features

### History and organization

- Saves **text, code, links and images** from the clipboard, together with the source website, its icon and the date.
- **Search** across text, title, note, tag or website.
- **Combinable filters** by date (today, 7 or 30 days, specific day with during/before/after mode), type (text, code, link, image), website, items (favorites or non-favorites) and tags, plus an age-order selector.
- **Favorites**, **pin to top**, **colored tags** (with a manager to create, rename and delete them), **notes** and **sensitive items** that blur when the mouse is not over them.
- Copy an item back to the clipboard (it moves to the top again), open the link or source page, download images, zoom them and edit their text.
- **Multi-select** to add or remove favorites and tags, or delete in bulk, with **Undo**.
- **Export and import** JSON backups.

### Capture and clipboard

- Detects what you copy inside the browser and, when **Detect outside the browser** is enabled, also what you copy in other applications and screenshots. The clipboard is checked every second.
- With **Detect outside the browser** off, only copies made inside the browser are saved (pages, address bar or internal pages).
- **Detect images** (on by default) saves copied images; choose between **Save space** (recompresses images larger than 4 MB) and **Keep originals**.
- **Password protection**: with “Detect password fields” off (the default), text copied from a password field is not saved.
- **Clean links**: removes tracking parameters (`utm_*`, `fbclid`, `gclid`, `igsh`…) when you copy a link and leaves the clean version on the clipboard.
- **Repair embeds**: converts X/Twitter links to FxTwitter, TikTok links to TikTokFix and Instagram links to ogInstagram to improve previews in Discord, WhatsApp, Telegram and other apps.

### Link previews

- Fetches the real image for **YouTube, X/Twitter, TikTok, Instagram, Reddit and Spotify** links.
- Preview images are only attached to copied links, never to plain text.

### Control and privacy

- **Pause history**: stops saving without losing anything; the header shows “History paused”.
- **Turn off extension**: stops capture and every automatic task (retention, previews and backups). History, tags, favorites, notes and settings are kept, and you can still browse and manage everything manually. When you turn it back on, the previous pause state is restored.
- **Exclude sites**: nothing from the domains you list is saved (one per line).
- **Automatic retention**: storage limit and optional deletion after 7, 30 or 90 days; favorites and pinned items are always kept.
- **Automatic backup** every 7 or 30 days to your Downloads folder.
- No analytics, ads, accounts or author-operated servers. See [PRIVACY.md](PRIVACY.md).

### Interface

- **Spanish and English** with instant switching from Settings → Interface; follows the browser language by default.
- **Dark or light theme** and **three window sizes**: Small (400 × 540), Medium (480 × 570) and Large (540 × 600).
- **Extension-controlled animations**, with a master switch and separate **Interface** and **Items** controls.
- **On-page copy notifications** (optional).
- **Middle mouse button** action: delete the item or open the copied link.
- Animated selects and panels, status messages and built-in help tips.

## Screenshots

| Filters | Settings → Interface |
| --- | --- |
| <img src="docs/images/filters-en.png" width="390" alt="Filters panel for date, type, website, items and tags"> | <img src="docs/images/settings-ui-en.png" width="390" alt="Interface settings: language flags, theme, window size, notifications and animations"> |

| Settings → Tools |
| --- |
| <img src="docs/images/settings-tools-en.png" width="390" alt="Tools: middle button, clean links, repair embeds and shortcuts"> |

## Installation

### Chrome Web Store (recommended)

1. Open the [DXZ Clipboard page on Chrome Web Store](https://chromewebstore.google.com/detail/oolcpekdondnkbnojhdhgidcijjelnmn).
2. Click **Add to Chrome** and confirm.

Updates are delivered automatically. It works in Chrome, Brave, Edge, Opera and other Chromium-based browsers that support Chrome Web Store extensions.

### Manual installation from GitHub

The extension needs no build step or dependencies: the repository files are the ready-to-load extension.

1. Download the latest release from [Releases](https://github.com/dxzi83/DXZ-Clipboard/releases) (or download the repository as a ZIP and extract it).
2. Open `brave://extensions` or `chrome://extensions` in your browser.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the folder containing `manifest.json`.
5. Pin the DXZ Clipboard icon to the toolbar if you want to open it with one click.

To update from the repository, replace the files and click the **Reload** button on the extension card.

## Usage

- Copy text or an image as usual: it appears in the history and, if notifications are enabled, an on-page notice is shown.
- Open the popup with **Ctrl + .** (**⌘ + .** on Mac) or by clicking the extension icon.
- Hover a card to reveal its actions: copy, open source, favorite, download image, delete and **More options** (three dots) to edit text, tags, note, pin or mark as sensitive.
- Use the search bar and the filter button to narrow down the history.
- The header gives you favorites, multi-select, pause and settings. The power button lives inside Settings, to the right of the tabs.
- **Turn off** stops capture and automatic tasks without deleting anything; **Pause** only stops capture.

## Keyboard shortcuts

| Action | Default shortcut | Where to change it |
| --- | --- | --- |
| Open DXZ Clipboard | `Ctrl + .` (`⌘ + .` on Mac) | Browser shortcuts page |
| Pause / resume history | Unassigned | Browser shortcuts page |
| Disable / enable extension | Unassigned | Browser shortcuts page |
| Delete history | Unassigned | Browser shortcuts page |

Configure shortcuts at `brave://extensions/shortcuts` or `chrome://extensions/shortcuts`, or from **Settings → Tools → Shortcuts**. Some combinations are reserved by the browser.

## Permissions

| Permission | Why it is needed |
| --- | --- |
| `storage` and `unlimitedStorage` | Store history, settings and IndexedDB images beyond the usual quota. |
| `clipboardRead` and `clipboardWrite` | Read what you copy and copy history items back to the clipboard. |
| `offscreen` | Watch the clipboard while the popup is closed. |
| `scripting` | Re-inject the copy detector into already-open tabs after installing or updating. |
| `favicon` | Show the source website's icon. |
| `downloads` | Save backups and downloaded images. |
| `alarms` | Check scheduled retention and backups. |
| `<all_urls>` (host permissions and content scripts) | Detect copies and page metadata on any website, show notices and fetch link previews. |

Every permission and external request is detailed in [PRIVACY.md](PRIVACY.md).

## Privacy

Your history is stored in `chrome.storage.local` and images in IndexedDB, inside your browser profile. Backups and images you download go to your Downloads folder.

The extension only contacts external services to fetch **previews for copied links** (YouTube, FxTwitter, TikTok, Instagram, Reddit and Spotify) and so the browser can load the associated images or icons. There is no analytics, advertising, accounts or author-operated server, and all code ships inside the package.

You can delete your history, individual items or all data by uninstalling the extension. Learn more in [PRIVACY.md](PRIVACY.md).

## Project structure

```text
DXZ-Clipboard/
├─ manifest.json          MV3 manifest and shortcuts
├─ background.js          Service worker: history, save queue, previews, retention and backups
├─ offscreen.html/.js     Clipboard watcher outside the popup
├─ content.js             Copy detection, notices and page metadata
├─ popup.html/.css/.js    UI: history, filters, settings and tag manager
├─ shared.js              Shared helpers and image IndexedDB
├─ theme.js               Early theme, size and animation setup
├─ i18n/                  UI strings (es.js, en.js, i18n.js)
├─ _locales/              Manifest description and shortcuts (es, en)
├─ icons/                 Extension icons
├─ docs/images/           Documentation screenshots
├─ docs/store/            Chrome Web Store screenshots and promotional images
├─ PRIVACY.md
├─ TRADEMARK.md
└─ LICENSE                GPL-3.0
```

### Development notes

- There is no build step or dependency: edit the files and reload the extension in the browser.
- When adding UI strings, add the same key to both `i18n/es.js` and `i18n/en.js`. Manifest strings belong in `_locales/es` and `_locales/en`.
- Animations must respect the extension's own **Animations** setting (`data-anim`, `data-anim-ui`, `data-anim-items`), not the OS `prefers-reduced-motion` preference.
- If you change what data is stored or which requests are made, document it in [PRIVACY.md](PRIVACY.md).

## License and brand

The code is distributed under the **GNU GPL v3.0**; see [LICENSE](LICENSE). You may use, modify and redistribute the code in compliance with the license, including the obligation to publish the source code of modified versions you distribute.

The **DXZ Clipboard** name, its logo and the icons in `icons/` are not licensed for identifying modified versions. If you publish a fork or modified version, use a different name and icon, state that it is based on DXZ Clipboard and do not imply official endorsement. See [TRADEMARK.md](TRADEMARK.md).

## Links

- [Chrome Web Store](https://chromewebstore.google.com/detail/oolcpekdondnkbnojhdhgidcijjelnmn)
- [Privacy policy](PRIVACY.md)
- [Trademark notice](TRADEMARK.md)
- [Releases and downloads](https://github.com/dxzi83/DXZ-Clipboard/releases)
- [Issues](https://github.com/dxzi83/DXZ-Clipboard/issues)
