'use strict';
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[z]));

// ---------- List of pieces ----------
// "German / English" becomes [German, English]. A single text is used for both languages.
const bilingual = f => { const [de, en = de] = f.split(' / '); return f && [de, en]; };
const parseList = text => text.split('\n').map(z => z.trim()).filter(z => z && !z.startsWith('#')).map(z => {
  const [number, year, composer, work, part, level, ids, note = ''] = z.split('|').map(f => f.trim());
  return {
    number: +number, year: +year.replace('~', ''), circa: year.startsWith('~'), level: +level,
    composer: bilingual(composer), work: bilingual(work), part: bilingual(part), note: bilingual(note),
    videos: ids.split(/\s+/).filter(Boolean).map(v => ({ id: v.split('@')[0], startAt: +(v.split('@')[1] || 0) })),
  };
});
const CLASSICAL = parseList(PIECES), NEW_OPERAS = parseList(OPERA), NEW_PIANO = parseList(PIANO);
const PIECE = new Map([...CLASSICAL, ...NEW_OPERAS, ...NEW_PIANO].map(s => [s.number, s]));
// Sub-edition: selected numbers from pieces.js plus its own pieces, sorted by year
const subEdition = (picked, own) =>
  [...picked.split(' ').map(n => PIECE.get(+n)), ...own].sort((a, b) => a.year - b.year || a.number - b.number);
const EDITIONS = {
  classical: { name: ['Klassik', 'Classical'], question: ['Wann wurde das komponiert?', 'When was this composed?'], list: CLASSICAL },
  opera: { name: ['Nur Opern', 'Opera only'], question: ['Wann kam das auf die Bühne?', 'When was this first staged?'],
           list: subEdition(OPERA_FROM_PIECES, NEW_OPERAS) },
  piano: { name: ['Nur Klavier', 'Piano only'], question: ['Wann wurde das komponiert?', 'When was this composed?'],
           list: subEdition(PIANO_FROM_PIECES, NEW_PIANO) },
};
const selection = (edition, level) => EDITIONS[edition].list.filter(s => s.level <= level);
function fillLevels(field, edition) {
  const value = field.value || 1;
  field.innerHTML = tr(['nur Ohrwürmer', 'nur bekannte', 'alle, auch für Kenner'], ['greatest hits only', 'well-known only', 'all, including rarities']).map((n, i) => `<option value="${i}">${n} (${selection(edition, i).length})</option>`).join('');
  field.value = value;
}

