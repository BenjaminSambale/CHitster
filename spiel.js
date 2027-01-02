'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z]));

// ---------- Stückliste ----------
const liesListe = text => text.split('\n').map(z => z.trim()).filter(z => z && !z.startsWith('#')).map(z => {
  const [nr, jahr, komponist, werk, teil, stufe, ids, notiz = ''] = z.split('|').map(f => f.trim());
  return {
    nr: +nr, jahr: +jahr.replace('~', ''), um: jahr.startsWith('~'), komponist, werk, teil, stufe: +stufe, notiz,
    videos: ids.split(/\s+/).filter(Boolean).map(v => ({ id: v.split('@')[0], ab: +(v.split('@')[1] || 0) })),
  };
});
const KLASSIK = liesListe(STUECKE), NEUE_OPERN = liesListe(OPERN), NEUES_KLAVIER = liesListe(KLAVIER);
const STUECK = new Map([...KLASSIK, ...NEUE_OPERN, ...NEUES_KLAVIER].map(s => [s.nr, s]));
// Teilausgabe: ausgewählte Nummern aus stuecke.js und die eigenen Stücke, nach Jahr sortiert
const teilausgabe = (nummern, eigene) =>
  [...nummern.split(' ').map(n => STUECK.get(+n)), ...eigene].sort((a, b) => a.jahr - b.jahr || a.nr - b.nr);
const AUSGABEN = {
  klassik: { name: ['Klassik', 'Classical'], frage: ['Wann wurde das komponiert?', 'When was this composed?'], liste: KLASSIK },
  opern: { name: ['Nur Opern', 'Opera only'], frage: ['Wann kam das auf die Bühne?', 'When was this first staged?'],
           liste: teilausgabe(OPERN_AUS_STUECKE, NEUE_OPERN) },
  klavier: { name: ['Nur Klavier', 'Piano only'], frage: ['Wann wurde das komponiert?', 'When was this composed?'],
             liste: teilausgabe(KLAVIER_AUS_STUECKE, NEUES_KLAVIER) },
};
const auswahl = (ausgabe, stufe) => AUSGABEN[ausgabe].liste.filter(s => s.stufe <= stufe);
function fuelleStufen(feld, ausgabe) {
  const wert = feld.value || 1;
  feld.innerHTML = sag(['nur Ohrwürmer', 'nur bekannte', 'alle, auch für Kenner'], ['greatest hits only', 'well-known only', 'all, including rarities']).map((n, i) => `<option value="${i}">${n} (${auswahl(ausgabe, i).length})</option>`).join('');
  feld.value = wert;
}

