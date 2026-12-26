'use strict';
// Spielarten. "Original" steht in spiel.js, hier stehen die beiden anderen:
//   zusammen   gemeinsame Zeitleiste, alle Teams legen dasselbe Stück
//   stopp      ohne Zeitleiste, wer zuerst ruft, nennt Komponist und Werk
// Zustand zusätzlich zu dem in spiel.js: S.teams[i].punkte und
//   zusammen   S.leiste (Karten), S.wahl[i] (Lücke von Team i), S.waehlt (Team, das gerade eingetragen wird)
//   stopp      S.ruft (Team, das antwortet), S.wertung (Punkte dafür), S.pause (Team, das aussetzt)

const knopf = (a, text, haupt, aus, wert) =>
  `<button data-a="${a}" ${wert === undefined ? '' : `data-w="${wert}"`} class="${haupt || ''}" ${aus ? 'disabled' : ''}>${text}</button>`;
const zahl = n => String(n).replace('-', '−');
const aufzaehlung = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' und ' + a.at(-1);
const teamname = i => esc(S.teams[i].name);

const MODI = {
  original: {
    zielText: 'Karten zum Sieg', ziele: [5, 7, 10, 15], ziel: 10,
    erklaerung: 'Stück hören, in die eigene Zeitleiste einsortieren, auflösen. Wer zuerst genug Karten richtig gelegt hat, gewinnt.',
  },

  zusammen: {
    zielText: 'Punkte zum Sieg', ziele: [5, 7, 10, 15], ziel: 10,
    erklaerung: 'Alle hören dasselbe Stück und zeigen gleichzeitig auf eine Lücke in der gemeinsamen Zeitleiste. Jede richtige Lücke bringt einen Punkt.',
    start() { S.leiste = [ziehe()]; },
    zug() { return { wahl: S.teams.map(() => null), waehlt: 0, richtige: [] }; },
    // Sieger ist, wer das Ziel erreicht hat und allein vorn liegt.
    sieger() {
      const max = Math.max(...S.teams.map(t => t.punkte)), vorn = S.teams.filter(t => t.punkte === max);
      return max >= S.ziel && vorn.length === 1 ? S.teams.indexOf(vorn[0]) : -1;
    },
    luecke(p) {
      if (S.phase !== 'hoeren' || S.waehlt === null) return;
      S.wahl[S.waehlt] = p;
      const offen = S.wahl.indexOf(null);
      S.waehlt = offen < 0 ? null : offen;
      sichere(); zeichne();
    },
    aktion: {
      team(i) { S.waehlt = i; sichere(); zeichne(); },
      aufloesen() {
        const jahr = STUECK.get(S.nr).jahr;
        S.richtige = S.wahl.flatMap((p, i) => passt(S.leiste, p, jahr) ? [i] : []);
        for (const i of S.richtige) S.teams[i].punkte++;
        sortiereEin(S.leiste, S.nr);
        S.phase = 'aufgeloest'; S.waehlt = null;
        sichere(); musik.zeige(true); zeichne();
      },
    },
    zeichne() {
      const n = S.teams.length;
      if (S.phase === 'hoeren') {
        const fertig = !S.wahl.includes(null);
        return {
          dran: S.waehlt,
          ansage: `<h1>Wohin gehört das Stück?</h1><p>${S.waehlt !== null
            ? (n > 1 ? `Alle zeigen gleichzeitig auf eine Lücke. Jetzt eintragen: <b>${teamname(S.waehlt)}</b>.` : 'Tippt unten auf eine Lücke.')
            : 'Alles eingetragen. Zum Ändern das Team antippen.'}</p>`,
          aktionen: S.teams.map((t, i) => n > 1 || fertig ? knopf('team', esc(t.name) + (S.wahl[i] !== null ? ' ändern' : ''), i === S.waehlt ? 'aktiv' : '', false, i) : '').join('')
            + '<span class="umbruch"></span>' + knopf('aufloesen', 'Auflösen', 'haupt', !fertig) + knopf('anderes', 'Anderes Stück'),
        };
      }
      const r = S.richtige, sieg = this.sieger();
      const urteil = n === 1 ? (r.length ? 'Richtig einsortiert' : 'Leider falsch')
        : !r.length ? 'Niemand lag richtig' : r.length === n ? 'Alle lagen richtig' : `Richtig: ${aufzaehlung(r.map(teamname))}`;
      const zusatz = sieg >= 0 ? (n > 1 ? `. ${teamname(sieg)} gewinnt!` : '. Geschafft!')
        : S.teams.some(t => t.punkte >= S.ziel) ? '. Gleichstand, es geht weiter.' : '';
      return { dran: null, ansage: `<p class="urteil">${urteil}${zusatz}</p>` + loesung(STUECK.get(S.nr)),
               aktionen: knopf('weiter', sieg >= 0 ? 'Zum Ergebnis' : 'Nächstes Stück', 'haupt') };
    },
    zeichneLeiste() {
      const k = S.leiste, offen = S.phase === 'hoeren';
      let h = '';
      for (let p = 0; p <= k.length; p++) {
        const hier = offen ? S.wahl.flatMap((w, i) => w === p ? [teamname(i)] : []) : [];
        h += offen ? `<button class="luecke ${hier.length ? 'gewaehlt' : ''}" data-p="${p}" ${S.waehlt === null ? 'disabled' : ''} aria-label="${wo(k, p)} einsortieren" title="${wo(k, p)}">${hier.join('<br>') || '+'}</button>`
          : '<button class="luecke" disabled aria-hidden="true"></button>';
        if (p < k.length) h += zeichneKarte(k[p], S.phase === 'aufgeloest' && k[p] === S.nr ? 'neu' : '');
      }
      return { titel: 'Gemeinsame Zeitleiste', html: h };
    },
  },

  stopp: {
    zielText: 'Punkte zum Sieg', ziele: [10, 15, 20, 30], ziel: 15, frage: 'Was ist das?',
    erklaerung: 'Wer das Stück zuerst erkennt, ruft, und der Spielmaster drückt Stopp. Komponist und Werk zusammen bringen drei Punkte, eines von beiden einen. Ganz falsch kostet einen Punkt.',
    start() { S.pause = null; },
    zug() { return { ruft: null, wertung: null }; },
    sieger() { return S.teams.findIndex(t => t.punkte >= S.ziel); },
    // Ab drei Teams setzt nach einem Treffer aus, wer die Punkte geholt hat.
    vorWeiter() { S.pause = S.teams.length > 2 && S.wertung > 0 ? S.ruft : null; },
    aktion: {
      stopp() { musik.pause(); S.ruft = S.teams.length === 1 ? 0 : null; S.phase = S.ruft === null ? 'gestoppt' : 'antwort'; sichere(); zeichne(); },
      fort() { S.phase = 'hoeren'; S.ruft = null; sichere(); musik.fort(); zeichne(); },
      team(i) { S.ruft = i; S.phase = 'antwort'; sichere(); zeichne(); },
      zurueck() { S.ruft = null; S.phase = 'gestoppt'; sichere(); zeichne(); },
      aufloesen() { S.phase = 'aufgeloest'; sichere(); musik.zeige(true); musik.fort(); zeichne(); },
      werte(w) { S.wertung = w; S.teams[S.ruft].punkte += w; sichere(); zeichne(); },
      umwerten() { S.teams[S.ruft].punkte -= S.wertung; S.wertung = null; sichere(); zeichne(); },
    },
    zeichne() {
      const n = S.teams.length;
      if (S.phase === 'hoeren') return {
        dran: null,
        ansage: `<h1>Wer erkennt es?</h1><p>Sobald jemand ruft: Stopp drücken.${S.pause !== null ? ` ${teamname(S.pause)} setzt diesmal aus.` : ''}</p>`,
        aktionen: knopf('stopp', 'Stopp!', 'haupt riesig') + '<span class="umbruch"></span>' + knopf('aufloesen', 'Keiner erkennt es') + knopf('anderes', 'Anderes Stück'),
      };
      if (S.phase === 'gestoppt') return {
        dran: null, still: true,
        ansage: '<h1>Wer hat zuerst gerufen?</h1>',
        aktionen: S.teams.map((t, i) => knopf('team', esc(t.name) + (i === S.pause ? ' (setzt aus)' : ''), 'haupt', i === S.pause, i)).join('')
          + '<span class="umbruch"></span>' + knopf('fort', 'Doch weiterhören'),
      };
      if (S.phase === 'antwort') return {
        dran: S.ruft, still: true,
        ansage: `<h1>${teamname(S.ruft)}, was ist es?</h1><p>Komponist und Werk laut sagen, dann auflösen.</p>`,
        aktionen: knopf('aufloesen', 'Auflösen', 'haupt') + (n > 1 ? knopf('zurueck', 'Anderes Team') : knopf('fort', 'Doch weiterhören')),
      };
      const l = loesung(STUECK.get(S.nr)), sieg = this.sieger();
      if (S.ruft === null) return { dran: null, ansage: '<p class="urteil">Niemand hat es erkannt</p>' + l, aktionen: knopf('weiter', 'Nächstes Stück', 'haupt') };
      if (S.wertung === null) return {
        dran: S.ruft, ansage: `<p class="urteil">Was hatte ${teamname(S.ruft)} richtig?</p>` + l,
        aktionen: knopf('werte', 'Beides (+3)', 'haupt', false, 3) + knopf('werte', 'Nur Komponist (+1)', '', false, 1)
          + knopf('werte', 'Nur Werk (+1)', '', false, 1) + knopf('werte', 'Nichts (−1)', '', false, -1),
      };
      const text = S.wertung === 3 ? 'drei Punkte' : S.wertung === 1 ? 'einen Punkt' : 'einen Minuspunkt';
      return { dran: S.ruft, ansage: `<p class="urteil">${teamname(S.ruft)} bekommt ${text}${sieg >= 0 ? ' und gewinnt!' : ''}</p>` + l,
               aktionen: knopf('weiter', sieg >= 0 ? 'Zum Ergebnis' : 'Nächstes Stück', 'haupt') + knopf('umwerten', 'Wertung ändern') };
    },
  },
};

