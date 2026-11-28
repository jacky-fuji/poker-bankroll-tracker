# Poker Bankroll Tracker

A personal **live cash-game** session tracker that runs as a **Progressive Web App (PWA)** and works **fully offline**. All records are stored **only in your browser's localStorage** — no account, no server, no sync.

Built for live low-stakes cash games (**$1/$3 and $2/$5**). Mobile-first, portrait layout, designed for quick one-handed entry while seated at the table.

## Features

- **Live session tracking** — pick a venue preset and stakes, enter the buy-in, and play. A running timer and estimated stack/profit update as you log events.
- **Quick +/− entry** — log pot swings as they happen (+$240 / −$120) with amount chips or a keypad, plus an optional one-line memo. Your estimated stack is the running total; a stack snapshot re-anchors the estimate to your actual chips whenever you count them.
- **Rebuys, memos, breaks in the flow** — rebuys add to total buy-in; memos support quick tags （好調 / 卓が良い / ミス / 眠い / チルト注意）.
- **End with one number** — the cash-out field is prefilled with your estimated stack; correct it if it differs and the session's profit, duration, $/hour and bb/hour are computed automatically.
- **Charts**
  - Cumulative profit line with peak line and drawdown shading, plus max drawdown as a headline stat (with a drawdown-only view)
  - Per-session profit bars, monthly bars, venue and stakes comparison bars
  - Calendar heatmap (GitHub-style) of daily profit — tap a day to jump to its sessions
- **History** — session list with filters, full event log per session, manual entry for sessions played without the app, edit and delete.
- **Stats** — total profit, overall $/hour and bb/hour, win-session rate, total hours, best/worst session, breakdowns by venue and by stakes.
- **Data safety** — CSV export of all sessions, and full JSON backup export/import (restore), because localStorage lives and dies with the browser.
- **Sample data** — a button in Settings loads 4 sample sessions (~200 hands, +$215 total) so you can see every chart populated; delete them any time.

## Data & privacy

Everything is stored in `localStorage` on the device/browser you use. Clearing browser data deletes your records — export a JSON backup regularly. Nothing is sent anywhere.

## Run it

Any static host works. For GitHub Pages: enable Pages for this repository (Settings → Pages → Deploy from a branch → `main` / root), then open the published URL once and add it to your home screen. After the first load, the service worker (`sw.js`) caches the app shell so it opens offline.

Locally:

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app (UI + logic), single file |
| `sw.js` | Service worker: cache-first app shell for offline use |
| `manifest.webmanifest` | PWA manifest (standalone, portrait) |
| `icon.svg` | App icon |

## Notes

- Amounts are whole dollars. Hourly rates are shown to one decimal.
- The in-session estimated stack is an estimate: missed +/− entries drift it. The cash-out you enter at the end is always the source of truth for profit.
- Japanese UI.

## License

Personal use. Provided as-is, without warranty.
