// node book.mjs <base> <out> <lang> <width> <story> <pages...>
import { chromium, devices } from '@playwright/test'
import { mkdirSync } from 'node:fs'
const [base, out, lang, widthS, story, ...turns] = process.argv.slice(2)
const width = Number(widthS)
mkdirSync(out, { recursive: true })
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const ctx = await b.newContext(width < 700 ? { ...devices['iPhone 13'], viewport: { width, height: 844 }, deviceScaleFactor: 2 } : { viewport: { width, height: width > 1000 ? 900 : 1024 } })
const page = await ctx.newPage()
page.on('pageerror', (e) => console.log('ERR', String(e).slice(0, 200)))
await page.goto(base + `${lang}/sign-in/`)
await page.evaluate((language) => {
  const now = new Date().toISOString(), id = 'brand-family', day = 86_400_000
  const pass = (g) => ({ id: `p-${g}`, accountId: id, orderId: null, ageGroup: g, months: 1, startsAt: new Date(Date.now() - 60_000).toISOString(), endsAt: new Date(Date.now() + 30 * day).toISOString(), status: 'active', cancelledAt: null, createdAt: now })
  const db = { version: 1, users: [{ id, email: 'brand@example.test', salt: 's', hash: 'h', confirmedAt: now, createdAt: now }], profiles: { [id]: { role: 'parent', language, storyLanguage: null, onboardedAt: now, createdAt: now } }, learners: [{ id: 'c', accountId: id, kind: 'child', name: 'Reader', ageGroup: '4-5', createdAt: now }], consents: [], trials: [], orders: [], payments: [], refunds: [], providerEvents: [], cancellationRequests: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [], contactMessages: [], prices: [], passes: ['2-3', '4-5', '6-8'].map(pass) }
  localStorage.setItem('storytime.local.v1', JSON.stringify(db))
  localStorage.setItem('storytime.local.session', JSON.stringify({ userId: id, email: 'brand@example.test' }))
}, lang)
await page.goto(base + `${lang}/app/story/${story}/read/`)
await page.waitForSelector('[data-testid="title-page"]', { timeout: 20000 })
await page.waitForTimeout(1500)
let at = 0
for (const t of ['0', ...turns]) {
  const want = t === 'end' ? 99 : Number(t)
  while (at < want) { const f = page.getByTestId('page-forward'); if (await f.isDisabled()) break; await f.click(); await page.waitForTimeout(900); at++ }
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${out}/${lang}-${width}-${story}-p${t}.jpg`, type: 'jpeg', quality: 82 })
  console.log('shot', lang, width, story, t, await page.getByTestId('page-text').first().getAttribute('data-font-size').catch(() => ''))
}
await b.close()
