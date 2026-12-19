export const sites = {
  any: 'Settlement', coast: 'Open coast', bay: 'Sheltered bay', headland: 'Headland',
  mouth: 'River mouth', river: 'Riverside', crossing: 'River crossing',
  confluence: 'Confluence', lake: 'Lakeside', island: 'Island',
  valley: 'Valley', highland: 'Highlands', mountain: 'Mountain',
  pass: 'Mountain pass', forest: 'Forest', marsh: 'Wetland',
  port: 'Port', market: 'Market town', fort: 'Fort',
}

export const lineages = {
  original: { label: 'Original', onset: 'b d f k l m n r s t v', vowel: 'a e i o u', coda: 'l n r s', patterns: 'CV CVN CVCV' },
  norse: { label: 'Norwegian-inspired', onset: 'br d f h k l r sk st v', vowel: 'a ei i o u ø', coda: 'ld lm n nd r rn', patterns: 'CVN CVCV' },
  italian: { label: 'Italian-inspired', onset: 'b c d fl l m n p r s t v', vowel: 'a e i o u', coda: 'l n r s', patterns: 'CVCV CVCVCV' },
  japanese: { label: 'Japanese-inspired', onset: 'h k m n r s t y w', vowel: 'a e i o u', coda: 'n', patterns: 'CV CVCV CVCVN' },
}

export const starter = {
  version: 1,
  title: 'Veyric',
  lineage: 'norse',
  onset: lineages.norse.onset,
  vowel: lineages.norse.vowel,
  coda: lineages.norse.coda,
  patterns: lineages.norse.patterns,
  roots: 'vel = alder\nrav = raven\nhal = pale\nbrin = red\nsol = sun\nkel = cold\nask = ash tree\nstor = great\neir = green\ndal = long\nvind = wind\nlun = sheltered',
  endings: 'any | en | settlement\nany | dren | farmstead\nbay | vei | bay\ncoast | strand | shore\nheadland | nesh | headland\nmouth | osk | river mouth\ncrossing | thal | ford\nisland | øren | island\nvalley | avel | valley\npass | skar | pass\nport | hamn | harbour\nforest | holt | woodland',
  spelling: '',
  separator: '',
}

const tokens = (value) => [...new Set(value.trim().split(/[\s,]+/u).filter(Boolean))]
const lines = (value) => value.split('\n').map((line) => line.trim()).filter(Boolean)
const letters = /^(?=.*\p{L})[\p{L}\p{M}’'-]+$/u

export function readPack(input) {
  if (input?.version !== 1) throw new Error('Choose a version 1 language pack.')
  const pack = { version: 1 }
  for (const field of Object.keys(starter).filter((field) => field !== 'version')) {
    const value = input[field]
    if (typeof value !== 'string' || value.length > 8000) throw new Error(`Invalid field: ${field}.`)
    pack[field] = (field === 'separator' ? value : value.trim()).normalize('NFC')
  }
  if (!pack.title || pack.title.length > 80) throw new Error('Give your language a name of up to 80 characters.')
  if (!Object.hasOwn(lineages, pack.lineage) || !['', '-', ' '].includes(pack.separator)) {
    throw new Error('Choose a supported lineage and joining style.')
  }
  const { onset, vowel, coda, patterns, roots, endings, spelling } = pack
  const pools = [onset, vowel, coda].map(tokens)
  if (pools.some((pool) => !pool.length || pool.some((token) => !letters.test(token)))) {
    throw new Error('Enter letter groups for onsets, vowels, and codas.')
  }
  if (!tokens(patterns).length || tokens(patterns).some((pattern) => !/^(?:CVN?){1,4}$/u.test(pattern))) {
    throw new Error('Use patterns such as CV, CVN, or CVCV. N is a coda.')
  }
  for (const line of lines(roots)) {
    const [form, meaning, extra] = line.split('=').map((part) => part.trim())
    if (!letters.test(form) || (meaning !== undefined && !meaning) || extra !== undefined) {
      throw new Error('Write one root per line, for example vel = alder.')
    }
  }
  for (const line of lines(endings)) {
    const [site, form, meaning, extra] = line.split('|').map((part) => part.trim())
    if (!Object.hasOwn(sites, site) || !letters.test(form ?? '') || !meaning || extra !== undefined) {
      throw new Error('Write endings as site | ending | meaning, for example bay | vei | bay.')
    }
  }
  if (!lines(endings).length) throw new Error('Add at least one ending.')
  for (const line of lines(spelling)) {
    const [from, to, extra] = line.split('=').map((part) => part.trim())
    if (!letters.test(from) || to === undefined || !letters.test(to) || extra !== undefined) {
      throw new Error('Write spelling rules as one replacement per line, for example sh = š.')
    }
  }
  return pack
}

// Stable, non-cryptographic seed mixing for repeatable name batches.
function randomFor(key) {
  let state = 2166136261
  for (const character of key) {
    state = Math.imul(state ^ character.codePointAt(0), 16777619)
  }
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let value = Math.imul(state ^ (state >>> 15), state | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
}

export function generateNames(input, { site = 'any', key = '', seed = '1', count = 12, taken = [] } = {}) {
  const pack = readPack(input)
  if (!Object.hasOwn(sites, site)) throw new Error('Choose a supported site type.')
  const endings = lines(pack.endings).map((line) => line.split('|').map((part) => part.trim()))
  const matches = endings.filter(([tag]) => tag === site)
  const fallback = endings.filter(([tag]) => tag === 'any')
  const available = matches.length ? matches : fallback
  if (!available.length) throw new Error('Add an ending for this site or an any ending for general use.')

  const roots = lines(pack.roots).map((line) => line.split('=').map((part) => part.trim()))
  const rules = lines(pack.spelling).map((line) => line.split('=').map((part) => part.trim()))
  const inventory = { C: tokens(pack.onset), V: tokens(pack.vowel), N: tokens(pack.coda) }
  const patterns = tokens(pack.patterns)
  const random = randomFor(JSON.stringify([site, key, seed]))
  const pick = (items) => items[Math.floor(random() * items.length)]
  const seen = new Set(taken.map((name) => name.normalize('NFC').toLowerCase()))
  const names = []
  const spell = (form) => rules.reduce((word, [from, to]) => word.replaceAll(from, () => to), form)

  for (let attempt = 0; attempt < count * 36 && names.length < count; attempt += 1) {
    const [root, specific] = roots.length && random() < 0.72
      ? pick(roots)
      : [[...pick(patterns)].map((sound) => pick(inventory[sound])).join('')]
    const [, suffix, generic] = pick(available)
    const combined = spell(root + pack.separator + suffix).normalize('NFC')
    const first = [...combined][0]
    const name = first.toUpperCase() + combined.slice(first.length)
    const identity = name.toLowerCase()
    if (seen.has(identity)) continue
    seen.add(identity)
    names.push({ name, root, suffix, specific, generic })
  }
  return { names, usedFallback: site !== 'any' && matches.length === 0 }
}
