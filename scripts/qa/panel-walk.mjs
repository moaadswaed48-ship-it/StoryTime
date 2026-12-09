// Re-walks the worst findings of the 9 Dec "fake customers" panel (docs/reviews/panel-9dec.md) and saves a phone
// screenshot of each, to look at by eye.
//   node scripts/qa/panel-walk.mjs <base url ending in /> <out folder> [--seed] [--langs=en,ar] [--width=390]
// --seed: a local test build, which has no demo login: writes a family with a 4-5 pass into the test-mode store.
// Without it (the live preview), the page signs itself in to the preview's demo account.
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium } from '@playwright/test'

const [base, out] = process.argv.slice(2)
const seed = process.argv.includes('--seed')
const langs = (process.argv.find((a) => a.startsWith('--langs='))?.split('=')[1] ?? 'en,ar').split(',')
const width = Number(process.argv.find((a) => a.startsWith('--width='))?.split('=')[1] ?? 390)
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
const report = []
for (const lang of langs) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: width < 700, hasTouch: width < 700, locale: lang })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  const shot = async (name, opts = {}) => {
    await page.waitForLoadState('networkidle').catch(() => {})
    await page.waitForTimeout(500)
    const file = `${out}/${name}-${lang}-${width}.png`
    await page.screenshot({ path: file, fullPage: false, ...opts })
    const m = await page.evaluate(() => {
      const small = []
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const el = n.parentElement
        if (!el || !n.textContent?.trim()) continue
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('.sr-only') || el.closest('[inert]')) continue
        if (parseFloat(cs.fontSize) < 13.9) small.push(`${n.textContent.trim().slice(0, 24)} ${cs.fontSize}`)
      }
      const header = document.querySelector('header')?.getBoundingClientRect().height ?? 0
      return { small: small.slice(0, 8), header: Math.round(header), sideways: document.documentElement.scrollWidth - innerWidth, dir: document.documentElement.dir, lang: document.documentElement.lang, title: document.title }
    })
    report.push({ name, lang, url: page.url(), ...m })
    console.log(`${name}-${lang}: header ${m.header}px, small text ${m.small.length}, sideways ${m.sideways}, ${m.lang}/${m.dir}`)
  }
  const go = async (path) => { await page.goto(base + path, { waitUntil: 'domcontentloaded' }); await page.waitForLoadState('networkidle').catch(() => {}) }
  const gate = async () => {
    const input = page.getByTestId('gate-answer')
    if (await input.isVisible().catch(() => false)) { await input.fill('1985'); await input.press('Enter'); await page.waitForTimeout(400) }
  }

  // 2, 6, 13: the landing's first screen, the whole landing, Sari's gestures.
  await go(`${lang}/`)
  await shot('06-landing-first-screen')
  await shot('02-landing-full', { fullPage: true })
  const sari = page.locator('[data-testid="sari-gestures"], [data-testid="hero3d"], #sari').first()
  if (await sari.count()) { await sari.scrollIntoViewIfNeeded().catch(() => {}); await shot('13-sari-gestures') }

  if (seed) {
    await page.evaluate(() => {
      const now = new Date().toISOString()
      const id = 'panel-family'
      const day = 86_400_000
      const db = {
        version: 1, users: [{ id, email: 'panel@example.test', salt: 's', hash: 'h', confirmedAt: now, createdAt: now }],
        profiles: { [id]: { role: 'parent', language: 'en', storyLanguage: null, onboardedAt: now, createdAt: now } },
        learners: [{ id: 'panel-child', accountId: id, kind: 'child', name: 'Reader', ageGroup: '4-5', createdAt: now }],
        consents: [], trials: [], orders: [], payments: [], refunds: [], providerEvents: [], cancellationRequests: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [], contactMessages: [], prices: [],
        passes: [{ id: 'panel-pass', accountId: id, orderId: null, ageGroup: '4-5', months: 1, startsAt: new Date(Date.now() - 60_000).toISOString(), endsAt: new Date(Date.now() + 30 * day).toISOString(), status: 'active', cancelledAt: null, createdAt: now }],
      }
      localStorage.setItem('storytime.local.v1', JSON.stringify(db))
      localStorage.setItem('storytime.local.session', JSON.stringify({ userId: id, email: 'panel@example.test' }))
    })
  }

  // 1, 5: the library, as a shelf and as a list.
  await go(`${lang}/app/library/`)
  await page.getByTestId('library').waitFor({ timeout: 30_000 }).catch(() => {})
  await page.waitForTimeout(1500)
  await shot('05-library-shelf')
  await shot('05-library-shelf-full', { fullPage: true })
  if (await page.getByTestId('view-list').isVisible().catch(() => false)) {
    await page.getByTestId('view-list').click()
    await shot('01-library-list', { fullPage: true })
    const books = await page.getByTestId('story-list').locator('li').count()
    const samples = await page.getByText(/^Sample|Sample story/).count()
    console.log(`  library-${lang}: ${books} books in the list, ${samples} "Sample" texts`)
    report.push({ name: 'library-count', lang, books, samples })
  }
  // 3: the storybook page, the Watch page, the films collection.
  await go(`${lang}/app/story/b03/`)
  await shot('03-story-doors', { fullPage: true })
  await go(`${lang}/app/story/b02/`)
  await shot('05-story-b02-cover', { fullPage: true })
  await go(`${lang}/app/story/b03/watch/`)
  await shot('03-watch', { fullPage: true })
  await go(`${lang}/app/collections/films/`)
  await shot('03-collection-films', { fullPage: true })
  await go(`${lang}/app/collections/stories/`)
  await shot('20-collection-stories')
  await go(`${lang}/app/collections/`)
  await shot('20-collections', { fullPage: true })
  // 4: not-found pages.
  await go(`${lang}/nothere/`)
  await shot('04-notfound-public')
  await go(`${lang}/app/nothere/`)
  await shot('04-notfound-app')
  await go(`${lang}/app/story/zzz/`)
  await shot('04-notfound-story')
  // 8, 10: the activity.
  await go(`${lang}/app/story/b03/do/`)
  await shot('08-activity', { fullPage: true })
  // 9: the reader's cover, a page, the end.
  await go(`${lang}/app/story/b03/read/?book=flat`)
  await page.getByTestId('reader').waitFor({ timeout: 30_000 }).catch(() => {})
  await page.waitForTimeout(1500)
  await shot('09-reader-cover')
  const fwd = page.getByTestId('page-forward')
  await fwd.click().catch(() => {})
  await shot('09-reader-page')
  for (let i = 0; i < 20 && !(await page.getByTestId('end-page').isVisible().catch(() => false)); i++) { await fwd.click().catch(() => {}); await page.waitForTimeout(250) }
  await shot('09-reader-end')
  // 7, 11: plans, the grown-up check, settings, checkout, help, contact.
  await go(`${lang}/plans/`)
  await shot('07-plans', { fullPage: true })
  await page.evaluate(() => sessionStorage.removeItem('storytime.gate.passedAt'))
  await go(`${lang}/app/settings/`)
  await shot('11-gate')
  await gate()
  await shot('07-settings', { fullPage: true })
  await go(`${lang}/app/checkout/?group=4-5&months=1`)
  await gate()
  await shot('07-checkout', { fullPage: true })
  // 14: through the test payment to the confirmation.
  try {
    const terms = page.getByRole('checkbox').first()
    if (await terms.isVisible()) await terms.check()
    await page.locator('main button').last().click({ timeout: 5000 })
    await page.getByTestId('test-pay').locator('button').first().click({ timeout: 15_000 })
    await page.getByTestId('checkout-success').waitFor({ timeout: 20_000 })
    await shot('14-checkout-done', { fullPage: true })
  } catch (e) { console.log(`  checkout walk stopped (${lang}): ${String(e).split('\n')[0]}`) }
  await go(`${lang}/help/`)
  await shot('07-help', { fullPage: true })
  await go(`${lang}/contact/`)
  await shot('07-contact', { fullPage: true })
  // 15: the owner's area.
  await go(`${lang}/app/owner/`)
  await page.waitForTimeout(800)
  await shot('15-owner', { fullPage: true })
  if (errors.length) console.log(`  page errors (${lang}):`, errors.slice(0, 5))
  report.push({ name: 'errors', lang, errors })
  await ctx.close()
}
writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 2))
await browser.close()
