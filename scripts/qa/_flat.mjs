import { chromium } from '@playwright/test'
const b = await chromium.launch({ args: ['--disable-gpu', '--disable-software-rasterizer', '--disable-webgl', '--disable-webgl2'] })
const p = await b.newPage({ viewport: { width: 1440, height: 900 } })
p.on('pageerror', (e) => console.log('PAGEERROR', e.message))
await p.goto('http://localhost:4872/StoryTime/next/ar/'); await p.waitForTimeout(2500)
await p.locator('.lp-stage').scrollIntoViewIfNeeded(); await p.evaluate(() => scrollBy(0, 250)); await p.waitForTimeout(5000)
console.log('sari', await p.locator('.lp-sari__stage').getAttribute('data-sari'), 'figures', await p.locator('[data-hero-mode]').getAttribute('data-hero-mode'))
await p.screenshot({ path: process.argv[2], type: 'jpeg', quality: 80 }); await b.close()
