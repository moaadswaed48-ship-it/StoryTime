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
    for (const k of ['icon', 'png', 'apple', 'manifest', 'share']) status[k] = links[k] ? (await fetch(links[k]).catch(() => ({ status: 0 }))).status : 0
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
  // The illustrated book (B03): its first page, pictures and words together.
  await page.goto(`${base}${lang}/app/story/b03/read/?page=1`, { waitUntil: 'load' })
  await page.waitForSelector('[data-testid="page-text"]', { timeout: 30000 })
  await page.waitForTimeout(2500)
  const b03 = await page.evaluate(() => { const t = document.querySelector('[data-testid="page-text"]'); return { layout: t?.dataset.layout, overflow: t?.dataset.overflow, pictures: [...document.querySelectorAll('[data-testid="reader"] img, [data-testid="reader"] canvas')].length } })
  expect(b03.overflow === 'false' && b03.layout !== 'type' && b03.pictures > 0, `B03 page 1 is an illustrated page (${JSON.stringify(b03)})`)
  await page.screenshot({ path: `${out}/live-${lang}-390-b03-page1.jpg`, type: 'jpeg', quality: 82 })
  // A receipt: a test family in this browser only buys a pass through the preview's test checkout (no real payment).
  let receipt = { shown: false }
  try {
    await page.evaluate((lang) => {
      const ago = (h) => new Date(Date.now() - h * 3_600_000).toISOString()
      localStorage.setItem('storytime.local.v1', JSON.stringify({
        version: 1,
        users: [{ id: 'family-live', email: 'family@example.test', salt: 'live', hash: 'x', confirmedAt: ago(100), createdAt: ago(100) }],
        profiles: { 'family-live': { role: 'parent', language: lang, storyLanguage: null, onboardedAt: ago(100), createdAt: ago(100), prefs: {} } },
        learners: [{ id: 'child-live', kind: 'child', name: 'Noor', ageGroup: '4-5', accountId: 'family-live', createdAt: ago(100) }],
        consents: [], trials: [], payments: [], providerEvents: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [],
        orders: [], passes: [], refunds: [], cancellationRequests: [], contactMessages: [], prices: [{ ageGroup: '4-5', months: 3, priceAgorot: 8900 }],
      }))
      localStorage.setItem('storytime.local.session', JSON.stringify({ userId: 'family-live', email: 'family@example.test' }))
    }, lang)
    await page.goto(`${base}${lang}/app/checkout/?group=4-5&months=3`, { waitUntil: 'load' })
    const gate = page.getByTestId('gate-answer')
    await gate.or(page.getByTestId('checkout-summary')).first().waitFor({ timeout: 20000 })
    if (await gate.isVisible()) { await gate.fill('1985'); await gate.press('Enter') }
    await page.getByTestId('checkout-summary').waitFor({ timeout: 20000 })
    await page.locator('main input[type="checkbox"]').first().check()
    await page.locator('main button').last().click()
    await page.getByTestId('test-pay').waitFor({ timeout: 20000 })
    await page.getByTestId('test-pay').locator('button').first().click()
    await page.getByTestId('receipt').waitFor({ timeout: 20000 })
    await page.waitForTimeout(800)
    receipt = await page.evaluate(() => ({ shown: true, mark: !!document.querySelector('[data-testid="receipt"] svg'), sideways: document.documentElement.scrollWidth > innerWidth + 1 }))
    await page.getByTestId('receipt').scrollIntoViewIfNeeded()
    await page.screenshot({ path: `${out}/live-${lang}-390-receipt.jpg`, type: 'jpeg', quality: 82, fullPage: true })
  } catch (e) { receipt.error = String(e).slice(0, 200) }
  expect(receipt.shown && receipt.mark && !receipt.sideways, `the receipt shows, with the mark, nothing sideways (${JSON.stringify(receipt)})`)
  report[lang] = { ...head, book, b03, receipt, errors: [...new Set(errors)] }
  console.log(`${lang}: h1 ${head.h1.family} ${head.h1.weight}; fonts loaded: ${head.loaded.join(', ')}; book ${JSON.stringify(book)}; errors ${errors.length}`)
  await ctx.close()
}
await b.close()
writeFileSync(`${out}/live-report.json`, JSON.stringify(report, null, 1))
console.log(bad ? `${bad} check(s) FAILED` : 'all live checks passed')
process.exit(bad ? 1 : 0)
