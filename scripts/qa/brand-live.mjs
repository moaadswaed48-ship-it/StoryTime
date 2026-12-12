// Checks the published preview at phone size: the mark in the header, the icons and share pictures, the fonts in
// use, and one book without pictures. Saves screenshots.
//   node scripts/qa/brand-live.mjs <base url ending in /> <out folder> [--langs=ar,en]
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium, devices } from '@playwright/test'
const [base, out] = process.argv.slice(2)
const langs = (process.argv.find((a) => a.startsWith('--langs='))?.split('=')[1] ?? 'ar,en').split(',')
mkdirSync(out, { recursive: true })
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const report = {}
let bad = 0
const expect = (ok, what) => { if (!ok) { bad++; console.log('  FAILED:', what) } }
for (const lang of langs) {
  const ctx = await b.newContext({ ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: lang })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 160)))
  await page.goto(`${base}${lang}/`, { waitUntil: 'load' })
  await page.waitForTimeout(2500)
  const head = await page.evaluate(async () => {
    const q = (s) => document.querySelector(s)?.getAttribute('href') ?? document.querySelector(s)?.getAttribute('content')
    const links = { icon: q('link[rel="icon"][type="image/svg+xml"]'), png: q('link[rel="icon"][type="image/png"]'), apple: q('link[rel="apple-touch-icon"]'), manifest: q('link[rel="manifest"]'), share: q('meta[property="og:image"]'), card: q('meta[name="twitter:card"]') }
    const status = {}
    for (const k of ['icon', 'png', 'apple', 'manifest', 'share']) status[k] = links[k] ? (await fetch(links[k])).status : 0
    const manifest = links.manifest ? await (await fetch(links.manifest)).json() : null
    const icons = manifest ? await Promise.all(manifest.icons.map(async (i) => (await fetch(new URL(i.src, new URL(links.manifest, location.href)))).status)) : []
    await document.fonts.ready
    const h1 = getComputedStyle(document.querySelector('h1'))
    return { links, status, icons, manifest: manifest && { name: manifest.name, lang: manifest.lang, dir: manifest.dir, start_url: manifest.start_url }, h1: { family: h1.fontFamily.split(',')[0], weight: h1.fontWeight },
      loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.weight}`), mark: !!document.querySelector('header [data-brand] svg'), sideways: document.documentElement.scrollWidth - innerWidth }
  })
  expect(Object.values(head.status).every((s) => s === 200), `icons and share picture answer 200 (${JSON.stringify(head.status)})`)
  expect(head.icons.length === 4 && head.icons.every((s) => s === 200), 'the four manifest icons answer 200')
  expect(head.manifest?.lang === lang, 'the manifest is in the page language')
  expect(head.mark, 'the mark is in the header')
  expect(head.card === undefined || head.links.card === 'summary_large_image', 'large share card')
  expect(Number(head.h1.weight) <= 600, 'headline no heavier than 600')
  expect(head.sideways <= 0, 'no sideways scroll')
  const want = lang === 'ar' ? 'Noto Naskh Arabic' : lang === 'he' ? 'Noto Serif Hebrew' : 'Literata'
  expect(head.h1.family.includes(want) && head.loaded.some((f) => f.includes(want)), `headline set in ${want} and the font loaded`)
  await page.screenshot({ path: `${out}/live-${lang}-390-landing.jpg`, type: 'jpeg', quality: 82 })
  // One book without pictures.
  await page.goto(`${base}${lang}/app/story/b01/read/`, { waitUntil: 'load' })
  await page.waitForSelector('[data-testid="title-page"]', { timeout: 30000 })
  await page.waitForTimeout(1500)
  const note = await page.getByTestId('pictures-soon').count()
  expect(note === 1, 'the cover says "pictures on the way" once')
  await page.screenshot({ path: `${out}/live-${lang}-390-book-cover.jpg`, type: 'jpeg', quality: 82 })
  await page.getByTestId('page-forward').click()
  await page.waitForTimeout(1800)
  const book = await page.evaluate(() => {
    const t = document.querySelector('[data-testid="page-text"]')
    return { layout: t?.dataset.layout, overflow: t?.dataset.overflow, font: t?.dataset.fontSize, family: t ? getComputedStyle(t.querySelector('p')).fontFamily.split(',')[0] : '', paper: !!document.querySelector('[data-testid="type-paper"]'), placeholder: document.querySelectorAll('[data-testid="art-placeholder"]').length, noteOnPage: document.querySelectorAll('[data-testid="pictures-soon"]').length }
  })
  expect(book.layout === 'type' && book.paper && book.placeholder === 0 && book.overflow === 'false' && book.noteOnPage === 0, `page 1 is a typographic page (${JSON.stringify(book)})`)
  await page.screenshot({ path: `${out}/live-${lang}-390-book-page1.jpg`, type: 'jpeg', quality: 82 })
  report[lang] = { ...head, book, errors: [...new Set(errors)] }
  console.log(`${lang}: h1 ${head.h1.family} ${head.h1.weight}; fonts loaded: ${head.loaded.join(', ')}; book ${JSON.stringify(book)}; errors ${errors.length}`)
  await ctx.close()
}
await b.close()
writeFileSync(`${out}/live-report.json`, JSON.stringify(report, null, 1))
console.log(bad ? `${bad} check(s) FAILED` : 'all live checks passed')
process.exit(bad ? 1 : 0)
