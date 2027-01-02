'use strict';
// Spielarten. "Original" steht in spiel.js, hier stehen die beiden anderen:
//   zusammen   gemeinsame Zeitleiste, alle Teams legen dasselbe Stück
//   stopp      ohne Zeitleiste, wer zuerst ruft, nennt Komponist, Werk oder beides
// Zustand zusätzlich zu dem in spiel.js: S.teams[i].punkte und
//   zusammen   S.leiste (Karten), S.wahl[i] (Lücke von Team i), S.waehlt (Team, das gerade eingetragen wird)
//   stopp      S.ruft (Team, das antwortet), S.treffer (was es richtig hatte), S.pause (Team, das aussetzt),
//              dazu S.teams[i].komponisten und .werke für die Bilanz am Ende

const knopf = (a, text, haupt, aus, wert) =>
  `<button data-a="${a}" ${wert === undefined ? '' : `data-w="${wert}"`} class="${haupt || ''}" ${aus ? 'disabled' : ''}>${text}</button>`;
const schalter = (a, text, an) => `<button data-a="${a}" class="${an ? 'aktiv' : ''}" aria-pressed="${!!an}">${text}</button>`;
const zahl = n => String(n).replace('-', '−');
const anzahl = (n, eins, viele) => `${zahl(n)} ${Math.abs(n) === 1 ? eins : viele}`;
const aufzaehlung = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + sag(' und ', ' and ') + a.at(-1);
const teamname = i => esc(S.teams[i].name);

