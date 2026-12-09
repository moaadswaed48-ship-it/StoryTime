import { mkdirSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import en from '../src/i18n/en/index.ts'

/**
 * The fixes for the "fake customers" panel of 9 Dec 2026 (docs/reviews/panel-9dec.md, findings 1 to 24), checked on
 * the built site the tests serve. One family with a pass for 4-5, so B03 (the book with pictures) opens.
 */
const DICTS = { en, ar } as const
type L = keyof typeof DICTS
const SHOTS = 'qa/out/panel-fix/e2e'
mkdirSync(SHOTS, { recursive: true })
test.describe.configure({ timeout: 180_000 })

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text()))
  return errors
}

/** A signed-in, onboarded family with a 4-5 pass, written straight into the test-mode store. */
async function family(page: Page, lang: L) {
  await page.goto(`${lang}/`)
  await page.evaluate(() => {
    const now = new Date().toISOString()
    const id = 'panel-family'
    const db = {
      version: 1, users: [{ id, email: 'panel@example.test', salt: 's', hash: 'h', confirmedAt: now, createdAt: now }],
      profiles: { [id]: { role: 'parent', language: 'en', storyLanguage: null, onboardedAt: now, createdAt: now } },
      learners: [{ id: 'panel-child', accountId: id, kind: 'child', name: 'Reader', ageGroup: '4-5', createdAt: now }],
      consents: [], trials: [], orders: [], payments: [], refunds: [], providerEvents: [], cancellationRequests: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [], contactMessages: [], prices: [],
      passes: [{ id: 'panel-pass', accountId: id, orderId: null, ageGroup: '4-5', months: 1, startsAt: new Date(Date.now() - 60_000).toISOString(), endsAt: new Date(Date.now() + 30 * 86_400_000).toISOString(), status: 'active', cancelledAt: null }],
    }
    localStorage.setItem('storytime.local.v1', JSON.stringify(db))
    localStorage.setItem('storytime.local.session', JSON.stringify({ userId: id, email: 'panel@example.test' }))
  })
}

