#!/bin/bash
# Startet CHitster auf diesem Rechner und öffnet es im Browser.
# Die Adresse muss "localhost" lauten: Direkt als Datei geöffnet spielt YouTube gar nichts ab,
# und unter einer nackten IP-Adresse (http://192.168...) sperrt es die meisten Aufnahmen.
cd "$(dirname "$0")" || exit 1
port=${1:-8765}
echo "CHitster läuft unter http://localhost:$port/ (Beenden mit Strg+C)"
(sleep 1; xdg-open "http://localhost:$port/" >/dev/null 2>&1) &
exec python3 -m http.server --bind localhost "$port"
