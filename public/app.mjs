import { generateNames, lineages, readPack, sites, starter } from './engine.mjs'

const byId = (id) => document.getElementById(id)
const editor = byId('editor')
const site = byId('site')
const seed = byId('seed')
const key = byId('key')
const results = byId('results')
const notice = byId('notice')
const saved = byId('saved')
const storeKey = 'mapcouch-name-maker.pack.v1'
let pack = starter
let names = []

for (const [value, { label }] of Object.entries(lineages)) {
  editor.elements.lineage.add(new Option(label, value))
}
for (const [value, label] of Object.entries(sites)) {
  site.add(new Option(label, value))
}
byId('keys').textContent = Object.keys(sites).join(' · ')

function fillEditor() {
  for (const field of Object.keys(pack).filter((field) => field !== 'version')) {
    editor.elements[field].value = pack[field]
  }
}

function render() {
  results.replaceChildren()
  notice.textContent = ''
  byId('language-caption').textContent = `${pack.title} · ${lineages[pack.lineage].label}`
  try {
    const batch = generateNames(pack, { site: site.value, key: key.value.trim(), seed: seed.value })
    names = batch.names
    const messages = []
    if (batch.usedFallback) messages.push('Using general endings. Add a matching ending to name this type of site.')
    if (names.length < 12) messages.push(`${names.length} distinct names found. Add roots, endings, or sounds for more variety.`)
    notice.textContent = messages.join(' ')
    for (const { name, root, suffix, specific, generic } of names) {
      const row = document.createElement('li')
      const main = document.createElement('span')
      main.className = 'place-name'
      main.textContent = name
      const gloss = document.createElement('span')
      gloss.className = 'gloss'
      gloss.textContent = specific ? `${specific} · ${generic}` : generic
      const pieces = document.createElement('span')
      pieces.className = 'pieces'
      pieces.textContent = `${root} + ${suffix}`
      row.append(main, gloss, pieces)
      results.append(row)
    }
  } catch (error) {
    names = []
    notice.textContent = error.message
  }
  byId('copy').disabled = !names.length
  byId('copy').textContent = 'Copy names'
}

function savePack(input) {
  pack = readPack(input)
  try {
    localStorage.setItem(storeKey, JSON.stringify(pack))
    saved.textContent = 'Saved in this browser.'
  } catch {
    saved.textContent = 'Applied. Export to keep this pack.'
  }
  render()
}

try {
  const stored = localStorage.getItem(storeKey)
  if (stored !== null) {
    pack = readPack(JSON.parse(stored))
    saved.textContent = 'Saved in this browser.'
  }
} catch {
  saved.textContent = 'Opened the starter pack.'
}
fillEditor()
render()

editor.addEventListener('input', () => { saved.textContent = 'Unapplied changes' })
editor.elements.lineage.addEventListener('change', ({ target }) => {
  const { onset, vowel, coda, patterns } = lineages[target.value]
  for (const [field, value] of Object.entries({ onset, vowel, coda, patterns })) {
    editor.elements[field].value = value
  }
})
editor.addEventListener('submit', (event) => event.preventDefault())
byId('apply').addEventListener('click', () => {
  if (!editor.reportValidity()) return
  try {
    savePack({ ...Object.fromEntries(new FormData(editor)), version: 1 })
  } catch (error) {
    saved.textContent = error.message
  }
})

site.addEventListener('change', render)
key.addEventListener('input', render)
seed.addEventListener('input', render)
byId('site-form').addEventListener('submit', (event) => event.preventDefault())
byId('batch').addEventListener('click', () => {
  const current = Number(seed.value)
  seed.value = Number.isSafeInteger(current) && current < Number.MAX_SAFE_INTEGER ? String(current + 1) : '1'
  render()
})

byId('copy').addEventListener('click', async () => {
  const list = names.map(({ name }) => name).join('\n')
  try {
    await navigator.clipboard.writeText(list)
    byId('copy').textContent = 'Copied'
  } catch {
    const selection = window.getSelection()
    const range = document.createRange()
    range.selectNodeContents(results)
    selection.removeAllRanges()
    selection.addRange(range)
    notice.textContent = 'Clipboard unavailable. Use your browser’s copy command to copy the selected list.'
  }
})

byId('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(pack, null, 2) + '\n'], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `${pack.title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'language'}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
})
byId('import').addEventListener('click', () => byId('file').click())
byId('file').addEventListener('change', async ({ target }) => {
  const file = target.files[0]
  if (!file) return
  try {
    if (file.size > 300000) throw new Error('This file is too large for a language pack.')
    savePack(JSON.parse(await file.text()))
    fillEditor()
  } catch (error) {
    saved.textContent = `Import failed. ${error.message}`
  } finally {
    target.value = ''
  }
})
