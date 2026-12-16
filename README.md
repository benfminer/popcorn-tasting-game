# Popcorn Tasting Game

Players taste 11 popcorn flavors, type their guesses on their phones, a judge grades each guess, and a scoreboard shows the ranking.

## Play it live

There are two versions. Both save to the same Google Sheet, so a player added in one shows up in the other.

| | Original | v2 "Opening Night" |
|---|---|---|
| Player page (QR code this) | https://benfminer.github.io/popcorn-tasting-game/ | https://benfminer.github.io/popcorn-tasting-game/v2/ |
| Judge page | https://benfminer.github.io/popcorn-tasting-game/grade.html | https://benfminer.github.io/popcorn-tasting-game/v2/grade.html |
| Scoreboard (TV or projector) | https://benfminer.github.io/popcorn-tasting-game/scoreboard.html | https://benfminer.github.io/popcorn-tasting-game/v2/scoreboard.html |

v2 is a movie-premiere redesign (ticket, film-reel stations, hold-to-pop submit, awards-ceremony scoreboard, keyboard grading). It's being tested side by side with the original.

## How it fits together
- `docs/`: the website (goes on GitHub Pages). No secrets in here.
  - `index.html`: player page (name and popcorn character, then a guess for each station)
  - `grade.html`: judge's page, by player or by station (identical guesses grouped). No passcode: it's a casual one-night game.
  - `scoreboard.html`: podium scoreboard, good on a projector
  - `v2/`: the "Opening Night" redesign of all three pages. It reuses `docs/js/`.
- `apps-script/`: the Google Apps Script connector that saves everything to the Google Sheet.
  Pushed with `clasp push`, then `clasp deploy -i <deployment id>` to keep the same address.
  **Keep this folder out of the public repo** (its test data hints at the answers).
- The Google Sheet holds everything private:
  - **Answer Key** tab: the real flavors (edit any time)
  - **Responses** and **Grades** tabs: filled in by the site

## Game day
1. On the judge page, use **Clear all players** (type CLEAR) to remove test entries, including any added while testing v2.
2. Put a QR code to the player page on the table (posters in `qr/`). The judge gets the judge-page QR card; keep that one off the tables.
3. Grade on the judge page. Tap a selected button again to undo it. In v2 you can also use the keys 1 / 2 / 3.
4. When grading is done, the judge opens the scoreboard from the judge page and puts it on the projector for the reveal. Players' pages don't link to it. "Replay the reveal" runs the reveal again.

## Practice
The judge page has **Add 12 test players** (8 come graded, 4 left to practice on).

## Preview on this computer
`cd docs && python3 -m http.server 8765`, then open http://localhost:8765 (or http://localhost:8765/v2/)
