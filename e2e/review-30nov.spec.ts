import { createHash } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import en from '../src/i18n/en/index.ts'

/**
 * The reader findings of the 30 Nov review (docs/reviews/site-review-30nov.md), on the built site:
 *   1. turning the device (a new layout: one page or an open book) keeps the child on the same page, also while a
 *      turn is in the air, curl book and flat book
 *   2. a phone held sideways shows all of a page's words (one page across the screen, not two small ones); where a
 *      chosen larger text still cannot fit, a visible "more" button says so and shows the rest
 *   3. Back works at once after a swipe, while the page is still falling
 *   7. Listen pressed while a page is turning reads the page being turned to
 *   9. in the flat book (reduced motion) a tap on either half of the page turns it, as in the curl book
 * Screenshots of the fixed screens: qa/out/fix30/.
 */
const SHOTS = 'qa/out/fix30'
mkdirSync(SHOTS, { recursive: true })
const DICTS = { en, ar } as const
type L = keyof typeof DICTS
test.describe.configure({ timeout: 300_000 })

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource|play\(\) request was interrupted/.test(m.text()) && errors.push(m.text()))
  return errors
}

/** A signed-in family with a 4-5 child and a 4-5 pass (b02 and the 4-5 sample with its test recordings). */
async function seed(page: Page, lang: L, prefs: Record<string, unknown> = {}) {
  await page.goto(`${lang}/`)
  const hash = createHash('sha256').update('e2e:a long test password').digest('hex')
  await page.evaluate(([hash, lang, prefs]) => {
    const ago = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()
    const now = Date.now()
    localStorage.clear()
    localStorage.setItem('storytime.local.v1', JSON.stringify({
      version: 1,
      users: [{ id: 'family-e2e', email: 'family@example.test', salt: 'e2e', hash, confirmedAt: ago(100), createdAt: ago(100) }],
      profiles: { 'family-e2e': { role: 'parent', language: lang, storyLanguage: null, onboardedAt: ago(100), createdAt: ago(100), prefs } },
      learners: [{ id: 'child-e2e', kind: 'child', name: 'Noor', ageGroup: '4-5', accountId: 'family-e2e', createdAt: ago(100) }],
      consents: [], trials: [], payments: [], providerEvents: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [],
      orders: [], refunds: [], cancellationRequests: [], contactMessages: [], prices: [],
      passes: [{ id: 'pass-e2e', accountId: 'family-e2e', orderId: null, ageGroup: '4-5', months: 1, startsAt: new Date(now - 60_000).toISOString(), endsAt: new Date(now + 30 * 86_400_000).toISOString(), status: 'active', cancelledAt: null }],
    }))
    localStorage.setItem('storytime.local.session', JSON.stringify({ userId: 'family-e2e', email: 'family@example.test' }))
    localStorage.setItem('storytime.prefs.family-e2e', JSON.stringify(prefs))
  }, [hash, lang, prefs] as const)
}

const reader = (page: Page) => page.getByTestId('reader')
type Hook = { position(): number; turning(): boolean; setTimeScale(k: number): void }
const engine = (page: Page) => page.evaluate(() => {
  const e = (window as unknown as { __reader?: Hook }).__reader
  return e ? { position: e.position(), turning: e.turning() } : null
})
const slowEngine = (page: Page, k: number) => page.evaluate((k) => (window as unknown as { __reader: Hook }).__reader.setTimeScale(k), k)

async function open(page: Page, lang: L, query: string, mode: 'curl' | 'flat') {
  await page.goto(`${lang}/app/story/b02/read${query}`)
  await expect(reader(page)).toHaveAttribute('data-mode', mode)
}
async function restsAt(page: Page, position: number, curl: boolean) {
  await expect(reader(page)).toHaveAttribute('data-position', String(position))
  if (curl) await expect.poll(() => engine(page)).toEqual({ position, turning: false })
}

/** Every position the reader shows, written down in the page (as e2e/reader.spec.ts). */
async function watchPositions(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __seen: number[] }
    w.__seen = []
    new MutationObserver(() => {
      const r = document.querySelector('[data-testid="reader"]')
      if (!r || r.getAttribute('data-mode') === 'loading') return
      const at = Number(r.getAttribute('data-position'))
      if (w.__seen[w.__seen.length - 1] !== at) w.__seen.push(at)
    }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-position', 'data-mode'] })
  })
}
const seen = (page: Page) => page.evaluate(() => (window as unknown as { __seen: number[] }).__seen)
const clearSeen = (page: Page) => page.evaluate(() => void ((window as unknown as { __seen: number[] }).__seen = []))

