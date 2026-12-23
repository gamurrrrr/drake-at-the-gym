# Drake at the gym

Which Drake albums and songs fit each part of a workout? Pick warm-up, lifting, cardio or cool-down and see the winners.

**See it here:** https://gamurrrrr.github.io/drake-at-the-gym/

## What I found

- **Lifting:** *Thank Me Later* is the best album, with an average score of 78 out of 100.
- **Cardio:** *ICEMAN* comes first with 61, just ahead of *Honestly, Nevermind* at 59.
- **Warm-up and cool-down:** *Honestly, Nevermind* comes first for both.
- **Big hits aren't always gym songs:** 6 of his 10 most played songs score 75 or more for some part of a workout. "God's Plan" isn't one of them.

## How it was made

1. **Python** cleaned a list of 309 songs from 17 albums.
2. **SQL** scored every song for each part of a workout and answered the questions.
3. **Python** checked the results by changing the scoring at random 1,000 times.
4. **HTML, CSS and JavaScript** show the results on this website.

## What's in this repository

| File | What it does |
|---|---|
| `index.html` | The words and structure of the page |
| `style.css` | The colors, fonts and layout |
| `app.js` | Shows the covers, draws the bars, and makes the buttons work |
| `results.js` | The results the page shows |
| `covers` | The album covers |

The song details behind the scores came from Spotify, so they aren't included here.

This is a practice project. It isn't connected to or endorsed by Drake, his labels or Spotify. Album covers belong to their owners. The fonts are Anton and Barlow, and their licenses are in the `fonts` folder.
