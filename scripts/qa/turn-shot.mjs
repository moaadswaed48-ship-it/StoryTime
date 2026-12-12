// Photographs a book in the middle of a page turn (the page painted for the turn must match the resting page).
//   node scripts/qa/turn-shot.mjs <base url ending in /> <out file> [lang] [story]
import { chromium } from '@playwright/test'
const [base, out, lang = 'en', story = 'b01'] = process.argv.slice(2)
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await b.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto(`${base}${lang}/app/story/${story}/read/`, { waitUntil: 'load' })
await page.waitForSelector('[data-testid="title-page"]', { timeout: 30000 })
await page.waitForTimeout(2000)
console.log('mode', await page.getByTestId('reader').getAttribute('data-mode'))
await page.getByTestId('page-forward').click()
await page.waitForTimeout(1500)
await page.getByTestId('page-forward').click()
await page.waitForTimeout(330)
await page.screenshot({ path: out, type: 'jpeg', quality: 85 })
await b.close()
