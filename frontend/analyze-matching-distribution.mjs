// Diagnose: Wie verteilen sich die Top-Empfehlungen über alle realistischen
// Quiz-Antwort-Kombinationen? Ranking-Inflation pro Card sichtbar machen.
//
// Ausführen: node --env-file=.env.local analyze-matching-distribution.mjs

const PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const TOKEN = process.env.SANITY_API_TOKEN
if (!PROJECT_ID || !TOKEN) { console.error('Env fehlt'); process.exit(1) }

async function query(groq) {
  const url = `https://${PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(groq)}`
  const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` } })
  return (await res.json()).result
}

// ─── Daten laden ─────────────────────────────────────────────────────────────
const cards = await query(`*[_type == "sidequestCard" && veroeffentlicht == true]{
  title, slug, matchTags
}`)
const fragen = await query(`*[_type == "quizQuestion"] | order(reihenfolge asc){
  frage, antworten[]{ label, tags }
}`)

console.log(`Cards: ${cards.length}, Quiz-Fragen: ${fragen.length}\n`)

// ─── Kombinations-Generator (kartesisches Produkt) ───────────────────────────
function combinations(arrays) {
  return arrays.reduce(
    (acc, curr) => acc.flatMap((a) => curr.map((c) => [...a, c])),
    [[]],
  )
}

const allCombos = combinations(fragen.map((f) => f.antworten))
console.log(`Total Kombinationen: ${allCombos.length}\n`)

// ─── Match-Logik: alt (per cardTags.length) ──────────────────────────────────
function matchScoreLegacy(userTags, cardTags) {
  if (!cardTags?.length) return 0
  const userSet = new Set(userTags.map((t) => t.toLowerCase()))
  const shared = cardTags.filter((t) => userSet.has(t.toLowerCase()))
  return shared.length / cardTags.length
}

// ─── Match-Logik: neu (TF-IDF + sqrt-Normalisierung) ─────────────────────────
function computeIdf(cardList) {
  const docFreq = new Map()
  for (const card of cardList) {
    const uniqueTags = new Set((card.matchTags ?? []).map((t) => t.toLowerCase()))
    for (const tag of uniqueTags) docFreq.set(tag, (docFreq.get(tag) ?? 0) + 1)
  }
  const n = cardList.length
  const inflationThreshold = Math.floor(n / 2) + 1
  const idf = new Map()
  for (const [tag, df] of docFreq) {
    if (df >= inflationThreshold) idf.set(tag, 0)
    else idf.set(tag, Math.log((n + 1) / df) + 1)
  }
  return idf
}

const IDF = computeIdf(cards)

function matchScoreTfIdf(userTags, cardTags) {
  if (!cardTags?.length) return 0
  const userSet = new Set(userTags.map((t) => t.toLowerCase()))
  const shared = cardTags.filter((t) => userSet.has(t.toLowerCase()))
  const sharedWeight = shared.reduce((sum, t) => sum + (IDF.get(t.toLowerCase()) ?? 1), 0)
  const cardWeight = cardTags.reduce((sum, t) => sum + (IDF.get(t.toLowerCase()) ?? 1), 0)
  return cardWeight > 0 ? sharedWeight / Math.sqrt(cardWeight) : 0
}

// Variante: nur IDF-gewichtete Shared-Tags, ohne Normalisierung
function matchScoreSharedOnly(userTags, cardTags) {
  if (!cardTags?.length) return 0
  const userSet = new Set(userTags.map((t) => t.toLowerCase()))
  const shared = cardTags.filter((t) => userSet.has(t.toLowerCase()))
  return shared.reduce((sum, t) => sum + (IDF.get(t.toLowerCase()) ?? 1), 0)
}

// Variante: nur über „aktive" Card-Tags normalisieren (die, die im Quiz überhaupt vorkommen)
const QUIZ_ACTIVE_TAGS = new Set(
  fragen.flatMap((f) => f.antworten.flatMap((a) => (a.tags ?? []).map((t) => t.toLowerCase()))),
)
function matchScoreActiveTags(userTags, cardTags) {
  if (!cardTags?.length) return 0
  const userSet = new Set(userTags.map((t) => t.toLowerCase()))
  const activeCardTags = cardTags.filter((t) => QUIZ_ACTIVE_TAGS.has(t.toLowerCase()))
  const shared = activeCardTags.filter((t) => userSet.has(t.toLowerCase()))
  const sharedWeight = shared.reduce((sum, t) => sum + (IDF.get(t.toLowerCase()) ?? 1), 0)
  const activeCardWeight = activeCardTags.reduce((sum, t) => sum + (IDF.get(t.toLowerCase()) ?? 1), 0)
  return activeCardWeight > 0 ? sharedWeight / Math.sqrt(activeCardWeight) : 0
}

// ─── Statistiken pro Card (beide Algorithmen) ────────────────────────────────
function makeStats() {
  const s = {}
  for (const c of cards) {
    s[c.title] = { rank1: 0, rank2: 0, rank3: 0, sumRank: 0, matchTagCount: c.matchTags?.length ?? 0 }
  }
  return s
}

function runRanking(scorer, stats) {
  for (const combo of allCombos) {
    const userTags = combo.flatMap((opt) => opt.tags ?? [])
    const scored = cards
      .map((c) => ({ title: c.title, score: scorer(userTags, c.matchTags) }))
      .sort((a, b) => b.score - a.score)
    for (let i = 0; i < scored.length; i++) {
      const s = stats[scored[i].title]
      s.sumRank += (i + 1)
      if (i === 0) s.rank1++
      if (i === 1) s.rank2++
      if (i === 2) s.rank3++
    }
  }
}

const statsLegacy = makeStats()
const statsTfIdf = makeStats()
const statsSharedOnly = makeStats()
const statsActiveTags = makeStats()
runRanking(matchScoreLegacy, statsLegacy)
runRanking(matchScoreTfIdf, statsTfIdf)
runRanking(matchScoreSharedOnly, statsSharedOnly)
runRanking(matchScoreActiveTags, statsActiveTags)

// ─── Output: Vergleich Legacy vs TF-IDF ─────────────────────────────────────
function printTable(label, s) {
  console.log(`\n${label}`)
  console.log('─'.repeat(80))
  console.log('Card                          Tags  Rank1  Rank2  Rank3  AvgRank  %Top1')
  console.log('─'.repeat(80))
  const rows = Object.entries(s)
    .map(([title, r]) => ({
      title,
      tags: r.matchTagCount,
      rank1: r.rank1,
      rank2: r.rank2,
      rank3: r.rank3,
      avgRank: (r.sumRank / allCombos.length).toFixed(2),
      pct1: ((r.rank1 / allCombos.length) * 100).toFixed(1),
    }))
    .sort((a, b) => b.rank1 - a.rank1)
  for (const r of rows) {
    console.log(
      `${r.title.padEnd(30)}  ${String(r.tags).padStart(4)}  ${String(r.rank1).padStart(5)}  ${String(r.rank2).padStart(5)}  ${String(r.rank3).padStart(5)}  ${r.avgRank.padStart(7)}  ${r.pct1.padStart(5)}%`,
    )
  }
}

printTable('LEGACY (shared/cardTags.length)', statsLegacy)
printTable('TF-IDF (sharedWeight / sqrt(cardWeight))', statsTfIdf)
printTable('SHARED-ONLY (sharedWeight ohne Normalisierung)', statsSharedOnly)
printTable('ACTIVE-TAGS (nur Quiz-relevante Tags im Nenner)', statsActiveTags)

// ─── Pro Card: wie viele Tags sind quiz-aktiv vs. inaktiv ────────────────────
console.log('\n\nTag-Aktivität pro Card:')
console.log('─'.repeat(80))
console.log('Card                          Tags  Aktiv  Inaktiv  %Aktiv')
console.log('─'.repeat(80))
for (const c of cards) {
  const total = c.matchTags?.length ?? 0
  const active = (c.matchTags ?? []).filter((t) => QUIZ_ACTIVE_TAGS.has(t.toLowerCase())).length
  const inactive = total - active
  const pct = total > 0 ? ((active / total) * 100).toFixed(1) : '0.0'
  console.log(`${c.title.padEnd(30)}  ${String(total).padStart(4)}  ${String(active).padStart(5)}  ${String(inactive).padStart(7)}  ${pct.padStart(5)}%`)
}

// ─── Tag-Inflation-Analyse ───────────────────────────────────────────────────
console.log('\n\nTag-Inflation: in wie vielen Cards taucht jeder Tag auf?')
console.log('─'.repeat(60))
const tagCount = {}
for (const c of cards) {
  for (const tag of (c.matchTags ?? [])) {
    const key = tag.toLowerCase()
    tagCount[key] = (tagCount[key] ?? 0) + 1
  }
}

const sharedTags = Object.entries(tagCount)
  .filter(([_, count]) => count >= 3)
  .sort((a, b) => b[1] - a[1])

console.log(`Tags in ≥3 Cards (Allerwelts-Tags, niedrige Diskrimination):`)
for (const [tag, count] of sharedTags) {
  console.log(`  ${tag.padEnd(30)} ${count}/6 Cards`)
}

const uniqueTags = Object.entries(tagCount).filter(([_, count]) => count === 1).length
console.log(`\nEinzigartige Tags (nur in 1 Card): ${uniqueTags}`)
console.log(`Tags in ≥3 Cards (problematisch): ${sharedTags.length}`)
