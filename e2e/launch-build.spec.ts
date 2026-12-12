import { type ChildProcess, spawn, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { expect, test } from '@playwright/test'
import { dirOf, LANGS, type Lang } from '../src/i18n/config.ts'
import { absoluteUrl, alternates, prerenderPaths } from '../src/seo/paths.ts'
import { builtFiles, hits, mediaHits, storyLines, storyMediaHashes } from './story-scan.ts'

/**
 * The launch build (launch check, 12 Dec 2026): built the way the launch site is built (base "/", a real-looking
 * address, Supabase set to a stand-in that is never contacted, no NOINDEX) into a temp folder OUTSIDE the project with
 * no node_modules near it (this used to fail at the pre-render step with "Internal Server Error"), then served by
 * scripts/qa/serve-cloudflare.mjs the way Cloudflare serves it. Checks: the refusals, the files (no story text,
 * pictures, recordings, films, test backend, demo account or test hooks), search and sharing tags, the host layout
 * (404 status, the app's addresses, headers), the content policy, and what a browser fetches on a visit.
 * LAUNCH_BUILD_DIR=<dir> checks an existing launch build instead of making one (its client/ folder is served).
 */
const ORIGIN = 'https://storytime.example'
const PORT = Number(process.env.LAUNCH_PORT ?? 4392)
const LOCAL = `http://localhost:${PORT}`
const OUT = 'qa/out/launch-12dec'
const STAND_IN = { VITE_SUPABASE_URL: 'https://example.invalid', VITE_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_stand_in' }

test.describe.configure({ mode: 'serial', timeout: 600_000 })
test.beforeEach(({}, info) => test.skip(info.project.name !== 'phone', 'one launch build, checked once at phone size'))

let made = ''
let root = ''
let server: ChildProcess | undefined

/** Runs `npm run build` with these settings; returns the exit status and everything it printed. */
function build(env: Record<string, string>, timeout = 540_000) {
  const clean = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(VITE_|SITE_ORIGIN$|NOINDEX$|BASE_PATH$|BUILD_DIR$|DEMO_ACCOUNT$|SAMPLE_STORIES$|LAB$)/.test(k)))
  const r = spawnSync('npm', ['run', 'build'], { env: { ...clean, ...env }, encoding: 'utf8', timeout })
  return { status: r.status, out: `${r.stdout}\n${r.stderr}` }
}

test.beforeAll(async ({}, info) => {
  if (info.project.name !== 'phone') return
  test.setTimeout(600_000) // the build itself, while the rest of the suite runs beside it
  mkdirSync(OUT, { recursive: true })
  root = process.env.LAUNCH_BUILD_DIR ?? ''
  if (!root) {
    made = mkdtempSync(join(tmpdir(), 'storytime-launch-'))
    root = join(made, 'build')
    // DEMO_ACCOUNT=1 as the preview sets it: a launch build must still leave the demo account out.
    const r = build({ ...STAND_IN, BASE_PATH: '/', SITE_ORIGIN: ORIGIN, BUILD_DIR: root, DEMO_ACCOUNT: '1' })
    expect(r.out, 'the pre-render step').not.toContain('Internal Server Error')
    expect(r.status, r.out.slice(-3000)).toBe(0)
  }
  server = spawn('node', ['scripts/qa/serve-cloudflare.mjs', `--port=${PORT}`], { env: { ...process.env, BUILD_DIR: root }, stdio: 'pipe' })
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(`${LOCAL}/robots.txt`)).ok) return
    } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 200))
  }
  throw new Error('serve-cloudflare did not start')
})

test.afterAll(() => {
  server?.kill()
  if (made) rmSync(made, { recursive: true, force: true })
})

const client = () => join(root, 'client')
const pageFile = (p: string) => join(client(), p === '/' ? 'index.html' : `${p.slice(1)}/index.html`)
const local = (p: string) => (p === '/' ? '/' : `${p}/`)

