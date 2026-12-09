import { mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import arLanding from '../src/i18n/ar/landing.ts'
import da from '../src/i18n/da/index.ts'
import daLanding from '../src/i18n/da/landing.ts'
import en from '../src/i18n/en/index.ts'
import enLanding from '../src/i18n/en/landing.ts'
import he from '../src/i18n/he/index.ts'
import heLanding from '../src/i18n/he/landing.ts'

/**
 * The landing page's words and its illustration graph, in all four languages: pre-rendered, right-to-left where it
 * should be, no side scroll at 390 px, the graph labelled as an illustration with a text alternative, static with
 * reduced motion, drawn in otherwise. Phone screenshots go to qa/out/landing/ for a person to look at.
 */
const DICTS = {
  ar: { commerce: ar.commerce, landing: arLanding },
  he: { commerce: he.commerce, landing: heLanding },
  en: { commerce: en.commerce, landing: enLanding },
  da: { commerce: da.commerce, landing: daLanding },
}
const SHOTS = 'qa/out/landing'
mkdirSync(SHOTS, { recursive: true })

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  return errors
}

for (const [lang, d] of Object.entries(DICTS) as [keyof typeof DICTS, (typeof DICTS)[keyof typeof DICTS]][]) {
  test(`/${lang}/ landing: every section, the labelled graph, no side scroll`, async ({ page }, info) => {
    const errors = watchErrors(page)
    const t = d.landing
    const res = await page.goto(`${lang}/`)
    const html = await res!.text()
    // Pre-rendered with the real words, the excerpt and the graph label.
    for (const s of [t.hero.title, t.inside.excerpt, t.evidence.chart.label, t.faq.items[8].q]) expect(html).toContain(s)
    await expect(page.locator('h1')).toHaveText(t.hero.title)
    // Beside the headline, the honest line: what is ready today and what is still being made (CLAUDE.md rule 4).
    await expect(page.getByTestId('hero-note')).toHaveText(t.hero.note)
    for (const h of [t.inside.title, t.values.title, t.evidence.title, t.steps.title, t.ages.title, t.plans.title, t.faq.title]) {
      await expect(page.getByRole('heading', { level: 2, name: h })).toBeVisible()
    }
    await expect(page.getByRole('link', { name: t.hero.primary }).first()).toBeVisible()
    await expect(page.getByRole('main').getByRole('link', { name: d.commerce.cancel.homeLink })).toBeVisible() // and the footer keeps its own
    // "Why stories like these matter" is a tap-to-open part: closed, it still shows its summary and the honest label.
    const evidence = page.getByTestId('evidence-fold')
    const evBtn = evidence.getByRole('button', { name: t.evidence.title })
    await expect(evBtn).toHaveAttribute('aria-expanded', 'false')
    await expect(evidence.getByText(t.evidence.summary)).toBeVisible()
    await expect(page.getByTestId('impact-label')).toHaveText(t.evidence.chart.label)
    await expect(page.getByTestId('impact-label')).toBeVisible()
    await expect(page.getByRole('img', { name: t.evidence.chart.title })).toBeHidden()
    await evBtn.click()
    await expect(evBtn).toHaveAttribute('aria-expanded', 'true')
    // The graph: an image with a text alternative that says it is an illustration.
    const graph = page.getByRole('img', { name: t.evidence.chart.title })
    await expect(graph).toBeVisible()
    await expect(graph).toHaveAccessibleDescription(`${t.evidence.chart.label} ${t.evidence.chart.alt}`)
    await expect(page.getByRole('link', { name: t.evidence.who.source })).toBeVisible()
    // Questions and answers: a tap-to-open part, then one answer open at a time.
    const faq = page.getByTestId('faq-fold')
    await expect(faq.getByText(t.faq.summary)).toBeVisible()
    await expect(faq.getByRole('button', { name: t.faq.items[0].q })).toBeHidden()
    await faq.getByRole('button', { name: t.faq.title }).click()
    await expect(faq.getByRole('button', { name: t.faq.title })).toHaveAttribute('aria-expanded', 'true')
    for (const item of t.faq.items) await expect(faq.getByRole('button', { name: item.q })).toBeVisible()
    await faq.getByRole('button', { name: t.faq.items[8].q }).click()
    await expect(page.getByText(t.faq.items[8].a)).toBeVisible()
    await faq.getByRole('button', { name: t.faq.items[0].q }).click()
    await expect(page.getByText(t.faq.items[0].a)).toBeVisible()
    await expect(page.getByText(t.faq.items[8].a)).toBeHidden()
    await expect(faq.getByRole('button', { name: t.faq.items[8].q })).toHaveAttribute('aria-expanded', 'false')
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false)
    // Let the line finish drawing before the picture is taken.
    await page.getByTestId('impact-chart').scrollIntoViewIfNeeded()
    await page.waitForTimeout(3200)
    await page.evaluate(() => scrollTo(0, 0))
    if (info.project.name === 'phone') await page.screenshot({ path: `${SHOTS}/landing-${lang}-390.png`, fullPage: true })
    expect(errors).toEqual([])
  })
}

