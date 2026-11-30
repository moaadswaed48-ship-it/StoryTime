import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import en from '../src/i18n/en/index.ts'

/**
 * The book never loses a press (docs/HANDOFF.md, "Reader: no lost taps", 30 Nov), at 390 px (one page) and 1440 px
 * (an open book), left-to-right and right-to-left, curl book and flat book, family and classroom:
 *   - a press while the book is still opening is carried out once it is open;
 *   - a second press while a turn is in the air counts from the page the turn is heading to (Forward then Back at
 *     once on the title page comes back to the title page; both turns happen);
 *   - a press while a hand holds the leaf waits, and runs when the paper is down;
 *   - on a slow machine (frames 400 ms apart) a turn still lands in about its own time, not in many seconds.
 */
const DICTS = { en, ar } as const
type L = keyof typeof DICTS
test.describe.configure({ timeout: 240_000 })

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text()))
  return errors
}

async function signUp(page: Page, lang: L, email: string, role: 'parent' | 'teacher') {
  const d = DICTS[lang]
  const t = d.account.auth
  await page.goto(`${lang}/sign-up/`)
  await page.getByLabel(role === 'teacher' ? t.roleTeacher : t.roleParent).check()
  await page.getByLabel(t.email, { exact: true }).fill(email)
  await page.getByLabel(t.password, { exact: true }).fill('a long test password')
  await page.getByLabel(t.adultCheck).check()
  await page.getByLabel(t.termsCheck).check()
  await page.getByRole('button', { name: t.submitSignUp, exact: true }).click()
  await page.getByTestId('test-email-link').click()
  await expect(page.getByTestId('onboarding-step-1')).toBeVisible()
  await page.getByRole('button', { name: d.actions.next }).click()
  await page.getByLabel(d.commerce.groups['4-5']).click()
  const o = d.account.onboarding
  await page.getByLabel(role === 'teacher' ? o.className : o.childName).fill(role === 'teacher' ? 'Sunflowers' : 'Noor')
  await page.getByRole('button', { name: d.actions.next }).click()
  await page.getByRole('button', { name: o.trialStart }).click()
  await expect(page.getByTestId('storybook')).toHaveAttribute('data-state', 'open')
}

/**
 * In the page, before any script: every position the reader shows is written down (with its time), and with
 * `probe=load` in the address the Forward button is pressed the moment the reader appears, while it still opens.
 */
async function watchReader(page: Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __seen: [number, number][]; __pressedIn?: string; __clickAt?: number }
    w.__seen = []
    new MutationObserver(() => {
      const r = document.querySelector('[data-testid="reader"]')
      if (!r) return
      const at = Number(r.getAttribute('data-position'))
      const last = w.__seen[w.__seen.length - 1]
      if (r.getAttribute('data-mode') !== 'loading' && (!last || last[0] !== at)) w.__seen.push([at, performance.now()])
      if (location.search.includes('probe=load') && w.__pressedIn === undefined) {
        const b = document.querySelector<HTMLButtonElement>('[data-testid="page-forward"]')
        if (!b) return
        w.__pressedIn = r.getAttribute('data-mode') ?? ''
        b.click()
      }
    }).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-position', 'data-mode'] })
    document.addEventListener('click', () => void (w.__clickAt = performance.now()), true)
  })
}
const seen = (page: Page) => page.evaluate(() => (window as unknown as { __seen: [number, number][] }).__seen.map((s) => s[0]))
const clearSeen = (page: Page) => page.evaluate(() => void ((window as unknown as { __seen: unknown[] }).__seen = []))
const engine = (page: Page) => page.evaluate(() => {
  const e = (window as unknown as { __reader?: { position(): number; turning(): boolean } }).__reader
  return e ? { position: e.position(), turning: e.turning() } : null
})

/** Waits until the book is at rest at `position` (the page shown, and for the curl book the paper too). */
async function restsAt(page: Page, position: number, curl: boolean) {
  await expect(page.getByTestId('reader')).toHaveAttribute('data-position', String(position))
  if (curl) await expect.poll(() => engine(page)).toEqual({ position, turning: false })
}

async function open(page: Page, lang: L, query: string, mode: 'curl' | 'flat') {
  await page.goto(`${lang}/app/story/b02/read${query}`)
  await expect(page.getByTestId('reader')).toHaveAttribute('data-mode', mode)
}

/** Presses Forward the moment the reader appears: the turn waits for the book to open and is then carried out. */
async function pressWhileOpening(page: Page, lang: L, mode: 'curl' | 'flat', extra = '') {
  await open(page, lang, `?page=1${extra}&probe=load`, mode)
  expect(await page.evaluate(() => (window as unknown as { __pressedIn?: string }).__pressedIn), 'pressed while the book was still opening').toBe('loading')
  const spread = (await page.getByTestId('reader').getAttribute('data-spread')) === 'true'
  const start = spread ? 0 : 1 // page 1 is on the first spread of an open book, or the second page of a one-page book
  await restsAt(page, start + 1, mode === 'curl')
}