// ---------- Gemeinsames der beiden neuen Spielarten ----------
const MODUS_AKTION = {
  weiter() {
    const m = MODI[S.modus], sieg = m.sieger();
    if (sieg >= 0) { S.phase = 'ende'; S.dran = sieg; sichere(); musik.stopp(); musik.zeige(false); zeichne(); return; }
    m.vorWeiter?.(); S.runde++; neuerZug(true);
  },
  anderes() { neuerZug(true); },
  ersatz() { neuerZug(true); },
};
function zeichneModus() {
  const m = MODI[S.modus], ende = S.phase === 'ende', n = S.teams.length;
  const b = !ende ? m.zeichne() : {
    dran: S.dran, still: true,
    ansage: `<h1>${n > 1 ? teamname(S.dran) + ' gewinnt!' : 'Geschafft!'}</h1><p>${S.teams[S.dran].punkte} Punkte nach ${S.runde} ${S.runde === 1 ? 'Stück' : 'Stücken'}.</p>`,
    aktionen: knopf('nochmal', 'Neues Spiel', 'haupt'),
  };
  $('teams').innerHTML = S.teams.map((t, i) => `<div class="team ${i === b.dran ? 'dran' : ''}"><b>${esc(t.name)}</b>
    <small>${zahl(t.punkte)} von ${S.ziel} Punkten</small></div>`).join('');
  $('ansage').innerHTML = b.ansage; $('aktionen').innerHTML = b.aktionen;
  $('technik').hidden = !!b.still; $('neuesSpiel').hidden = false;
  $('leiste').hidden = !m.zeichneLeiste;
  if (m.zeichneLeiste) {
    const l = m.zeichneLeiste(), z = $('zeitleiste'), stand = z.scrollLeft;
    $('leisteTitel').textContent = l.titel; z.innerHTML = l.html; z.scrollLeft = stand;
    z.querySelector('.neu')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  $('aktionen').querySelector('.riesig')?.focus({ preventScroll: true });   // dann stoppt auch die Leertaste
}
