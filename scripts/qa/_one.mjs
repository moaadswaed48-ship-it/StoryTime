import { chromium } from '@playwright/test'
const [url, out, w, h, y = '0', rm = ''] = process.argv.slice(2)
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: +w < 500 ? 2 : 1, reducedMotion: rm ? 'reduce' : 'no-preference' })
p.on('pageerror', (e) => console.log('PAGEERROR', e.message)); p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text()))
await p.goto(url); await p.waitForTimeout(3500)
if (+y) { await p.evaluate(async (to) => { for (let i = 1; i <= 20; i++) { scrollTo(0, (to * i) / 20); await new Promise((r) => setTimeout(r, 40)) } }, +y); await p.waitForTimeout(3500) }
await p.screenshot({ path: out, type: 'jpeg', quality: 80 }); await b.close()
