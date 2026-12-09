/**
 * Pictures of the 3D family from the lab page, in a real browser (Chromium, software WebGL).
 *   node scripts/3d-pilot/capture.mjs <base url of the dev server> views  <out dir> [--ids=a,b]
 *       <id>-front|threeq|side|back.png and <id>-turn.jpg (the four side by side)
 *   node scripts/3d-pilot/capture.mjs <base> acts   <out dir> [--ids=a,b] [--acts=wave,bow]
 *       <id>-acts.jpg: every gesture at its best moment, one sheet per character
 *   node scripts/3d-pilot/capture.mjs <base> stills
 *       src/family3d/stills/<id>-<gesture>.webp, the pictures shown without WebGL. RUN AGAIN after a model or
 *       a gesture changes.
 *   node scripts/3d-pilot/capture.mjs <base> frames <out dir> --ids=a,b,c --act=wave
 *       numbered frames of each listed character doing one gesture, for ffmpeg to join into a clip
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const [base, what, outArg] = process.argv.slice(2)
const opt = Object.fromEntries(process.argv.slice(4).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')))
const root = fileURLToPath(new URL('../..', import.meta.url))
const out = what === 'stills' ? `${root}src/family3d/stills` : outArg
mkdirSync(out, { recursive: true })
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const page = await browser.newPage({ viewport: { width: 480, height: 900 }, deviceScaleFactor: what === 'stills' ? 1.25 : 1.5 })
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message))
page.on('console', (m) => m.type() === 'error' && console.log('console error', m.text()))
await page.goto(`${base}lab/pilot3d?qa=1`, { waitUntil: 'networkidle' })
await page.waitForFunction(() => window.__family?.ready(), null, { timeout: 180_000 })
const info = await page.evaluate(() => ({ ids: window.__family.ids, acts: window.__family.acts, seconds: window.__family.seconds }))
const ids = opt.ids ? opt.ids.split(',') : info.ids
const acts = opt.acts ? opt.acts.split(',') : info.acts
const show = (id, act, t, yaw) => page.evaluate(([i, a, t, y]) => window.__family.show(i, a, t ?? undefined, y), [id, act, t ?? null, yaw ?? 0])
const png = async () => Buffer.from((await page.evaluate(() => window.__family.shot('image/png'))).split(',')[1], 'base64')
const stage = page.locator('.fam__stage')
/** Lays pictures out in rows on one sheet and saves it as a JPEG. */
async function sheet(file, rows, width = 300) {
  const p = await browser.newPage({ viewport: { width: 100, height: 100 } })
  const cell = (c) => `<figure style="margin:0;position:relative"><img src="data:image/png;base64,${c.png.toString('base64')}" style="width:${width}px;display:block"><figcaption style="position:absolute;left:6px;top:4px;color:#fff;font:600 13px system-ui">${c.label ?? ''}</figcaption></figure>`
  await p.setContent(`<body style="margin:0;background:#12292c"><div id="s" style="display:inline-block">${rows.map((r) => `<div style="display:flex">${r.map(cell).join('')}</div>`).join('')}</div></body>`)
  await p.locator('#s').screenshot({ path: file, type: 'jpeg', quality: 88 })
  await p.close()
}

if (what === 'views') {
  for (const id of ids) {
    const cells = []
    for (const [name, yaw] of [['front', 0], ['threeq', -35], ['side', -90], ['back', 180]]) {
      await show(id, 'idle', 0, yaw)
      const b = await stage.screenshot()
      writeFileSync(`${out}/${id}-${name}.png`, b)
      cells.push({ png: b, label: `${id} ${name}` })
    }
    await sheet(`${out}/${id}-turn.jpg`, [cells])
    console.log('views', id)
  }
} else if (what === 'acts') {
  for (const id of ids) {
    const cells = []
    for (const act of acts) {
      await show(id, act)
      cells.push({ png: await stage.screenshot(), label: act })
    }
    const rows = []
    for (let i = 0; i < cells.length; i += 6) rows.push(cells.slice(i, i + 6))
    await sheet(`${out}/${id}-acts.jpg`, rows, 240)
    console.log('acts', id)
  }
} else if (what === 'stills') {
  const pending = []
  for (const id of ids)
    for (const act of acts) {
      await show(id, act)
      const data = await page.evaluate(() => window.__family.shot('image/webp'))
      // kept in memory until the end: writing into src/ while the page is open would make it reload
      pending.push([`${out}/${id}-${act}.webp`, Buffer.from(data.split(',')[1], 'base64')])
    }
  await page.close()
  for (const [file, bytes] of pending) writeFileSync(file, bytes)
  console.log('stills', pending.length, 'bytes', pending.reduce((n, p) => n + p[1].length, 0))
} else if (what === 'frames') {
  const FPS = 20
  const act = opt.act ?? 'wave'
  let n = 0
  for (const id of ids) {
    const span = info.seconds[act]
    for (let i = 0; i < FPS * 0.6; i++) (await show(id, 'idle', i / FPS, -25 + (25 * i) / (FPS * 0.6))), writeFileSync(`${out}/f${String(n++).padStart(4, '0')}.png`, await stage.screenshot())
    for (let i = 0; i <= FPS * span; i++) (await show(id, act, i / FPS, 0)), writeFileSync(`${out}/f${String(n++).padStart(4, '0')}.png`, await stage.screenshot())
  }
  console.log('frames', n)
}
void png
await browser.close()