test('refusals: a launch build with no real address is refused, in plain words, before anything is built', () => {
  const dir = mkdtempSync(join(tmpdir(), 'storytime-refused-'))
  try {
    for (const origin of [undefined, 'https://moaadswaed48-ship-it.github.io']) {
      const r = build({ ...STAND_IN, BASE_PATH: '/', BUILD_DIR: join(dir, 'b'), ...(origin ? { SITE_ORIGIN: origin } : {}) }, 180_000)
      expect(r.status, origin ?? 'no SITE_ORIGIN').not.toBe(0)
      expect(r.out).toContain('Launch build refused: set SITE_ORIGIN to the real address (for example https://storytime.co.il), or NOINDEX=1 for a hidden preview.')
      expect(existsSync(join(dir, 'b', 'client'))).toBe(false)
    }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})

test('files: no story text, story media, test backend, demo account, test hooks or test payment page in any built file', () => {
  const files = builtFiles(client())
  expect(files.filter((f) => f.path.endsWith('.js')).length).toBeGreaterThan(20)
  const lines = storyLines()
  expect(lines.length).toBeGreaterThan(1000)
  expect(hits(files, lines)).toEqual([])
  // No story picture, recording or film either, under any name (compared by their bytes).
  const media = storyMediaHashes()
  expect(media.size).toBeGreaterThan(10)
  expect(mediaHits(client(), media)).toEqual([])
  // The test-mode backend's keys, the preview's demo account (address, password, owner id, refusal code), the reader's
  // test hook, the film studio hook and the 3D family's hook, and the lab. (The checkout still names the test payment
  // provider until the owner's payment company is connected; the database refuses test payments unless switched on,
  // and the test payment page is a not-found page in this build: see the visit to /en/app/test-pay/ below.)
  for (const marker of ['storytime.dev.clockOffsetMs', 'storytime.local.content.v1', 'storytime.local.session', 'demo@storytime.test', 'storytime2026', '00000000-0000-4000-8000-00000000de01', 'demo_read_only', '__reader', '__film', '__family']) {
    expect(files.filter((f) => f.text.includes(marker)).map((f) => f.path), marker).toEqual([])
  }
  // The test payment page's own screen is not in the build (the address shows the not-found page instead).
  expect(files.filter((f) => /testid["'`]?\s*[:,]\s*["'`]test-pay/.test(f.text)).map((f) => f.path), 'test payment page').toEqual([])
  expect(existsSync(join(client(), 'lab'))).toBe(false)
  // The build's own server half and the node_modules link stay beside client/, never inside what is published.
  expect(readdirSync(client()).filter((f) => /node_modules|server/.test(f))).toEqual([])
})

test('placeholders: nothing unfinished in any page unless it is visibly marked', () => {
  for (const p of prerenderPaths()) {
    const html = readFileSync(pageFile(p), 'utf8')
    // The words a visitor sees: no scripts, styles or tags.
    const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')
    expect(text, p).not.toMatch(/lorem|ipsum|example\.(com|invalid)/i)
    expect(text, p).not.toMatch(/\bTODO\b|\bTBD\b|FIXME|\[\[|\]\]|\bXXX\b|\bundefined\b|\bNaN\b|\bnull\b|\{\w+\}/)
  }
})

test('search: robots.txt invites crawling of the public pages only and names the sitemap; the sitemap lists every public page', async ({ request }) => {
  const robots = await (await request.get(`${LOCAL}/robots.txt`)).text()
  expect(robots).toContain('Allow: /\n')
  for (const l of LANGS) expect(robots).toContain(`Disallow: /${l}/app/\nDisallow: /${l}/auth/`)
  expect(robots).toContain(`Sitemap: ${ORIGIN}/sitemap.xml`)
  const xml = await (await request.get(`${LOCAL}/sitemap.xml`)).text()
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]!)
  expect([...locs].sort()).toEqual(prerenderPaths().filter((p) => p !== '/').map((p) => absoluteUrl(ORIGIN, '/', local(p))).sort())
})

test('search and sharing: every page has its language, one canonical, reciprocal hreflang, its own title and description, no noindex', () => {
  const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1]
  const titles = new Map<string, string>()
  const descriptions = new Map<string, string>()
  for (const p of prerenderPaths()) {
    const html = readFileSync(pageFile(p), 'utf8')
    const lang = (p.split('/')[1] || 'ar') as Lang
    if (p !== '/') expect(html, p).toContain(`<html lang="${lang}" dir="${dirOf(lang)}">`)
    expect(html, p).not.toMatch(/name="robots"[^>]*noindex/)
    const canon = [...html.matchAll(/<link[^>]*rel="canonical"[^>]*>/g)].map((m) => attr(m[0], 'href'))
    expect(canon, p).toEqual([absoluteUrl(ORIGIN, '/', local(p))])
    const page = p === '/' ? '' : p.split('/').slice(2).join('/')
    const alts = [...html.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)].map((m) => ({ hrefLang: attr(m[0], 'hreflang')!, href: attr(m[0], 'href')! }))
    expect(alts, p).toEqual(alternates(ORIGIN, '/', page))
    expect(alts.map((a) => a.hrefLang).sort(), p).toEqual([...LANGS, 'x-default'].sort())
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? ''
    expect(title.length, p).toBeGreaterThan(3)
    if (p === '/') continue
    const desc = html.match(/<meta name="description" content="([^"]{20,})"/)?.[1] ?? ''
    expect(desc, p).not.toBe('')
    expect(html, p).toContain(`<meta property="og:url" content="${absoluteUrl(ORIGIN, '/', local(p))}"/>`)
    // Each page has its own title and description (no two pages share one, in any language).
    expect(titles.get(title), `${p} has the same title as ${titles.get(title)}`).toBeUndefined()
    expect(descriptions.get(desc), `${p} has the same description as ${descriptions.get(desc)}`).toBeUndefined()
    titles.set(title, p)
    descriptions.set(desc, p)
  }
})