// zielText, erklaerung und frage: jeweils [deutsch, englisch]
const MODI = {
  original: {
    zielText: ['Karten zum Sieg', 'Cards to win'], ziele: [5, 7, 10, 15], ziel: 10, stufe: 1,
    erklaerung: ['Stück hören, in die eigene Zeitleiste einsortieren, auflösen. Wer zuerst genug Karten richtig gelegt hat, gewinnt.',
                 'Listen to a piece, place it in your own timeline, reveal. The first team with enough correctly placed cards wins.'],
  },

  zusammen: {
    zielText: ['Punkte zum Sieg', 'Points to win'], ziele: [5, 7, 10, 15], ziel: 10, stufe: 1,
    erklaerung: ['Alle hören dasselbe Stück und zeigen gleichzeitig auf eine Lücke in der gemeinsamen Zeitleiste. Jede richtige Lücke bringt einen Punkt.',
                 'Everyone hears the same piece and points to a gap in the shared timeline at the same time. Every correct gap scores one point.'],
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
          ansage: `<h1>${sag('Wohin gehört das Stück?', 'Where does this piece belong?')}</h1><p>${S.waehlt !== null
            ? (n > 1 ? `${sag('Alle zeigen gleichzeitig auf eine Lücke. Jetzt eintragen:', 'Everyone points to a gap at the same time. Now enter:')} <b>${teamname(S.waehlt)}</b>.` : sag('Tippt unten auf eine Lücke.', 'Tap a gap below.'))
            : sag('Alles eingetragen. Zum Ändern das Team antippen.', 'All gaps entered. Tap a team to change its gap.')}</p>`,
          aktionen: S.teams.map((t, i) => n > 1 || fertig ? knopf('team', S.wahl[i] !== null ? sag(`${esc(t.name)} ändern`, `Change ${esc(t.name)}`) : esc(t.name), i === S.waehlt ? 'aktiv' : '', false, i) : '').join('')
            + '<span class="umbruch"></span>' + knopf('aufloesen', sag('Auflösen', 'Reveal'), 'haupt', !fertig) + knopf('anderes', sag('Anderes Stück', 'Different piece')),
        };
      }
      const r = S.richtige, sieg = this.sieger();
      const urteil = n === 1 ? (r.length ? sag('Richtig einsortiert', 'Placed correctly') : sag('Leider falsch', 'Sorry, wrong'))
        : !r.length ? sag('Niemand lag richtig', 'Nobody was right') : r.length === n ? sag('Alle lagen richtig', 'Everyone was right') : `${sag('Richtig', 'Correct')}: ${aufzaehlung(r.map(teamname))}`;
      const zusatz = sieg >= 0 ? (n > 1 ? `. ${teamname(sieg)} ${sag('gewinnt!', 'wins!')}` : sag('. Geschafft!', '. You made it!'))
        : S.teams.some(t => t.punkte >= S.ziel) ? sag('. Gleichstand, es geht weiter.', '. It’s a tie, the game goes on.') : '';
      return { dran: null, ansage: `<p class="urteil">${urteil}${zusatz}</p>` + loesung(STUECK.get(S.nr)),
               aktionen: knopf('weiter', sieg >= 0 ? sag('Zum Ergebnis', 'Show the result') : sag('Nächstes Stück', 'Next piece'), 'haupt') };
    },
    zeichneLeiste() {
      const k = S.leiste, offen = S.phase === 'hoeren';
      let h = '';
      for (let p = 0; p <= k.length; p++) {
        const hier = offen ? S.wahl.flatMap((w, i) => w === p ? [teamname(i)] : []) : [];
        h += offen ? `<button class="luecke ${hier.length ? 'gewaehlt' : ''}" data-p="${p}" ${S.waehlt === null ? 'disabled' : ''} aria-label="${einsortieren(k, p)}" title="${wo(k, p)}">${hier.join('<br>') || '+'}</button>`
          : '<button class="luecke" disabled aria-hidden="true"></button>';
        if (p < k.length) h += zeichneKarte(k[p], S.phase === 'aufgeloest' && k[p] === S.nr ? 'neu' : '');
      }
      return { titel: sag('Gemeinsame Zeitleiste', 'Shared timeline'), html: h };
    },
  },

  stopp: {
    zielText: ['Punkte zum Sieg', 'Points to win'], ziele: [10, 15, 20, 30], ziel: 15, stufe: 0, frage: ['Was ist das?', 'What is this?'],
    erklaerung: ['Wer zuerst den Komponisten oder das Werk erkennt, ruft, und der Spielmaster drückt Stopp. Komponist oder Werk bringt einen Punkt, beides zusammen drei. Ist nichts davon richtig, kostet es einen Punkt.',
                 'The first to recognise the composer or the work shouts, and the game master presses Stop. Composer or work scores one point, both together three. If neither is right, it costs one point.'],
    start() { S.pause = null; },
    zug() { return { ruft: null, treffer: {} }; },
    // Nichts richtig: -1, genau eins von beiden: 1, beides: 3.
    wert() { return [-1, 1, 3][(S.treffer?.komponist ? 1 : 0) + (S.treffer?.werk ? 1 : 0)]; },
    sieger() { return S.teams.findIndex(t => t.punkte >= S.ziel); },
    // Ab drei Teams setzt nach einem Treffer aus, wer die Punkte geholt hat.
    vorWeiter() {
      S.pause = null;
      if (S.ruft === null) return;
      const t = S.teams[S.ruft], w = this.wert();
      t.punkte += w;
      t.komponisten = (t.komponisten || 0) + (S.treffer.komponist ? 1 : 0); t.werke = (t.werke || 0) + (S.treffer.werk ? 1 : 0);
      if (S.teams.length > 2 && w > 0) S.pause = S.ruft;
    },
    bilanz: t => sag(`, ${anzahl(t.werke || 0, 'Werk', 'Werke')} und ${anzahl(t.komponisten || 0, 'Komponist', 'Komponisten')} erkannt`,
                     `, recognised ${anzahl(t.werke || 0, 'work', 'works')} and ${anzahl(t.komponisten || 0, 'composer', 'composers')}`),
    aktion: {
      stopp() { musik.pause(); S.ruft = S.teams.length === 1 ? 0 : null; S.phase = S.ruft === null ? 'gestoppt' : 'antwort'; sichere(); zeichne(); },
      fort() { S.phase = 'hoeren'; S.ruft = null; sichere(); musik.fort(); zeichne(); },
      team(i) { S.ruft = i; S.phase = 'antwort'; sichere(); zeichne(); },
      zurueck() { S.ruft = null; S.phase = 'gestoppt'; sichere(); zeichne(); },
      aufloesen() { S.phase = 'aufgeloest'; sichere(); musik.zeige(true); musik.fort(); zeichne(); },
      komponist() { S.treffer.komponist = !S.treffer.komponist; sichere(); zeichne(); },
      werk() { S.treffer.werk = !S.treffer.werk; sichere(); zeichne(); },
    },
    zeichne() {
      const n = S.teams.length;
      if (S.phase === 'hoeren') return {
        dran: null,
        ansage: `<h1>${sag('Wer erkennt es?', 'Who recognises it?')}</h1><p>${sag('Komponist oder Werk genügt. Sobald jemand ruft: Stopp drücken.', 'Composer or work is enough. As soon as someone shouts, press Stop.')}${
          S.pause !== null ? ` ${teamname(S.pause)} ${sag('setzt diesmal aus.', 'sits this one out.')}` : ''}</p>`,
        aktionen: knopf('stopp', sag('Stopp!', 'Stop!'), 'haupt riesig') + '<span class="umbruch"></span>' + knopf('aufloesen', sag('Keiner erkennt es', 'Nobody knows it')) + knopf('anderes', sag('Anderes Stück', 'Different piece')),
      };
      if (S.phase === 'gestoppt') return {
        dran: null, still: true,
        ansage: `<h1>${sag('Wer hat zuerst gerufen?', 'Who shouted first?')}</h1>`,
        aktionen: S.teams.map((t, i) => knopf('team', esc(t.name) + (i === S.pause ? sag(' (setzt aus)', ' (sitting out)') : ''), 'haupt', i === S.pause, i)).join('')
          + '<span class="umbruch"></span>' + knopf('fort', sag('Doch weiterhören', 'Keep listening')),
      };
      if (S.phase === 'antwort') return {
        dran: S.ruft, still: true,
        ansage: `<h1>${teamname(S.ruft)}, ${sag('was ist es?', 'what is it?')}</h1><p>${sag('Komponist, Werk oder beides laut sagen, dann auflösen.', 'Say the composer, the work or both out loud, then reveal.')}</p>`,
        aktionen: knopf('aufloesen', sag('Auflösen', 'Reveal'), 'haupt') + (n > 1 ? knopf('zurueck', sag('Anderes Team', 'Different team')) : knopf('fort', sag('Doch weiterhören', 'Keep listening'))),
      };
      const l = loesung(STUECK.get(S.nr));
      if (S.ruft === null) return { dran: null, ansage: `<p class="urteil">${sag('Niemand hat es erkannt', 'Nobody recognised it')}</p>` + l, aktionen: knopf('weiter', sag('Nächstes Stück', 'Next piece'), 'haupt') };
      const w = this.wert(), sieg = S.teams[S.ruft].punkte + w >= S.ziel;
      return {
        dran: S.ruft,
        ansage: `<p class="urteil">${sag(`Was hatte ${teamname(S.ruft)} richtig?`, `What did ${teamname(S.ruft)} get right?`)}</p>` + l,
        aktionen: schalter('komponist', sag('Komponist', 'Composer'), S.treffer.komponist) + schalter('werk', sag('Werk', 'Work'), S.treffer.werk)
          + '<span class="umbruch"></span>' + knopf('weiter', sag(`${anzahl(w, 'Punkt', 'Punkte')} für ${teamname(S.ruft)}, ${sieg ? 'zum Ergebnis' : 'weiter'}`,
                                                                 `${anzahl(w, 'point', 'points')} for ${teamname(S.ruft)}, ${sieg ? 'show the result' : 'continue'}`), 'haupt'),
      };
    },
  },
};

