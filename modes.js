'use strict';
// Game modes. "Original" lives in game.js, the other two are here:
//   together   shared timeline, all teams place the same piece
//   stop       no timeline, whoever shouts first names the composer, the work or both
// State in addition to that in game.js: S.teams[i].points and
//   together   S.timeline (cards), S.choices[i] (gap of team i), S.choosing (team whose gap is being entered)
//   stop       S.caller (team that answers), S.hits (what it got right), S.pause (team sitting out),
//              plus S.teams[i].composers and .works for the tally at the end

const button = (a, text, cssClass, disabled, value) =>
  `<button data-a="${a}" ${value === undefined ? '' : `data-w="${value}"`} class="${cssClass || ''}" ${disabled ? 'disabled' : ''}>${text}</button>`;
const toggleButton = (a, text, message) => `<button data-a="${a}" class="${message ? 'active' : ''}" aria-pressed="${!!message}">${text}</button>`;
const signed = n => String(n).replace('-', '−');
const count = (n, one, many) => `${signed(n)} ${Math.abs(n) === 1 ? one : many}`;
const listing = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + tr(' und ', ' and ') + a.at(-1);
const teamName = i => esc(S.teams[i].name);

// goalText, explanation and question: each [German, English]
const MODES = {
  original: {
    goalText: ['Karten zum Sieg', 'Cards to win'], goals: [5, 7, 10, 15], goal: 10, level: 1,
    explanation: ['Stück hören, in die eigene Zeitleiste einsortieren, auflösen. Wer zuerst genug Karten richtig gelegt hat, gewinnt.',
                  'Listen to a piece, place it in your own timeline, reveal. The first team with enough correctly placed cards wins.'],
  },

  together: {
    goalText: ['Punkte zum Sieg', 'Points to win'], goals: [5, 7, 10, 15], goal: 10, level: 1,
    explanation: ['Alle hören dasselbe Stück und zeigen gleichzeitig auf eine Lücke in der gemeinsamen Zeitleiste. Jede richtige Lücke bringt einen Punkt.',
                  'Everyone hears the same piece and points to a gap in the shared timeline at the same time. Every correct gap scores one point.'],
    start() { S.timeline = [drawPiece()]; },
    turn() { return { choices: S.teams.map(() => null), choosing: 0, correctTeams: [] }; },
    // The winner has reached the goal and is alone in the lead.
    winningTeam() {
      const max = Math.max(...S.teams.map(t => t.points)), leaders = S.teams.filter(t => t.points === max);
      return max >= S.goal && leaders.length === 1 ? S.teams.indexOf(leaders[0]) : -1;
    },
    gap(p) {
      if (S.phase !== 'listening' || S.choosing === null) return;
      S.choices[S.choosing] = p;
      const open = S.choices.indexOf(null);
      S.choosing = open < 0 ? null : open;
      save(); render();
    },
    actions: {
      team(i) { S.choosing = i; save(); render(); },
      reveal() {
        const year = PIECE.get(S.number).year;
        S.correctTeams = S.choices.flatMap((p, i) => fits(S.timeline, p, year) ? [i] : []);
        for (const i of S.correctTeams) S.teams[i].points++;
        insertCard(S.timeline, S.number);
        S.phase = 'revealed'; S.choosing = null;
        save(); music.show(true); render();
      },
    },
    render() {
      const n = S.teams.length;
      if (S.phase === 'listening') {
        const done = !S.choices.includes(null);
        return {
          current: S.choosing,
          prompt: `<h1>${tr('Wohin gehört das Stück?', 'Where does this piece belong?')}</h1><p>${S.choosing !== null
            ? (n > 1 ? `${tr('Alle zeigen gleichzeitig auf eine Lücke. Jetzt eintragen:', 'Everyone points to a gap at the same time. Now enter:')} <b>${teamName(S.choosing)}</b>.` : tr('Tippt unten auf eine Lücke.', 'Tap a gap below.'))
            : tr('Alles eingetragen. Zum Ändern das Team antippen.', 'All gaps entered. Tap a team to change its gap.')}</p>`,
          actions: S.teams.map((t, i) => n > 1 || done ? button('team', S.choices[i] !== null ? tr(`${esc(t.name)} ändern`, `Change ${esc(t.name)}`) : esc(t.name), i === S.choosing ? 'active' : '', false, i) : '').join('')
            + '<span class="break"></span>' + button('reveal', tr('Auflösen', 'Reveal'), 'primary', !done) + button('another', tr('Anderes Stück', 'Different piece')),
        };
      }
      const r = S.correctTeams, win = this.winningTeam();
      const verdict = n === 1 ? (r.length ? tr('Richtig einsortiert', 'Placed correctly') : tr('Leider falsch', 'Sorry, wrong'))
        : !r.length ? tr('Niemand lag richtig', 'Nobody was right') : r.length === n ? tr('Alle lagen richtig', 'Everyone was right') : `${tr('Richtig', 'Correct')}: ${listing(r.map(teamName))}`;
      const suffix = win >= 0 ? (n > 1 ? `. ${teamName(win)} ${tr('gewinnt!', 'wins!')}` : tr('. Geschafft!', '. You made it!'))
        : S.teams.some(t => t.points >= S.goal) ? tr('. Gleichstand, es geht weiter.', '. It’s a tie, the game goes on.') : '';
      return { current: null, prompt: `<p class="verdict">${verdict}${suffix}</p>` + solution(PIECE.get(S.number)),
               actions: button('next', win >= 0 ? tr('Zum Ergebnis', 'Show the result') : tr('Nächstes Stück', 'Next piece'), 'primary') };
    },
    renderTimeline() {
      const k = S.timeline, open = S.phase === 'listening';
      let h = '';
      for (let p = 0; p <= k.length; p++) {
        const here = open ? S.choices.flatMap((w, i) => w === p ? [teamName(i)] : []) : [];
        h += open ? `<button class="gap ${here.length ? 'chosen' : ''}" data-p="${p}" ${S.choosing === null ? 'disabled' : ''} aria-label="${placeLabel(k, p)}" title="${where(k, p)}">${here.join('<br>') || '+'}</button>`
          : '<button class="gap" disabled aria-hidden="true"></button>';
        if (p < k.length) h += renderCard(k[p], S.phase === 'revealed' && k[p] === S.number ? 'new' : '');
      }
      return { title: tr('Gemeinsame Zeitleiste', 'Shared timeline'), html: h };
    },
  },

  stop: {
    goalText: ['Punkte zum Sieg', 'Points to win'], goals: [10, 15, 20, 30], goal: 15, level: 0, question: ['Was ist das?', 'What is this?'],
    explanation: ['Wer zuerst den Komponisten oder das Werk erkennt, ruft, und der Spielmaster drückt Stopp. Komponist oder Werk bringt einen Punkt, beides zusammen drei. Ist nichts davon richtig, kostet es einen Punkt.',
                  'The first to recognise the composer or the work shouts, and the game master presses Stop. Composer or work scores one point, both together three. If neither is right, it costs one point.'],
    start() { S.pause = null; },
    turn() { return { caller: null, hits: {} }; },
    // Nothing right: -1, exactly one of the two: 1, both: 3.
    value() { return [-1, 1, 3][(S.hits?.composer ? 1 : 0) + (S.hits?.work ? 1 : 0)]; },
    winningTeam() { return S.teams.findIndex(t => t.points >= S.goal); },
    // With three or more teams, whoever scored sits out the next piece.
    beforeNext() {
      S.pause = null;
      if (S.caller === null) return;
      const t = S.teams[S.caller], w = this.value();
      t.points += w;
      t.composers = (t.composers || 0) + (S.hits.composer ? 1 : 0); t.works = (t.works || 0) + (S.hits.work ? 1 : 0);
      if (S.teams.length > 2 && w > 0) S.pause = S.caller;
    },
    tally: t => tr(`, ${count(t.works || 0, 'Werk', 'Werke')} und ${count(t.composers || 0, 'Komponist', 'Komponisten')} erkannt`,
                  `, recognised ${count(t.works || 0, 'work', 'works')} and ${count(t.composers || 0, 'composer', 'composers')}`),
    actions: {
      stop() { music.pause(); S.caller = S.teams.length === 1 ? 0 : null; S.phase = S.caller === null ? 'stopped' : 'answer'; save(); render(); },
      resume() { S.phase = 'listening'; S.caller = null; save(); music.resume(); render(); },
      team(i) { S.caller = i; S.phase = 'answer'; save(); render(); },
      back() { S.caller = null; S.phase = 'stopped'; save(); render(); },
      reveal() { S.phase = 'revealed'; save(); music.show(true); music.resume(); render(); },
      composer() { S.hits.composer = !S.hits.composer; save(); render(); },
      work() { S.hits.work = !S.hits.work; save(); render(); },
    },
    render() {
      const n = S.teams.length;
      if (S.phase === 'listening') return {
        current: null,
        prompt: `<h1>${tr('Wer erkennt es?', 'Who recognises it?')}</h1><p>${tr('Komponist oder Werk genügt. Sobald jemand ruft: Stopp drücken.', 'Composer or work is enough. As soon as someone shouts, press Stop.')}${
          S.pause !== null ? ` ${teamName(S.pause)} ${tr('setzt diesmal aus.', 'sits this one out.')}` : ''}</p>`,
        actions: button('stop', tr('Stopp!', 'Stop!'), 'primary huge') + '<span class="break"></span>' + button('reveal', tr('Keiner erkennt es', 'Nobody knows it')) + button('another', tr('Anderes Stück', 'Different piece')),
      };
      if (S.phase === 'stopped') return {
        current: null, quiet: true,
        prompt: `<h1>${tr('Wer hat zuerst gerufen?', 'Who shouted first?')}</h1>`,
        actions: S.teams.map((t, i) => button('team', esc(t.name) + (i === S.pause ? tr(' (setzt aus)', ' (sitting out)') : ''), 'primary', i === S.pause, i)).join('')
          + '<span class="break"></span>' + button('resume', tr('Doch weiterhören', 'Keep listening')),
      };
      if (S.phase === 'answer') return {
        current: S.caller, quiet: true,
        prompt: `<h1>${teamName(S.caller)}, ${tr('was ist es?', 'what is it?')}</h1><p>${tr('Komponist, Werk oder beides laut sagen, dann auflösen.', 'Say the composer, the work or both out loud, then reveal.')}</p>`,
        actions: button('reveal', tr('Auflösen', 'Reveal'), 'primary') + (n > 1 ? button('back', tr('Anderes Team', 'Different team')) : button('resume', tr('Doch weiterhören', 'Keep listening'))),
      };
      const l = solution(PIECE.get(S.number));
      if (S.caller === null) return { current: null, prompt: `<p class="verdict">${tr('Niemand hat es erkannt', 'Nobody recognised it')}</p>` + l, actions: button('next', tr('Nächstes Stück', 'Next piece'), 'primary') };
      const w = this.value(), win = S.teams[S.caller].points + w >= S.goal;
      return {
        current: S.caller,
        prompt: `<p class="verdict">${tr(`Was hatte ${teamName(S.caller)} richtig?`, `What did ${teamName(S.caller)} get right?`)}</p>` + l,
        actions: toggleButton('composer', tr('Komponist', 'Composer'), S.hits.composer) + toggleButton('work', tr('Werk', 'Work'), S.hits.work)
          + '<span class="break"></span>' + button('next', tr(`${count(w, 'Punkt', 'Punkte')} für ${teamName(S.caller)}, ${win ? 'zum Ergebnis' : 'weiter'}`,
                                                                 `${count(w, 'point', 'points')} for ${teamName(S.caller)}, ${win ? 'show the result' : 'continue'}`), 'primary'),
      };
    },
  },
};

