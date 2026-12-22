export const sites = {
  any: 'Settlement', coast: 'Open coast', bay: 'Sheltered bay', headland: 'Headland',
  mouth: 'River mouth', river: 'Riverside', crossing: 'River crossing',
  confluence: 'Confluence', lake: 'Lakeside', island: 'Island',
  valley: 'Valley', highland: 'Highlands', mountain: 'Mountain',
  pass: 'Mountain pass', forest: 'Forest', marsh: 'Wetland',
  port: 'Port', market: 'Market town', fort: 'Fort',
}

export const meaningLanguages = {
  en: 'English', 'zh-Hans': '简体中文', es: 'Español', de: 'Deutsch',
}

// English keys identify the built-in meanings and site labels only.
export const translations = {
  'zh-Hans': {
    'Any position': '任意位置', settlement: '聚落', farmstead: '农庄', bay: '海湾', shore: '海岸', headland: '岬角',
    'river mouth': '河口', ford: '浅滩渡口', island: '岛屿', valley: '山谷', pass: '山口',
    harbour: '港湾', woodland: '林地', alder: '桤木', raven: '渡鸦', pale: '浅色', red: '红色',
    sun: '太阳', cold: '寒冷', 'ash tree': '白蜡树', great: '大', green: '绿色', long: '长',
    wind: '风', sheltered: '避风', 'Any settlement': '任意聚落', Settlement: '聚落',
    'Open coast': '开阔海岸', 'Sheltered bay': '避风海湾', Headland: '岬角', 'River mouth': '河口',
    Riverside: '河畔', 'River crossing': '河流渡口', Confluence: '河流交汇处', Lakeside: '湖畔',
    Island: '岛屿', Valley: '山谷', Highlands: '高地', Mountain: '山地', 'Mountain pass': '山口',
    Forest: '森林', Wetland: '湿地', Port: '港口', 'Market town': '集镇', Fort: '堡垒',
  },
  es: {
    'Any position': 'Cualquier ubicación', settlement: 'asentamiento', farmstead: 'granja', bay: 'bahía', shore: 'costa', headland: 'cabo',
    'river mouth': 'desembocadura', ford: 'vado', island: 'isla', valley: 'valle', pass: 'puerto de montaña',
    harbour: 'puerto', woodland: 'arboleda', alder: 'aliso', raven: 'cuervo', pale: 'pálido', red: 'rojo',
    sun: 'sol', cold: 'frío', 'ash tree': 'fresno', great: 'grande', green: 'verde', long: 'largo',
    wind: 'viento', sheltered: 'resguardado', 'Any settlement': 'Cualquier asentamiento', Settlement: 'Asentamiento',
    'Open coast': 'Costa abierta', 'Sheltered bay': 'Bahía resguardada', Headland: 'Cabo',
    'River mouth': 'Desembocadura', Riverside: 'Ribera', 'River crossing': 'Cruce fluvial',
    Confluence: 'Confluencia', Lakeside: 'Orilla del lago', Island: 'Isla', Valley: 'Valle',
    Highlands: 'Tierras altas', Mountain: 'Montaña', 'Mountain pass': 'Puerto de montaña',
    Forest: 'Bosque', Wetland: 'Humedal', Port: 'Puerto', 'Market town': 'Villa de mercado', Fort: 'Fuerte',
  },
  de: {
    'Any position': 'Beliebige Lage', settlement: 'Siedlung', farmstead: 'Gehöft', bay: 'Bucht', shore: 'Küste', headland: 'Kap',
    'river mouth': 'Flussmündung', ford: 'Furt', island: 'Insel', valley: 'Tal', pass: 'Pass',
    harbour: 'Hafen', woodland: 'Gehölz', alder: 'Erle', raven: 'Rabe', pale: 'blass', red: 'rot',
    sun: 'Sonne', cold: 'kalt', 'ash tree': 'Esche', great: 'groß', green: 'grün', long: 'lang',
    wind: 'Wind', sheltered: 'windgeschützt', 'Any settlement': 'Beliebige Siedlung', Settlement: 'Siedlung',
    'Open coast': 'Offene Küste', 'Sheltered bay': 'Geschützte Bucht', Headland: 'Kap',
    'River mouth': 'Flussmündung', Riverside: 'Flussufer', 'River crossing': 'Flussübergang',
    Confluence: 'Zusammenfluss', Lakeside: 'Seeufer', Island: 'Insel', Valley: 'Tal',
    Highlands: 'Hochland', Mountain: 'Berg', 'Mountain pass': 'Gebirgspass',
    Forest: 'Wald', Wetland: 'Feuchtgebiet', Port: 'Hafen', 'Market town': 'Marktort', Fort: 'Festung',
  },
}