/** Every page of words on screen is whole: nothing hidden below its box, the type at least the group's minimum. */
async function wordsAllShown(page: Page, where: string) {
  const boxes = await page.getByTestId('page-text').evaluateAll((els) => els.map((el) => {
    const e = el as HTMLElement
    return { page: e.parentElement!.dataset.pageNo, client: e.clientHeight, scroll: e.scrollHeight, font: Number(e.dataset.fontSize), min: Number(e.dataset.minFont), overflow: e.dataset.overflow }
  }))
  for (const b of boxes) {
    expect(b.scroll, `${where}, page ${b.page}: words hidden below the box (${b.scroll} px of words in ${b.client} px)`).toBeLessThanOrEqual(b.client + 1)
    expect(b.font, `${where}, page ${b.page}`).toBeGreaterThanOrEqual(b.min - 0.01)
    expect(b.overflow, `${where}, page ${b.page}`).toBe('false')
  }
  await expect(page.getByTestId('page-more')).toHaveCount(0)
  return boxes.length
}

/** The pages on screen (one, or the two of an open book), as one box. */
async function bookBox(page: Page) {
  return reader(page).getByRole('region').evaluate((stage) => {
    const pages = [...stage.querySelectorAll<HTMLElement>('[data-testid="title-page"], [data-page-no], [data-testid="end-page"]')].map((e) => e.getBoundingClientRect())
    const x = Math.min(...pages.map((b) => b.left))
    const y = Math.min(...pages.map((b) => b.top))
    return { x, y, width: Math.max(...pages.map((b) => b.right)) - x, height: Math.max(...pages.map((b) => b.bottom)) - y }
  })
}

