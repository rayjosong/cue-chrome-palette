# Changelog

All notable changes to Cue are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and Cue follows
semantic versioning.

## [Unreleased]

### Changed

- Removed the always-on `<all_urls>` content script (ADR 0001). `content.js`
  is now injected on demand via `scripting` + `activeTab` only when Cue is
  invoked, so no Cue script is resident on any page. Tradeoffs: first open
  per tab is slightly slower, and in-page toast confirmations no longer
  show. Requires a manual Cmd+Shift+K, toolbar, and restricted-page check
  on a real machine before shipping.

### Added

- Chrome Web Store screenshots exported at 1280x800 in
  `docs/screenshots/store/` (overview, fuzzy search, bang search, tab group
  picker, light theme).

## [1.2.0] - 2026-12-13

### Added

- Toolbar icon opens the centered overlay on normal pages, with a warning
  when the toggle shortcut is unbound or conflicting. The popup remains the
  fallback on restricted pages such as `chrome://`.
- Create a new tab group with the current tab directly from the palette.
- Fold / unfold all tab groups in one command.
- Arc-style tab unload / archive, plus GitHub and support quick links.
- Toggle vertical sidebar layout command.
- Extension icons (16/48/128px) declared in the manifest.

### Changed

- Improved search matching, ranking, and history results.
- Light/dark iframe transparency fixes for the palette overlay.

## [1.1.0] - 2026-12-06

Initial Chrome Web Store release.

### Added

- Command palette (Cmd+Shift+K / Ctrl+Shift+K) for switching tabs with
  most-recently-used ordering, plus close, pin, mute, duplicate, and tab
  group actions.
- Fuzzy search across open tabs, bookmarks, and recent history.
- Tab group viewing, jumping, and assignment from the palette.
- Custom bang shortcuts and quick links, editable in Options.
- Commands mode (`>`) for tab cleanup, deduping, and `chrome://` pages.
- Optional Chrome theme switching, off by default and enabled in Options
  via the optional `management` permission.
- No account, no sign-in, no analytics: tabs, bookmarks, and history never
  leave Chrome.
