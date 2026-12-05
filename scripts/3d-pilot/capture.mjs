/**
 * Screenshots and frames of the 3D pilot from the lab page, in a real browser (Chromium, software WebGL).
 *   node scripts/3d-pilot/capture.mjs <base url of the dev server> <out dir>
 * Writes front / three-quarter / side / back stills, a mid-wave and a mid-dance still, and numbered frames of a
 * turn, a wave and a dance for ffmpeg to join into a clip.
 */
import { mkdirSync } from 'node:fs'
import { chromium } from '@playwright/test'

const [base, out] = process.argv.slice(2)
mkdirSync(`${out}/frames`, { recursive: true })
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 540, height: 720 }, deviceScaleFactor: 1.5 })
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message))
page.on('console', (m) => m.type() === 'error' && console.log('console error', m.text()))
await page.goto(`${base}lab/pilot3d?qa=1&t=0`, { waitUntil: 'networkidle' })
await page.waitForSelector('[data-pilot=ready]', { timeout: 120_000 })
const stage = page.locator('[data-pilot]')
const set = async (s) => {
  await page.evaluate((s) => window.__pilot.set(s), s)
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(r)))))
}
const shot = (name) => stage.screenshot({ path: `${out}/${name}.png` })

for (const [name, s] of Object.entries({
  'maya-front': { act: 'idle', time: 0, yawDeg: 0 },
  'maya-threequarter': { act: 'idle', time: 0, yawDeg: -35 },
  'maya-side': { act: 'idle', time: 0, yawDeg: -90 },
  'maya-back': { act: 'idle', time: 0, yawDeg: 180 },
  'maya-wave': { act: 'wave', time: 1.25, yawDeg: 0 },
  'maya-wave-threequarter': { act: 'wave', time: 1.25, yawDeg: -30 },
  'maya-dance': { act: 'dance', time: 1.55, yawDeg: 0 },
  'maya-dance-2': { act: 'dance', time: 2.05, yawDeg: 20 },
})) {
  await set(s)
  await shot(name)
}

if (!process.argv.includes('--stills')) {
  const FPS = 20
  let n = 0
  const frame = async (s) => (await set(s), stage.screenshot({ path: `${out}/frames/f${String(n++).padStart(4, '0')}.png` }))
  for (let i = 0; i < FPS * 3; i++) await frame({ act: 'idle', time: i / FPS, yawDeg: (i / (FPS * 3)) * 360 })
  for (let i = 0; i < FPS * 2.8; i++) await frame({ act: 'wave', time: i / FPS, yawDeg: 0 })
  for (let i = 0; i < FPS * 3.7; i++) await frame({ act: 'dance', time: i / FPS, yawDeg: 0 })
  console.log('frames', n)
}
await browser.close()
