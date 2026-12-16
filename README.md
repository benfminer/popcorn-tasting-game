# Popcorn Tasting Game

Players taste 11 popcorn flavors, type their guesses on their phones, a judge grades each guess, and a popcorn-bucket scoreboard shows the ranking.

## How it fits together
- `docs/`: the website (goes on GitHub Pages). No secrets in here.
  - `index.html`: player page (name, then a guess for each station)
  - `grade.html`: judge's page (needs the grader passcode)
  - `scoreboard.html`: public scoreboard, good on a projector
- `apps-script/`: the Google Apps Script connector that saves everything to the Google Sheet.
  Pushed with `clasp push`, then `clasp deploy -i <deployment id>` to keep the same address.
  **Keep this folder out of the public repo** (its test data hints at the answers).
- The Google Sheet holds everything private:
  - **Answer Key** tab: the real flavors (edit any time)
  - **Settings** tab: the grader passcode (change any time)
  - **Responses** and **Grades** tabs: filled in by the site

## Game day
1. On the judge page, use **Clear all players** (type CLEAR) to remove test entries.
2. Put a QR code to the player page on the table.
3. Grade on the judge page. Tap a selected button again to undo it.
4. Open the scoreboard on the projector. It refreshes every 20 seconds; "Replay the pop" redoes the reveal.

## Practice
The judge page has **Add 12 test players** (8 come graded, 4 left to practice on).

## Preview on this computer
`cd docs && python3 -m http.server 8765`, then open http://localhost:8765
