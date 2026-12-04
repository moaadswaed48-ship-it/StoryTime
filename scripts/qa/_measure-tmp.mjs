import { chromium } from '@playwright/test'
const port = process.argv[2]
const b = await chromium.launch()
for (const w of [390, 768, 1440]) for (const l of ['en','ar','he','da']) {
  const p = await (await b.newContext({ viewport: { width: w, height: 844 }, isMobile: w<500, hasTouch: w<500 })).newPage()
  await p.goto(`http://localhost:${port}/StoryTime/next/${l}/`, { waitUntil: 'load' })
  await p.waitForTimeout(800)
  const r = await p.evaluate(() => {
    const h = document.querySelector('.lp header')?.getBoundingClientRect()
    const note = document.querySelector('[data-testid=test-mode]')?.getBoundingClientRect()
    const hero = document.querySelector('#main h1')?.getBoundingClientRect()
    const img = document.querySelector('#main img')?.getBoundingClientRect()
    const small = [...document.querySelectorAll('.lp header a, .lp header button, .lp header summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.height<44)}).map(e=>e.textContent.trim().slice(0,15)+':'+Math.round(e.getBoundingClientRect().height))
    return { header: Math.round(h?.height), note: Math.round(note?.height ?? 0), h1Top: Math.round(hero?.top), h1Bottom: Math.round(hero?.bottom), imgTop: Math.round(img?.top), scrollW: document.documentElement.scrollWidth, small }
  })
  console.log(w, l, JSON.stringify(r))
}
await b.close()