// ---- 1. Turning the device keeps the same page ----------------------------------------------------------------
for (const lang of ['en', 'ar'] as const) {
  test(`1. turning the device keeps the child on the same page, curl and flat, also mid-turn (${lang})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'sets its own screen sizes; one run is enough')
    const errors = watchErrors(page)
    await seed(page, lang)
    const upright = { width: 768, height: 1024 } // a tablet held upright: one page
    const sideways = { width: 1024, height: 768 } // the same tablet on its side: an open book, two pages
    for (const mode of ['curl', 'flat'] as const) {
      const flat = mode === 'flat' ? '&book=flat' : ''
      // One page -> open book -> one page, from page 6.
      await page.setViewportSize(upright)
      await open(page, lang, `?page=6${flat}`, mode)
      await expect(reader(page)).toHaveAttribute('data-spread', 'false')
      await expect(reader(page)).toHaveAttribute('data-page-no', '6')
      await page.setViewportSize(sideways)
      await expect(reader(page)).toHaveAttribute('data-spread', 'true')
      await expect(reader(page), `${mode}: one page -> open book`).toHaveAttribute('data-page-no', '6') // pages 6 and 7
      await expect(reader(page).locator('[data-page-no="6"]')).toBeVisible()
      if (mode === 'curl') {
        await restsAt(page, 3, true)
        await page.screenshot({ path: `${SHOTS}/reader-rotated-tablet-sideways-p6-${lang}.png` })
      }
      await page.setViewportSize(upright)
      await expect(reader(page)).toHaveAttribute('data-spread', 'false')
      await expect(reader(page), `${mode}: open book -> one page`).toHaveAttribute('data-page-no', '6')

      // Open book showing pages 10 and 11 -> one page shows page 10 (not page 5).
      await page.setViewportSize(sideways)
      await open(page, lang, `?page=11${flat}`, mode)
      await expect(reader(page)).toHaveAttribute('data-page-no', '10')
      await page.setViewportSize(upright)
      await expect(reader(page), `${mode}: open book at pages 10-11 -> one page`).toHaveAttribute('data-page-no', '10')

      // A phone turned sideways: still one page (finding 2), and still page 3.
      await page.setViewportSize({ width: 390, height: 844 })
      await open(page, lang, `?page=3${flat}`, mode)
      await expect(reader(page)).toHaveAttribute('data-page-no', '3')
      await page.setViewportSize({ width: 844, height: 390 })
      await expect(reader(page)).toHaveAttribute('data-spread', 'false')
      await expect(reader(page), `${mode}: phone turned sideways`).toHaveAttribute('data-page-no', '3')
      await page.setViewportSize({ width: 390, height: 844 })
      await expect(reader(page)).toHaveAttribute('data-page-no', '3')

      // Turned while a page is turning (6 -> 7): the book is laid out again at page 7, the page the turn was heading to.
      await page.setViewportSize(upright)
      await open(page, lang, `?page=6${flat}`, mode)
      await expect(reader(page)).toHaveAttribute('data-page-no', '6')
      if (mode === 'curl') {
        await restsAt(page, 6, true)
        await slowEngine(page, 0.1)
        await page.getByTestId('page-forward').click()
        expect(await engine(page), 'the turn is still in the air when the device turns').toMatchObject({ turning: true })
      } else {
        await page.getByTestId('page-forward').click()
      }
      await page.setViewportSize(sideways)
      await restsAt(page, 3, mode === 'curl') // the spread with pages 6 and 7
      await expect(reader(page).locator('[data-page-no="7"]')).toBeVisible()
      await page.waitForTimeout(600) // nothing left over from the turn moves the book afterwards
      await expect(reader(page)).toHaveAttribute('data-position', '3')
      await expect(reader(page)).toHaveAttribute('data-page-no', '6')
      if (mode === 'curl') await slowEngine(page, 1)
    }
    expect(errors).toEqual([])
  })
}

// ---- 2. A phone held sideways shows every word -----------------------------------------------------------------
for (const lang of ['en', 'ar'] as const) {
  test(`2. a phone held sideways shows all the words of every page of b02 (${lang})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes only')
    const errors = watchErrors(page)
    await seed(page, lang)
    for (const size of [{ width: 844, height: 390 }, { width: 667, height: 375 }, { width: 932, height: 430 }]) {
      const where = `${size.width} x ${size.height}`
      await page.setViewportSize(size)
      // Flat book: every page in turn.
      await open(page, lang, '?page=1&book=flat', 'flat')
      await expect(reader(page)).toHaveAttribute('data-spread', 'false')
      const positions = Number(await reader(page).getAttribute('data-positions'))
      let pagesChecked = 0
      for (let p = 1; p < positions - 1; p++) {
        await restsAt(page, p, false)
        pagesChecked += await wordsAllShown(page, `${where} flat`)
        await page.getByTestId('page-forward').click()
      }
      expect(pagesChecked).toBe(14)
      // Curl book: page 6, the page of the review.
      await open(page, lang, '?page=6', 'curl')
      await restsAt(page, 6, true)
      expect(await wordsAllShown(page, `${where} curl`)).toBe(1)
      if (size.width === 844) await page.screenshot({ path: `${SHOTS}/reader-sideways-p6-${lang}.png` })
    }
    // Upright, the same page (unchanged layout).
    await page.setViewportSize({ width: 390, height: 844 })
    await open(page, lang, '?page=6', 'curl')
    await restsAt(page, 6, true)
    expect(await wordsAllShown(page, '390 x 844 curl')).toBe(1)
    await page.screenshot({ path: `${SHOTS}/reader-upright-p6-${lang}.png` })
    expect(errors).toEqual([])
  })

  test(`2. where a chosen larger text cannot fit, a visible "more" button shows the rest (${lang})`, async ({ page }, info) => {
    test.skip(info.project.name !== 'phone', 'phone sizes only')
    const errors = watchErrors(page)
    await seed(page, lang, { textScale: 3 }) // the largest text size
    // A small phone held sideways (640 x 360). The reader's arrow bar lost its "Voice coming soon" pill (panel 9 Dec,
    // finding 9), so at 667 x 375 every Arabic page of B02 now fits; one size smaller still has pages that do not.
    await page.setViewportSize({ width: 640, height: 360 })
    await open(page, lang, '?page=1&book=flat', 'flat')
    // Walk to the first page whose words cannot all fit at this size.
    const positions = Number(await reader(page).getAttribute('data-positions'))
    let found = false
    for (let p = 1; p < positions - 1 && !found; p++) {
      await restsAt(page, p, false)
      // A page whose last word reaches below its box (not only into its bottom padding).
      found = await page.locator('[data-testid="page-text"]').evaluateAll((els) => els.some((el) => {
        const words = el.querySelectorAll('[data-w]')
        return el.getAttribute('data-overflow') === 'true' && words[words.length - 1]!.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom + 1
      }))
      if (!found) await page.getByTestId('page-forward').click()
    }
    expect(found, 'a page that cannot fit at the largest text size on a small phone held sideways').toBe(true)
    const box = page.locator('[data-testid="page-text"][data-overflow="true"]').first()
    const more = page.getByTestId('page-more')
    await expect(more).toBeVisible()
    // Before it is pressed, the last word is (at least partly) out of sight: the button is there because words really
    // are hidden.
    expect(await box.evaluate((el) => {
      const words = el.querySelectorAll('[data-w]')
      return words[words.length - 1]!.getBoundingClientRect().bottom > el.getBoundingClientRect().bottom + 1
    })).toBe(true)
    await expect(more).toHaveText(DICTS[lang].stories.reader.moreText)
    expect((await more.boundingBox())!.height).toBeGreaterThanOrEqual(44) // a finger-sized button
    await page.screenshot({ path: `${SHOTS}/reader-sideways-more-${lang}.png` })
    // Pressing it shows the rest; at the last line it goes away.
    for (let k = 0; k < 10 && (await more.count()); k++) {
      await more.click()
      await page.waitForTimeout(500)
    }
    await expect(more).toHaveCount(0)
    // The last word is now inside the visible box.
    expect(await box.evaluate((el) => {
      const words = el.querySelectorAll('[data-w]')
      return words[words.length - 1]!.getBoundingClientRect().bottom <= el.getBoundingClientRect().bottom + 1
    })).toBe(true)
    expect(errors).toEqual([])
  })
}

