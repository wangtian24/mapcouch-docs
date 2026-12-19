# Mapcouch Name Maker

A standalone place-name maker for editable fictional naming languages.

Serve the static app with `python3 -m http.server 4173 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:4173/.

- Choose a lineage hint to load editable phonotactic defaults, or start with the Original inventory. Changing the hint replaces the draft sound settings.
- Add roots and meanings, site-tagged endings, and optional spelling rules. **Apply pack** saves one active pack to browser storage. **Export pack** saves the applied version as JSON. **Import pack** applies it and replaces the current draft.
- Choose the position hint to control the meaning of the suffix. The optional free-text site ID (or coordinates supplied as text) and seed make batches reproducible. Coordinates have no terrain lookup.
- Unknown endings for a particular site fall back to `any` with a visible status. Generated stems have no assigned root meaning. Literal spelling replacements run in order after joining the root and suffix.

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
