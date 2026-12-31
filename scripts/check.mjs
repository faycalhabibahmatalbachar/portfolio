// Contrôle du site construit : pages présentes, liens internes valides, faits attendus, rien de périmé.
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const errors = []
const fail = (message) => errors.push(message)
const pages = { 'index.html': 'en', 'fr/index.html': 'fr', 'cv/index.html': null }

for (const [page, lang] of Object.entries(pages)) {
  const file = join('out', page)
  if (!existsSync(file)) { fail(`page absente : ${page}`); continue }
  const html = readFileSync(file, 'utf8')

  for (const [, target] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const path = join('out', target, target.endsWith('/') ? 'index.html' : '')
    if (!existsSync(path)) fail(`${page} : lien mort ${target}`)
  }
  if (!lang) continue

  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) {
    if (!ids.has(anchor)) fail(`${page} : ancre sans cible #${anchor}`)
  }
  for (const fact of ['Toumaï AI', 'Toumaï Code', '235SMS', 'Moov', '19/20', 'Kalam']) {
    if (!html.includes(fact)) fail(`${page} : fait absent « ${fact} »`)
  }
  for (const stale of ['NadirX', '2019', 'Testimonial']) {
    if (html.includes(stale)) fail(`${page} : contenu périmé « ${stale} »`)
  }
  if (html.includes('—')) fail(`${page} : tiret cadratin`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('Contrôle du site : tout est bon.')
