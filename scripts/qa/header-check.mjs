// Measures the public header for a signed-out visitor: nothing may be cut off at phone widths, in any language.
//   node scripts/qa/header-check.mjs <base url ending in /> [out folder]
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
const [base, out] = process.argv.slice(2)
if (out) mkdirSync(out, { recursive: true })
const b = await chromium.launch()
let bad = 0
for (const lang of ['ar', 'he', 'en', 'da']) for (const width of [320, 360, 390, 768, 1440]) {
  const page = await b.newPage({ viewport: { width, height: 700 }, deviceScaleFactor: 2 })
  await page.goto(`${base}${lang}/`, { waitUntil: 'load' })
  await page.waitForTimeout(700)
  const m = await page.evaluate(() => {
    const h = document.querySelector('header [data-testid="brand"]').parentElement
    const kids = [...h.querySelectorAll('a, button')].filter((e) => e.getBoundingClientRect().width)
    const xs = kids.map((e) => e.getBoundingClientRect())
    return { min: Math.min(...xs.map((r) => r.left)), max: Math.max(...xs.map((r) => r.right)), w: innerWidth, sideways: document.documentElement.scrollWidth - innerWidth }
  })
  const ok = m.min >= 0 && m.max <= m.w && m.sideways <= 0
  if (!ok) bad++
  console.log(`${lang} ${width}: ${ok ? 'ok' : 'CUT OFF'} (${Math.round(m.min)} to ${Math.round(m.max)} of ${m.w})`)
  if (out) await page.screenshot({ path: `${out}/header-${lang}-${width}.png`, clip: { x: 0, y: 0, width, height: 110 } })
  await page.close()
}
await b.close()
process.exit(bad ? 1 : 0)
