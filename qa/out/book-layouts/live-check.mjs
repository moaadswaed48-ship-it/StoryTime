// Opens the published preview's B03 reader on a 390 px phone and lists the layout each page uses there.
//   node qa/out/book-layouts/live-check.mjs        (screenshots: qa/out/book-layouts/live/)
import { chromium } from '@playwright/test'
const BASE = 'https://moaadswaed48-ship-it.github.io/StoryTime/next/'
const OUT = new URL('./live/', import.meta.url).pathname
const proxy = process.env.HTTPS_PROXY || process.env.https_proxy
const b = await chromium.launch(proxy ? { proxy: { server: proxy } } : {})
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: false })
const page = await ctx.newPage()
const seen = []
for (const lang of ['en', 'ar']) {
  for (let n = 1; n <= 13; n++) {
    await page.goto(`${BASE}${lang}/app/story/b03/read/?page=${n}`, { waitUntil: 'load' })
    const text = page.locator(`[data-page-no="${n}"]:not([data-testid="reader"]) [data-testid="page-text"]`).first()
    await text.waitFor({ state: 'visible', timeout: 30000 })
    await page.waitForTimeout(700)
    seen.push(`${lang} p${n}: ${await text.getAttribute('data-layout')}`)
    if ([2, 4, 6, 12].includes(n)) await page.screenshot({ path: `${OUT}${lang}-390-p${String(n).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 84 })
  }
}
console.log(seen.join('\n'))
await b.close()
