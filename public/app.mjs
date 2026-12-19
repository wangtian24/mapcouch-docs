import { endingForms, generateNames, lineagePack, lineages, meaningLanguages, readPack, sites, starter, translateMeaning } from './engine.mjs'

const byId = (id) => document.getElementById(id)
const editor = byId('editor')
const site = byId('site')
const seed = byId('seed')
const key = byId('key')
const output = byId('output')
const batchSize = byId('count')
const rootSource = byId('root-source')
const rootSourceHelp = {
  mix: 'The mix favors roots from the lexicon.',
  sounds: 'Tries each pattern once before repeating. Weights guide the order and later picks.',
  wild: 'Combines two of your patterns for longer, less predictable roots.',
  lexicon: 'Uses only the roots you entered.',
}
const results = byId('results')
const notice = byId('notice')
const saved = byId('saved')
const storeKey = 'mapcouch-name-maker.pack.v1'
const tabs = [...editor.querySelectorAll('[role="tab"]')]

function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected
    tab.setAttribute('aria-selected', String(active))
    tab.tabIndex = active ? 0 : -1
    byId(tab.getAttribute('aria-controls')).hidden = !active
  }
}

for (const [index, tab] of tabs.entries()) {
  tab.addEventListener('click', () => selectTab(tab))
  tab.addEventListener('keydown', (event) => {
    const destinations = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }
    if (!Object.hasOwn(destinations, event.key)) return
    event.preventDefault()
    const next = tabs[destinations[event.key]]
    selectTab(next)
    next.focus()
  })
}
let pack = starter
let packError = ''
let names = []

for (const [value, { label }] of Object.entries(lineages)) {
  editor.elements.lineage.add(new Option(label, value))
}
for (const [value, label] of Object.entries(meaningLanguages)) {
  editor.elements.meaningLanguage.add(new Option(label, value))
}
site.add(new Option('Any position', 'all'))
for (const [value, label] of Object.entries(sites)) {
  site.add(new Option(label, value))
}
const endings = byId('endings')
const roots = byId('roots')
function updatePack() {
  try {
    savePack(editorPack())
  } catch (error) {
    packError = error.message
    saved.textContent = packError
    render()
  }
}
let draftMeaningLanguage = pack.meaningLanguage

function labelSites(select, language, fallback) {
  for (const option of select.options) {
    const label = option.value === 'all' ? 'Any position'
      : option.value === 'any' && fallback ? 'Any settlement' : sites[option.value]
    option.textContent = translateMeaning(label, language)
  }
}

editor.elements.meaningLanguage.addEventListener('change', ({ target }) => {
  const next = target.value
  const preset = lineages[editor.elements.lineage.value]
  const starterRoots = new Map(Object.entries(preset.roots).map(([meaning, form]) => [form, meaning]))
  const starterEndings = new Map(lineagePack(editor.elements.lineage.value).endings.split('\n').flatMap((row) => {
    const [tag, forms, meaning] = row.split(' | ')
    return endingForms(forms).map((form) => [`${tag}|${form}`, meaning])
  }))
  function translateStarter(input, original) {
    if (original && input.value === translateMeaning(original, draftMeaningLanguage)) {
      input.value = translateMeaning(original, next)
    }
  }
  for (const row of roots.children) {
    const [root, meaning] = row.querySelectorAll('input')
    translateStarter(meaning, starterRoots.get(root.value))
  }
  for (const row of endings.children) {
    const select = row.querySelector('select')
    const ending = row.querySelector('textarea')
    const meaning = row.querySelector('input')
    const original = endingForms(ending.value)
      .map((form) => starterEndings.get(`${select.value}|${form}`))
      .find((gloss) => gloss && meaning.value === translateMeaning(gloss, draftMeaningLanguage))
    translateStarter(meaning, original)
    labelSites(select, next, true)
  }
  draftMeaningLanguage = next
  updatePack()
})

