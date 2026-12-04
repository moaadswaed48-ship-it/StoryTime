import { chromium } from '@playwright/test'
const out = 'qa/out/landing-fix-3dec'
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
for (const w of [390, 768, 1440]) for (const l of ['en', 'ar']) {
  const h = w === 1440 ? 900 : w === 768 ? 1024 : 844
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1, isMobile: w < 500, hasTouch: w < 500 })
  const p = await ctx.newPage()
  p.on('pageerror', (e) => console.log('PAGEERROR', e.message))
  await p.goto(`http://localhost:4881/StoryTime/next/${l}/`, { waitUntil: 'load' })
  await p.waitForTimeout(4000)
  await p.screenshot({ path: `${out}/${l}-${w}-top.jpg`, type: 'jpeg', quality: 75 })
  await ctx.close()
  // The "Read" card with motion off, so the deck is laid out flat and its words can be read.
  const c2 = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: w < 500 ? 2 : 1, reducedMotion: 'reduce' })
  const q = await c2.newPage()
  await q.goto(`http://localhost:4881/StoryTime/next/${l}/`, { waitUntil: 'load' })
  await q.waitForTimeout(1500)
  const read = q.locator('.lp-part').first()
  await read.scrollIntoViewIfNeeded(); await q.waitForTimeout(600)
  await q.screenshot({ path: `${out}/${l}-${w}-read-card.jpg`, type: 'jpeg', quality: 75 })
  await c2.close()
}
await b.close()