test('host layout: folder addresses, the app, unknown addresses (404), host files hidden, text compressed', async ({ request }) => {
  const get = (path: string) => request.get(`${LOCAL}${path}`, { maxRedirects: 0, headers: { 'accept-encoding': 'br, gzip' } })
  expect((await get('/en/plans')).status()).toBe(308)
  const plans = await get('/en/plans/')
  expect(plans.status()).toBe(200)
  expect(plans.headers()['content-encoding']).toBe('br')
  // The signed-in app and the email-link pages are drawn in the browser: their addresses get the app with 200.
  for (const path of ['/en/app/', '/ar/app/library/', '/he/app/story/b03/read', '/da/auth/confirm/']) {
    const r = await get(path)
    expect(r.status(), path).toBe(200)
    expect(await r.text(), path).toContain('"isSpaMode":true')
  }
  // Unknown public addresses: status 404, and the not-found page (drawn in the visitor's language by the app).
  for (const path of ['/en/no-such-page/', '/ar/legal/nothing/', '/xx/', '/nothing.js']) {
    const r = await get(path)
    expect(r.status(), path).toBe(404)
  }
  for (const path of ['/_headers', '/_redirects']) expect((await get(path)).status(), path).toBe(404)
})

test('security headers on every response, and a content policy in every page that allows exactly its own inline scripts', async ({ request }) => {
  for (const path of ['/', '/en/', '/ar/plans/', '/en/app/library/', '/en/no-such-page/']) {
    const h = (await request.get(`${LOCAL}${path}`, { maxRedirects: 0 })).headers()
    expect(h['content-security-policy'], path).toBe("frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'")
    expect(h['x-frame-options'], path).toBe('DENY')
    expect(h['x-content-type-options'], path).toBe('nosniff')
    expect(h['referrer-policy'], path).toBe('strict-origin-when-cross-origin')
    expect(h['permissions-policy'], path).toContain('camera=()')
    expect(h['strict-transport-security'], path).toBe('max-age=31536000')
  }
  const asset = readdirSync(join(client(), 'assets')).find((f) => f.endsWith('.js'))!
  expect((await request.get(`${LOCAL}/assets/${asset}`)).headers()['cache-control']).toBe('public, max-age=31536000, immutable')
  const pages: string[] = []
  const walk = (dir: string) => readdirSync(dir).forEach((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : f.endsWith('.html') && pages.push(join(dir, f))))
  walk(client())
  expect(pages.length).toBe(prerenderPaths().length + 2) // the pages, the app's start page and 404.html
  for (const f of pages) {
    const html = readFileSync(f, 'utf8')
    const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"\/>/)?.[1] ?? ''
    expect(csp, f).toContain("default-src 'self'")
    expect(csp, f).toContain(`connect-src 'self' blob: data: https://example.invalid wss://example.invalid`)
    // The policy comes before the first script that can run.
    expect(html.indexOf('http-equiv="Content-Security-Policy"'), f).toBeLessThan(html.search(/<script(?![^>]*ld\+json)/))
    const inline = [...html.matchAll(/<script(\s[^>]*)?>([\s\S]*?)<\/script>/g)].filter((m) => !/src=|ld\+json/.test(m[1] ?? '')).map((m) => m[2]!)
    expect(inline.length, f).toBeGreaterThan(0)
    const allowed = [...csp.matchAll(/'sha256-([^']+)'/g)].map((m) => m[1])
    for (const s of inline) expect(allowed, f).toContain(createHash('sha256').update(s).digest('base64'))
    expect(csp, f).not.toMatch(/'unsafe-eval'|script-src[^;]*'unsafe-inline'/)
  }
})

/** Visit a page like a parent on a phone (scrolling to the end, so lazy parts such as the 3D family load). */
const VISITS = ['/en/', '/ar/', '/he/plans/', '/en/legal/privacy/', '/da/sign-in/', '/en/no-such-page/', '/en/app/test-pay/']

