# Mapcouch Name Maker

A standalone place-name maker for editable fictional naming languages.

- **Use it online:** https://wangtian24.github.io/mapcouch-docs/tools/name-maker/
- **One file, nothing to install:** [`../name-maker.html`](../name-maker.html) has the whole app inline. Download it and open it in a browser.
- **Releases:** [`name-maker-v1.0.0`](https://github.com/wangtian24/mapcouch-docs/releases/tag/name-maker-v1.0.0) has a zip of the static app, the one-file version and a starter pack ([`packs/veyric.json`](packs/veyric.json)).

To run it locally, serve this folder with `python3 -m http.server 4173 --bind 127.0.0.1 --directory tools/name-maker` (from the repo root) and open http://127.0.0.1:4173/. After editing the app, rebuild the one-file version with `node scripts/build-preview.mjs > ../name-maker.html` (run in this folder).

The tool used to live in the private repo `wangtian24/mapcouch-name-maker`; its history (up to 7bd3633) is kept here.

- Name the language and choose a lineage hint to load an editable pack. Changing lineage replaces the roots, site endings, sound inventory, patterns, spelling, and join style. The language name and gloss language carry over. Editing the name alone renames the pack.
- Use the Endings, Roots, and Sounds & spelling tabs to edit a pack. Separate alternative endings in one row with commas to give them the same site and meaning. Language for meanings changes the starter glosses and site labels in English, Simplified Chinese, Spanish or German. Custom glosses can use any language. Valid edits take effect and save to browser storage immediately. Inside Arti, changes are active while the page is open. **Language spec** shows the current JSON and offers copy and download. **Import pack** reloads that file.
- Set **Root source** to mix lexicon and invented roots, cycle through the sound patterns, combine two patterns per root in Wild patterns, or use only the lexicon. Each invented root shows the pattern used. Pattern slots C, V and N draw from the consonant, vowel and coda lists. Patterns can use any sequence of C, V, and N. Separate options with spaces or commas. By default an option at position n has weight 1/√n. Add a positive weight, such as `ch:3 sh:1` or `CVC:4 VN:1`, to use explicit weights for that list. Unmarked entries in that list then have weight 1. Spelling substitutions still run in line order.
- Choose the position hint to control the meaning of the suffix. The optional free-text site ID (or coordinates supplied as text) and seed make batches reproducible. Coordinates have no terrain lookup.
- Unknown endings for a particular site fall back to `any` with a visible status. Generated stems have no assigned root meaning. Literal spelling replacements run in order after joining the root and suffix.

## Pack limits

Each root lexicon, ending list, or sound and spelling field can hold up to 8,000 characters in the JSON pack. Roots and endings use letters, accents, and optional hyphens or apostrophes, and a gloss can use ordinary words or phrases. Root meanings reserve `=` and ending meanings reserve `|` for the JSON pack’s line format. The browser offers batch sizes of 12, 30, and 60. Choose Any position to sample all kinds of endings, or Roots only to see words without place endings.

## Reuse a pack

`engine.mjs` is a dependency-free ES module. It exports the version 1 starter pack, pack validator, site vocabulary, and generator.

```js
import { generateNames } from './engine.mjs'
import { readFile } from 'node:fs/promises'

const pack = JSON.parse(await readFile('packs/veyric.json', 'utf8'))
const { names } = generateNames(pack, {
  site: 'bay', key: 'North Coast / 32,14', seed: '1', taken: ['Ravvei'],
})
```

Mapcouch's contextual naming engine informed the seeded output and site tags. This implementation has its own pack schema and can run without Mapcouch. The Mapcouch editor currently selects from bundled packs. Direct import there requires wiring the Name Maker schema and generator into Mapcouch.