test('the graph draws itself in when it scrolls into view', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('en/')
  const fig = page.getByTestId('impact-chart')
  await expect(fig).toHaveAttribute('data-armed', '')
  await page.getByRole('button', { name: DICTS.en.landing.evidence.title }).click()
  await fig.scrollIntoViewIfNeeded()
  await expect(fig).toHaveAttribute('data-play', '')
  await expect.poll(() => fig.locator('.impact-line').evaluate((el) => getComputedStyle(el).strokeDashoffset), { timeout: 5000 }).toMatch(/^0(px)?$/)
})

test('with reduced motion the graph is static and complete', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('he/')
  const fig = page.getByTestId('impact-chart')
  await page.getByRole('button', { name: DICTS.he.landing.evidence.title }).click()
  await fig.scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  expect(await fig.getAttribute('data-armed')).toBeNull()
  const state = await fig.evaluate((el) => ({
    animations: el.getAnimations({ subtree: true }).length,
    offset: getComputedStyle(el.querySelector('.impact-line')!).strokeDashoffset,
    dots: [...el.querySelectorAll('.impact-dot')].map((c) => getComputedStyle(c).opacity),
  }))
  expect(state.animations).toBe(0)
  expect(state.offset).toMatch(/^0(px)?$/)
  expect(state.dots.every((o) => o === '1')).toBe(true)
  if (info.project.name === 'phone') await fig.screenshot({ path: `${SHOTS}/graph-reduced-motion-he-390.png` })
})

test('the story excerpt appears only on the landing pages', async ({}, info) => {
  test.skip(info.project.name !== 'desktop', 'checks files once')
  const files: string[] = []
  const walk = (dir: string) => {
    for (const f of readdirSync(dir)) {
      const p = join(dir, f)
      if (statSync(p).isDirectory()) walk(p)
      else if (p.endsWith('.html')) files.push(p)
    }
  }
  walk(join(process.env.BUILD_DIR || 'build', 'client')) // the build being served (BUILD_DIR, as scripts/serve.mjs)
  for (const [lang, d] of Object.entries(DICTS)) {
    const hits = files.filter((f) => readFileSync(f, 'utf8').includes(d.landing.inside.excerpt))
    // Its own landing page only: the words load with the landing route, not with the dictionary every page carries.
    expect(hits.map((f) => f.replace(/\\/g, '/')), lang).toEqual([expect.stringMatching(new RegExp(`/${lang}/index\\.html$`))])
  }
})

/* ── The picture-led landing (1 Dec 2026): hero picture, the family of friends, the 3D stage, the dealt cards ── */

