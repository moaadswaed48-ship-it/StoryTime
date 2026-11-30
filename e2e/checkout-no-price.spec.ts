import { createHash } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import da from '../src/i18n/da/index.ts'
import en from '../src/i18n/en/index.ts'
import he from '../src/i18n/he/index.ts'
import { standInRealProvider } from './stand-in-provider.ts'

/**
 * Checkout with no price set (site finishing, 30 Nov 2026), in all four languages on the built site:
 *   - with a real payment company (a stand-in, see stand-in-provider.ts) a pass with no price cannot be bought:
 *     "Continue to payment" is switched off, the page says why and offers the passes, and no order is made; once the
 *     owner sets a price the same page lets the family continue
 *   - with the test checkout (the only one connected today) a pass with no price may still be tried, as create_order()
 *     allows for the test provider, and a short note says that a real company would refuse it
 * The server refusal (price_not_set) stays the backstop: tests/db/*. Amounts are test data in this browser only.
 * Review 30 Nov (findings 5 and 6): the reason comes before the terms tick box, and when no pass has a price at all
 * the page says that prices are not set yet and offers the way back to the library, not "the other passes".
 * Screenshots: qa/out/site30/ and qa/out/fix30/.
 */
const SHOTS = 'qa/out/site30'
const FIX_SHOTS = 'qa/out/fix30'
mkdirSync(SHOTS, { recursive: true })
mkdirSync(FIX_SHOTS, { recursive: true })
const DICT = { en, ar, he, da } as const
type L = keyof typeof DICT
test.describe.configure({ timeout: 240_000 })

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text()))
  return errors
}
const noSideScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false)

/** A signed-in family with a 4-5 child and no pass, and the owner's prices as given (none by default). */
async function seed(page: Page, lang: L, prices: { ageGroup: string; months: number; priceAgorot: number }[] = []) {
  await page.goto(`${lang}/`)
  const hash = createHash('sha256').update('e2e:a long test password').digest('hex')
  await page.evaluate(([hash, lang, prices]) => {
    const ago = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()
    localStorage.setItem('storytime.local.v1', JSON.stringify({
      version: 1,
      users: [{ id: 'family-e2e', email: 'family@example.test', salt: 'e2e', hash, confirmedAt: ago(100), createdAt: ago(100) }],
      profiles: { 'family-e2e': { role: 'parent', language: lang, storyLanguage: null, onboardedAt: ago(100), createdAt: ago(100), prefs: {} } },
      learners: [{ id: 'child-e2e', kind: 'child', name: 'Noor', ageGroup: '4-5', accountId: 'family-e2e', createdAt: ago(100) }],
      consents: [], trials: [], payments: [], providerEvents: [], outbox: [], tokens: [], deletionRequests: [], failedSignIns: {}, progress: [],
      orders: [], passes: [], refunds: [], cancellationRequests: [], contactMessages: [], prices,
    }))
    localStorage.setItem('storytime.local.session', JSON.stringify({ userId: 'family-e2e', email: 'family@example.test' }))
  }, [hash, lang, prices] as const)
}

async function openCheckout(page: Page, lang: L) {
  await page.goto(`${lang}/app/checkout/?group=4-5&months=3`)
  const input = page.getByTestId('gate-answer')
  await expect(input.or(page.getByTestId('checkout-summary')).first()).toBeVisible()
  if (await input.isVisible()) {
    await input.fill(String(Number(await input.getAttribute('data-a')) * Number(await input.getAttribute('data-b'))))
    await input.press('Enter')
  }
  await expect(page.getByTestId('checkout-summary')).toBeVisible()
}
const orders = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('storytime.local.v1')!).orders.length as number)
/** The notice ends above the terms tick box: the reason is read before the family is asked to agree. */
async function aboveTerms(page: Page, testId: string, termsLabel: string) {
  const note = (await page.getByTestId(testId).boundingBox())!
  const terms = (await page.getByLabel(termsLabel).boundingBox())!
  expect(note.y + note.height, `${testId} comes before the terms tick box`).toBeLessThanOrEqual(terms.y)
}