// ---- 3. Back right after a swipe ------------------------------------------------------------------------------
for (const lang of ['en', 'ar'] as const) {
  test(`3. Back works at once after a swipe, while the page still falls (${lang})`, async ({ page }) => {
    const errors = watchErrors(page)
    await watchPositions(page)
    await seed(page, lang)
    await open(page, lang, '', 'curl')
    await restsAt(page, 0, true)
    await slowEngine(page, 0.12) // the falling page takes a few seconds, so "at once" is easy to see
    const r = await bookBox(page)
    const rtl = lang === 'ar'
    // A finger takes the page near its free edge (right, or left in Arabic) and throws it across.
    const from = { x: r.x + r.width * (rtl ? 0.04 : 0.96), y: r.y + r.height * 0.75 }
    const to = { x: r.x + r.width * (rtl ? 0.8 : 0.2), y: r.y + r.height * 0.7 }
    await clearSeen(page)
    await page.mouse.move(from.x, from.y)
    await page.mouse.down()
    await page.mouse.move(to.x, to.y, { steps: 6 })
    await page.mouse.up()
    const back = page.getByTestId('page-back')
    await expect(back, 'Back is on while the swiped page is still falling').toBeEnabled({ timeout: 1_000 })
    expect(await engine(page), 'still falling').toMatchObject({ turning: true })
    await back.click()
    await slowEngine(page, 1)
    await restsAt(page, 0, true)
    expect(await seen(page), 'went to the next page and came back').toEqual([1, 0])
    expect(errors).toEqual([])
  })
}

