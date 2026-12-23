# Cue — Chrome Command Palette

[![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue?style=flat-square)](manifest.json)
[![Version](https://img.shields.io/badge/version-1.2.0-informational?style=flat-square)](manifest.json)
[![GitHub Stars](https://img.shields.io/github/stars/rayjosong/cue-chrome-palette?style=flat-square&logo=github&label=Stars)](https://github.com/rayjosong/cue-chrome-palette)
[![Open Issues](https://img.shields.io/github/issues/rayjosong/cue-chrome-palette?style=flat-square&logo=github&color=0969da)](https://github.com/rayjosong/cue-chrome-palette/issues)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy_Me_A_Coffee-FFDD00?style=flat-square&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/crimpkey)

A fast, no-frills Manifest V3 command palette for Google Chrome (`⌘⇧K` / `Ctrl+Shift+K`) — no account, no integrations, tabs, bookmarks, and history never leave Chrome. Built for company computers as much as personal ones. Featuring Dark Indigo Glass & Adaptive Light UI, MRU tab switching, interactive tab groups, custom bangs, and optional Chrome theme switching.

[![Cue 16:9 Desktop Demo](docs/demo/cue-demo-16x9.gif)](docs/demo/cue-demo-16x9.mp4)

> **Watch the full 39s demo** ([Full 1080p MP4 with audio](docs/demo/cue-demo-16x9.mp4) · [9:16 Instagram Story cut](docs/demo/cue-demo-insta-story-9x16.mp4)): introducing Cue, closing duplicate tabs in one keystroke, consolidating scattered tab groups into one window while separating ungrouped tabs, folding & unfolding tab groups, assigning any tab to a group with `⌘G`, and pinning/muting/reloading tabs via `⌘K` Quick Actions — all running locally in Chrome.

---

## Favourite Use Cases

See **[Favourite Use Cases](docs/FAVOURITE_USECASES.md)** for everyday power workflows (deduping, auto-grouping, tab suspension, Markdown/clean URL export, bookmark archiving, tab splitting, website cleanup) and CI/CD documentation.

---

## UI & Appearance

### Dark Indigo Glass
![Dark Indigo Glass](docs/screenshots/01-overview-dark.png)

### Adaptive Light Mode
![Adaptive Light Mode](docs/screenshots/08-light-theme.png)

---

## Features & UX

### Bang Search Templates (`gh <query>`)
![Bang Search](docs/screenshots/02-bang-search.png)

### Fuzzy Search & Match Highlighting
![Fuzzy Search](docs/screenshots/03-fuzzy-search.png)

### Interactive Tab Group Picker (`⌘G`)
![Tab Group Picker](docs/screenshots/04-tab-group-picker.png)

### Commands, Domain Actions & Duplicate Cleanup (`>`)
![Commands Mode](docs/screenshots/05-commands-mode.png)

### Secondary Actions Popover (`⌘K`)
![Secondary Actions Popover](docs/screenshots/06-actions-popover.png)

### Chrome Theme Switcher (`/t`) & Inline Toasts
![Chrome Theme Switcher](docs/screenshots/07-theme-switcher.png)

### Quick Links & Bangs Options
![Options Page](docs/screenshots/09-options-page.png)

---

## Shortcuts & Prefixes

| Shortcut | Action |
| :--- | :--- |
| `⌘⇧K` / `Ctrl+Shift+K` | Toggle palette |
| `Tab` / `Shift+Tab` | Cycle filter chips (or group colors) |
| `⌘K` / `Ctrl+K` | Actions menu |
| `⌘⌫` / `Ctrl+Bksp` | Close tab |
| `⌘G` / `Ctrl+G` | Add tab to group |
| `⌘P` / `Ctrl+P` | Pin / unpin tab |
| `⌘M` / `Ctrl+M` | Mute / unmute tab |
| `⌘D` / `Ctrl+D` | Duplicate tab |
| `Esc` | Exit sub-mode / close |

| Prefix | Mode |
| :--- | :--- |
| `>` | Commands & `chrome://` pages |
| `@` | Open tabs |
| `*` | Bookmarks |
| `/h` | History (30 days) |
| `/g` | Tab groups |
| `/c` | Recently closed |
| `/a` | Archived tabs (persistent, like Arc) |
| `/t` | Chrome themes (optional — needs the `management` permission, granted in Options) |

---

## Privacy & Permissions

- **No account, no sign-in, no analytics.** Cue runs entirely on your device — tabs, bookmarks, and history never leave Chrome.
- **No third-party integrations, by design.** No Notion, Figma, Google Docs, or any other service is connected. Browsing data stays in the browser.
- **Minimal permissions.** The extension asks only for what the palette needs: tabs and tab groups to switch and organise, sessions for recently closed tabs, bookmarks and history to search, storage for your settings and bangs, scripting with activeTab to show the palette on the current page, and downloads for exporting tab lists. Chrome theme switching (`/t`) is opt-in: it needs the `management` permission, which can also enable or disable other extensions, so it is requested only when you enable theme switching in Options — everything else works without it.

---

## Install

**[Install Cue from the Chrome Web Store](https://chromewebstore.google.com/detail/mpkemhehjnialjnjjckpgkkefljdiogm)** — one click, auto-updates.

Then press **`⌘ + Shift + K`** (or **`Ctrl + Shift + K`**) on any page, or click the toolbar icon on `chrome://` pages.

### From source (developers)

1. Download the latest `cue-chrome-palette-v*.zip` from the [Releases](https://github.com/rayjosong/cue-chrome-palette/releases) page and unzip it (or clone this repository).
2. Open `chrome://extensions` in Google Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the unzipped folder.

## Feedback, Issues & Support

[![Star on GitHub](https://img.shields.io/badge/Star_on_GitHub-24292e?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rayjosong/cue-chrome-palette)
[![Report an Issue](https://img.shields.io/badge/Report_an_Issue-0969da?style=for-the-badge&logo=github&logoColor=white)](https://github.com/rayjosong/cue-chrome-palette/issues)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy_Me_A_Coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/crimpkey)

> [!TIP]
> **In-app quick access:** You can also jump straight to GitHub, Issues, or Buy Me a Coffee directly from inside Cue:
> - Click the footer icons at the bottom of the palette
> - Run `> github`, `> report issue`, or `> coffee` from the command bar
> - Navigate to **Options → About, Feedback & Share**

## Tests

```bash
node --test tests/*.test.js
```


