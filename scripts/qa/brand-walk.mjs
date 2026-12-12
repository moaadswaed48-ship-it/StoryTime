// Walks the pages a designer must look at (brand consistency pass) and saves a screenshot of each.
//   node scripts/qa/brand-walk.mjs <base url ending in /> <out folder> [--langs=en,ar] [--widths=390,1440] [--seed] [--pages=a,b]
// --seed: a local test build (no demo login): writes a family with a pass into the test-mode store.
import { mkdirSync, writeFileSync } from 'node:fs'
import { chromium, devices } from '@playwright/test'

const [base, out] = process.argv.slice(2)
const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1] ?? d
const langs = arg('langs', 'en,ar').split(',')
const widths = arg('widths', '390,1440').split(',').map(Number)
const only = arg('pages', '')?.split(',').filter(Boolean)
const story = arg('story', 'b01')
const seed = process.argv.includes('--seed')
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const report = []
const PAGES = [
  ['landing', ''], ['plans', 'plans/'], ['help', 'help/'], ['contact', 'contact/'], ['legal', 'legal/terms/'], ['missing', 'no-such-page/'],
  ['sign-in', 'sign-in/'],
  ['library', 'app/library/'], ['story', `app/story/${story}/`], ['reader', `app/story/${story}/read/`], ['collections', 'app/collections/'],
  ['settings', 'app/settings/'], ['checkout', 'app/checkout/?group=4-5'], ['done', 'app/checkout/done/'], ['app-missing', 'app/nothing-here/'],
]
for (const lang of langs) for (const width of widths) {
  const phone = width < 700
  const ctx = await browser.newContext(phone
    ? { ...devices['iPhone 13'], viewport: { width, height: 844 }, deviceScaleFactor: 2, locale: lang }
    : { viewport: { width, height: width > 1000 ? 900 : 1024 }, deviceScaleFactor: 1, locale: lang })
  const page = await ctx.newPage()
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 200)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)))
  if (seed) {
    await page.goto(base + `${lang}/sign-in/`, { waitUntil: 'domcontentloaded' })
    await page.evaluate((language) => {
      const now = new Date().toISOString()
      const id = 'brand-family'
      const day = 86_400_000
      const pass = (g) => ({ id: `brand-pass-${g}`, accountId: id, orderId: null, ageGroup: g, months: 1, startsAt: new Date(Date.now() - 60_000).toISOString(), endsAt: new Date(Date.now() + 30 * day).toISOString(), status: 'active', cancelledAt: null, createdAt: now })
      const db = {
        version: 1, users: [{ id, email: 'brand@example.test', salt: 's', hash: 'h', confirmedAt: now, createdAt: now }],
        profiles: { [id]: { role: 'parent', language, storyLanguage: null, onboardedAt: now, createdAt: now } },
        learners: [{ id: 'brand-child', accountId: id, kind: 'child', name: 'Reader', ageGroup: '4-5', createdAt: now }],
        consents: [], trials: [], orders: [], payments: [], refunds: [], providerEvents: [], cancellationRequests: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [], contactMessages: [], prices: [],
        passes: ['2-3', '4-5', '6-8'].map(pass),
      }
      localStorage.setItem('storytime.local.v1', JSON.stringify(db))
      localStorage.setItem('storytime.local.session', JSON.stringify({ userId: id, email: 'brand@example.test' }))
    }, lang)
  }
  for (const [name, path] of PAGES) {
    if (only.length && !only.includes(name)) continue
    try {
      await page.goto(base + `${lang}/${path}`, { waitUntil: 'domcontentloaded' })
      await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {})
      await page.waitForTimeout(name === 'landing' ? 900 : 1800)
      const gate = page.getByTestId('gate-answer')
      if (await gate.isVisible().catch(() => false)) { await gate.fill('1985'); await gate.press('Enter'); await page.waitForTimeout(500) }
      const file = `${out}/${lang}-${width}-${name}.jpg`
      await page.screenshot({ path: file, type: 'jpeg', quality: 80, fullPage: name !== 'reader' && name !== 'landing' })
      const m = await page.evaluate(() => ({ sideways: document.documentElement.scrollWidth - innerWidth, title: document.title, font: getComputedStyle(document.querySelector('h1') ?? document.body).fontFamily.slice(0, 40) }))
      report.push({ lang, width, name, url: page.url(), ...m })
      console.log(`${lang}-${width}-${name}: sideways ${m.sideways}, h1 font ${m.font}`)
    } catch (e) { console.log(`${lang}-${width}-${name}: FAILED ${String(e).slice(0, 160)}`) }
  }
  if (errors.length) console.log(`  errors ${lang}-${width}:`, [...new Set(errors)].slice(0, 6))
  await ctx.close()
}
await browser.close()
writeFileSync(`${out}/walk-report.json`, JSON.stringify(report, null, 1))