test('the hero shows the book-mountain picture, and the page has the friends and the 3D stage', async ({ page }) => {
  const errors = watchErrors(page)
  const t = DICTS.en.landing
  await page.goto('en/')
  const hero = page.getByRole('img', { name: t.hero.pictureAlt })
  await expect(hero).toBeVisible()
  expect(await hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  await expect(page.getByRole('heading', { level: 2, name: t.friends.title })).toBeVisible()
  const family = page.getByRole('img', { name: t.friends.pictureAlt })
  await family.scrollIntoViewIfNeeded()
  await expect(family).toBeVisible()
  for (const name of Object.values(t.friends.names)) await expect(page.locator('.lp-faces').getByText(name, { exact: true })).toBeVisible()
  // Sari's stage: his two big buttons (Stand, Wave; no Run: the owner's wish), and the 3D model or his picture.
  await expect(page.getByText(t.stage.lead)).toBeVisible()
  await page.getByRole('heading', { level: 2, name: t.stage.title }).scrollIntoViewIfNeeded()
  const sari = page.locator('.lp-sari__stage')
  await expect(sari).toHaveAttribute('data-sari', /ready|flat/, { timeout: 30_000 })
  if ((await sari.getAttribute('data-sari')) === 'ready') {
    for (const b of [t.stage.stand, t.stage.wave]) await expect(page.locator('.lp-sari__acts').getByRole('button', { name: b })).toBeVisible()
    await expect(page.locator('.lp-sari__acts').getByRole('button')).toHaveCount(2)
    await page.locator('.lp-sari__acts').getByRole('button', { name: t.stage.stand }).click()
    await expect(page.locator('.lp-sari__acts').getByRole('button', { name: t.stage.stand })).toHaveAttribute('aria-pressed', 'true')
  } else await expect(page.getByRole('img', { name: t.stage.stillAlt })).toBeVisible()
  // The code-built friends, with their labels in the page's language.
  await expect(page.getByRole('region', { name: t.stage.labels.stage })).toBeVisible({ timeout: 30_000 })
  await expect(page.getByRole('button', { name: t.stage.labels.gestures.dance })).toBeVisible()
  expect(errors).toEqual([])
})

test('with motion, the four parts are dealt one by one as the page scrolls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const t = DICTS.ar.landing.inside
  await page.goto('ar/')
  const section = page.locator('.lp-inside')
  await expect(section).toHaveClass(/is-live/)
  const track = page.locator('.lp-inside__track')
  const place = (f: number) => track.evaluate((el, frac) => scrollTo(0, el.getBoundingClientRect().top + scrollY + ((el as HTMLElement).offsetHeight - innerHeight) * frac), f)
  await place(0.02)
  await expect(page.locator('.lp-part.is-on h3')).toContainText(t.read.name)
  await place(0.98)
  await expect(page.locator('.lp-part.is-on h3')).toContainText(t.do.name)
  await expect(page.locator('.lp-part.is-on').getByText(t.do.text)).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false)
})

test('with reduced motion nothing is pinned or hidden: every part and its words stand on the page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const t = DICTS.da.landing
  await page.goto('da/')
  await page.waitForTimeout(800)
  await expect(page.locator('.lp')).not.toHaveClass(/lp-live/)
  await expect(page.locator('.lp-inside')).not.toHaveClass(/is-live/)
  for (const k of ['read', 'listen', 'watch', 'do'] as const) {
    await expect(page.getByText(t.inside[k].text)).toBeVisible()
    await expect(page.getByRole('img', { name: t.inside[k].picture })).toBeVisible()
  }
  const state = await page.evaluate(() => ({
    hero: getComputedStyle(document.querySelector('.lp-hero__pin')!).position,
    hidden: [...document.querySelectorAll('[data-reveal]')].filter((el) => getComputedStyle(el).opacity !== '1').length,
    flapping: document.querySelector('.lp-bf__wings')!.getAnimations().length,
  }))
  expect(state).toEqual({ hero: 'relative', hidden: 0, flapping: 0 })
})

/* ── Tap-to-open parts (owner's choice B, 5 Dec 2026): keyboard, the turning chevron, height motion, right-to-left ── */