// Kartenfarbe als stetige Funktion des Jahres: Gelb (1600) über Rosa und Flieder nach Hellblau (1950)
const farbe = jahr => {
  const t = Math.min(1, Math.max(0, (jahr - 1600) / 350));
  return `oklch(${(0.88 - 0.1 * t).toFixed(3)} ${(0.13 - 0.02 * t).toFixed(3)} ${(((95 - 215 * t) % 360) + 360) % 360})`;
};
const mischen = a => {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const NACKTE_IP = /^https?:\/\/(\d+\.\d+\.\d+\.\d+|\[[0-9a-f:]+\])(:|\/|$)/i;
// Gewichtetes Mischen: seltene Epochen kommen öfter dran als beim blinden Ziehen, aber nicht ständig.
const mischeEpochen = nrn => {
  const epoche = n => Math.floor(STUECK.get(n).jahr / 50), anzahl = {};
  for (const n of nrn) anzahl[epoche(n)] = (anzahl[epoche(n)] || 0) + 1;
  return nrn.map(n => [-Math.log(1 - Math.random()) * Math.sqrt(anzahl[epoche(n)]), n]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
};
const jahrText = s => (s.um ? `<small>${sag('um', 'c.')} </small>` : '') + s.jahr;
// Text einer Karte in der gewählten Sprache
const uebersetzt = text => esc(sag(text, aufEnglisch(text)));

// ---------- Meldungszeile ----------
let meldung = ['', ''];
function melde(de = '', en = '') { meldung = [de, en]; $('meldung').textContent = sag(de, en); $('meldung').hidden = !de; }

// ---------- YouTube ----------
const musik = {
  player: null, bereit: false, stueck: null, versuch: 0, gewuenscht: false, uhr: 0, beiAusfall: null,

  lade() {
    if (this.player || this.laedt) return;
    if (location.protocol === 'file:') {
      melde('YouTube spielt nichts ab, wenn die Seite direkt als Datei geöffnet ist. Bitte start.sh ausführen oder den Ordner auf einen Webserver legen.',
            'YouTube does not play anything if the page is opened directly as a file. Please run start.sh or put the folder on a web server.');
      return;
    }
    if (NACKTE_IP.test(location.href)) melde('YouTube sperrt die meisten Aufnahmen, wenn die Seite unter einer IP-Adresse läuft. Bitte über localhost oder einen Rechnernamen öffnen.',
      'YouTube blocks most recordings if the page is served from an IP address. Please open it via localhost or a host name.');
    this.laedt = true;
    window.onYouTubeIframeAPIReady = () => {
      this.player = new YT.Player('yt', {
        host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, disablekb: 1, iv_load_policy: 3, origin: location.origin },
        events: {
          onReady: () => { this.bereit = true; this.beschrifte(); if (this.stueck) this.stelleBereit(); },
          onStateChange: e => this.zustand(e.data),
          onError: () => this.naechsteAufnahme(),
        },
      });
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { this.laedt = false; this.gewuenscht = false; this.beschrifte(); melde('YouTube ist nicht erreichbar. Besteht eine Internetverbindung?', 'YouTube cannot be reached. Are you connected to the internet?'); };
    document.head.append(s);
  },

  setze(stueck, sofort) {
    this.stueck = stueck; this.versuch = 0; this.nachgeladen = 0; this.ausgefallen = false; this.gewuenscht = sofort;
    this.zeige(false); this.lade(); this.beschrifte();
    if (this.bereit) this.stelleBereit();
  },
  stelleBereit() {
    const v = this.stueck.videos[this.versuch], q = { videoId: v.id, startSeconds: v.ab };
    if (this.gewuenscht) { this.player.loadVideoById(q); this.warte(); } else this.player.cueVideoById(q);
  },
  naechsteAufnahme() {
    if (!this.stueck) return;
    if (++this.versuch < this.stueck.videos.length) this.stelleBereit();
    else { this.stopp(); this.ausgefallen = true; if (this.beiAusfall) this.beiAusfall(); }
  },
  // Kurz nach einem Stopp verschluckt YouTube manchmal den Ladebefehl. Dann steckt noch die vorige
  // Aufnahme im Player, und es liefe das falsche Stück. Höchstens dreimal, damit keine Schleife entsteht.
  falscheAufnahme() {
    const id = this.player.getVideoData()?.video_id;
    return !!id && !!this.stueck && id !== this.stueck.videos[this.versuch]?.id;
  },
  ladeNach() { if (this.nachgeladen < 3) { this.nachgeladen++; this.stelleBereit(); } },
  // Manche Handys erlauben den Start nur durch Tippen auf den Player selbst.
  warte() {
    clearTimeout(this.uhr); clearTimeout(this.anstoss);
    this.anstoss = setTimeout(() => {
      if (this.gewuenscht && !this.spielt && this.player.getPlayerState() === 5) this.ladeNach();
    }, 2000);
    this.uhr = setTimeout(() => {
      if (this.gewuenscht && !this.spielt) {
        $('schacht').classList.add('durchlass');
        melde('Die Musik startet nicht von selbst? Einmal auf die Mitte der Schallplatte tippen.', 'The music does not start by itself? Tap the centre of the record once.');
      }
    }, 6000);
  },
  zustand(z) {
    if (z === 1 && this.gewuenscht && this.nachgeladen < 3 && this.falscheAufnahme()) { this.ladeNach(); return; }
    this.spielt = z === 1;
    $('platte').classList.toggle('dreht', this.spielt);
    $('arm').classList.toggle('liegt', z === 1 || z === 3);
    this.beschrifte();
    if (this.spielt) { clearTimeout(this.uhr); if ($('schacht').classList.contains('durchlass')) { $('schacht').classList.remove('durchlass'); melde(''); } }
  },
  beschrifte() {
    $('abspielen').textContent = this.spielt ? 'Pause' : this.gewuenscht && !this.bereit && this.laedt ? sag('YouTube wird geladen …', 'Loading YouTube …') : sag('Abspielen', 'Play');
  },
  umschalten() {
    if (!this.bereit) { this.gewuenscht = true; this.lade(); this.beschrifte(); return; }
    if (this.spielt) { this.gewuenscht = false; this.player.pauseVideo(); } else {
      this.gewuenscht = true;
      if (this.falscheAufnahme() && this.versuch < this.stueck.videos.length) this.stelleBereit(); else { this.player.playVideo(); this.warte(); }
    }
  },
  pause() { clearTimeout(this.uhr); this.gewuenscht = false; if (this.bereit) this.player.pauseVideo(); },
  fort() { if (!this.spielt) this.umschalten(); },
  springe(sek) {
    if (!this.bereit) return;
    this.gewuenscht = true;
    this.player.seekTo(sek === null ? this.stueck.videos[this.versuch]?.ab || 0 : this.player.getCurrentTime() + sek, true);
    this.player.playVideo(); this.warte();
  },
  stopp() { clearTimeout(this.uhr); this.gewuenscht = false; if (this.bereit) this.player.stopVideo(); },
  zeige(offen) { $('schacht').classList.toggle('offen', offen); },
};
$('abspielen').onclick = () => musik.umschalten();
$('vonVorn').onclick = () => musik.springe(null);
$('vor').onclick = () => musik.springe(30);

const loesung = s => `<div class="loesung">
  <p class="jahr">${jahrText(s)}</p>
  <p class="wer">${uebersetzt(s.komponist)}</p>
  <p>${uebersetzt(s.werk)}${s.teil ? '<br>' + uebersetzt(s.teil) : ''}</p>
  ${s.notiz ? `<p class="notiz">${uebersetzt(s.notiz)}</p>` : ''}</div>`;

// ---------- Spiel ----------
let S = speicher.lies('spiel', null);
if (S) { S.ausgabe ??= 'klassik'; S.modus ??= 'original'; }
if (S && ![...S.stapel, ...(S.leiste || []), ...S.teams.flatMap(t => t.karten)].every(n => STUECK.has(n))) S = null;
const MAXCHIPS = 5;
const sichere = () => speicher.schreib('spiel', S);
const team = () => S.teams[S.dran];

// Lücke p liegt links von Karte p. Gleiche Jahre sind in jeder Reihenfolge erlaubt.
function passt(karten, p, jahr) {
  return (p === 0 || STUECK.get(karten[p - 1]).jahr <= jahr) && (p === karten.length || jahr <= STUECK.get(karten[p]).jahr);
}
function sortiereEin(karten, nr) {
  const jahr = STUECK.get(nr).jahr;
  let p = karten.findIndex(k => STUECK.get(k).jahr > jahr);
  if (p < 0) p = karten.length;
  karten.splice(p, 0, nr);
}
// Beschreibung der Lücke p
function wo(karten, p) {
  const l = p ? STUECK.get(karten[p - 1]).jahr : null, r = p < karten.length ? STUECK.get(karten[p]).jahr : null;
  return l === null ? sag(`vor ${r}`, `before ${r}`) : r === null ? sag(`nach ${l}`, `after ${l}`) : sag(`zwischen ${l} und ${r}`, `between ${l} and ${r}`);
}
const einsortieren = (karten, p) => sag(`${wo(karten, p)} einsortieren`, `Place ${wo(karten, p)}`);
const mischeStapel = nrn => S.modus === 'original' ? mischen(nrn) : mischeEpochen(nrn);
function ziehe() {
  if (!S.stapel.length) {
    const belegt = new Set([...(S.leiste || []), ...S.teams.flatMap(t => t.karten)]);
    S.stapel = mischeStapel(auswahl(S.ausgabe, S.stufe).map(s => s.nr).filter(n => !belegt.has(n)));
  }
  const nr = S.stapel.pop();
  const gehoert = speicher.lies('gehoert', []);
  speicher.schreib('gehoert', [...gehoert.filter(n => n !== nr), nr]);
  return nr;
}
function neuesSpiel(namen, ziel, stufe, ausgabe = 'klassik', modus = 'original') {
  // zuletzt Gehörtes kommt nach unten in den Stapel
  const gehoert = new Set(speicher.lies('gehoert', []));
  S = { modus, teams: namen.map(name => ({ name, karten: [], chips: 2, punkte: 0 })), ziel, stufe, ausgabe, dran: 0, runde: 1 };
  const nrn = mischeStapel(auswahl(ausgabe, stufe).map(s => s.nr));
  S.stapel = [...nrn.filter(n => gehoert.has(n)), ...nrn.filter(n => !gehoert.has(n))];
  if (modus === 'original') for (const t of S.teams) t.karten.push(ziehe()); else MODI[modus].start();
  neuerZug(true);
}
function neuerZug(sofort) {
  Object.assign(S, { phase: 'hoeren', nr: ziehe() },
    S.modus === 'original' ? { platz: null, einspruch: [], waehlt: null, benannt: false } : MODI[S.modus].zug());
  sichere(); musik.setze(STUECK.get(S.nr), sofort); zeichne();
}
function waehleLuecke(p) {
  if (S.modus !== 'original') return MODI[S.modus].luecke(p);
  if (S.phase !== 'hoeren') return;
  if (S.waehlt !== null) {
    if (p === S.platz || S.einspruch.some(e => e.platz === p)) return;
    S.einspruch.push({ team: S.waehlt, platz: p }); S.teams[S.waehlt].chips--; S.waehlt = null;
  } else { if (S.einspruch.length) return; S.platz = p; }
  sichere(); zeichne();
}
function loeseAuf() {
  const t = team(), s = STUECK.get(S.nr);
  S.alt = [...t.karten];
  S.richtig = passt(t.karten, S.platz, s.jahr);
  S.gewinner = null;
  if (S.richtig) { t.karten.splice(S.platz, 0, S.nr); S.gewinner = S.dran; }
  else {
    const e = S.einspruch.find(e => passt(S.alt, e.platz, s.jahr));
    if (e) { sortiereEin(S.teams[e.team].karten, S.nr); S.gewinner = e.team; }
  }
  S.phase = 'aufgeloest'; S.waehlt = null;
  sichere(); musik.zeige(true); zeichne();
}
// Pro Zug bekommt höchstens ein Team eine Karte, der Sieger ist also eindeutig.
const siegerNr = () => S.teams.findIndex(t => t.karten.length >= S.ziel);
function weiter() {
  if (siegerNr() >= 0) { S.phase = 'ende'; S.dran = siegerNr(); sichere(); musik.stopp(); musik.zeige(false); zeichne(); return; }
  if (S.dran === S.teams.length - 1) S.runde++;
  S.dran = (S.dran + 1) % S.teams.length;
  neuerZug(true);
}
const AKTION = {
  aufloesen: loeseAuf,
  weiter,
  tausche() { team().chips--; Object.assign(S, { nr: ziehe(), platz: null }); sichere(); musik.setze(STUECK.get(S.nr), true); zeichne(); },
  kaufe() {
    const t = team(); t.chips -= 3; S.alt = [...t.karten];
    sortiereEin(t.karten, S.nr); S.platz = null; S.gekauft = true; S.richtig = true; S.gewinner = S.dran; S.phase = 'aufgeloest';
    sichere(); musik.zeige(true); zeichne();
  },
  benannt() { S.benannt = true; team().chips = Math.min(MAXCHIPS, team().chips + 1); sichere(); zeichne(); },
  abbrechen() { S.waehlt = null; sichere(); zeichne(); },
  ersatz() { S.einspruch.forEach(e => S.teams[e.team].chips++); neuerZug(true); },
  nochmal() { S = null; sichere(); melde(''); route(); },
};

function zeichneKarte(nr, klasse = '') {
  const s = STUECK.get(nr);
  return `<div class="karte ${klasse}" style="background:${farbe(s.jahr)}"><strong>${uebersetzt(s.komponist)}</strong><b>${jahrText(s)}</b><em>${uebersetzt(s.werk)}</em></div>`;
}
function zeichneLeiste() {
  const fertig = S.phase !== 'hoeren', t = team();
  const zeigeFalsch = S.phase === 'aufgeloest' && !S.richtig;
  const karten = zeigeFalsch ? S.alt : t.karten;
  let h = '';
  for (let p = 0; p <= karten.length; p++) {
    if (!fertig) {
      const e = S.einspruch.find(e => e.platz === p);
      if (e) h += `<button class="luecke einspruch" disabled>${esc(S.teams[e.team].name)}</button>`;
      else if (p === S.platz) h += `<button class="luecke gewaehlt" ${S.waehlt !== null ? 'disabled' : ''} data-p="${p}">${sag('hierhin', 'here')}</button>`;
      else {
        h += `<button class="luecke" data-p="${p}" aria-label="${einsortieren(karten, p)}" title="${wo(karten, p)}">+</button>`;
      }
    } else if (zeigeFalsch && p === S.platz) h += zeichneKarte(S.nr, 'falsch') + '<span class="luecke" aria-hidden="true" style="border:0;width:6px"></span>';
    else h += '<button class="luecke" disabled aria-hidden="true"></button>';
    if (p < karten.length) h += zeichneKarte(karten[p], fertig && S.phase === 'aufgeloest' && karten[p] === S.nr ? 'neu' : '');
  }
  const z = $('zeitleiste'), stand = z.scrollLeft;
  z.innerHTML = h; z.scrollLeft = stand;
  if (S.phase === 'aufgeloest') z.querySelector('.neu, .falsch')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('leisteTitel').textContent = sag(`Zeitleiste von ${t.name}`, `${t.name}’s timeline`);
}
function zeichne() {
  $('spiel').dataset.modus = S.modus;
  if (S.modus !== 'original') return zeichneModus();
  $('teams').innerHTML = S.teams.map((t, i) => `<div class="team ${i === S.dran && S.phase !== 'ende' ? 'dran' : ''}"><b>${esc(t.name)}</b>
    <small>${t.karten.length} ${sag('von', 'of')} ${S.ziel} ${sag('Karten', 'cards')} <span class="chips" role="img" aria-label="${anzahl(t.chips, sag('Chip', 'token'), sag('Chips', 'tokens'))}">${'<i></i>'.repeat(t.chips)}</span></small></div>`).join('');
  const t = team(), s = STUECK.get(S.nr);
  let an = '', ak = '';
  if (S.phase === 'hoeren') {
    if (S.waehlt !== null) {
      an = `<h1>${esc(S.teams[S.waehlt].name)} ${sag('erhebt Einspruch', 'challenges')}</h1><p>${sag(`Wählt unten eine andere Lücke in der Zeitleiste von ${esc(t.name)}.`, `Pick a different gap in ${esc(t.name)}’s timeline below.`)}</p>`;
      ak = knopf('abbrechen', sag('Doch nicht', 'Never mind'));
    } else {
      an = `<h1>${sag(`${esc(t.name)} ist dran`, `${esc(t.name)}’s turn`)}</h1><p>${S.platz === null ? sag('Wohin gehört dieses Stück? Tippt unten auf eine Lücke.', 'Where does this piece belong? Tap a gap below.')
        : S.einspruch.length ? sag('Der Einspruch steht. Jetzt auflösen.', 'The challenge is placed. Time to reveal.') : sag('Die Lücke lässt sich bis zum Auflösen ändern.', 'You can change the gap until you reveal.')}</p>`;
      if (S.platz !== null) {
        ak += knopf('aufloesen', sag('Auflösen', 'Reveal'), 'haupt');
        const frei = t.karten.length - S.einspruch.length;   // Lücken, die noch niemand gewählt hat
        S.teams.forEach((x, i) => { if (i !== S.dran && x.chips > 0 && frei > 0 && !S.einspruch.some(e => e.team === i)) ak += `<button data-e="${i}">${sag(`Einspruch ${esc(x.name)}`, `${esc(x.name)} challenges`)}</button>`; });
      }
      if (!S.einspruch.length) ak += knopf('tausche', sag('Anderes Stück (1 Chip)', 'Different piece (1 token)'), false, t.chips < 1) + knopf('kaufe', sag('Karte kaufen (3 Chips)', 'Buy the card (3 tokens)'), false, t.chips < 3);
    }
  } else if (S.phase === 'aufgeloest') {
    const g = S.gewinner === null ? null : S.teams[S.gewinner].name, sieg = siegerNr() >= 0;
    const urteil = S.gekauft ? sag('Gekauft', 'Bought') : S.richtig ? sag('Richtig einsortiert', 'Placed correctly')
      : g ? sag(`Leider falsch, die Karte geht an ${esc(g)}`, `Sorry, wrong. The card goes to ${esc(g)}`) : sag('Leider falsch', 'Sorry, wrong');
    an = `<p class="urteil">${urteil}${sieg ? `. ${S.teams.length > 1 ? esc(S.teams[siegerNr()].name) + sag(' gewinnt!', ' wins!') : sag('Geschafft!', 'You made it!')}` : ''}</p>` + loesung(s);
    ak = knopf('weiter', sieg ? sag('Zum Ergebnis', 'Show the result') : S.teams.length > 1 ? sag('Nächstes Team', 'Next team') : sag('Nächstes Stück', 'Next piece'), 'haupt');
    if (!S.gekauft && !sieg) ak += knopf('benannt', S.benannt ? sag('Chip gutgeschrieben', 'Token added') : t.chips >= MAXCHIPS ? sag('Schon fünf Chips (Maximum)', 'Already five tokens (maximum)')
      : sag('Komponist und Werk genannt (+1 Chip)', 'Named composer and work (+1 token)'), false, S.benannt || t.chips >= MAXCHIPS);
  } else if (S.phase === 'ende') {
    an = `<h1>${S.teams.length > 1 ? esc(t.name) + sag(' gewinnt!', ' wins!') : sag('Geschafft!', 'You made it!')}</h1><p>${S.teams.length > 1 ? sag(`Nach ${anzahl(S.runde, 'Runde', 'Runden')} mit`, `After ${anzahl(S.runde, 'round', 'rounds')} with`)
      : sag(`${S.runde} Stücke gebraucht für`, `It took ${S.runde} pieces to get`)} ${t.karten.length} ${sag('Karten', 'cards')}.</p>`;
    ak = knopf('nochmal', sag('Neues Spiel', 'New game'), 'haupt');
  }
  $('ansage').innerHTML = an; $('aktionen').innerHTML = ak;
  $('technik').hidden = S.phase === 'ende';
  $('leiste').hidden = false; $('neuesSpiel').hidden = false;
  if (S.phase !== 'aufgeloest') S.gekauft = false;
  zeichneLeiste();
}
$('aktionen').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.a) {
    const eigene = S.modus === 'original' ? {} : { ...MODUS_AKTION, ...MODI[S.modus].aktion };
    melde(''); (eigene[b.dataset.a] || AKTION[b.dataset.a])(b.dataset.w === undefined ? undefined : +b.dataset.w);
  }
  if (b.dataset.e) { S.waehlt = +b.dataset.e; sichere(); zeichne(); }
};
$('zeitleiste').onclick = e => { const b = e.target.closest('button[data-p]'); if (b && !b.disabled) waehleLuecke(+b.dataset.p); };