function addEnding(tag = 'any', form = '', meaning = '') {
  const row = document.createElement('div')
  row.className = 'ending-row'
  const useAt = document.createElement('select')
  useAt.setAttribute('aria-label', 'Use at')
  for (const [value, label] of Object.entries(sites)) {
    useAt.add(new Option(label, value))
  }
  labelSites(useAt, draftMeaningLanguage, true)
  useAt.value = tag
  const suffix = document.createElement('textarea')
  suffix.setAttribute('aria-label', 'Endings')
  suffix.rows = 1
  suffix.required = true
  suffix.spellcheck = false
  suffix.placeholder = 'e.g. en, er'
  suffix.value = form
  const gloss = mappingInput('Meaning', meaning, 'e.g. bay', true)
  function field(name, control) {
    const label = document.createElement('label')
    label.append(name, control)
    return label
  }
  const suffixField = field('Endings', suffix)
  suffixField.className = 'ending-list'
  row.append(field('Use at', useAt), field('Meaning', gloss), removeButton(row, 'ending', 'add-ending'), suffixField)
  endings.append(row)
  return useAt
}

function mappingInput(label, value, placeholder, required = false) {
  const input = document.createElement('input')
  input.setAttribute('aria-label', label)
  input.placeholder = placeholder
  input.required = required
  input.spellcheck = false
  input.value = value
  return input
}

function removeButton(row, type, addId) {
  const remove = document.createElement('button')
  remove.type = 'button'
  remove.textContent = '×'
  remove.setAttribute('aria-label', `Remove ${type}`)
  remove.addEventListener('click', () => {
    const next = row.nextElementSibling || row.previousElementSibling
    row.remove()
    const target = next?.querySelector('input, select') ?? byId(addId)
    target.focus()
    updatePack()
  })
  return remove
}

function addRoot(form = '', meaning = '') {
  const row = document.createElement('div')
  row.className = 'root-row'
  const root = mappingInput('Root', form, 'e.g. vel', true)
  const gloss = mappingInput('Root meaning', meaning, 'e.g. alder')
  row.append(root, gloss, removeButton(row, 'root', 'add-root'))
  roots.append(row)
  return root
}

byId('add-root').addEventListener('click', () => {
  addRoot().focus()
  updatePack()
})

byId('add-ending').addEventListener('click', () => {
  addEnding().focus()
  updatePack()
})

function fillEditor(input = pack) {
  draftMeaningLanguage = input.meaningLanguage
  for (const field of Object.keys(input).filter((field) => field !== 'version' && field !== 'endings' && field !== 'roots')) {
    editor.elements[field].value = input[field]
  }
  endings.replaceChildren()
  for (const line of input.endings.split('\n').filter((line) => line.trim())) {
    addEnding(...line.split('|').map((part) => part.trim()))
  }
  roots.replaceChildren()
  for (const line of input.roots.split('\n').filter((line) => line.trim())) {
    addRoot(...line.split('=').map((part) => part.trim()))
  }
}

