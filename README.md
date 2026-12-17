# function-system

A shared place for a small group that makes things together: today, the week, a calendar, projects, tasks, grants and open calls, an intake for notes, docs and links, people and talk, and a set of tools that run in the browser:

- fling: boards for brainstorms, moodboards and plans
- x-nihil: posts, carousels and print pages
- x–屏: slides
- x-n cut: video, reels, titles
- JL–t: titles from a character generator
- GG–L: a voice that reads texts, and a small studio around it
- cormac: writing
- burroughs: wheels, dice, cards, i ching, cut-ups
- bestand: the instagram grid
- gnosys: relief drawing
- ax(be: the pieces of a website kept in a GitHub repository

It was made by perks for its own work and is published as it runs there. A public test version with sample data is at https://demo.function-system.perks-corp.org.

## how it is made

- `site/`: the site as it is served, static files. The pages and scripts of the site, `boards/` (fling, a built Excalidraw app), `x-nihil/` (pages, fonts, GG–L voices and workers, the thesaurus of cormac). `site/x-nihil/assets/` is build output.
- `tools/xnihil/`: the sources of x-nihil, x–屏, x-n cut, bestand, GG–L, cormac, JL–t, burroughs, gnosys and ax(be), built with Vite into `site/x-nihil/`. They were rebuilt from compiled chunks after the original sources were lost, so the local names are the minifier's.
- `supabase/`: the database without data (`schema.sql`) and the edge functions for the features that call outside services.

Data, sign-in, storage and realtime are a Supabase project; the site talks to it from the browser, and the rules of the database decide who reads and writes what. Nobody can sign in unless their address is on the members list.

## install

See [INSTALL.md](INSTALL.md). The values an installation needs are listed in [.env.example](.env.example).

## licence

- The code is under the GNU Affero General Public License, version 3 or (at your option) any later version: [LICENSE](LICENSE). If you run a modified version for other people, also as a service on the web, you have to offer them its source.
- Images, icons, characters, stickers and templates are under Creative Commons Attribution-NonCommercial-ShareAlike 4.0: see [ASSETS.md](ASSETS.md).
- Third-party code and fonts keep their own licences: see [THIRD_PARTY.md](THIRD_PARTY.md).

Copyright © 2026 perks.