// ---------- Gemeinsames der beiden neuen Spielarten ----------
const MODUS_AKTION = {
  weiter() {
    const m = MODI[S.modus];
    m.vorWeiter?.();
    const sieg = m.sieger();
    if (sieg >= 0) { S.phase = 'ende'; S.dran = sieg; sichere(); musik.stopp(); musik.zeige(false); zeichne(); return; }
    S.runde++; neuerZug(true);
  },
  anderes() { neuerZug(true); },
  ersatz() { neuerZug(true); },
};
function zeichneModus() {
  const m = MODI[S.modus], ende = S.phase === 'ende', n = S.teams.length;
  const b = !ende ? m.zeichne() : {
    dran: S.dran, still: true,
    ansage: `<h1>${n > 1 ? teamname(S.dran) + sag(' gewinnt!', ' wins!') : sag('Geschafft!', 'You made it!')}</h1><p>${sag(`Nach ${anzahl(S.runde, 'Stück', 'Stücken')}`, `After ${anzahl(S.runde, 'piece', 'pieces')}`)}:</p><ul class="bilanz">${[...S.teams].sort((a, b) => b.punkte - a.punkte)
      .map(t => `<li><b>${esc(t.name)}:</b> ${anzahl(t.punkte, sag('Punkt', 'point'), sag('Punkte', 'points'))}${m.bilanz?.(t) || ''}</li>`).join('')}</ul>`,
    aktionen: knopf('nochmal', sag('Neues Spiel', 'New game'), 'haupt'),
  };
  $('teams').innerHTML = S.teams.map((t, i) => `<div class="team ${i === b.dran ? 'dran' : ''}"><b>${esc(t.name)}</b>
    <small>${zahl(t.punkte)} ${sag('von', 'of')} ${S.ziel} ${sag('Punkten', 'points')}</small></div>`).join('');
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
