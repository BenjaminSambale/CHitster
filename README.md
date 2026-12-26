# CHitster

Ein Musikquiz mit klassischer Musik von 1600 bis 1951. Ihr hört ein Stück und sortiert es in die eigene Zeitleiste ein. Wer zuerst genug Karten richtig gelegt hat, gewinnt.

**Spielen:** https://sambale.be/CHitster/

- Drei Ausgaben: „Klassik“ (348 Stücke), „Nur Opern“ (230) und „Nur Klavier“ (206), jeweils auch nur mit den bekannten Stücken
- Ein bis acht Teams an einem Gerät
- Unter „Karten drucken“ gibt es Bögen mit QR-Codes zum Ausschneiden

Die Musik kommt von YouTube, dafür ist eine Internetverbindung nötig. Auf dem eigenen Rechner startet das Spiel mit `./start.sh`.

Die Stücke stehen in `stuecke.js`, `opern.js` und `klavier.js`, eine Zeile pro Karte. Das Format ist am Anfang von `stuecke.js` beschrieben.

Privates, nichtkommerzielles Projekt, angeregt durch das Kartenspiel Hitster und ohne Verbindung zu dessen Verlag.

Fremde Bestandteile: [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) von Kazuhiko Arase (MIT), Schriften Bodoni Moda und Figtree (SIL Open Font License, siehe `schrift/`).
