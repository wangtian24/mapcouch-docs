# Mapcouch Name Maker

A standalone place-name maker for editable fictional naming languages.

Serve the static app with `python3 -m http.server 4173 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:4173/.

- Choose a lineage hint to load editable phonotactic defaults, or start with the Original inventory. Changing the hint replaces the draft sound settings.
- Use the Endings, Roots, and Sounds & spelling tabs to edit a pack. Separate alternative endings in one row with commas to give them the same site and meaning. Language for meanings changes the starter glosses and site labels in English, Simplified Chinese, Spanish or German. Custom glosses can use any language. Valid draft edits preview immediately. **Apply pack** saves one active pack to browser storage. **Export pack** saves the applied version as JSON. **Import pack** applies it and replaces the current draft.
- Set **Root source** to mix lexicon and invented roots, cycle through the sound patterns, combine two patterns per root in Wild patterns, or use only the lexicon. Each invented root shows the pattern used. Pattern slots C, V and N draw from the consonant, vowel and coda lists. Patterns such as `CCVC`, `VC`, and `CVCV` can coexist.
- Choose the position hint to control the meaning of the suffix. The optional free-text site ID (or coordinates supplied as text) and seed make batches reproducible. Coordinates have no terrain lookup.
- Unknown endings for a particular site fall back to `any` with a visible status. Generated stems have no assigned root meaning. Literal spelling replacements run in order after joining the root and suffix.

## Pack limits

Each root lexicon, ending list, or sound and spelling field can hold up to 8,000 characters in the JSON pack. Roots and endings use letters, accents, and optional hyphens or apostrophes, and a gloss can use ordinary words or phrases. Root meanings reserve `=` and ending meanings reserve `|` for the JSON pack’s line format. The browser offers batch sizes of 12, 30, and 60. Choose Any position to sample all kinds of endings, or Roots only to see words without place endings.

## Reuse a pack

`public/engine.mjs` is a dependency-free ES module. It exports the version 1 starter pack, pack validator, site vocabulary, and generator.

```js
import { generateNames } from './public/engine.mjs'
import { readFile } from 'node:fs/promises'

const pack = JSON.parse(await readFile('veyric.json', 'utf8'))
const { names } = generateNames(pack, {
  site: 'bay', key: 'North Coast / 32,14', seed: '1', taken: ['Ravvei'],
})
```

Mapcouch's contextual naming engine informed the seeded output and site tags. This implementation has its own pack schema and can run without Mapcouch.