export function translateMeaning(text, language) {
  return Object.hasOwn(translations[language] ?? {}, text) ? translations[language][text] : text
}

const endingSites = {
  settlement: 'any', farmstead: 'any', bay: 'bay', shore: 'coast',
  headland: 'headland', 'river mouth': 'mouth', ford: 'crossing',
  island: 'island', valley: 'valley', pass: 'pass', harbour: 'port', woodland: 'forest',
}

export const lineages = {
  original: {
    label: 'Original',
    onset: 'b d f k l m n r s t v', vowel: 'a e i o u', coda: 'l n r s', patterns: 'CV CVN CVCV',
    roots: {
      alder: 'tav', raven: 'sorek', pale: 'ilea', red: 'vaz', sun: 'orun', cold: 'fer',
      'ash tree': 'nel', great: 'umra', green: 'dovin', long: 'salan', wind: 'avik', sheltered: 'mel',
    },
    endings: {
      settlement: 'ari, um', farmstead: 'ovar', bay: 'esh', shore: 'asir', headland: 'edi',
      'river mouth': 'osi', ford: 'etur', island: 'ilen', valley: 'ura', pass: 'ekar', harbour: 'olar', woodland: 'idar',
    },
    spelling: '',
  },
  norse: {
    label: 'Norwegian-inspired',
    onset: 'br d f h k l r sk st v', vowel: 'a ei i o u ø', coda: 'ld lm n nd r rn', patterns: 'CVN CVCV',
    roots: {
      alder: 'vel', raven: 'rav', pale: 'hal', red: 'brin', sun: 'sol', cold: 'kel',
      'ash tree': 'ask', great: 'stor', green: 'eir', long: 'dal', wind: 'vind', sheltered: 'lun',
    },
    endings: {
      settlement: 'en', farmstead: 'dren', bay: 'vei', shore: 'strand', headland: 'nesh',
      'river mouth': 'osk', ford: 'thal', island: 'øren', valley: 'avel', pass: 'skar', harbour: 'hamn', woodland: 'holt',
    },
    spelling: '',
  },
  italian: {
    label: 'Italian-inspired',
    onset: 'l r m n b p f d t v c fl', vowel: 'a o e i u', coda: 'l n r s', patterns: 'CVCV CVCVCV VCV CVN',
    roots: {
      alder: 'onel', raven: 'corv', pale: 'chiar', red: 'ross', sun: 'sol', cold: 'gel',
      'ash tree': 'frassin', great: 'magn', green: 'verd', long: 'lung', wind: 'vent', sheltered: 'ripar',
    },
    endings: {
      settlement: 'ano, ella', farmstead: 'eria', bay: 'alba', shore: 'ara', headland: 'acapo',
      'river mouth': 'adelo', ford: 'ado', island: 'iola', valley: 'avella', pass: 'arco', harbour: 'orto', woodland: 'esca',
    },
    spelling: 'ce = che\nci = chi',
  },
  japanese: {
    label: 'Japanese-inspired',
    onset: 'k m n r s t h y w sh ts', vowel: 'a o i e u', coda: 'n', patterns: 'CV CVCV CVCVCV CVCVN VCV',
    roots: {
      alder: 'hane', raven: 'kara', pale: 'shiro', red: 'aka', sun: 'hino', cold: 'hiya',
      'ash tree': 'tono', great: 'oo', green: 'ao', long: 'naga', wind: 'kaze', sheltered: 'kage',
    },
    endings: {
      settlement: 'sato, mura', farmstead: 'hara', bay: 'ura', shore: 'hama', headland: 'saki',
      'river mouth': 'kuchi', ford: 'wata', island: 'shima', valley: 'tani', pass: 'toge', harbour: 'minato', woodland: 'mori',
    },
    spelling: 'si = shi\nti = chi\ntu = tsu\nhu = fu',
  },
}