for (const path of VISITS) {
  test(`visit ${path}: every request stays on the site (no third party, no plain http), no content-policy violation`, async ({ page }) => {
    const log: { url: string; type: string; status?: number }[] = []
    const violations: string[] = []
    page.on('request', (r) => log.push({ url: r.url(), type: r.resourceType() }))
    page.on('response', (r) => { const e = log.find((l) => l.url === r.url() && l.status === undefined); if (e) e.status = r.status() })
    page.on('console', (m) => /Content Security Policy|Content-Security-Policy/i.test(m.text()) && violations.push(m.text()))
    page.on('pageerror', (e) => violations.push(`page error: ${e}`))
    await page.addInitScript(() => document.addEventListener('securitypolicyviolation', (e) => console.error(`Content Security Policy: ${e.violatedDirective} ${e.blockedURI}`)))
    await page.goto(`${LOCAL}${path}`)
    await page.waitForLoadState('networkidle')
    for (let y = 0; y < 30; y++) {
      const done = await page.evaluate(() => { scrollBy(0, innerHeight * 0.8); return scrollY + innerHeight >= document.documentElement.scrollHeight - 2 })
      await page.waitForTimeout(250)
      if (done) break
    }
    await page.waitForLoadState('networkidle')
    await page.waitForTimeout(1500)
    if (path.includes('no-such-page')) await expect(page.getByTestId('not-found')).toBeVisible()
    // Signed out, the test payment address sends the visitor to sign in like every app address; signed in, it is the
    // not-found page (its page code is left out of this build: see the files check).
    if (path.includes('/app/test-pay/')) await expect(page).toHaveURL(/\/en\/sign-in\/\?next=/)
    await expect(page.getByTestId('test-pay')).toHaveCount(0)
    writeFileSync(join(OUT, `network${path.replace(/\/+/g, '-').replace(/-$/, '')}.json`), JSON.stringify({ page: path, requests: log }, null, 1))
    // The one address outside the site a page may call is the site's own backend (Supabase; here the stand-in
    // https://example.invalid, which never answers): the public prices on home and plans. Nothing else.
    const offSite = log.filter((l) => !l.url.startsWith(`${LOCAL}/`) && !/^(data|blob):/.test(l.url) && !l.url.startsWith(`${STAND_IN.VITE_SUPABASE_URL}/`))
    expect(offSite.map((l) => l.url)).toEqual([])
    expect(log.filter((l) => l.url.startsWith('http://') && !l.url.startsWith(LOCAL))).toEqual([])
    expect(violations).toEqual([])
    expect(log.length).toBeGreaterThan(5)
  })
}

test('the 3D family loads on the landing page under the content policy (its WebAssembly decoder is allowed)', async ({ page }) => {
  const violations: string[] = []
  page.on('console', (m) => (m.type() === 'error' || /Content Security Policy/i.test(m.text())) && violations.push(m.text()))
  const models: string[] = []
  page.on('response', (r) => /\.glb$/.test(new URL(r.url()).pathname) && models.push(`${r.status()} ${r.url()}`))
  await page.goto(`${LOCAL}/en/`)
  const stage = page.locator('.lp-stage__others')
  for (let y = 0; y < 40 && !(await stage.count()); y++) {
    await page.evaluate(() => scrollBy(0, innerHeight * 0.7))
    await page.waitForTimeout(250)
  }
  await stage.scrollIntoViewIfNeeded()
  await expect.poll(() => models.length, { timeout: 20_000 }).toBeGreaterThan(0)
  // The figure is drawn in 3D (not the still pictures shown when WebGL or the decoder fails).
  await expect(page.locator('.fam__stage')).toHaveAttribute('data-family-mode', 'live', { timeout: 20_000 })
  await expect(page.locator('.fam__stage')).toHaveAttribute('data-family-ready', 'yes', { timeout: 20_000 })
  await page.waitForTimeout(2000)
  expect(models.every((m) => m.startsWith('200 '))).toBe(true)
  expect(violations.filter((v) => !/Failed to load resource/.test(v))).toEqual([])
})

test('the launch build file count and size are on record', () => {
  let bytes = 0
  let count = 0
  const walk = (dir: string) => readdirSync(dir).forEach((f) => { const p = join(dir, f); if (statSync(p).isDirectory()) walk(p); else { bytes += statSync(p).size; count++ } })
  walk(client())
  writeFileSync(join(OUT, 'build-size.json'), JSON.stringify({ files: count, megabytes: +(bytes / 1e6).toFixed(1), built: resolve(client()) }, null, 1))
  expect(count).toBeGreaterThan(100)
})
