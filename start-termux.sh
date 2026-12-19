#!/usr/bin/env bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

PORT="${PORT:-4567}"
URL="http://127.0.0.1:${PORT}"

if command -v termux-open-url >/dev/null 2>&1; then
  (sleep 1 && termux-open-url "$URL") &
fi

exec node src/termux-server.js
