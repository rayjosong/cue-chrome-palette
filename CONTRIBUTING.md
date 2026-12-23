# Contributing to Cue

Thanks for helping improve Cue, a fast command palette for Chrome tabs,
bookmarks, history, and custom bang shortcuts. Anyone can fork this repository
and open a pull request against `main`. Only the maintainer can merge.

## Before you start

- For a bug fix or small improvement, open a pull request directly.
- For a new feature, a new Chrome permission, or anything that changes what
  data Cue touches, open an issue first so we can agree on the approach.
- Cue's privacy line is not negotiable: tabs, bookmarks, and history never
  leave Chrome. Pull requests that add analytics, tracking, or network calls
  sending user data anywhere will not be merged.
- Security vulnerabilities do not belong in public issues or pull requests.
  Follow [SECURITY.md](SECURITY.md) instead.

## Local setup

Cue is a plain Manifest V3 extension with no build step and no dependencies.

1. Fork and clone the repository.
2. Open `chrome://extensions`, enable Developer mode, and choose
   "Load unpacked", selecting the cloned folder.
3. After editing code, reload the extension on `chrome://extensions` and
   test with the keyboard shortcut (Cmd+Shift+K on macOS, Ctrl+Shift+K
   elsewhere).

## Checks

CI runs on Node.js 22. Run the same checks before opening a pull request:

```sh
for f in *.js tests/*.js; do node --check "$f"; done
node --test tests/*.test.js
```

Add or update tests in `tests/` when you change behaviour in
`palette-core.js`, `background.js`, or the manifest.

## Pull requests

- Branch from `main` in your fork and target `main` here.
- Keep each pull request to one focused change.
- Describe what changed, why, and how you tested it. Include before/after
  screenshots for UI changes.
- Expect review from the code owner; merging is maintainer-only.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