// ---------- Shared by these two modes ----------
const MODE_ACTIONS = {
  next() {
    const m = MODES[S.mode];
    m.beforeNext?.();
    const win = m.winningTeam();
    if (win >= 0) { S.phase = 'end'; S.current = win; save(); music.stop(); music.show(false); render(); return; }
    S.round++; newTurn(true);
  },
  another() { newTurn(true); },
  replacement() { newTurn(true); },
};
function renderMode() {
  const m = MODES[S.mode], ende = S.phase === 'end', n = S.teams.length;
  const b = !ende ? m.render() : {
    current: S.current, quiet: true,
    prompt: `<h1>${n > 1 ? teamName(S.current) + tr(' gewinnt!', ' wins!') : tr('Geschafft!', 'You made it!')}</h1><p>${tr(`Nach ${count(S.round, 'Stück', 'Stücken')}`, `After ${count(S.round, 'piece', 'pieces')}`)}:</p><ul class="tally">${[...S.teams].sort((a, b) => b.points - a.points)
      .map(t => `<li><b>${esc(t.name)}:</b> ${count(t.points, tr('Punkt', 'point'), tr('Punkte', 'points'))}${m.tally?.(t) || ''}</li>`).join('')}</ul>`,
    actions: button('again', tr('Neues Spiel', 'New game'), 'primary'),
  };
  $('teams').innerHTML = S.teams.map((t, i) => `<div class="team ${i === b.current ? 'current' : ''}"><b>${esc(t.name)}</b>
    <small>${signed(t.points)} ${tr('von', 'of')} ${S.goal} ${tr('Punkten', 'points')}</small></div>`).join('');
  $('prompt').innerHTML = b.prompt; $('actions').innerHTML = b.actions;
  $('controls').hidden = !!b.quiet; $('newGame').hidden = false;
  $('timelineSection').hidden = !m.renderTimeline;
  if (m.renderTimeline) {
    const l = m.renderTimeline(), z = $('timeline'), scroll = z.scrollLeft;
    $('timelineTitle').textContent = l.title; z.innerHTML = l.html; z.scrollLeft = scroll;
    z.querySelector('.new')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  $('actions').querySelector('.huge')?.focus({ preventScroll: true });   // so that the space bar stops as well
}
