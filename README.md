# Stockbit Dark Mode 🌙

A lightweight Chrome/Edge (Manifest V3) browser extension that applies a polished, eye-friendly dark theme to [stockbit.com](https://stockbit.com/), with a one-click toggle that remembers your preference.

## Features

- **Whole-page dark theme** — uses a smart inversion so every panel, table, and dropdown is dark, even though Stockbit hardcodes its text colors.
- **Colors preserved** — a `hue-rotate(180deg)` keeps greens green and reds red, so gain/loss prices stay clear; photos, avatars, logos, and charts are re-inverted to look normal.
- **No white flash** — the theme is applied at `document_start` before the page paints.
- **Instant toggle** — flip dark mode on/off from the popup; the active tab updates immediately.
- **Preference is remembered** and synced across your stockbit tabs via `chrome.storage.sync`.

## Install (Load Unpacked)

1. Open `chrome://extensions` (or `edge://extensions`).
2. Enable **Developer mode** (top-right).
3. Click **Load unpacked** and select this folder:
   `stockbit-darkmode`
4. Open [https://stockbit.com/](https://stockbit.com/) — dark mode is on by default.
5. Click the extension icon to toggle it on/off.

## Files

| File                      | Purpose                                                          |
| ------------------------- | ---------------------------------------------------------------- |
| `manifest.json`           | Extension config (MV3), permissions, content script registration |
| `darkmode.css`            | The dark theme, gated behind `html[data-sb-dark="on"]`           |
| `content.js`              | Applies the theme attribute and listens for toggle changes       |
| `popup.html` / `popup.js` | Toggle UI and logic                                              |
| `icons/`                  | Extension icons (16/48/128px)                                    |

## How it works

The content script sets a `data-sb-dark="on"` attribute on `<html>`, and every rule in `darkmode.css` is scoped under it, so toggling just adds/removes the attribute — no reload required.

Because Stockbit (Next.js + styled-components) hardcodes most text colors (e.g. `#333333`), per-element overrides can't reliably catch them — that produced the dark-text-on-dark-background problem. Instead the stylesheet:

1. **Inverts the whole page** (`filter: invert(...)`) so white surfaces become dark and dark text becomes light.
2. **Rotates the hue 180°** so colors land back near their originals (green stays green, red stays red).
3. **Re-inverts media** — images, video, canvas charts, avatars, and logos — so they render normally. Inline icon SVGs use `currentColor` and are deliberately left alone.

The preference lives in `chrome.storage.sync`, and a direct message gives the active tab zero-lag feedback.

## Customizing

Tune the look by editing the two `filter` values at the top of `darkmode.css`:

- The page-level filter on `html[data-sb-dark="on"]` — adjust `invert()` (0.85–1), `brightness()`, and `contrast()` for a softer or harsher dark.
- The media re-inversion filter — keep its `invert(1) hue-rotate(180deg)` so images stay true to color.

## Notes

- Only requests access to `stockbit.com` domains and the `storage` permission.
- If an icon or image ever looks wrong (too bright/inverted), add its selector to either the re-invert block or a `filter: none` exception in `darkmode.css`.
