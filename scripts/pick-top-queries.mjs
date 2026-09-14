/**
 * Отбор 500 приоритетных запросов из data/seo-wordstat-queries.txt
 * Без брендовых запросов; приоритет - «аниматоры», Дед Мороз/Снегурочка, Пермь/край.
 * Запуск: node scripts/pick-top-queries.mjs
 */
import { readFileSync, writeFileSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const src = join(__dirname, '..', 'data', 'seo-wordstat-queries.txt')
const out = join(__dirname, '..', 'data', 'seo-wordstat-queries-top500.txt')

const TARGET = 500

const STRONG_GEO = [
  'березники',
  'соликамск',
  'лысьва',
  'чайковский',
  'кунгур',
  'чусовой',
  'краснокамск',
  'чернушка',
  'оханск',
  'оса',
  'нижние серги',
  'верещагино',
  'куеды',
  'нижняя тура',
  'губаха',
  'гремячинск',
  'александровск',
  'добрянка',
  'ильинский',
  'кизел',
  'кунгурский район',
]

const COMMERCIAL =
  /заказать|вызвать|нанять|аренда|стоимость|цены|сколько стоит|сколько стоят|недорого|дешево|телефон|на дом/

/** Не продвигаем бренд в общем SEO-ядре - мало узнаваемых запросов */
const BRAND = /снигирев/i

const LOW_QUALITY = /снигиревых аниматоры/

function hasPermCity(line) {
  return /(^|\s)пермь(\s|$)/i.test(line)
}

function isPermFocused(line) {
  const l = line.toLowerCase()
  return (
    hasPermCity(line) ||
    /пермский край/.test(l) ||
    /пермский район/.test(l) ||
    /в перми(\s|$)/.test(l) ||
    /в пермском крае/.test(l)
  )
}

function lineEndsStrongGeo(line) {
  const l = line.toLowerCase().trim()
  return STRONG_GEO.some(g => l.endsWith(' ' + g) || l.endsWith(' в ' + g))
}

function isGenericQuery(line) {
  const t = line.trim().toLowerCase()
  if (BRAND.test(t)) return false
  if (t.startsWith('агентство ')) return false
  return true
}

/** Явные формулировки про аниматоров (без ложных срабатываний на других словах) */
function hasAnimatorIntent(line) {
  const l = line.toLowerCase()
  if (l.includes('анимационная программа')) return true
  if (l.includes('детские аниматоры')) return true
  if (l.includes('корпоратив аниматоры')) return true
  if (l.includes('аниматоры')) return true
  if (l.includes('аниматоров') || l.includes('аниматора')) return true
  if (l.includes('аниматор на')) return true
  if (/(^|\s)аниматор(\s|$)/.test(l)) return true
  if (l.includes('аниматор')) return true
  return false
}

function score(line) {
  let s = 0
  const l = line.toLowerCase()
  if (BRAND.test(l) || LOW_QUALITY.test(l)) return -1000
  if (COMMERCIAL.test(l)) s += 10
  if (/дед мороз и снегурочк/.test(l)) s += 5
  if (/дед мороз|снегурочк/.test(l)) s += 7
  if (hasAnimatorIntent(line)) s += 9
  if (
    /новогодн|ёлк|елк|утренник|новый год|маслениц|организац|поздравление от деда|елка в (саду|школе)/i.test(
      l
    )
  )
    s += 5
  if (/выпускной|квест|ростов|неонов|экспресс|корпоратив|детск|праздник|шоу|тематическ/.test(l))
    s += 4
  if (isPermFocused(line)) s += 6
  else if (lineEndsStrongGeo(line)) s += 2
  if (hasPermCity(line) || /в перми(\s|$)/i.test(line)) s += 6
  if (/в перми(\s|$)/i.test(line)) s += 4
  if (
    isGenericQuery(line) &&
    (hasAnimatorIntent(line) || /дед мороз|снегурочк|детск|праздник/.test(l))
  )
    s += 5
  if (l.startsWith('агентство ')) s -= 4
  return s
}

function sortByScoreDesc(lines) {
  return [...lines].sort((a, b) => {
    const d = score(b) - score(a)
    if (d !== 0) return d
    const ap = /в перми(\s|$)|в пермском крае/i.test(a) ? 1 : 0
    const bp = /в перми(\s|$)|в пермском крае/i.test(b) ? 1 : 0
    if (bp !== ap) return bp - ap
    const ag = isGenericQuery(a) ? 1 : 0
    const bg = isGenericQuery(b) ? 1 : 0
    if (bg !== ag) return bg - ag
    return a.localeCompare(b, 'ru')
  })
}

function takeFrom(lines, used, maxAdd, totalCap) {
  const out = []
  for (const line of lines) {
    if (out.length >= maxAdd) break
    if (used.size >= totalCap) break
    if (used.has(line)) continue
    used.add(line)
    out.push(line)
  }
  return out
}

function main() {
  const raw = readFileSync(src, 'utf8')
  const seenFile = new Set()
  const unique = []
  for (const line of raw
    .split(/\r?\n/)
    .map(x => x.trim())
    .filter(Boolean)) {
    if (seenFile.has(line)) continue
    seenFile.add(line)
    if (score(line) <= -100) continue
    unique.push(line)
  }

  const used = new Set()
  const picked = []

  const caps = [
    {
      max: 220,
      pred: l => isPermFocused(l) && hasAnimatorIntent(l),
    },
    {
      max: 120,
      pred: l => isPermFocused(l) && /дед мороз|снегурочк/i.test(l) && !hasAnimatorIntent(l),
    },
    {
      max: 90,
      pred: l =>
        isPermFocused(l) &&
        /новогодн|ёлк|елк|утренник|новый год|маслениц|организац|поздравление от деда|елка в (саду|школе)/i.test(
          l
        ),
    },
    {
      max: 50,
      pred: l =>
        isPermFocused(l) &&
        /выпускной|квест|ростов|неонов|экспресс|корпоратив для детей|детский праздник|праздник в детском саду|праздник в школе|праздник на дому|шоу для детей|тематическ/i.test(
          l
        ) &&
        !hasAnimatorIntent(l) &&
        !/дед мороз|снегурочк/i.test(l),
    },
    {
      max: 40,
      pred: l =>
        !isPermFocused(l) &&
        lineEndsStrongGeo(l) &&
        (/дед мороз|снегурочк|новогодн|детск/i.test(l) || hasAnimatorIntent(l)),
    },
  ]

  for (const { max, pred } of caps) {
    const pool = sortByScoreDesc(unique.filter(pred))
    picked.push(...takeFrom(pool, used, max, TARGET))
    if (used.size >= TARGET) break
  }

  if (used.size < TARGET) {
    const filler = sortByScoreDesc(unique.filter(l => !used.has(l)))
    picked.push(...takeFrom(filler, used, TARGET - used.size, TARGET))
  }

  writeFileSync(out, picked.join('\n') + '\n', 'utf8')
  process.stdout.write(`Written ${picked.length} lines -> data/seo-wordstat-queries-top500.txt\n`)
}

main()
