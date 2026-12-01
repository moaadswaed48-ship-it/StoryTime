// usage: node shots.mjs <url> <outPrefix> <width> [height] [stepFrac] [maxShots]
import { chromium } from '@playwright/test'
import fs from 'node:fs'
const [url, out, w, h = '844', step = '0.85', max = '40'] = process.argv.slice(2)
const W = +w, H = +h
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: W < 500 ? 2 : 1, isMobile: W < 500, hasTouch: W < 500 })
const p = await ctx.newPage()
p.on('pageerror', (e) => console.log('PAGEERROR', e.message))
await p.goto(url, { waitUntil: 'load' })
await p.waitForTimeout(4500)
fs.mkdirSync(out.replace(/\/[^/]*$/, ''), { recursive: true })
let n = 0, y = 0
for (;;) {
  await p.screenshot({ path: `${out}-${String(n).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 72 })
  n++
  const total = await p.evaluate(() => document.documentElement.scrollHeight)
  if (y + H >= total - 2 || n >= +max) { console.log('shots', n, 'height', total); break }
  y = Math.min(y + Math.round(H * +step), total - H)
  // smooth-ish scroll so scrubbed timelines pass through
  await p.evaluate(async (to) => { const from = scrollY; for (let i = 1; i <= 12; i++) { scrollTo(0, from + ((to - from) * i) / 12); await new Promise((r) => setTimeout(r, 40)) } }, y)
  await p.waitForTimeout(1300)
}
await b.close()