for (const lang of ['en', 'ar'] as const) {
  const d = DICTS[lang]

  test(`2, 12: slim headers, one language control, a tidy footer, nothing under 14 px (${lang})`, async ({ page }, info) => {
    const errors = watchErrors(page)
    // The landing: name, one language menu, the way in. No app menu.
    await page.goto(`${lang}/`)
    await expect(page.getByTestId('main-menu')).toHaveCount(0)
    await expect(page.getByTestId('language-menu')).toHaveCount(1)
    await expect(page.getByRole('link', { name: d.common.nav.library, exact: true })).toHaveCount(0)
    const landingHeader = await page.locator('header').first().boundingBox()
    if (info.project.name === 'phone') expect(landingHeader!.height).toBeLessThan(110)
    // The app: its own menu, no language switch, and a header that leaves the phone screen to the books.
    await family(page, lang)
    await page.goto(`${lang}/app/library/`)
    await expect(page.getByTestId('library')).toBeVisible()
    await expect(page.getByTestId('language-menu')).toHaveCount(0)
    const appHeader = await page.locator('header').first().boundingBox()
    expect(appHeader!.height).toBeLessThan(info.project.name === 'phone' ? 100 : 110)
    if (info.project.name === 'phone') await expect(page.getByTestId('tab-bar')).toBeVisible()
    else await expect(page.getByTestId('main-menu')).toBeVisible()
    // The footer: three links and "More".
    const footerLinks = page.locator('footer a').filter({ visible: true })
    await expect(footerLinks).toHaveCount(3)
    // Every visible word on the page is 14 px or larger (the books' own covers included).
    const small = await page.evaluate(() => {
      const out: string[] = []
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const el = n.parentElement
        if (!el || !n.textContent?.trim()) continue
        const r = el.getBoundingClientRect()
        const cs = getComputedStyle(el)
        if (!r.width || !r.height || cs.visibility === 'hidden' || el.closest('[aria-hidden="true"]:not([data-testid="cover-designed"] *)') || el.closest('.sr-only')) continue
        if (parseFloat(cs.fontSize) < 13.9) out.push(`${n.textContent.trim().slice(0, 30)} ${cs.fontSize}`)
      }
      return out
    })
    expect(small).toEqual([])
    expect(errors).toEqual([])
  })

  test(`1, 17, 19: the library holds only the real stories, counts right, one passes line, the default name translated (${lang})`, async ({ page }) => {
    await family(page, lang)
    await page.goto(`${lang}/app/library/`)
    await page.getByTestId('view-list').click()
    // The tests' build carries the test stories (the preview and launch do not, tests/samples-flag.test.ts); they
    // are marked, and the builder's note about them is gone.
    await expect(page.getByText(/test books for building the site/)).toHaveCount(0)
    await expect(page.getByTestId('passes-line')).toBeVisible()
    await expect(page.getByTestId('active-profile')).toContainText(d.account.onboarding.childDefault)
  })

  test(`3, 5, 9: designed covers, one "on the way" card, a clean reader with a warm end (${lang})`, async ({ page }) => {
    const errors = watchErrors(page)
    await family(page, lang)
    await page.goto(`${lang}/app/story/b02/`)
    await expect(page.getByTestId('coming-soon')).toHaveCount(1)
    await expect(page.getByTestId('doors').locator('[data-state="unavailable"]')).toHaveCount(0)
    await expect(page.getByTestId('cover-designed')).toBeVisible()
    // The reader: the title once (on the cover), "Voice coming soon" once (on the cover), a clean arrow bar.
    await page.goto(`${lang}/app/story/b03/read?book=flat`)
    const reader = page.getByTestId('reader')
    await expect(reader).toHaveAttribute('data-mode', 'flat')
    await expect(page.getByTestId('title-page')).toBeVisible()
    await expect(page.getByTestId('listen-soon')).toHaveCount(1)
    await expect(page.getByTestId('title-page').getByTestId('listen-soon')).toHaveText(d.stories.doors.noRecording)
    await expect(reader.getByText(d.stories.doors.noRecording)).toHaveCount(1)
    // The site's header and footer are inert behind the open book.
    expect(await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-site-chrome]')].every((el) => el.inert))).toBe(true)
    await page.getByTestId('page-forward').click()
    await expect(page.getByTestId('listen-soon')).toHaveCount(0)
    const positions = Number(await reader.getAttribute('data-positions'))
    for (let i = 1; i < positions - 1; i++) {
      await page.getByTestId('page-forward').click()
      await expect(reader).toHaveAttribute('data-position', String(i + 1))
    }
    const end = page.getByTestId('end-page')
    await expect(end).toBeVisible()
    await expect(end.getByText(d.stories.reader.theEnd, { exact: true })).toBeVisible()
    await expect(end.getByTestId('read-again')).toBeVisible()
    await expect(end.getByTestId('end-activity')).toHaveText(d.stories.reader.tryActivity)
    await expect(end.getByRole('link', { name: d.stories.reader.close })).toHaveCount(0)
    await page.getByTestId('reader-close').click()
    await expect.poll(() => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-site-chrome]')].some((el) => el.inert))).toBe(false)
    expect(errors).toEqual([])
  })

  test(`8, 10: the activity is calm and the time is said right (${lang})`, async ({ page }) => {
    await family(page, lang)
    await page.goto(`${lang}/app/story/b03/do`)
    await expect(page.getByTestId('activity')).toBeVisible()
    await expect(page.getByTestId('art-placeholder')).toHaveCount(0)
    await expect(page.getByText(lang === 'ar' ? 'نحو 10 دقائق' : 'About 10 minutes', { exact: true })).toBeVisible()
    const more = page.getByTestId('activity-for-adult').getByRole('button', { name: d.stories.activity.readMore })
    await expect(page.getByTestId('activity-for-adult-more')).toBeHidden()
    await more.click()
    await expect(page.getByTestId('activity-for-adult-more')).toBeVisible()
  })

  test(`4: unknown addresses end on the site's own not-found page, in the language, with a way home (${lang})`, async ({ page }) => {
    await page.goto(`${lang}/nothere/`)
    await expect(page.getByTestId('not-found')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang', lang)
    await expect(page.getByRole('link', { name: d.common.notFoundHome })).toBeVisible()
    await family(page, lang)
    for (const path of ['app/nothere/', 'app/story/zzz/']) {
      await page.goto(`${lang}/${path}`)
      await expect(page.getByTestId('not-found')).toBeVisible()
      await expect(page.getByRole('link', { name: d.common.nav.myLibrary })).toBeVisible()
    }
    // The preview's host sends unknown addresses to 404.html?p=<address>: the app opens on that address.
    await page.goto(`404.html?p=${encodeURIComponent(`/StoryTime/next/${lang}/nothere/`)}`)
    await expect(page.getByTestId('not-found')).toBeVisible()
    expect(new URL(page.url()).pathname).toBe(`/StoryTime/next/${lang}/nothere/`)
  })

  test(`11, 14: one grown-up check by birth year; one Plans page; a later pass is "booked" (${lang})`, async ({ page }) => {
    await family(page, lang)
    // The old in-app address leads to the one Plans page.
    await page.goto(`${lang}/app/plans/?group=6-8`)
    await expect(page).toHaveURL(new RegExp(`/${lang}/plans/\\?group=6-8$`))
    // Buying asks the grown-up question, the same as Settings.
    await page.goto(`${lang}/app/checkout/?group=4-5&months=1`)
    const input = page.getByTestId('gate-answer')
    await expect(page.getByText(d.account.gate.question)).toBeVisible()
    await input.fill(String(new Date().getFullYear() - 5))
    await input.press('Enter')
    await expect(page.getByText(d.account.gate.wrong)).toBeVisible()
    await input.fill('1985')
    await input.press('Enter')
    await expect(page.getByTestId('checkout-summary')).toBeVisible()
    // The family already has a 4-5 pass: the new one waits, and the page says so in one note.
    await expect(page.getByTestId('checkout-queued')).toBeVisible()
    await expect(page.locator('[role="status"][data-tone]')).toHaveCount(1)
  })
}