for (const lang of ['en', 'ar'] as const) {
  const fwd = lang === 'ar' ? 'ArrowLeft' : 'ArrowRight'
  const back = lang === 'ar' ? 'ArrowRight' : 'ArrowLeft'

  test(`curl book (${lang}): no press is lost while opening, during a turn, while the page is held, on a slow machine`, async ({ page }, info) => {
    const errors = watchErrors(page)
    await watchReader(page)
    await signUp(page, lang, `nolost-curl-${lang}-${info.project.name}@example.test`, 'parent')

    // 1. Forward pressed while the book is still opening.
    await pressWhileOpening(page, lang, 'curl')

    // 2. On the title page: Forward, then Back at once (keys, the way a quick double press arrives). Both turns happen.
    await open(page, lang, '', 'curl')
    await restsAt(page, 0, true)
    await clearSeen(page)
    await page.keyboard.press(fwd)
    await page.keyboard.press(back)
    await restsAt(page, 0, true)
    expect(await seen(page), 'went to the next page and came back').toEqual([1, 0])

    // 3. Forward twice quickly with the button: two turns.
    await clearSeen(page)
    await page.getByTestId('page-forward').click()
    await page.getByTestId('page-forward').click()
    await restsAt(page, 2, true)
    expect(await seen(page)).toEqual([1, 2])

    // 4. A hand holds the leaf (the engine's test hold, as a finger dragging it): Forward waits, then runs when
    //    the page is let go and has fallen back.
    await clearSeen(page)
    await page.evaluate(() => (window as unknown as { __reader: { hold(p: number | null): boolean } }).__reader.hold(0.3))
    await page.getByTestId('page-forward').click()
    await page.waitForTimeout(300)
    expect(await engine(page)).toEqual({ position: 2, turning: true }) // still held: nothing jumped under the hand
    await page.evaluate(() => (window as unknown as { __reader: { hold(p: number | null): boolean } }).__reader.hold(null))
    await restsAt(page, 3, true)
    expect(await seen(page)).toEqual([3])

    // 5. A slow machine: frames come 400 ms apart. The turn lands in about its own time (0.6 to 0.7 s), not after
    //    a dozen frames (it took over 5 s here before, and a child's next press seemed to do nothing).
    await page.evaluate(() => {
      const w = window as unknown as { requestAnimationFrame: typeof requestAnimationFrame; __raf?: typeof requestAnimationFrame }
      w.__raf = w.requestAnimationFrame
      w.requestAnimationFrame = (cb) => window.setTimeout(() => w.__raf!(cb), 400)
    })
    await clearSeen(page)
    await page.getByTestId('page-forward').click()
    await restsAt(page, 4, true)
    const took = await page.evaluate(() => {
      const w = window as unknown as { __seen: [number, number][]; __clickAt: number; requestAnimationFrame: typeof requestAnimationFrame; __raf: typeof requestAnimationFrame }
      w.requestAnimationFrame = w.__raf
      return w.__seen.find((s) => s[0] === 4)![1] - w.__clickAt
    })
    expect(took, `turn on a slow machine took ${Math.round(took)} ms`).toBeLessThan(3500)

    // 6. At the last page: Back, then Forward at once comes back to the last page.
    await page.evaluate(() => (window as unknown as { __reader: { jump(p: number, a: boolean): boolean } }).__reader.jump(1e9, false))
    const last = Number(await page.getByTestId('reader').getAttribute('data-positions')) - 1
    await restsAt(page, last, true)
    await clearSeen(page)
    await page.keyboard.press(back)
    await page.keyboard.press(fwd)
    await restsAt(page, last, true)
    expect(await seen(page)).toEqual([last - 1, last])
    expect(errors).toEqual([])
  })

  test(`flat book (${lang}): no press is lost while opening or in quick succession`, async ({ page }, info) => {
    const errors = watchErrors(page)
    await watchReader(page)
    await signUp(page, lang, `nolost-flat-${lang}-${info.project.name}@example.test`, 'parent')
    await pressWhileOpening(page, lang, 'flat', '&book=flat')
    await open(page, lang, '?book=flat', 'flat')
    await restsAt(page, 0, false)
    await clearSeen(page)
    await page.keyboard.press(fwd)
    await page.keyboard.press(back)
    await restsAt(page, 0, false)
    expect(await seen(page)).toEqual([1, 0])
    await clearSeen(page)
    await page.getByTestId('page-forward').click()
    await page.getByTestId('page-forward').click()
    await restsAt(page, 2, false)
    expect(await seen(page)).toEqual([1, 2])
    expect(errors).toEqual([])
  })
}

// Classroom mode on a big screen, right to left: the edge buttons, curl and flat, the same promises.
test.describe('classroom big screen', () => {
  test.use({ viewport: { width: 1920, height: 1080 } })
  test('classroom (ar): edge buttons never lose a press, curl and flat', async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'one big-screen run is enough')
    const errors = watchErrors(page)
    await watchReader(page)
    await signUp(page, 'ar', 'nolost-class-ar@example.test', 'teacher')
    await page.getByTestId('classroom-switch').click()
    await expect(page.getByTestId('classroom-bar')).toBeVisible()
    for (const mode of ['curl', 'flat'] as const) {
      const curl = mode === 'curl'
      const flat = curl ? '' : '&book=flat'
      await pressWhileOpening(page, 'ar', mode, flat)
      await open(page, 'ar', `?page=1${flat}`, mode)
      await expect(page.getByTestId('reader')).toHaveAttribute('data-classroom', 'on')
      await restsAt(page, 0, curl)
      // Forward on the left edge (Arabic), then Back on the right edge at once: both turns happen.
      expect((await page.getByTestId('edge-forward').boundingBox())!.x).toBeLessThan(960)
      await clearSeen(page)
      await page.getByTestId('edge-forward').click()
      await page.getByTestId('edge-back').click()
      await restsAt(page, 0, curl)
      expect(await seen(page)).toEqual([1, 0])
      await clearSeen(page)
      await page.getByTestId('edge-forward').click()
      await page.getByTestId('edge-forward').click()
      await restsAt(page, 2, curl)
      expect(await seen(page)).toEqual([1, 2])
    }
    expect(errors).toEqual([])
  })
})