for (const lang of ['en', 'ar', 'he', 'da'] as const) {
  test(`no price and a real payment company: "Continue" is off and the page says why (${lang})`, async ({ page }, info) => {
    const errors = watchErrors(page)
    const d = DICT[lang]
    const t = d.commerce.checkout
    const provider = await standInRealProvider(page)
    await seed(page, lang)
    await openCheckout(page, lang)
    provider.check()
    await expect(page.getByText(t.testBadge)).toHaveCount(0) // the stand-in is not the test checkout

    const note = page.getByTestId('checkout-no-price')
    await expect(note).toContainText(t.noPriceTitle)
    // No pass has a price at all: the page says that prices are not set yet and offers the way back to the library,
    // not "the other passes" (they have no price either).
    await expect(note).toContainText(t.noPriceNoneLead)
    await expect(note).not.toContainText(t.noPriceLead)
    await expect(note.getByRole('link', { name: d.commerce.access.seePasses })).toHaveCount(0)
    await expect(note.getByRole('link', { name: t.toLibrary })).toHaveAttribute('href', new RegExp(`/${lang}/app/library/?$`))
    await aboveTerms(page, 'checkout-no-price', t.termsCheck)
    const pay = page.getByRole('button', { name: t.pay })
    await expect(pay).toBeDisabled()
    // The button names the reason for a screen reader.
    expect(await pay.getAttribute('aria-describedby')).toBe(await note.getAttribute('id'))
    // Even with the terms ticked, nothing can be sent: no order, no payment page.
    await page.getByLabel(t.termsCheck).check()
    await expect(pay).toBeDisabled()
    await pay.click({ force: true })
    await expect(page.getByTestId('test-pay')).toHaveCount(0)
    expect(await orders(page)).toBe(0)
    await expect(page.getByTestId('checkout-no-price-test')).toHaveCount(0)
    await noSideScroll(page)
    await page.screenshot({ path: `${SHOTS}/checkout-no-price-real-${lang}-${info.project.name}.png`, fullPage: true })
    if (lang === 'en' || lang === 'ar') {
      await page.screenshot({ path: `${FIX_SHOTS}/checkout-no-price-none-${lang}-${info.project.name}.png`, fullPage: true })
      if (info.project.name === 'phone') {
        await page.setViewportSize({ width: 844, height: 390 })
        await page.screenshot({ path: `${FIX_SHOTS}/checkout-no-price-none-${lang}-sideways.png`, fullPage: true })
        await page.setViewportSize({ width: 390, height: 844 })
      }
    }

    // The owner sets a price: the same page now lets the family continue.
    await page.evaluate(() => {
      const db = JSON.parse(localStorage.getItem('storytime.local.v1')!)
      db.prices = [{ ageGroup: '4-5', months: 3, priceAgorot: 4990 }]
      localStorage.setItem('storytime.local.v1', JSON.stringify(db))
    })
    await openCheckout(page, lang)
    await expect(page.getByTestId('checkout-summary')).toContainText(/49[.,]90/) // Danish writes 49,90
    await expect(page.getByTestId('checkout-no-price')).toHaveCount(0)
    await expect(page.getByRole('button', { name: t.pay })).toBeEnabled()
    expect(errors).toEqual([])
  })

  test(`no price for this pass, but another pass has one: the page offers the other passes (${lang})`, async ({ page }, info) => {
    const errors = watchErrors(page)
    const d = DICT[lang]
    const t = d.commerce.checkout
    const provider = await standInRealProvider(page)
    await seed(page, lang, [{ ageGroup: '4-5', months: 1, priceAgorot: 1990 }]) // one month priced, three months not
    await openCheckout(page, lang)
    provider.check()
    const note = page.getByTestId('checkout-no-price')
    await expect(note).toContainText(t.noPriceTitle)
    await expect(note).toContainText(t.noPriceLead)
    await expect(note.getByRole('link', { name: d.commerce.access.seePasses })).toHaveAttribute('href', new RegExp(`/${lang}/app/plans/?$`))
    await expect(note.getByRole('link', { name: t.toLibrary })).toHaveCount(0)
    await aboveTerms(page, 'checkout-no-price', t.termsCheck)
    await expect(page.getByRole('button', { name: t.pay })).toBeDisabled()
    await noSideScroll(page)
    if (lang === 'en' || lang === 'ar') await page.screenshot({ path: `${FIX_SHOTS}/checkout-no-price-other-priced-${lang}-${info.project.name}.png`, fullPage: true })
    expect(errors).toEqual([])
  })

  test(`no price with the test checkout: it may still be tried, and a note says a real company would refuse it (${lang})`, async ({ page }, info) => {
    const errors = watchErrors(page)
    const t = DICT[lang].commerce.checkout
    await seed(page, lang)
    await openCheckout(page, lang)
    await expect(page.getByText(t.testBadge)).toBeVisible()
    await expect(page.getByTestId('checkout-no-price-test')).toHaveText(t.noPriceTestNote)
    await expect(page.getByTestId('checkout-no-price')).toHaveCount(0)
    await aboveTerms(page, 'checkout-no-price-test', t.termsCheck)
    await page.getByLabel(t.termsCheck).check()
    await noSideScroll(page)
    await page.screenshot({ path: `${SHOTS}/checkout-no-price-test-${lang}-${info.project.name}.png`, fullPage: true })
    await page.getByRole('button', { name: t.pay }).click()
    await expect(page.getByTestId('test-pay')).toBeVisible()
    expect(await orders(page)).toBe(1)
    expect(errors).toEqual([])
  })
}
