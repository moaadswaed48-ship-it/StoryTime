import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import en from '../src/i18n/en/index.ts'

/**
 * The first fully illustrated book, B03 "The Chalk Sun", read the way a parent reads it (docs/HANDOFF.md, "Book
 * pictures"): sign up, buy a test pass for ages 4-5 (B03 is not a trial story), open the book, and look at the cover,
 * page 1, a middle page and the last page at 390, 768 and 1440 px, in English and Arabic. Every story page shows its
 * own picture (loaded, not the "not drawn yet" stand-in), the words sit inside the page, and the Arabic book mirrors
 * the layout while the picture stays the same way round. Screenshots: qa/out/b03-book/.
 */
const DICTS = { en, ar } as const
type L = keyof typeof DICTS
const SIZES = [
  { w: 390, h: 844 },
  { w: 768, h: 1024 },
  { w: 1440, h: 900 },
] as const
test.describe.configure({ timeout: 300_000 })

async function gate(page: Page) {
  const input = page.getByTestId('gate-answer')
  await expect(input.or(page.getByTestId('checkout-summary')).first()).toBeVisible()
  if (!(await input.isVisible())) return
  await input.fill(String(Number(await input.getAttribute('data-a')) * Number(await input.getAttribute('data-b'))))
  await input.press('Enter')
}

async function parentWithPass(page: Page, lang: L, email: string) {
  const d = DICTS[lang]
  const t = d.account.auth
  await page.goto(`${lang}/sign-up/`)
  await page.getByLabel(t.roleParent).check()
  await page.getByLabel(t.email, { exact: true }).fill(email)
  await page.getByLabel(t.password, { exact: true }).fill('a long test password')
  await page.getByLabel(t.adultCheck).check()
  await page.getByLabel(t.termsCheck).check()
  await page.getByRole('button', { name: t.submitSignUp, exact: true }).click()
  await page.getByTestId('test-email-link').click()
  await expect(page.getByTestId('onboarding-step-1')).toBeVisible()
  await page.getByRole('button', { name: d.actions.next }).click()
  await page.getByLabel(d.commerce.groups['4-5']).click()
  await page.getByLabel(d.account.onboarding.childName).fill('Noor')
  await page.getByRole('button', { name: d.actions.next }).click()
  await page.getByRole('button', { name: d.account.onboarding.trialStart }).click()
  await expect(page.getByTestId('storybook')).toHaveAttribute('data-state', 'open')
  const c = d.commerce
  await page.goto(`${lang}/app/checkout/?group=4-5&months=1`)
  await gate(page)
  await page.getByLabel(c.checkout.termsCheck).check()
  await page.getByRole('button', { name: c.checkout.pay }).click()
  await page.getByRole('button', { name: c.checkout.testPaySucceed, exact: true }).click()
  await expect(page.getByTestId('checkout-done')).toHaveAttribute('data-status', 'paid', { timeout: 15_000 })
}

/** Moves the book to `pos` without animation and waits until it rests there. */
async function goTo(page: Page, pos: number) {
  await page.evaluate((p) => (window as unknown as { __reader?: { jump(p: number, a: boolean): void } }).__reader?.jump(p, false), pos)
  await expect(page.getByTestId('reader')).toHaveAttribute('data-position', String(pos))
  await page.waitForTimeout(400)
}

for (const lang of ['en', 'ar'] as const) {
  test(`B03 with its pictures (${lang}): cover, page 1, a middle page, the last page at 390, 768, 1440 px`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'sets its own sizes')
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    await parentWithPass(page, lang, `b03-${lang}@example.test`)
    for (const size of SIZES) {
      await page.setViewportSize({ width: size.w, height: size.h })
      await page.goto(`${lang}/app/story/b03/read`)
      const reader = page.getByTestId('reader')
      await expect(reader).not.toHaveAttribute('data-mode', 'loading', { timeout: 20_000 })
      const positions = Number(await reader.getAttribute('data-positions'))
      expect(positions).toBeGreaterThan(5)
      const spread = size.w >= 1000
      // Single pages: 0 title, 1..13 story pages, then the end page. Open book: two pages a spread.
      const stops = spread
        ? [['cover', 0], ['page1', 1], ['middle', Math.floor(positions / 2)], ['last', positions - 2]] as const
        : [['cover', 0], ['page1', 1], ['middle', 7], ['last', 13]] as const
      for (const [name, pos] of stops) {
        await goTo(page, pos)
        const pages = page.locator('[data-page-no]:not([data-testid="reader"]):visible')
        if (name !== 'cover') {
          expect(await pages.count()).toBeGreaterThan(0)
          await expect(page.getByTestId('art-placeholder').filter({ visible: true })).toHaveCount(0)
          // Every story page in view has its picture, loaded.
          const imgs = pages.locator('img')
          expect(await imgs.count()).toBe(await pages.count())
          for (const img of await imgs.all()) {
            await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true)
            expect(await img.getAttribute('src')).toMatch(/\.webp$/)
          }
        }
        await page.screenshot({ path: `qa/out/b03-book/${lang}-${size.w}-${name}.jpg`, type: 'jpeg', quality: 82 })
      }
      // Every page at every size, for the look at text over art (qa/out/b03-book/all/; "p" is the book position:
      // a page on a phone or tablet, a spread of two pages at 1440 px).
      for (let pos = 1; pos <= positions - 2; pos++) {
        await goTo(page, pos)
        await page.screenshot({ path: `qa/out/b03-book/all/${lang}-${size.w}-p${String(pos).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 82 })
      }
    }
    expect(errors).toEqual([])
  })
}
