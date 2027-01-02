# CHitster

Ein Musikquiz mit klassischer Musik von 1600 bis 1951. Ihr hört ein Stück und sortiert es in eine Zeitleiste ein, oder ihr erkennt es schneller als die anderen.

**Spielen:** https://sambale.be/CHitster/

- Drei Ausgaben: „Klassik“ (348 Stücke), „Nur Opern“ (230) und „Nur Klavier“ (206), jeweils in drei Stufen: nur Ohrwürmer, nur bekannte oder alle Stücke
- Drei Spielarten:
  - **Original:** jedes Team hat eine eigene Zeitleiste, mit Chips und Einspruch
  - **Alle zusammen:** eine gemeinsame Zeitleiste, alle Teams legen dasselbe Stück
  - **Stopp!:** ohne Zeitleiste, wer das Stück zuerst erkennt, nennt Komponist, Werk oder beides
- Ein bis acht Teams an einem Gerät
- Oberfläche und Werktitel auf Deutsch oder Englisch, umschaltbar oben rechts

Die Musik kommt von YouTube, dafür ist eine Internetverbindung nötig. Auf dem eigenen Rechner startet das Spiel unter Linux mit `./start.sh`. Auf anderen Systemen im Ordner `python3 -m http.server --bind localhost 8765` ausführen (unter Windows `python` statt `python3`) und http://localhost:8765/ öffnen. Direkt als Datei geöffnet spielt YouTube nichts ab.

Die Stücke stehen in `stuecke.js`, `opern.js` und `klavier.js`, eine Zeile pro Karte. Das Format ist am Anfang von `stuecke.js` beschrieben. Die englischen Titel entstehen daraus in `englisch.js`, teils über Regeln, teils über ein Wörterbuch.

Privates, nichtkommerzielles Projekt, angeregt durch das Kartenspiel [Hitster](https://hitstergame.com/) von Jumbo. Es besteht keine Verbindung zum Verlag. Wer mit Popmusik und echten Karten spielen will, ist beim Original richtig.

Fremde Bestandteile: Schriften Bodoni Moda und Figtree (SIL Open Font License, siehe `schrift/`).
