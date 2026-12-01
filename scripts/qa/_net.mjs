import { chromium } from '@playwright/test'
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75 })
const rows = []
p.on('response', async (r) => { try { const body = await r.body(); rows.push([body.length, r.url().split('/').pop()]) } catch {} })
await p.goto('http://localhost:4873/en/'); await p.waitForTimeout(5000)
rows.sort((a, b) => b[0] - a[0]); console.log(rows.slice(0, 22).map((r) => r.join(' ')).join('\n')); console.log('total', rows.reduce((s, r) => s + r[0], 0))
await b.close()