// ---- 7. Listen during a turn reads the page being turned to ----------------------------------------------------
for (const lang of ['en', 'ar'] as const) {
  test(`7. Listen pressed during a turn starts on the page being turned to (${lang})`, async ({ page }, info) => {
    const errors = watchErrors(page)
    await seed(page, lang, { autoFlip: false })
    await page.goto(`${lang}/app/story/sample-b/read`)
    await expect(reader(page)).toHaveAttribute('data-mode', 'curl')
    await restsAt(page, 0, true)
    const spread = (await reader(page).getAttribute('data-spread')) === 'true'
    const marked = (pageNo: number) => reader(page).locator(`[data-page-no="${pageNo}"] [data-w].bg-\\[\\#ffd98a\\]`)
    // Whether the page was still turning at the very moment Listen was pressed (before the reader handles the press).
    await page.evaluate(() => {
      const w = window as unknown as { __reader: Hook; __turningAtListen: boolean[] }
      w.__turningAtListen = []
      document.querySelector('[data-testid="listen"]')!.addEventListener('click', () => w.__turningAtListen.push(w.__reader.turning()), { capture: true })
    })
    const turningAtListen = () => page.evaluate(() => (window as unknown as { __turningAtListen: boolean[] }).__turningAtListen.at(-1))

    // From the title page: Forward, then Listen while the page turns. The voice reads the first page shown after the
    // turn (page 1 on one page; page 2, the left page of the next spread, on an open book), with no extra turn.
    await slowEngine(page, 0.05)
    await page.getByTestId('page-forward').click()
    await page.getByTestId('listen').click()
    expect(await turningAtListen(), 'Listen was pressed while the page was turning').toBe(true)
    const asked = page.getByTestId('listen-note').filter({ hasText: DICTS[lang].stories.reader.tapToListen })
    if (await asked.isVisible()) {
      info.annotations.push({ type: 'listen', description: 'browser asked for a tap before sound' })
      await page.getByTestId('listen').click()
    }
    await slowEngine(page, 1)
    await restsAt(page, 1, true)
    const first = spread ? 2 : 1
    await expect(marked(first), `the voice reads page ${first}`).toHaveCount(1, { timeout: 8_000 })
    await expect(reader(page)).toHaveAttribute('data-position', '1')
    await page.getByTestId('listen').click() // pause
    await expect(reader(page)).toHaveAttribute('data-playing', 'false')

    // In the middle of the book: Forward, then Listen while the page turns: the new page is read, not the old one.
    await slowEngine(page, 0.05)
    await page.getByTestId('page-forward').click()
    await page.getByTestId('listen').click()
    expect(await turningAtListen(), 'Listen was pressed while the page was turning').toBe(true)
    await slowEngine(page, 1)
    await restsAt(page, 2, true)
    const next = spread ? 4 : 2
    await expect(marked(next), `the voice reads page ${next}`).toHaveCount(1, { timeout: 8_000 })
    await expect(reader(page)).toHaveAttribute('data-playing', 'true')
    expect(errors).toEqual([])
  })
}

// ---- 9. Flat book: a tap on the side of the page turns it --------------------------------------------------------
/** A point on the forward or back half of the book area, away from the words and the buttons on the page. */
async function sidePoint(page: Page, forward: boolean, rtl: boolean) {
  const r = await bookBox(page)
  const right = forward !== rtl
  const x = r.x + r.width * (right ? 0.9 : 0.1)
  const blocked = await reader(page).getByRole('region').locator('[data-testid="page-text"], button').evaluateAll((els) => els.map((e) => {
    const b = e.getBoundingClientRect()
    return { top: b.top, bottom: b.bottom }
  }))
  for (let k = 1; k < 20; k++) {
    const y = r.y + (r.height * k) / 20
    if (!blocked.some((b) => y >= b.top - 4 && y <= b.bottom + 4)) return { x, y }
  }
  throw new Error('no free place on the page to tap')
}

for (const lang of ['en', 'ar'] as const) {
  test(`9. flat book: a tap on either side of the page turns it (${lang})`, async ({ browser }, info) => {
    const phone = info.project.name === 'phone'
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: phone })
    const page = await context.newPage()
    const errors = watchErrors(page)
    await watchPositions(page)
    await seed(page, lang)
    await page.goto(`${lang}/app/story/b02/read`)
    await expect(reader(page)).toHaveAttribute('data-mode', 'flat') // reduced motion: the flat book
    await restsAt(page, 0, false)
    const rtl = lang === 'ar'
    const tap = async (forward: boolean) => {
      const p = await sidePoint(page, forward, rtl)
      if (phone) await page.touchscreen.tap(p.x, p.y)
      else await page.mouse.click(p.x, p.y)
    }
    await clearSeen(page)
    await tap(true)
    await restsAt(page, 1, false)
    await tap(true)
    await restsAt(page, 2, false)
    await tap(false)
    await restsAt(page, 1, false)
    expect(await seen(page)).toEqual([1, 2, 1])
    // A tap on the words does not turn (they can be selected, as in the curl book).
    await page.getByTestId('page-text').first().click()
    await page.waitForTimeout(300)
    await expect(reader(page)).toHaveAttribute('data-position', '1')
    expect(errors).toEqual([])
    await context.close()
  })
}
