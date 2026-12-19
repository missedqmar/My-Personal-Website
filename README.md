# Marvin Astonitas Canedo · Portfolio

A two-page site built with HTML, CSS and JavaScript. The home page highlights [PEV Planner](https://github.com/missedqmar/PevPlanner) and [PatriotFuel](https://github.com/missedqmar/PatriotFuel). The [projects page](projects.html) includes earlier projects and gameplay from We're Ducked.

## Run locally

Open `index.html` directly or run `python -m http.server 8000 --bind 127.0.0.1` from this directory and visit [the home page](http://127.0.0.1:8000/). There's no build step. Both pages work without JavaScript. JavaScript adds theme switching, category filters and Duck Runner.

## Quick checks

- Follow About, Projects and Contact from both pages. Try the theme button and navigate between pages with storage enabled.
- On Projects, choose Mobile, then Systems, then All. Expand the gameplay panel to see the video and three screenshots.
- On the home page, focus the game and press Space to jump or R to reset. Outside the game, Space should still scroll or activate the focused control.

Run `node --test` with Node.js 20+ to check the links and media paths. The test uses only built-in modules.
