'use strict';
// Sprache der Oberfläche, Deutsch oder Englisch. Wird im Kopf der Seite geladen, damit nichts umspringt.
//   Feste Texte stehen in index.html doppelt, mit lang="de" und lang="en". stil.css blendet eine Fassung aus.
//   Texte aus den Skripten: sag(deutsch, englisch)
//   Werktitel, Namen und Anmerkungen der Karten: englisch.js

const speicher = {
  lies(k, ersatz) { try { return JSON.parse(localStorage.getItem('chitster.' + k)) ?? ersatz; } catch { return ersatz; } },
  schreib(k, w) { try { localStorage.setItem('chitster.' + k, JSON.stringify(w)); } catch { /* ohne Speicher geht es auch */ } },
};

// Ohne eigene Wahl entscheidet die Sprache des Browsers.
let SPRACHE = speicher.lies('sprache', null);
if (SPRACHE !== 'de' && SPRACHE !== 'en') SPRACHE = /^de\b/i.test(navigator.language) ? 'de' : 'en';
document.documentElement.lang = SPRACHE;

const sag = (de, en) => SPRACHE === 'en' ? en : de;
