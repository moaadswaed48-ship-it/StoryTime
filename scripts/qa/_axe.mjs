import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
const b = await chromium.launch()
for (const [lang, w] of [['en', 390], ['ar', 1440]]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } }); const p = await ctx.newPage()
  await p.goto(`http://localhost:4872/StoryTime/next/${lang}/`); await p.waitForTimeout(2500)
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)) } scrollTo(0, 0) }); await p.waitForTimeout(1500)
  const r = await new AxeBuilder({ page: p }).analyze()
  for (const v of r.violations) console.log(lang, w, v.id, v.impact, v.nodes.length, v.nodes.slice(0, 4).map((n) => n.target.join(' ') + ' :: ' + (n.any[0]?.message ?? '').slice(0, 140)).join('\n   '))
  await ctx.close()
}
await b.close()
