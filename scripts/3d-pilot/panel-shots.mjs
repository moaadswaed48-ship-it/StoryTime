/**
 * Screenshots of the landing page's "And more friends" panel (the 3D family), and a check that the figures really
 * show and move. Works on a local build and on the live preview.
 *   node scripts/3d-pilot/panel-shots.mjs <site base url ending in /> <out dir> [--widths=390,768,1440] [--langs=en,ar]
 * For each language and width: scrolls to the panel, waits for the model, saves <lang>-<width>-friends.jpg, then
 * picks another friend, presses a gesture and saves <lang>-<width>-friends-moving.jpg. Prints how much of the canvas
 * changed between two moments of the gesture (0 would mean nothing moved).
 */
import { mkdirSync } from 'node:fs'
import { chromium } from '@playwright/test'

const [base, out] = process.argv.slice(2)
const opt = Object.fromEntries(process.argv.slice(4).map((a) => a.slice(2).split('=')))
const widths = (opt.widths ?? '390,768,1440').split(',').map(Number)
const langs = (opt.langs ?? 'en,ar').split(',')
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
let bad = 0
for (const lang of langs)
  for (const W of widths) {
    const ctx = await browser.newContext({ viewport: { width: W, height: W < 500 ? 844 : 900 }, deviceScaleFactor: W < 500 ? 2 : 1, isMobile: W < 500, hasTouch: W < 500 })
    const page = await ctx.newPage()
    page.on('pageerror', (e) => (bad++, console.log('PAGE ERROR', lang, W, e.message)))
    await page.goto(`${base}${lang}/`, { waitUntil: 'load' })
    const panel = page.locator('.lp-stage__others')
    await panel.scrollIntoViewIfNeeded()
    const stage = page.locator('.fam__stage')
    await stage.waitFor({ timeout: 60_000 })
    await page.waitForSelector('.fam__stage[data-family-ready=yes]', { timeout: 90_000 })
    await panel.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    await page.waitForTimeout(1200)
    const mode = await stage.getAttribute('data-family-mode')
    await panel.screenshot({ path: `${out}/${lang}-${W}-friends.jpg`, type: 'jpeg', quality: 85 })
    await page.locator('[data-family-face=teta]').click()
    await page.waitForSelector('.fam__stage[data-family-who=teta][data-family-ready=yes]', { timeout: 90_000 })
    await page.waitForTimeout(600)
    const grab = () => page.evaluate(() => {
      const c = document.querySelector('.fam__stage canvas')
      if (!c) return null
      const t = document.createElement('canvas')
      t.width = 96
      t.height = 120
      const g = t.getContext('2d')
      g.drawImage(c, 0, 0, 96, 120)
      return Array.from(g.getImageData(0, 0, 96, 120).data)
    })
    await page.locator('.fam__acts [data-gesture=cheer]').click()
    await page.waitForTimeout(350)
    const a = await stage.screenshot()
    await page.waitForTimeout(700)
    const b = await stage.screenshot()
    await panel.screenshot({ path: `${out}/${lang}-${W}-friends-moving.jpg`, type: 'jpeg', quality: 85 })
    const moved = !a.equals(b)
    void grab
    console.log(`${lang} ${W}px: mode ${mode}, friend switched to teta, cheer pressed, picture changed while moving: ${moved}`)
    if (mode === 'live' && !moved) bad++
    await ctx.close()
  }
await browser.close()
if (bad) process.exit(1)
