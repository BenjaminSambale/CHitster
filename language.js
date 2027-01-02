'use strict';
// Language of the interface, German or English. Loaded in the head of the page, so that nothing flickers.
//   Fixed texts appear twice in index.html, with lang="de" and lang="en". style.css hides one of them.
//   Texts from the scripts: tr(german, english)
//   Composers, titles and notes: pieces.js, opera.js, piano.js

const storage = {
  read(k, fallback) { try { return JSON.parse(localStorage.getItem('chitster.' + k)) ?? fallback; } catch { return fallback; } },
  write(k, v) { try { localStorage.setItem('chitster.' + k, JSON.stringify(v)); } catch { /* works without storage, too */ } },
};

// Earlier versions stored everything under German names. Converts settings and a running game once.
(() => {
  const ENTRIES = { spiel: 'game', namen: 'names', stufen: 'levels', ausgabe: 'edition', modus: 'mode', gehoert: 'heard', sprache: 'language' };
  const KEYS = {
    modus: 'mode', karten: 'cards', chips: 'tokens', punkte: 'points', ziel: 'goal', stufe: 'level', ausgabe: 'edition', dran: 'current',
    runde: 'round', stapel: 'deck', nr: 'number', platz: 'slot', einspruch: 'challenges', waehlt: 'choosing', benannt: 'named', alt: 'previous',
    richtig: 'correct', gewinner: 'cardWinner', gekauft: 'bought', leiste: 'timeline', wahl: 'choices', richtige: 'correctTeams', ruft: 'caller',
    treffer: 'hits', komponist: 'composer', werk: 'work', komponisten: 'composers', werke: 'works', zusammen: 'together', stopp: 'stop',
  };
  const VALUES = {
    klassik: 'classical', opern: 'opera', klavier: 'piano', zusammen: 'together', stopp: 'stop',
    hoeren: 'listening', aufgeloest: 'revealed', ende: 'end', gestoppt: 'stopped', antwort: 'answer',
  };
  const convert = (v, key) => Array.isArray(v) ? v.map(x => convert(x))
    : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [KEYS[k] ?? k, convert(x, k)]))
    : ['modus', 'ausgabe', 'phase'].includes(key) ? VALUES[v] ?? v : v;
  for (const [before, now] of Object.entries(ENTRIES)) {
    const v = storage.read(before, null);
    if (v === null) continue;
    if (storage.read(now, null) === null) storage.write(now, convert(v, before));
    try { localStorage.removeItem('chitster.' + before); } catch { /* works without storage, too */ }
  }
})();

// If nothing has been selected yet, the language of the browser decides.
let LANGUAGE = storage.read('language', null);
if (LANGUAGE !== 'de' && LANGUAGE !== 'en') LANGUAGE = /^de\b/i.test(navigator.language) ? 'de' : 'en';
document.documentElement.lang = LANGUAGE;

const tr = (de, en) => LANGUAGE === 'en' ? en : de;