// Card colour as a continuous function of the year: from yellow (1600) via pink and lilac to light blue (1950)
const color = year => {
  const t = Math.min(1, Math.max(0, (year - 1600) / 350));
  return `oklch(${(0.88 - 0.1 * t).toFixed(3)} ${(0.13 - 0.02 * t).toFixed(3)} ${(((95 - 215 * t) % 360) + 360) % 360})`;
};
const shuffle = a => {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const BARE_IP = /^https?:\/\/(\d+\.\d+\.\d+\.\d+|\[[0-9a-f:]+\])(:|\/|$)/i;
// Weighted shuffle: rare periods come up more often than with blind drawing, but not all the time.
const shuffleEpochs = numbers => {
  const epoch = n => Math.floor(PIECE.get(n).year / 50), count = {};
  for (const n of numbers) count[epoch(n)] = (count[epoch(n)] || 0) + 1;
  return numbers.map(n => [-Math.log(1 - Math.random()) * Math.sqrt(count[epoch(n)]), n]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
};
const yearText = s => (s.circa ? `<small>${tr('um', 'c.')} </small>` : '') + s.year;
// Composer, work, movement or note in the selected language
const translated = field => esc(tr(...field));

// ---------- Notice bar ----------
let notice = ['', ''];
function notify(de = '', en = '') { notice = [de, en]; $('notice').textContent = tr(de, en); $('notice').hidden = !de; }

// ---------- YouTube ----------
const music = {
  player: null, ready: false, piece: null, attempt: 0, wanted: false, timer: 0, onFailure: null,

  load() {
    if (this.player || this.loading) return;
    if (location.protocol === 'file:') {
      notify('YouTube spielt nichts ab, wenn die Seite direkt als Datei geöffnet ist. Bitte start.sh ausführen oder den Ordner auf einen Webserver legen.',
            'YouTube does not play anything if the page is opened directly as a file. Please run start.sh or put the folder on a web server.');
      return;
    }
    if (BARE_IP.test(location.href)) notify('YouTube sperrt die meisten Aufnahmen, wenn die Seite unter einer IP-Adresse läuft. Bitte über localhost oder einen Rechnernamen öffnen.',
      'YouTube blocks most recordings if the page is served from an IP address. Please open it via localhost or a host name.');
    this.loading = true;
    window.onYouTubeIframeAPIReady = () => {
      this.player = new YT.Player('yt', {
        host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%',
        playerVars: { playsinline: 1, rel: 0, disablekb: 1, iv_load_policy: 3, origin: location.origin },
        events: {
          onReady: () => { this.ready = true; this.updateLabel(); if (this.piece) this.cue(); },
          onStateChange: e => this.onState(e.data),
          onError: () => this.nextRecording(),
        },
      });
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    s.onerror = () => { this.loading = false; this.wanted = false; this.updateLabel(); notify('YouTube ist nicht erreichbar. Besteht eine Internetverbindung?', 'YouTube cannot be reached. Are you connected to the internet?'); };
    document.head.append(s);
  },

  setPiece(piece, immediately) {
    this.piece = piece; this.attempt = 0; this.reloads = 0; this.failed = false; this.wanted = immediately;
    this.show(false); this.load(); this.updateLabel();
    if (this.ready) this.cue();
  },
  cue() {
    const v = this.piece.videos[this.attempt], q = { videoId: v.id, startSeconds: v.startAt };
    if (this.wanted) { this.player.loadVideoById(q); this.watchStart(); } else this.player.cueVideoById(q);
  },
  nextRecording() {
    if (!this.piece) return;
    if (++this.attempt < this.piece.videos.length) this.cue();
    else { this.stop(); this.failed = true; if (this.onFailure) this.onFailure(); }
  },
  // Shortly after a stop, YouTube sometimes swallows the load command. The previous recording is then
  // still in the player, and the wrong piece would play. Three times at most, to avoid a loop.
  wrongRecording() {
    const id = this.player.getVideoData()?.video_id;
    return !!id && !!this.piece && id !== this.piece.videos[this.attempt]?.id;
  },
  reload() { if (this.reloads < 3) { this.reloads++; this.cue(); } },
  // Some phones only allow playback to start by tapping the player itself.
  watchStart() {
    clearTimeout(this.timer); clearTimeout(this.nudge);
    this.nudge = setTimeout(() => {
      if (this.wanted && !this.playing && this.player.getPlayerState() === 5) this.reload();
    }, 2000);
    this.timer = setTimeout(() => {
      if (this.wanted && !this.playing) {
        $('tray').classList.add('passthrough');
        notify('Die Musik startet nicht von selbst? Einmal auf die Mitte der Schallplatte tippen.', 'The music does not start by itself? Tap the centre of the record once.');
      }
    }, 6000);
  },
  onState(z) {
    if (z === 1 && this.wanted && this.reloads < 3 && this.wrongRecording()) { this.reload(); return; }
    this.playing = z === 1;
    $('record').classList.toggle('spinning', this.playing);
    $('arm').classList.toggle('down', z === 1 || z === 3);
    this.updateLabel();
    if (this.playing) { clearTimeout(this.timer); if ($('tray').classList.contains('passthrough')) { $('tray').classList.remove('passthrough'); notify(''); } }
  },
  updateLabel() {
    $('play').textContent = this.playing ? 'Pause' : this.wanted && !this.ready && this.loading ? tr('YouTube wird geladen …', 'Loading YouTube …') : tr('Abspielen', 'Play');
  },
  togglePlay() {
    if (!this.ready) { this.wanted = true; this.load(); this.updateLabel(); return; }
    if (this.playing) { this.wanted = false; this.player.pauseVideo(); } else {
      this.wanted = true;
      if (this.wrongRecording() && this.attempt < this.piece.videos.length) this.cue(); else { this.player.playVideo(); this.watchStart(); }
    }
  },
  pause() { clearTimeout(this.timer); this.wanted = false; if (this.ready) this.player.pauseVideo(); },
  resume() { if (!this.playing) this.togglePlay(); },
  skip(seconds) {
    if (!this.ready) return;
    this.wanted = true;
    this.player.seekTo(seconds === null ? this.piece.videos[this.attempt]?.startAt || 0 : this.player.getCurrentTime() + seconds, true);
    this.player.playVideo(); this.watchStart();
  },
  stop() { clearTimeout(this.timer); this.wanted = false; if (this.ready) this.player.stopVideo(); },
  show(open) { $('tray').classList.toggle('open', open); },
};
$('play').onclick = () => music.togglePlay();
$('restart').onclick = () => music.skip(null);
$('forward').onclick = () => music.skip(30);

const solution = s => `<div class="solution">
  <p class="year">${yearText(s)}</p>
  <p class="composer">${translated(s.composer)}</p>
  <p>${translated(s.work)}${s.part ? '<br>' + translated(s.part) : ''}</p>
  ${s.note ? `<p class="note">${translated(s.note)}</p>` : ''}</div>`;

// ---------- Game ----------
let S = storage.read('game', null);
if (S) { S.edition ??= 'classical'; S.mode ??= 'original'; }
if (S && ![...S.deck, ...(S.timeline || []), ...S.teams.flatMap(t => t.cards)].every(n => PIECE.has(n))) S = null;
const MAX_TOKENS = 5;
const save = () => storage.write('game', S);
const team = () => S.teams[S.current];

// Gap p is to the left of card p. Equal years are allowed in any order.
function fits(cards, p, year) {
  return (p === 0 || PIECE.get(cards[p - 1]).year <= year) && (p === cards.length || year <= PIECE.get(cards[p]).year);
}
function insertCard(cards, number) {
  const year = PIECE.get(number).year;
  let p = cards.findIndex(k => PIECE.get(k).year > year);
  if (p < 0) p = cards.length;
  cards.splice(p, 0, number);
}
// Description of gap p
function where(cards, p) {
  const l = p ? PIECE.get(cards[p - 1]).year : null, r = p < cards.length ? PIECE.get(cards[p]).year : null;
  return l === null ? tr(`vor ${r}`, `before ${r}`) : r === null ? tr(`nach ${l}`, `after ${l}`) : tr(`zwischen ${l} und ${r}`, `between ${l} and ${r}`);
}
const placeLabel = (cards, p) => tr(`${where(cards, p)} einsortieren`, `Place ${where(cards, p)}`);
const shuffleDeck = numbers => S.mode === 'original' ? shuffle(numbers) : shuffleEpochs(numbers);
function drawPiece() {
  if (!S.deck.length) {
    const taken = new Set([...(S.timeline || []), ...S.teams.flatMap(t => t.cards)]);
    S.deck = shuffleDeck(selection(S.edition, S.level).map(s => s.number).filter(n => !taken.has(n)));
  }
  const number = S.deck.pop();
  const heard = storage.read('heard', []);
  storage.write('heard', [...heard.filter(n => n !== number), number]);
  return number;
}
function newGame(names, goal, level, edition = 'classical', mode = 'original') {
  // recently heard pieces go to the bottom of the deck
  const heard = new Set(storage.read('heard', []));
  S = { mode, teams: names.map(name => ({ name, cards: [], tokens: 2, points: 0 })), goal, level, edition, current: 0, round: 1 };
  const numbers = shuffleDeck(selection(edition, level).map(s => s.number));
  S.deck = [...numbers.filter(n => heard.has(n)), ...numbers.filter(n => !heard.has(n))];
  if (mode === 'original') for (const t of S.teams) t.cards.push(drawPiece()); else MODES[mode].start();
  newTurn(true);
}
function newTurn(immediately) {
  Object.assign(S, { phase: 'listening', number: drawPiece() },
    S.mode === 'original' ? { slot: null, challenges: [], choosing: null, named: false } : MODES[S.mode].turn());
  save(); music.setPiece(PIECE.get(S.number), immediately); render();
}
function chooseGap(p) {
  if (S.mode !== 'original') return MODES[S.mode].gap(p);
  if (S.phase !== 'listening') return;
  if (S.choosing !== null) {
    if (p === S.slot || S.challenges.some(e => e.slot === p)) return;
    S.challenges.push({ team: S.choosing, slot: p }); S.teams[S.choosing].tokens--; S.choosing = null;
  } else { if (S.challenges.length) return; S.slot = p; }
  save(); render();
}
function revealAnswer() {
  const t = team(), s = PIECE.get(S.number);
  S.previous = [...t.cards];
  S.correct = fits(t.cards, S.slot, s.year);
  S.cardWinner = null;
  if (S.correct) { t.cards.splice(S.slot, 0, S.number); S.cardWinner = S.current; }
  else {
    const e = S.challenges.find(e => fits(S.previous, e.slot, s.year));
    if (e) { insertCard(S.teams[e.team].cards, S.number); S.cardWinner = e.team; }
  }
  S.phase = 'revealed'; S.choosing = null;
  save(); music.show(true); render();
}
// At most one team gets a card per turn, so the winner is unique.
const winnerIndex = () => S.teams.findIndex(t => t.cards.length >= S.goal);
function next() {
  if (winnerIndex() >= 0) { S.phase = 'end'; S.current = winnerIndex(); save(); music.stop(); music.show(false); render(); return; }
  if (S.current === S.teams.length - 1) S.round++;
  S.current = (S.current + 1) % S.teams.length;
  newTurn(true);
}
const ACTIONS = {
  reveal: revealAnswer,
  next,
  swap() { team().tokens--; Object.assign(S, { number: drawPiece(), slot: null }); save(); music.setPiece(PIECE.get(S.number), true); render(); },
  buy() {
    const t = team(); t.tokens -= 3; S.previous = [...t.cards];
    insertCard(t.cards, S.number); S.slot = null; S.bought = true; S.correct = true; S.cardWinner = S.current; S.phase = 'revealed';
    save(); music.show(true); render();
  },
  named() { S.named = true; team().tokens = Math.min(MAX_TOKENS, team().tokens + 1); save(); render(); },
  cancel() { S.choosing = null; save(); render(); },
  replacement() { S.challenges.forEach(e => S.teams[e.team].tokens++); newTurn(true); },
  again() { S = null; save(); notify(''); route(); },
};

function renderCard(number, cssClass = '') {
  const s = PIECE.get(number);
  return `<div class="card ${cssClass}" style="background:${color(s.year)}"><strong>${translated(s.composer)}</strong><b>${yearText(s)}</b><em>${translated(s.work)}</em></div>`;
}
function renderTimeline() {
  const done = S.phase !== 'listening', t = team();
  const showWrong = S.phase === 'revealed' && !S.correct;
  const cards = showWrong ? S.previous : t.cards;
  let h = '';
  for (let p = 0; p <= cards.length; p++) {
    if (!done) {
      const e = S.challenges.find(e => e.slot === p);
      if (e) h += `<button class="gap challenge" disabled>${esc(S.teams[e.team].name)}</button>`;
      else if (p === S.slot) h += `<button class="gap chosen" ${S.choosing !== null ? 'disabled' : ''} data-p="${p}">${tr('hierhin', 'here')}</button>`;
      else {
        h += `<button class="gap" data-p="${p}" aria-label="${placeLabel(cards, p)}" title="${where(cards, p)}">+</button>`;
      }
    } else if (showWrong && p === S.slot) h += renderCard(S.number, 'wrong') + '<span class="gap" aria-hidden="true" style="border:0;width:6px"></span>';
    else h += '<button class="gap" disabled aria-hidden="true"></button>';
    if (p < cards.length) h += renderCard(cards[p], done && S.phase === 'revealed' && cards[p] === S.number ? 'new' : '');
  }
  const z = $('timeline'), scroll = z.scrollLeft;
  z.innerHTML = h; z.scrollLeft = scroll;
  if (S.phase === 'revealed') z.querySelector('.new, .wrong')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  $('timelineTitle').textContent = tr(`Zeitleiste von ${t.name}`, `${t.name}’s timeline`);
}
function render() {
  $('game').dataset.mode = S.mode;
  if (S.mode !== 'original') return renderMode();
  $('teams').innerHTML = S.teams.map((t, i) => `<div class="team ${i === S.current && S.phase !== 'end' ? 'current' : ''}"><b>${esc(t.name)}</b>
    <small>${t.cards.length} ${tr('von', 'of')} ${S.goal} ${tr('Karten', 'cards')} <span class="tokens" role="img" aria-label="${count(t.tokens, tr('Chip', 'token'), tr('Chips', 'tokens'))}">${'<i></i>'.repeat(t.tokens)}</span></small></div>`).join('');
  const t = team(), s = PIECE.get(S.number);
  let message = '', buttons = '';
  if (S.phase === 'listening') {
    if (S.choosing !== null) {
      message = `<h1>${esc(S.teams[S.choosing].name)} ${tr('erhebt Einspruch', 'challenges')}</h1><p>${tr(`Wählt unten eine andere Lücke in der Zeitleiste von ${esc(t.name)}.`, `Pick a different gap in ${esc(t.name)}’s timeline below.`)}</p>`;
      buttons = button('cancel', tr('Doch nicht', 'Never mind'));
    } else {
      message = `<h1>${tr(`${esc(t.name)} ist dran`, `${esc(t.name)}’s turn`)}</h1><p>${S.slot === null ? tr('Wohin gehört dieses Stück? Tippt unten auf eine Lücke.', 'Where does this piece belong? Tap a gap below.')
        : S.challenges.length ? tr('Der Einspruch steht. Jetzt auflösen.', 'The challenge is placed. Time to reveal.') : tr('Die Lücke lässt sich bis zum Auflösen ändern.', 'You can change the gap until you reveal.')}</p>`;
      if (S.slot !== null) {
        buttons += button('reveal', tr('Auflösen', 'Reveal'), 'primary');
        const free = t.cards.length - S.challenges.length;   // gaps nobody has chosen yet
        S.teams.forEach((x, i) => { if (i !== S.current && x.tokens > 0 && free > 0 && !S.challenges.some(e => e.team === i)) buttons += `<button data-e="${i}">${tr(`Einspruch ${esc(x.name)}`, `${esc(x.name)} challenges`)}</button>`; });
      }
      if (!S.challenges.length) buttons += button('swap', tr('Anderes Stück (1 Chip)', 'Different piece (1 token)'), false, t.tokens < 1) + button('buy', tr('Karte kaufen (3 Chips)', 'Buy the card (3 tokens)'), false, t.tokens < 3);
    }
  } else if (S.phase === 'revealed') {
    const g = S.cardWinner === null ? null : S.teams[S.cardWinner].name, win = winnerIndex() >= 0;
    const verdict = S.bought ? tr('Gekauft', 'Bought') : S.correct ? tr('Richtig einsortiert', 'Placed correctly')
      : g ? tr(`Leider falsch, die Karte geht an ${esc(g)}`, `Sorry, wrong. The card goes to ${esc(g)}`) : tr('Leider falsch', 'Sorry, wrong');
    message = `<p class="verdict">${verdict}${win ? `. ${S.teams.length > 1 ? esc(S.teams[winnerIndex()].name) + tr(' gewinnt!', ' wins!') : tr('Geschafft!', 'You made it!')}` : ''}</p>` + solution(s);
    buttons = button('next', win ? tr('Zum Ergebnis', 'Show the result') : S.teams.length > 1 ? tr('Nächstes Team', 'Next team') : tr('Nächstes Stück', 'Next piece'), 'primary');
    if (!S.bought && !win) buttons += button('named', S.named ? tr('Chip gutgeschrieben', 'Token added') : t.tokens >= MAX_TOKENS ? tr('Schon fünf Chips (Maximum)', 'Already five tokens (maximum)')
      : tr('Komponist und Werk genannt (+1 Chip)', 'Named composer and work (+1 token)'), false, S.named || t.tokens >= MAX_TOKENS);
  } else if (S.phase === 'end') {
    message = `<h1>${S.teams.length > 1 ? esc(t.name) + tr(' gewinnt!', ' wins!') : tr('Geschafft!', 'You made it!')}</h1><p>${S.teams.length > 1 ? tr(`Nach ${count(S.round, 'Runde', 'Runden')} mit`, `After ${count(S.round, 'round', 'rounds')} with`)
      : tr(`${S.round} Stücke gebraucht für`, `It took ${S.round} pieces to get`)} ${t.cards.length} ${tr('Karten', 'cards')}.</p>`;
    buttons = button('again', tr('Neues Spiel', 'New game'), 'primary');
  }
  $('prompt').innerHTML = message; $('actions').innerHTML = buttons;
  $('controls').hidden = S.phase === 'end';
  $('timelineSection').hidden = false; $('newGame').hidden = false;
  if (S.phase !== 'revealed') S.bought = false;
  renderTimeline();
}
$('actions').onclick = e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  if (b.dataset.a) {
    const own = S.mode === 'original' ? {} : { ...MODE_ACTIONS, ...MODES[S.mode].actions };
    notify(''); (own[b.dataset.a] || ACTIONS[b.dataset.a])(b.dataset.w === undefined ? undefined : +b.dataset.w);
  }
  if (b.dataset.e) { S.choosing = +b.dataset.e; save(); render(); }
};
$('timeline').onclick = e => { const b = e.target.closest('button[data-p]'); if (b && !b.disabled) chooseGap(+b.dataset.p); };

// ---------- Start page ----------
let names = storage.read('names', ['Team 1', 'Team 2']);
function renderNames() {
  $('names').innerHTML = names.map((n, i) => `<div class="name"><input id="name${i}" value="${esc(n)}" maxlength="24" aria-label="${tr('Name von Team', 'Name of team')} ${i + 1}">${names.length > 1 ? `<button type="button" class="subtle" data-remove="${i}" aria-label="${tr(`Team ${i + 1} entfernen`, `Remove team ${i + 1}`)}">${tr('Entfernen', 'Remove')}</button>` : ''}</div>`).join('');
  $('addTeam').hidden = names.length >= 8;
}
$('names').oninput = e => { names[+e.target.id.slice(4)] = e.target.value; };
$('names').onclick = e => { const i = e.target.dataset.remove; if (i !== undefined) { names.splice(+i, 1); renderNames(); } };
$('addTeam').onclick = () => { names.push('Team ' + (names.length + 1)); renderNames(); $('name' + (names.length - 1)).select(); };
function fillEditions(value) {
  $('edition').innerHTML = Object.entries(EDITIONS).map(([k, a]) => `<option value="${k}">${tr(...a.name)}</option>`).join('');
  $('edition').value = value;
}
fillEditions(EDITIONS[storage.read('edition', '')] ? storage.read('edition', '') : 'classical');
// Level for each game mode, as last selected
const levels = storage.read('levels', {});
$('level').onchange = () => { levels[mode()] = +$('level').value; showRange(); };
const mode = () => document.querySelector('input[name=mode]:checked').value;
function showMode() {
  const m = MODES[mode()];
  $('explanation').textContent = tr(...m.explanation); $('goalText').textContent = tr(...m.goalText);
  $('goal').innerHTML = m.goals.map(z => `<option ${z === m.goal ? 'selected' : ''}>${z}</option>`).join('');
  showEdition();
  $('level').value = levels[mode()] ?? m.level;
  showRange();
}
function showEdition() {
  const a = EDITIONS[$('edition').value];
  $('question').textContent = tr(...(MODES[mode()].question || a.question));
  fillLevels($('level'), $('edition').value);
  showRange();
}
// Years on the record: from the earliest to the latest of the selected pieces
function showRange() {
  const years = selection($('edition').value, +$('level').value).map(s => s.year);
  $('range').innerHTML = `${Math.min(...years)}<br>${tr('bis', 'to')}<br>${Math.max(...years)}`;
}
$('edition').onchange = showEdition;
for (const r of document.querySelectorAll('input[name=mode]')) { r.checked = r.value === storage.read('mode', 'original'); r.onchange = showMode; }
if (!document.querySelector('input[name=mode]:checked')) document.querySelector('input[name=mode]').checked = true;
showMode();
$('settings').onsubmit = e => {
  e.preventDefault();
  names = names.map((n, i) => n.trim() || 'Team ' + (i + 1));
  storage.write('names', names); storage.write('levels', levels); storage.write('edition', $('edition').value); storage.write('mode', mode());
  storage.write('youtube', true);   // the note about YouTube is below the start button
  $('start').hidden = true; $('game').hidden = false; notify('');
  newGame(names, +$('goal').value, +$('level').value, $('edition').value, mode());
};
$('newGame').onclick = () => { if (S?.phase === 'end' || confirm(tr('Laufendes Spiel verwerfen?', 'Discard the current game?'))) ACTIONS.again(); };
$('openRules').onclick = () => $('rules').showModal();
$('closeRules').onclick = () => $('rules').close();

// ---------- Language ----------
function showLanguage() { for (const b of $('language').children) b.setAttribute('aria-pressed', b.dataset.language === LANGUAGE); }
// Relabels everything without touching the game state, the music or any input.
$('language').onclick = e => {
  const chosen = e.target.dataset.language; if (!chosen || chosen === LANGUAGE) return;
  LANGUAGE = chosen; storage.write('language', chosen); document.documentElement.lang = chosen;
  const goal = $('goal').value;
  showLanguage(); fillEditions($('edition').value); showMode(); $('goal').value = goal; renderNames();
  music.updateLabel(); notify(...notice);
  if (S) { render(); if (music.failed) music.onFailure(); }
};
showLanguage();

// ---------- Start page or running game ----------
function route() {
  $('start').hidden = $('game').hidden = $('newGame').hidden = true; music.stop(); notify('');
  music.onFailure = () => {
    notify('Von diesem Stück lässt sich gerade keine Aufnahme abspielen.', 'No recording of this piece can be played right now.');
    if (S?.phase === 'listening') $('actions').innerHTML = button('replacement', tr('Kostenlos ein anderes Stück ziehen', 'Draw a different piece for free'), 'primary');
  };
  if (S) {
    $('game').hidden = false;
    if (S.phase !== 'end') music.setPiece(PIECE.get(S.number), false);
    if (S.phase === 'revealed') music.show(true);
    render();
  } else {
    // On the first visit, YouTube is loaded only after "Start the game", later as soon as the page opens.
    $('start').hidden = false; renderNames();
    if (storage.read('youtube', false)) music.load();
  }
}
route();