export function lineagePack(lineage, title = 'Veyric', meaningLanguage = 'en') {
  const { onset, vowel, coda, patterns, roots, endings, spelling } = lineages[lineage]
  const meaning = (gloss) => translateMeaning(gloss, meaningLanguage)
  return {
    version: 1, title, lineage, meaningLanguage, onset, vowel, coda, patterns, spelling, separator: '',
    roots: Object.entries(roots).map(([gloss, form]) => `${form} = ${meaning(gloss)}`).join('\n'),
    endings: Object.entries(endings).map(([gloss, forms]) => `${endingSites[gloss]} | ${forms} | ${meaning(gloss)}`).join('\n'),
  }
}

export const starter = lineagePack('norse')

const lines = (value) => value.split('\n').map((line) => line.trim()).filter(Boolean)
const letters = /^(?=.*\p{L})[\p{L}\p{M}’'-]+$/u

function weightedOptions(text, label, validForm) {
  const entries = new Map()
  for (const token of text.split(/[\s,]+/u).filter(Boolean)) {
    const [form, weight, extra] = token.split(':')
    if (!validForm.test(form)) {
      const format = label === 'Sound patterns' ? 'use C, V, and N' : 'use letters for each sound'
      throw new Error(`${label}: “${form || token}” should ${format}.`)
    }
    if (weight !== undefined && (extra !== undefined || !/^(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/u.test(weight) || !Number.isFinite(Number(weight)) || Number(weight) <= 0)) {
      throw new Error(`${label}: give “${form}” a positive weight, such as ${form}:3.`)
    }
    entries.set(form, weight === undefined ? null : Number(weight))
  }
  if (!entries.size) throw new Error(`Add at least one entry to ${label.toLowerCase()}.`)
  const explicit = [...entries.values()].some((weight) => weight !== null)
  const weights = [...entries].map(([form, weight], index) => ({
    form, weight: explicit ? weight ?? 1 : 1 / Math.sqrt(index + 1),
  }))
  const largest = weights.reduce((max, entry) => Math.max(max, entry.weight), 0)
  return weights.map((entry) => ({ ...entry, weight: entry.weight / largest }))
}

function soundOptions({ onset, vowel, coda, patterns }) {
  return {
    inventory: {
      C: weightedOptions(onset, 'Consonants', letters),
      V: weightedOptions(vowel, 'Vowels', letters),
      N: weightedOptions(coda, 'Codas', letters),
    },
    patterns: weightedOptions(patterns, 'Sound patterns', /^[CVN]+$/u),
  }
}

function weightedPicker(entries) {
  let total = 0
  const cumulative = entries.map(({ weight }) => (total += weight))
  return (random) => {
    const point = random() * total
    let low = 0
    let high = cumulative.length - 1
    while (low < high) {
      const mid = Math.floor((low + high) / 2)
      if (point < cumulative[mid]) high = mid
      else low = mid + 1
    }
    return low
  }
}

export const endingForms = (value) => [...new Set(value.split(',').map((form) => form.trim()))]

export function readPack(input) {
  if (input?.version !== 1) throw new Error('Choose a version 1 language pack.')
  const pack = { version: 1 }
  for (const field of Object.keys(starter).filter((field) => field !== 'version')) {
    const value = field === 'meaningLanguage' && input[field] === undefined ? 'en' : input[field]
    if (typeof value !== 'string' || value.length > 8000) throw new Error(`Invalid field: ${field}.`)
    pack[field] = (field === 'separator' ? value : value.trim()).normalize('NFC')
  }
  if (!pack.title || pack.title.length > 80) throw new Error('Give your language a name of up to 80 characters.')
  if (!Object.hasOwn(meaningLanguages, pack.meaningLanguage)) throw new Error('Choose a supported language for meanings.')
  if (!Object.hasOwn(lineages, pack.lineage) || !['', '-', ' '].includes(pack.separator)) {
    throw new Error('Choose a supported lineage and joining style.')
  }
  soundOptions(pack)
  const { roots, endings, spelling } = pack
  for (const line of lines(roots)) {
    const [form, meaning, extra] = line.split('=').map((part) => part.trim())
    if (!letters.test(form) || (meaning !== undefined && !meaning) || extra !== undefined) {
      throw new Error('Use letters for each root, such as vel. A root meaning cannot contain an equals sign.')
    }
  }
  for (const line of lines(endings)) {
    const [site, form, meaning, extra] = line.split('|').map((part) => part.trim())
    if (!Object.hasOwn(sites, site) || !endingForms(form ?? '').every((ending) => letters.test(ending)) || !meaning || extra !== undefined) {
      throw new Error('Choose a site and enter one or more endings and their shared meaning. Separate endings with commas, and leave vertical bars out of the meaning.')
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

export function generateNames(input, { site = 'any', key = '', seed = '1', count = 12, taken = [], rootSource = 'mix', rootsOnly = false } = {}) {
  const pack = readPack(input)
  if (site !== 'all' && !Object.hasOwn(sites, site)) throw new Error('Choose a supported site type.')
  const endings = lines(pack.endings).flatMap((line) => {
    const [tag, forms, meaning] = line.split('|').map((part) => part.trim())
    return endingForms(forms).map((form) => [tag, form, meaning])
  })
  const matches = endings.filter(([tag]) => tag === site)
  const fallback = endings.filter(([tag]) => tag === 'any')
  const available = site === 'all' ? endings : matches.length ? matches : fallback
  if (!rootsOnly && !available.length) throw new Error('Add an ending for this site or an any ending for general use.')

  const roots = lines(pack.roots).map((line) => line.split('=').map((part) => part.trim()))
  if (rootSource === 'lexicon' && !roots.length) throw new Error('Add a root to use the root lexicon.')
  const rules = lines(pack.spelling).map((line) => line.split('=').map((part) => part.trim()))
  const { inventory, patterns } = soundOptions(pack)
  const templateIndex = weightedPicker(patterns)
  const soundIndex = Object.fromEntries(Object.entries(inventory)
    .map(([slot, entries]) => [slot, weightedPicker(entries)]))
  const random = randomFor(JSON.stringify([site, key, seed]))
  const pick = (items) => items[Math.floor(random() * items.length)]
  const cyclePatterns = rootSource === 'sounds' || rootSource === 'wild'
  const untriedPatterns = cyclePatterns ? [...patterns] : []
  let nextPattern
  let repeatedNameAttempts = 0
  const seen = new Set(taken.map((name) => name.normalize('NFC').toLowerCase()))
  const names = []
  const spell = (form) => rules.reduce((word, [from, to]) => word.replaceAll(from, () => to), form)

  for (let attempt = 0; attempt < count * 36 && names.length < count; attempt += 1) {
    const useLexicon = rootSource === 'lexicon' || (rootSource === 'mix' && roots.length && random() < 0.72)
    let pattern
    let root
    let specific
    if (useLexicon) {
      const entry = pick(roots)
      root = entry[0]
      specific = entry[1]
    } else {
      if (!nextPattern) {
        const featureNewPattern = untriedPatterns.length > 0
        if (featureNewPattern) {
          const index = weightedPicker(untriedPatterns)(random)
          nextPattern = untriedPatterns.splice(index, 1)[0].form
        } else {
          nextPattern = patterns[templateIndex(random)].form
        }
      }
      pattern = nextPattern
      if (!cyclePatterns) nextPattern = undefined
      if (rootSource === 'wild') pattern += patterns[templateIndex(random)].form
      root = [...pattern].map((slot) => inventory[slot][soundIndex[slot](random)].form).join('')
    }
    const [, suffix, generic] = rootsOnly ? [] : pick(available)
    const form = rootsOnly ? root : root + pack.separator + suffix
    const combined = spell(form).normalize('NFC')
    const first = [...combined][0]
    const name = first.toUpperCase() + combined.slice(first.length)
    const identity = name.toLowerCase()
    const repeated = seen.has(identity)
    if (cyclePatterns && repeated) repeatedNameAttempts += 1
    if (cyclePatterns && (!repeated || repeatedNameAttempts >= 8)) {
      nextPattern = undefined
      repeatedNameAttempts = 0
    }
    if (repeated) continue
    seen.add(identity)
    names.push({ name, root, suffix, specific, generic, ...(pattern && { pattern }) })
  }
  return { names, usedFallback: !rootsOnly && site !== 'all' && site !== 'any' && matches.length === 0 }
}
