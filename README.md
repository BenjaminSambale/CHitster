# Ohrakel

A music quiz with classical music from 1600 to 1951. You listen to a piece and place it in a timeline, or you recognise it faster than the others.

**Play online:** https://sambale.be/CHitster/

The game runs in the browser, on a phone, tablet or computer. Nothing else is needed: no Spotify subscription, no account, no app, no physical cards. The music comes from YouTube, so you have to be connected to the internet.

- Three editions: “Classical” (348 pieces), “Opera only” (230) and “Piano only” (206), each with three levels: greatest hits only, well-known pieces only, or all pieces
- Three game modes:
  - **Original:** each team has its own timeline, with tokens and challenges
  - **All together:** one shared timeline, all teams place the same piece
  - **Stop!:** no timeline, the first to recognise the piece names the composer, the work or both
- One to eight teams on one device
- Interface and titles in English or German, with a toggle at the top right

## Running it on your own computer

This is only needed if you want to change the game. On Linux, start it with `./start.sh`. On other systems, run `python3 -m http.server --bind localhost 8765` in the folder (on Windows `python` instead of `python3`) and open http://localhost:8765/. YouTube does not play anything if the page is opened directly as a file.

The pieces are listed in `pieces.js`, `opera.js` and `piano.js`, one line per piece, with German and English titles side by side. The format is described at the top of `pieces.js`.

## About

This is a private, non-commercial project, inspired by the card game [Hitster](https://hitstergame.com/) by Jumbo. It is not affiliated with the publisher. If you want to play with pop music and real cards, the original is the right choice.

Third-party components: the fonts Bodoni Moda and Figtree (SIL Open Font License, see `fonts/`).
