// One self-contained HTML file: `node scripts/build-preview.mjs > ../name-maker.html`.
// Arti's full-page viewer runs embedded HTML in a sandbox with an opaque origin.
// Inline the app so it can launch without cross-origin module or stylesheet loads.
import { readFile } from 'node:fs/promises'

const [html, css, engine, app] = await Promise.all(
  ['index.html', 'style.css', 'engine.mjs', 'app.mjs'].map(
    (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8'),
  ),
)
const engineScript = engine.replace(/^export /gm, '')
const appScript = app.replace(/^import .*\r?\n/u, '')
process.stdout.write(html
  .replace('<link rel="stylesheet" href="./style.css">', () => `<style>\n${css}</style>`)
  .replace('<script type="module" src="./app.mjs"></script>', () => `<script type="module">\n${engineScript}\n${appScript}</script>`)
  .replace('href="./"', 'href="#top"')
  .replace('<header class="top">', '<header id="top" class="top">'))
