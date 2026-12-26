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
  klassik: { name: 'Klassik', marke: 'CHitster', frage: 'Wann wurde das komponiert?', liste: KLASSIK },
  opern: { name: 'Nur Opern', marke: 'CHitster Oper', frage: 'Wann kam das auf die Bühne?',
           liste: teilausgabe(OPERN_AUS_STUECKE, NEUE_OPERN) },
  klavier: { name: 'Nur Klavier', marke: 'CHitster Klavier', frage: 'Wann wurde das komponiert?',
             liste: teilausgabe(KLAVIER_AUS_STUECKE, NEUES_KLAVIER) },
};
const auswahl = (ausgabe, stufe) => AUSGABEN[ausgabe].liste.filter(s => s.stufe <= stufe);
function fuelleStufen(feld, ausgabe) {
  const wert = feld.value || 1;
  feld.innerHTML = `<option value="1">nur bekannte (${auswahl(ausgabe, 1).length})</option><option value="2">alle, auch für Kenner (${auswahl(ausgabe, 2).length})</option>`;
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
const jahrText = s => (s.um ? '<small>um </small>' : '') + s.jahr;

// ---------- Speicher ----------
const speicher = {
  lies(k, ersatz) { try { return JSON.parse(localStorage.getItem('chitster.' + k)) ?? ersatz; } catch { return ersatz; } },
  schreib(k, w) { try { localStorage.setItem('chitster.' + k, JSON.stringify(w)); } catch { /* ohne Speicher geht es auch */ } },
};

// ---------- Meldungszeile ----------
function melde(text) { $('meldung').textContent = text || ''; $('meldung').hidden = !text; }

// ---------- YouTube ----------
const musik = {
  player: null, bereit: false, stueck: null, versuch: 0, gewuenscht: false, uhr: 0, beiAusfall: null,

  lade() {
    if (this.player || this.laedt) return;
    if (location.protocol === 'file:') {
      melde('YouTube spielt nichts ab, wenn die Seite direkt als Datei geöffnet ist. Bitte start.sh ausführen oder den Ordner auf einen Webserver legen.');
      return;
    }
    if (NACKTE_IP.test(location.href)) melde('YouTube sperrt die meisten Aufnahmen, wenn die Seite unter einer IP-Adresse läuft. Bitte über localhost oder einen Rechnernamen öffnen.');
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
    s.onerror = () => { this.laedt = false; this.gewuenscht = false; this.beschrifte(); melde('YouTube ist nicht erreichbar. Besteht eine Internetverbindung?'); };
    document.head.append(s);
  },

  setze(stueck, sofort) {
    this.stueck = stueck; this.versuch = 0; this.nachgeladen = 0; this.gewuenscht = sofort;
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
    else { this.stopp(); if (this.beiAusfall) this.beiAusfall(); }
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
        melde('Die Musik startet nicht von selbst? Einmal auf die Mitte der Schallplatte tippen.');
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
    $('abspielen').textContent = this.spielt ? 'Pause' : this.gewuenscht && !this.bereit && this.laedt ? 'YouTube wird geladen …' : 'Abspielen';
  },
  umschalten() {
    if (!this.bereit) { this.gewuenscht = true; this.lade(); this.beschrifte(); return; }
    if (this.spielt) { this.gewuenscht = false; this.player.pauseVideo(); } else {
      this.gewuenscht = true;
      if (this.falscheAufnahme() && this.versuch < this.stueck.videos.length) this.stelleBereit(); else { this.player.playVideo(); this.warte(); }
    }
  },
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
  <p class="wer">${esc(s.komponist)}</p>
  <p>${esc(s.werk)}${s.teil ? '<br>' + esc(s.teil) : ''}</p>
  ${s.notiz ? `<p class="notiz">${esc(s.notiz)}</p>` : ''}</div>`;

// ---------- Spiel ----------
let S = speicher.lies('spiel', null);
if (S) S.ausgabe ??= 'klassik';
if (S && ![...S.stapel, ...S.teams.flatMap(t => t.karten)].every(n => STUECK.has(n))) S = null;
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
function ziehe() {
  if (!S.stapel.length) {
    const belegt = new Set(S.teams.flatMap(t => t.karten));
    S.stapel = mischen(auswahl(S.ausgabe, S.stufe).map(s => s.nr).filter(n => !belegt.has(n)));
  }
  const nr = S.stapel.pop();
  const gehoert = speicher.lies('gehoert', []);
  speicher.schreib('gehoert', [...gehoert.filter(n => n !== nr), nr]);
  return nr;
}
function neuesSpiel(namen, ziel, stufe, ausgabe = 'klassik') {
  // zuletzt Gehörtes kommt nach unten in den Stapel
  const gehoert = new Set(speicher.lies('gehoert', []));
  const nrn = mischen(auswahl(ausgabe, stufe).map(s => s.nr));
  S = { teams: namen.map(name => ({ name, karten: [], chips: 2 })), ziel, stufe, ausgabe, dran: 0, runde: 1,
        stapel: [...nrn.filter(n => gehoert.has(n)), ...nrn.filter(n => !gehoert.has(n))] };
  for (const t of S.teams) t.karten.push(ziehe());
  neuerZug(true);
}
function neuerZug(sofort) {
  Object.assign(S, { phase: 'hoeren', nr: ziehe(), platz: null, einspruch: [], waehlt: null, benannt: false, hinweis: '' });
  sichere(); musik.setze(STUECK.get(S.nr), sofort); zeichne();
}
function waehleLuecke(p) {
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
  return `<div class="karte ${klasse}" style="background:${farbe(s.jahr)}"><strong>${esc(s.komponist)}</strong><b>${jahrText(s)}</b><em>${esc(s.werk)}</em></div>`;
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
      else if (p === S.platz) h += `<button class="luecke gewaehlt" ${S.waehlt !== null ? 'disabled' : ''} data-p="${p}">hierhin</button>`;
      else {
        const l = p ? STUECK.get(karten[p - 1]).jahr : null, r = p < karten.length ? STUECK.get(karten[p]).jahr : null;
        const wo = l === null ? `vor ${r}` : r === null ? `nach ${l}` : `zwischen ${l} und ${r}`;
        h += `<button class="luecke" data-p="${p}" aria-label="${wo} einsortieren" title="${wo}">+</button>`;
      }
    } else if (zeigeFalsch && p === S.platz) h += zeichneKarte(S.nr, 'falsch') + '<span class="luecke" aria-hidden="true" style="border:0;width:6px"></span>';
    else h += '<button class="luecke" disabled aria-hidden="true"></button>';
    if (p < karten.length) h += zeichneKarte(karten[p], fertig && S.phase === 'aufgeloest' && karten[p] === S.nr ? 'neu' : '');
  }
  const z = $('zeitleiste'), stand = z.scrollLeft;
  z.innerHTML = h; z.scrollLeft = stand;
  if (S.phase === 'aufgeloest') z.querySelector('.neu, .falsch')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('leisteTitel').textContent = `Zeitleiste von ${t.name}`;
}
function zeichne() {
  $('teams').innerHTML = S.teams.map((t, i) => `<div class="team ${i === S.dran && S.phase !== 'ende' ? 'dran' : ''}"><b>${esc(t.name)}</b>
    <small>${t.karten.length} von ${S.ziel} Karten <span class="chips" role="img" aria-label="${t.chips} Chips">${'<i></i>'.repeat(t.chips)}</span></small></div>`).join('');
  const t = team(), s = STUECK.get(S.nr);
  let an = '', ak = '';
  const knopf = (a, text, haupt, aus) => `<button data-a="${a}" class="${haupt ? 'haupt' : ''}" ${aus ? 'disabled' : ''}>${text}</button>`;
  if (S.phase === 'hoeren') {
    if (S.waehlt !== null) {
      an = `<h1>${esc(S.teams[S.waehlt].name)} erhebt Einspruch</h1><p>Wählt unten eine andere Lücke in der Zeitleiste von ${esc(t.name)}.</p>`;
      ak = knopf('abbrechen', 'Doch nicht');
    } else {
      an = `<h1>${esc(t.name)} ist dran</h1><p>${S.platz === null ? 'Wohin gehört dieses Stück? Tippt unten auf eine Lücke.' : S.einspruch.length ? 'Der Einspruch steht. Jetzt auflösen.' : 'Die Lücke lässt sich bis zum Auflösen ändern.'}</p>`;
      if (S.platz !== null) {
        ak += knopf('aufloesen', 'Auflösen', true);
        const frei = t.karten.length - S.einspruch.length;   // Lücken, die noch niemand gewählt hat
        S.teams.forEach((x, i) => { if (i !== S.dran && x.chips > 0 && frei > 0 && !S.einspruch.some(e => e.team === i)) ak += `<button data-e="${i}">Einspruch ${esc(x.name)}</button>`; });
      }
      if (!S.einspruch.length) ak += knopf('tausche', 'Anderes Stück (1 Chip)', false, t.chips < 1) + knopf('kaufe', 'Karte kaufen (3 Chips)', false, t.chips < 3);
    }
  } else if (S.phase === 'aufgeloest') {
    const g = S.gewinner === null ? null : S.teams[S.gewinner].name, sieg = siegerNr() >= 0;
    const urteil = S.gekauft ? 'Gekauft' : S.richtig ? 'Richtig einsortiert' : g ? `Leider falsch, die Karte geht an ${esc(g)}` : 'Leider falsch';
    an = `<p class="urteil">${urteil}${sieg ? `. ${S.teams.length > 1 ? esc(S.teams[siegerNr()].name) + ' gewinnt!' : 'Geschafft!'}` : ''}</p>` + loesung(s);
    ak = knopf('weiter', sieg ? 'Zum Ergebnis' : S.teams.length > 1 ? 'Nächstes Team' : 'Nächstes Stück', true);
    if (!S.gekauft && !sieg) ak += knopf('benannt', S.benannt ? 'Chip gutgeschrieben' : t.chips >= MAXCHIPS ? 'Schon fünf Chips (Maximum)' : 'Komponist und Werk genannt (+1 Chip)', false, S.benannt || t.chips >= MAXCHIPS);
  } else if (S.phase === 'ende') {
    an = `<h1>${S.teams.length > 1 ? esc(t.name) + ' gewinnt!' : 'Geschafft!'}</h1><p>${S.teams.length > 1 ? `Nach ${S.runde} Runden mit` : `${S.runde} Stücke gebraucht für`} ${t.karten.length} Karten.</p>`;
    ak = knopf('nochmal', 'Neues Spiel', true);
  }
  $('ansage').innerHTML = an; $('aktionen').innerHTML = ak;
  $('technik').hidden = S.phase === 'ende';
  $('leiste').hidden = false; $('neuesSpiel').hidden = false;
  if (S.phase !== 'aufgeloest') S.gekauft = false;
  zeichneLeiste();
}
$('aktionen').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.a) { melde(''); (AKTION[b.dataset.a])(); }
  if (b.dataset.e) { S.waehlt = +b.dataset.e; sichere(); zeichne(); }
};
$('zeitleiste').onclick = e => { const b = e.target.closest('button[data-p]'); if (b && !b.disabled) waehleLuecke(+b.dataset.p); };

// ---------- Startseite ----------
let namen = speicher.lies('namen', ['Team 1', 'Team 2']);
function zeichneNamen() {
  $('namen').innerHTML = namen.map((n, i) => `<div class="name"><input id="name${i}" value="${esc(n)}" maxlength="24" aria-label="Name von Team ${i + 1}">${namen.length > 1 ? `<button type="button" class="leise" data-weg="${i}" aria-label="Team ${i + 1} entfernen">Entfernen</button>` : ''}</div>`).join('');
  $('teamDazu').hidden = namen.length >= 8;
}
$('namen').oninput = e => { namen[+e.target.id.slice(4)] = e.target.value; };
$('namen').onclick = e => { const i = e.target.dataset.weg; if (i !== undefined) { namen.splice(+i, 1); zeichneNamen(); } };
$('teamDazu').onclick = () => { namen.push('Team ' + (namen.length + 1)); zeichneNamen(); $('name' + (namen.length - 1)).select(); };
$('ausgabe').innerHTML = $('druckAusgabe').innerHTML = Object.entries(AUSGABEN).map(([k, a]) => `<option value="${k}">${a.name}</option>`).join('');
$('ausgabe').value = $('druckAusgabe').value = AUSGABEN[speicher.lies('ausgabe', '')] ? speicher.lies('ausgabe', '') : 'klassik';
function zeigeAusgabe() {
  const a = AUSGABEN[$('ausgabe').value], jahre = a.liste.map(s => s.jahr);
  $('frage').textContent = a.frage;
  $('spanne').innerHTML = `${Math.min(...jahre)}<br>bis<br>${Math.max(...jahre)}`;
  fuelleStufen($('stufe'), $('ausgabe').value);
}
$('ausgabe').onchange = zeigeAusgabe;
zeigeAusgabe();
$('stufe').value = speicher.lies('stufe', 1);
$('einstellungen').onsubmit = e => {
  e.preventDefault();
  namen = namen.map((n, i) => n.trim() || 'Team ' + (i + 1));
  speicher.schreib('namen', namen); speicher.schreib('stufe', +$('stufe').value); speicher.schreib('ausgabe', $('ausgabe').value);
  speicher.schreib('youtube', true);   // der Hinweis auf YouTube steht unter dem Startknopf
  $('start').hidden = true; $('spiel').hidden = false; melde('');
  neuesSpiel(namen, +$('ziel').value, +$('stufe').value, $('ausgabe').value);
};
$('neuesSpiel').onclick = () => { if (S?.phase === 'ende' || confirm('Laufendes Spiel verwerfen?')) AKTION.nochmal(); };
$('zuRegeln').onclick = () => $('regeln').showModal();
$('regelnZu').onclick = () => $('regeln').close();
$('zuDruck').onclick = () => { location.hash = 'drucken'; };

// ---------- Gescannte Karte: Adresse endet auf #k=Nummer ----------
function zeigeKarte(nr) {
  const s = STUECK.get(nr);
  $('spiel').hidden = false; $('teams').innerHTML = ''; $('leiste').hidden = true; $('technik').hidden = false;
  if (!s) { $('ansage').innerHTML = '<h1>Diese Karte gibt es nicht</h1>'; $('aktionen').innerHTML = ''; $('technik').hidden = true; return; }
  $('ansage').innerHTML = '<h1>Wann war das?</h1><p>Karte in die Zeitleiste legen und erst dann umdrehen.</p>';
  $('aktionen').innerHTML = '<button id="zeigeLoesung">Lösung zeigen</button>';
  $('zeigeLoesung').onclick = () => { $('ansage').innerHTML = loesung(s); $('aktionen').innerHTML = ''; musik.zeige(true); };
  musik.beiAusfall = () => melde('Keine Aufnahme dieses Stücks lässt sich gerade abspielen. Bitte eine andere Karte ziehen.');
  musik.setze(s, false);
}

// ---------- Druckbögen: drei Spalten, vier Zeilen, Rückseiten spaltenweise gespiegelt ----------
function basis() { return $('adresse').value.trim().replace(/#.*$/, ''); }
function zeichneBoegen() {
  fuelleStufen($('druckStufe'), $('druckAusgabe').value);
  const b = basis(), a = AUSGABEN[$('druckAusgabe').value], k = auswahl($('druckAusgabe').value, +$('druckStufe').value), aus = [];
  const hindernis = !/^https?:\/\/[^/]+\.[^/]+/.test(b) || /^https?:\/\/localhost\b/.test(b) ? 'Unter dieser Adresse erreicht kein Handy das Spiel. Lege den Ordner auf einen Webserver und trage dessen Adresse ein.'
    : NACKTE_IP.test(b) ? 'Unter einer IP-Adresse sperrt YouTube die meisten Aufnahmen. Trage einen Rechnernamen ein.' : '';
  $('drucken').disabled = !!hindernis;
  $('adressHinweis').textContent = hindernis || 'Die Adresse steckt fest in den gedruckten Codes. Zieht das Spiel später um, funktionieren die Karten nicht mehr.';
  for (let i = 0; i < k.length; i += 12) {
    const teil = k.slice(i, i + 12); while (teil.length < 12) teil.push(null);
    const vorn = teil.map(s => {
      if (!s) return '<div class="feld vorn"></div>';
      const q = qrcode(0, 'M'); q.addData(`${b}#k=${s.nr}`); q.make();
      return `<div class="feld vorn">${q.createSvgTag({ cellSize: 4, margin: 0, scalable: true })}<i>${a.marke}</i></div>`;
    });
    const hinten = teil.map((_, j) => teil[Math.floor(j / 3) * 3 + 2 - j % 3]).map(s => !s ? '<div class="feld hinten"></div>'
      : `<div class="feld hinten" style="background:${farbe(s.jahr)}"><strong>${esc(s.komponist)}</strong><b>${jahrText(s)}</b><span>${esc(s.werk)}${s.teil ? '<br>' + esc(s.teil) : ''}</span><i>${s.nr}</i></div>`);
    aus.push(`<div class="bogen">${vorn.join('')}</div><div class="bogen">${hinten.join('')}</div>`);
  }
  $('boegen').innerHTML = aus.join('');
}
$('adresse').oninput = $('druckStufe').onchange = $('druckAusgabe').onchange = zeichneBoegen;
$('drucken').onclick = () => { zeichneBoegen(); print(); };

// ---------- Seitenwahl ----------
function route() {
  const h = location.hash.slice(1);
  for (const id of ['start', 'spiel', 'druck']) $(id).hidden = true;
  $('boegen').innerHTML = ''; $('neuesSpiel').hidden = true; musik.stopp(); melde('');
  if (h.startsWith('k=')) return zeigeKarte(+h.slice(2));
  if (h === 'drucken') {
    $('druck').hidden = false;
    $('adresse').value ||= location.protocol === 'file:' ? 'https://' : location.href.replace(/[#?].*$/, '').replace(/index\.html$/, '');
    return zeichneBoegen();
  }
  musik.beiAusfall = () => {
    melde('Von diesem Stück lässt sich gerade keine Aufnahme abspielen.');
    if (S?.phase === 'hoeren') $('aktionen').innerHTML = '<button class="haupt" data-a="ersatz">Kostenlos ein anderes Stück ziehen</button>';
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
addEventListener('hashchange', route);
route();
