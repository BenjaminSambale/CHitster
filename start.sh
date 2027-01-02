#!/bin/bash
# Starts CHitster on this computer and opens it in the browser.
# The address has to be "localhost": YouTube plays nothing at all if the page is opened directly as a file,
# and it blocks most recordings if the page is served from a bare IP address (http://192.168...).
cd "$(dirname "$0")" || exit 1
port=${1:-8765}
echo "Ohrakel is running at http://localhost:$port/ (press Ctrl+C to stop)"
(sleep 1; xdg-open "http://localhost:$port/" >/dev/null 2>&1) &
exec python3 -m http.server --bind localhost "$port"