// ---------- Startseite ----------
let namen = speicher.lies('namen', ['Team 1', 'Team 2']);
function zeichneNamen() {
  $('namen').innerHTML = namen.map((n, i) => `<div class="name"><input id="name${i}" value="${esc(n)}" maxlength="24" aria-label="${sag('Name von Team', 'Name of team')} ${i + 1}">${namen.length > 1 ? `<button type="button" class="leise" data-weg="${i}" aria-label="${sag(`Team ${i + 1} entfernen`, `Remove team ${i + 1}`)}">${sag('Entfernen', 'Remove')}</button>` : ''}</div>`).join('');
  $('teamDazu').hidden = namen.length >= 8;
}
$('namen').oninput = e => { namen[+e.target.id.slice(4)] = e.target.value; };
$('namen').onclick = e => { const i = e.target.dataset.weg; if (i !== undefined) { namen.splice(+i, 1); zeichneNamen(); } };
$('teamDazu').onclick = () => { namen.push('Team ' + (namen.length + 1)); zeichneNamen(); $('name' + (namen.length - 1)).select(); };
function fuelleAusgaben(wert) {
  $('ausgabe').innerHTML = Object.entries(AUSGABEN).map(([k, a]) => `<option value="${k}">${sag(...a.name)}</option>`).join('');
  $('ausgabe').value = wert;
}
fuelleAusgaben(AUSGABEN[speicher.lies('ausgabe', '')] ? speicher.lies('ausgabe', '') : 'klassik');
// Schwierigkeit je Spielart, jeweils zuletzt gewählt
const stufen = speicher.lies('stufen', {});
$('stufe').onchange = () => { stufen[modus()] = +$('stufe').value; zeigeSpanne(); };
const modus = () => document.querySelector('input[name=modus]:checked').value;
function zeigeModus() {
  const m = MODI[modus()];
  $('erklaerung').textContent = sag(...m.erklaerung); $('zielText').textContent = sag(...m.zielText);
  $('ziel').innerHTML = m.ziele.map(z => `<option ${z === m.ziel ? 'selected' : ''}>${z}</option>`).join('');
  zeigeAusgabe();
  $('stufe').value = stufen[modus()] ?? m.stufe;
  zeigeSpanne();
}
function zeigeAusgabe() {
  const a = AUSGABEN[$('ausgabe').value];
  $('frage').textContent = sag(...(MODI[modus()].frage || a.frage));
  fuelleStufen($('stufe'), $('ausgabe').value);
  zeigeSpanne();
}
// Jahre auf der Schallplatte: vom frühesten bis zum spätesten der gewählten Stücke
function zeigeSpanne() {
  const jahre = auswahl($('ausgabe').value, +$('stufe').value).map(s => s.jahr);
  $('spanne').innerHTML = `${Math.min(...jahre)}<br>${sag('bis', 'to')}<br>${Math.max(...jahre)}`;
}
$('ausgabe').onchange = zeigeAusgabe;
for (const r of document.querySelectorAll('input[name=modus]')) { r.checked = r.value === speicher.lies('modus', 'original'); r.onchange = zeigeModus; }
if (!document.querySelector('input[name=modus]:checked')) document.querySelector('input[name=modus]').checked = true;
zeigeModus();
$('einstellungen').onsubmit = e => {
  e.preventDefault();
  namen = namen.map((n, i) => n.trim() || 'Team ' + (i + 1));
  speicher.schreib('namen', namen); speicher.schreib('stufen', stufen); speicher.schreib('ausgabe', $('ausgabe').value); speicher.schreib('modus', modus());
  speicher.schreib('youtube', true);   // der Hinweis auf YouTube steht unter dem Startknopf
  $('start').hidden = true; $('spiel').hidden = false; melde('');
  neuesSpiel(namen, +$('ziel').value, +$('stufe').value, $('ausgabe').value, modus());
};
$('neuesSpiel').onclick = () => { if (S?.phase === 'ende' || confirm(sag('Laufendes Spiel verwerfen?', 'Discard the current game?'))) AKTION.nochmal(); };
$('zuRegeln').onclick = () => $('regeln').showModal();
$('regelnZu').onclick = () => $('regeln').close();

