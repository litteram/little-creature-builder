# Little creature builder

> Since 5e has no *exact* rules to build creatures in a sensible way you have to _homebrew_ something sensible.

[Live standalone version](https://litteram.github.io/little-creature-builder/), data is saved in the browser's local storage. It's possible to export and import single creatures as JSON.

## Development

```sh
nix develop                      # node 22 + chromium (for screenshots)
npm install
npm run build                    # css -> static/app.css; rollup -> standalone.js + module.js
npm run check                    # tsc --noEmit over src/ and test/
npm test                         # node:test suite (tsx --test test/*.test.ts)
```

Stack: preact + htm + @preact/signals, open-props design tokens compiled
by postcss (cssnano minify), rollup + @rollup/plugin-typescript.

The tests cover the statblock math in `src/model.ts`, `src/utils.ts`, PDF
export in `src/pdf_statblock.ts`, plus render smoke tests of the whole UI
against `preact-render-to-string` (a localStorage stub replaces the browser
storage). There is no real DOM test harness yet.



Inspiration:

- [giffyglyph][#giffyglyph] and his [Monster Maker][#giffyglyph-mm]
- [Song of the Blade][#songoftheblade] Improved Monster Stats table
- [Pathfinder][#pathfinder] 2e for creature roles
- [Pathfinder][#pathfinder] 1e and https://www.d20pfsrd.com/ for much of the data missing from 5e official SRD
- https://www.5esrd.com/

[#pathfinder]: https://paizo.com/pathfinder
[#giffyglyph]: https://www.giffyglyph.com/
[#giffyglyph-mm]: https://www.giffyglyph.com/monstermaker/grimoire/2.1.2/en/contents.html
[#songoftheblade]:  https://songoftheblade.wordpress.com/2015/09/09/improved-monster-stats-table-for-dd-5th-edition/