function render() {
  const rootsOnly = output.value === 'roots'
  const count = Number(batchSize.value)
  site.disabled = rootsOnly
  byId('generate-title').textContent = rootsOnly ? 'Roots' : 'Place names'
  labelSites(site, pack.meaningLanguage, false)
  byId('root-source-help').textContent = rootSourceHelp[rootSource.value]
  results.replaceChildren()
  notice.textContent = ''
  byId('language-caption').textContent = `${pack.title} · ${lineages[pack.lineage].label}`
  byId('batch').disabled = Boolean(packError)
  byId('export').disabled = Boolean(packError)
  if (packError) {
    names = []
    byId('copy').disabled = true
    notice.textContent = 'Fix the pack to generate names.'
    return
  }
  try {
    const batch = generateNames(pack, {
      site: rootsOnly ? 'all' : site.value, key: key.value.trim(), seed: seed.value,
      rootSource: rootSource.value, count, rootsOnly,
    })
    names = batch.names
    const messages = []
    if (batch.usedFallback) messages.push('Using general endings. Add a matching ending to name this type of site.')
    if (names.length < count) messages.push(`${names.length} distinct names found. Add roots, endings, or sounds for more variety.`)
    notice.textContent = messages.join(' ')
    for (const { name, root, suffix, specific, generic, pattern } of names) {
      const row = document.createElement('li')
      const main = document.createElement('span')
      main.className = 'place-name'
      main.textContent = name
      const gloss = document.createElement('span')
      gloss.className = 'gloss'
      gloss.textContent = [specific, generic].filter(Boolean).join(' · ')
      const pieces = document.createElement('span')
      pieces.className = 'pieces'
      pieces.textContent = [rootsOnly ? '' : `${root} + ${suffix}`, pattern].filter(Boolean).join(' · ')
      row.append(main)
      if (gloss.textContent) row.append(gloss)
      if (pieces.textContent) row.append(pieces)
      results.append(row)
    }
  } catch (error) {
    names = []
    notice.textContent = error.message
  }
  byId('copy').disabled = !names.length
  byId('copy').textContent = rootsOnly ? 'Copy roots' : 'Copy names'
}

function savePack(input) {
  pack = readPack(input)
  packError = ''
  try {
    localStorage.setItem(storeKey, JSON.stringify(pack))
    saved.textContent = 'Saved in this browser.'
  } catch {
    saved.textContent = 'Edits are active. Open Language spec to keep them after closing.'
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
  saved.textContent = 'Open Language spec to keep changes after closing.'
}
fillEditor()
render()

editor.addEventListener('input', ({ target }) => {
  if (target !== editor.elements.lineage && target !== editor.elements.meaningLanguage) updatePack()
})
editor.elements.lineage.addEventListener('change', ({ target }) => {
  const { title, meaningLanguage } = editor.elements
  fillEditor(lineagePack(target.value, title.value, meaningLanguage.value))
  updatePack()
})
editor.addEventListener('submit', (event) => event.preventDefault())
function editorPack() {
  const endingLines = [...endings.children].map((row) => {
    const tag = row.querySelector('select').value
    const forms = row.querySelector('textarea').value.replace(/\s*\n\s*/gu, ' ').trim()
    const meaning = row.querySelector('input').value.trim()
    return `${tag} | ${forms} | ${meaning}`
  })
  const rootLines = [...roots.children].map((row) => {
    const [root, meaning] = [...row.querySelectorAll('input')].map((input) => input.value.trim())
    return meaning ? `${root} = ${meaning}` : root
  })
  return {
    ...Object.fromEntries(new FormData(editor)),
    endings: endingLines.join('\n'),
    roots: rootLines.join('\n'),
    version: 1,
  }
}

site.addEventListener('change', render)
output.addEventListener('change', render)
batchSize.addEventListener('change', render)
rootSource.addEventListener('change', render)
key.addEventListener('input', render)
seed.addEventListener('input', render)
byId('site-form').addEventListener('submit', (event) => event.preventDefault())
byId('batch').addEventListener('click', () => {
  const current = Number(seed.value)
  seed.value = Number.isSafeInteger(current) && current < Number.MAX_SAFE_INTEGER ? String(current + 1) : '1'
  updatePack()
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

const specDialog = byId('spec-dialog')
const specJson = byId('spec-json')
const specStatus = byId('spec-status')

byId('export').addEventListener('click', () => {
  specJson.value = JSON.stringify(pack, null, 2) + '\n'
  specStatus.textContent = ''
  specDialog.showModal()
})
byId('close-spec').addEventListener('click', () => specDialog.close())
byId('copy-spec').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(specJson.value)
    specStatus.textContent = 'Copied.'
  } catch {
    specJson.focus()
    specJson.select()
    specStatus.textContent = 'JSON selected. Press your usual Copy shortcut.'
  }
})
byId('download-spec').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([specJson.value], { type: 'application/json' }))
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
