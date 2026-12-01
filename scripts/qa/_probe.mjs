import { chromium } from '@playwright/test'
const b = await chromium.launch()
for (const rm of ['reduce', 'no-preference']) {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: rm })
  await p.goto('http://localhost:4872/StoryTime/next/en/'); await p.waitForTimeout(5000)
  console.log(rm, await p.evaluate(() => [...document.querySelectorAll('.lp-bf, .lp-hero__pin, .lp-hero__lead')].map((e) => { const r = e.getBoundingClientRect(); return [e.className.slice(0, 22), Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)].join(' ') })))
  await p.close()
}
await b.close()
