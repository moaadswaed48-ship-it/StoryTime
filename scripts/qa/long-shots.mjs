// Photographs a whole long page screen by screen (after scrolling it once so lazy parts load).
//   node scripts/qa/long-shots.mjs <url> <out prefix> <width>
import { chromium, devices } from '@playwright/test'
const [url, out, widthS] = process.argv.slice(2); const width = Number(widthS)
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const ctx = await b.newContext(width < 700 ? { ...devices['iPhone 13'], viewport: { width, height: 844 }, deviceScaleFactor: 1 } : { viewport: { width, height: 900 } })
const page = await ctx.newPage(); await page.goto(url, { waitUntil: 'load' }); await page.waitForTimeout(1500)
const h = await page.evaluate(() => document.documentElement.scrollHeight)
for (let y = 0; y < h; y += 700) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(350) }
await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400)
let i = 0
for (let y = 0; y < h; y += 844) { await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(500); await page.screenshot({ path: `${out}-${String(i++).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 75 }) }
console.log('shots', i, 'height', h); await b.close()
