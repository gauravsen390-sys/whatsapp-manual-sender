# WhatsApp 1-by-1 Manual Sender & Pacing Helper

Safe, anti-ban manual WhatsApp outreach desktop app built with **Electron**. Uses official `https://wa.me/` links (no bots, no unofficial WhatsApp Web automation).

## Features
- **Contact Importer**: Paste `Name, Phone` or tab-separated `Name \t Phone` (supports commas in names and quoted CSV), or upload `.csv` / `.txt` / `.tsv` files.
- **Auto-Clean Phone Numbers**: Strips spaces, dashes, and `+`, removes leading `0` on 11-digit numbers, and prepends configurable default country code (`91`).
- **3 Editable Hindi Templates & Rotation**: Supports `{name}` placeholder and rotates across active templates automatically.
- **Anti-Ban Time & Batch Pacing**: Configurable cooldown timer (default `25s`) that locks send buttons between messages, plus batch break reminder (default every `10` messages) for a 15–20 minute break.
- **1-by-1 Send Table & Local Persistence**: Live message preview, `Open WhatsApp` (`wa.me`) button, `Mark Sent / Mark Pending` toggle, `Reset Sent Status`, `Clear All`, and `Total | Sent | Pending` summary bar. Progress is saved locally in Electron's `userData` JSON file (`whatsapp-sender-state.json`) and mirrored to `localStorage`.

## Run on Termux (Android — Zero Dependencies)
No `npm install` or `pnpm install` needed:
```bash
node src/termux-server.js
```
Or run `./start-termux.sh` and open `http://127.0.0.1:4567` in your phone's browser. Clicking **Open WhatsApp** will launch WhatsApp directly on your phone, and progress is saved to `whatsapp-sender-state.json`.

## Build Windows `.exe` (on Windows)
```bash
pnpm install
pnpm test
pnpm run build:win
```
The Windows installer and portable `.exe` will be generated inside `dist/`.

To run directly in development mode on Windows/macOS/Linux:
```bash
pnpm start
```

Or push to GitHub and run the included `.github/workflows/build-windows.yml` workflow to download the `.exe` artifact directly.