for (const lang of ['en', 'ar'] as const) {
  test(`/${lang}/ tap-to-open parts work by keyboard, ease open, and mirror in right-to-left`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' })
    const t = DICTS[lang].landing
    await page.goto(`${lang}/`)
    const btn = page.getByTestId('evidence-fold').getByRole('button', { name: t.evidence.title })
    // a big target: the whole heading row, at least 44 px tall
    const box = (await btn.boundingBox())!
    expect(box.height).toBeGreaterThanOrEqual(44)
    // the panel eases its height in about 250 ms
    const panel = page.locator(`#${await btn.getAttribute('aria-controls')}`)
    expect(await panel.evaluate((el) => getComputedStyle(el).transitionDuration)).toMatch(/^0\.25s/)
    // closed: nothing inside can take the keyboard
    expect(await panel.evaluate((el) => (el as HTMLElement).inert)).toBe(true)
    await btn.focus()
    await page.keyboard.press('Enter')
    await expect(btn).toHaveAttribute('aria-expanded', 'true')
    expect(await panel.evaluate((el) => (el as HTMLElement).inert)).toBe(false)
    // the chevron has turned
    await expect.poll(() => btn.locator('.lp-fold__chev svg').evaluate((el) => getComputedStyle(el).transform)).not.toBe('none')
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', { name: t.evidence.who.source })).toBeFocused()
    await btn.focus()
    await page.keyboard.press('Space')
    await expect(btn).toHaveAttribute('aria-expanded', 'false')
    // the chevron ends the row: on the right in English, on the left in Arabic (the layout mirrors)
    const chev = (await btn.locator('.lp-fold__chev').boundingBox())!
    const words = (await btn.locator('span').first().boundingBox())!
    if (lang === 'ar') expect(chev.x).toBeLessThan(words.x)
    else expect(chev.x).toBeGreaterThan(words.x)
  })
}

test('with reduced motion the tap-to-open parts open at once, without moving', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const t = DICTS.he.landing
  await page.goto('he/')
  const faq = page.getByTestId('faq-fold')
  const btn = faq.getByRole('button', { name: t.faq.title })
  const panel = page.locator(`#${await btn.getAttribute('aria-controls')}`)
  expect(await panel.evaluate((el) => getComputedStyle(el).transitionDuration)).toMatch(/^0s/)
  await btn.click()
  await expect(faq.getByRole('button', { name: t.faq.items[4].q })).toBeVisible()
})

/* ── Rest states of the 3D hero "Say hello to Sari" (rule 8; panel 9 Dec, finding 24) ── */

test('Sari without WebGL: his still picture, described, and no buttons that do nothing', async ({ page }) => {
  const errors = watchErrors(page)
  const t = DICTS.en.landing
  // A browser with no WebGL at all: every 3D context is refused.
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, kind: string, ...rest: unknown[]) {
      return /webgl/i.test(kind) ? null : (get as (...a: unknown[]) => unknown).call(this, kind, ...rest)
    } as typeof get
  })
  await page.goto('en/')
  await page.getByRole('heading', { level: 2, name: t.stage.title }).scrollIntoViewIfNeeded()
  const sari = page.locator('.lp-sari__stage')
  await expect(sari).toHaveAttribute('data-sari', 'flat', { timeout: 20_000 })
  const still = page.getByRole('img', { name: t.stage.stillAlt })
  await expect(still).toBeVisible()
  expect(await still.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true)
  await expect(page.locator('.lp-sari__acts')).toHaveCount(0)
  await expect(page.locator('.lp-sari__stage canvas')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('Sari with reduced motion: he stands still until asked, and the page keeps no moving loop', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const t = DICTS.en.landing
  await page.goto('en/')
  await page.getByRole('heading', { level: 2, name: t.stage.title }).scrollIntoViewIfNeeded()
  const sari = page.locator('.lp-sari__stage')
  await expect(sari).toHaveAttribute('data-sari', /ready|flat/, { timeout: 30_000 })
  if ((await sari.getAttribute('data-sari')) === 'ready') {
    // He never waves by himself with reduced motion: Stand stays the pressed one.
    await page.waitForTimeout(2500)
    await expect(page.locator('.lp-sari__acts').getByRole('button', { name: t.stage.stand })).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('.lp-sari__acts').getByRole('button', { name: t.stage.wave })).toHaveAttribute('aria-pressed', 'false')
  } else await expect(page.getByRole('img', { name: t.stage.stillAlt })).toBeVisible()
  // No CSS animation runs anywhere on the page (the butterflies rest too).
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0)
})