// ---------- Sprache ----------
function zeigeSprache() { for (const b of $('sprache').children) b.setAttribute('aria-pressed', b.dataset.sprache === SPRACHE); }
// Beschriftet alles neu, ohne Spielstand, Musik oder Eingaben anzutasten.
$('sprache').onclick = e => {
  const neu = e.target.dataset.sprache; if (!neu || neu === SPRACHE) return;
  SPRACHE = neu; speicher.schreib('sprache', neu); document.documentElement.lang = neu;
  const ziel = $('ziel').value;
  zeigeSprache(); fuelleAusgaben($('ausgabe').value); zeigeModus(); $('ziel').value = ziel; zeichneNamen();
  musik.beschrifte(); melde(...meldung);
  if (S) { zeichne(); if (musik.ausgefallen) musik.beiAusfall(); }
};
zeigeSprache();

// ---------- Startseite oder laufendes Spiel ----------
function route() {
  $('start').hidden = $('spiel').hidden = $('neuesSpiel').hidden = true; musik.stopp(); melde('');
  musik.beiAusfall = () => {
    melde('Von diesem Stück lässt sich gerade keine Aufnahme abspielen.', 'No recording of this piece can be played right now.');
    if (S?.phase === 'hoeren') $('aktionen').innerHTML = knopf('ersatz', sag('Kostenlos ein anderes Stück ziehen', 'Draw a different piece for free'), 'haupt');
  };
  if (S) {
    $('spiel').hidden = false;
    if (S.phase !== 'ende') musik.setze(STUECK.get(S.nr), false);
    if (S.phase === 'aufgeloest') musik.zeige(true);
    zeichne();
  } else {
    // Beim ersten Besuch lädt YouTube erst mit "Spiel starten", danach schon beim Öffnen.
    $('start').hidden = false; zeichneNamen();
    if (speicher.lies('youtube', false)) musik.lade();
  }
}
route();
