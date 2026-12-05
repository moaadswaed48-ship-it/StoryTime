import { createHash } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { expect, test, type Page, type TestInfo } from '@playwright/test'
import { formatShekels } from '../src/i18n/format.ts'
import ar from '../src/i18n/ar/index.ts'
import da from '../src/i18n/da/index.ts'
import en from '../src/i18n/en/index.ts'
import he from '../src/i18n/he/index.ts'

/**
 * The purchase slip (owner's pick 3A, 5 Dec 2026) on the built site: a test purchase prints a slip with the price
 * paid, the order number and the date; it opens again from Settings; "test, nothing charged", the placeholder seller
 * and VAT are shown; it is still under reduced motion; Arabic and Hebrew keep "4–5" and the figures left to right.
 * Screenshots: qa/out/receipt/ (390 and 1440 px, en and ar, one frame mid-print).
 */
const SHOTS = 'qa/out/receipt'
mkdirSync(SHOTS, { recursive: true })
const DICT = { en, ar, he, da } as const
type L = keyof typeof DICT
test.describe.configure({ timeout: 180_000 })

function watchErrors(page: Page) {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errors.push(m.text()))
  return errors
}
const noSideScroll = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false)
const pad = (n: number) => String(n).padStart(2, '0')
const today = () => { const d = new Date(); return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}` }

/** A signed-in family with a 4-5 child, no pass, and the given prices (test data in this browser only). */
async function seed(page: Page, lang: L, prices: { ageGroup: string; months: number; priceAgorot: number }[]) {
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

async function passGate(page: Page) {
  const input = page.getByTestId('gate-answer')
  await expect(input.or(page.getByTestId('checkout-summary')).or(page.getByTestId('passes')).or(page.getByTestId('payment')).first()).toBeVisible()
  if (await input.isVisible()) {
    await input.fill(String(Number(await input.getAttribute('data-a')) * Number(await input.getAttribute('data-b'))))
    await input.press('Enter')
  }
}

/** Buys the 3-month pass for ages 4-5 through the test checkout and returns the order id. */
async function buy(page: Page, lang: L) {
  const t = DICT[lang].commerce.checkout
  await page.goto(`${lang}/app/checkout/?group=4-5&months=3`)
  await passGate(page)
  await expect(page.getByTestId('checkout-summary')).toBeVisible()
  await page.getByLabel(t.termsCheck).check()
  await page.getByRole('button', { name: t.pay }).click()
  await expect(page.getByTestId('test-pay')).toBeVisible()
  await page.getByRole('button', { name: t.testPaySucceed, exact: true }).click()
  await expect(page.getByTestId('checkout-done')).toHaveAttribute('data-status', 'paid', { timeout: 15_000 })
  await expect(page.getByTestId('receipt')).toBeVisible()
  return new URL(page.url()).searchParams.get('order')!
}

const shot = (page: Page, info: TestInfo, name: string) => page.screenshot({ path: `${SHOTS}/${name}-${info.project.name}.png`, fullPage: true })

for (const lang of ['en', 'ar', 'he', 'da'] as const) {
  test(`a test purchase prints a slip with the price, the order number and the date (${lang})`, async ({ page }, info) => {
    const errors = watchErrors(page)
    const d = DICT[lang]
    const r = d.commerce.receipt
    await seed(page, lang, [{ ageGroup: '4-5', months: 3, priceAgorot: 14_900 }])
    const id = await buy(page, lang)
    const slip = page.getByTestId('receipt')
    const ref = `ST-${id.slice(0, 8).toUpperCase()}`

    if (lang === 'en' || lang === 'ar') {
      // One frame mid-print: the paper is half out of the slot.
      await page.evaluate(() => document.getAnimations().forEach((a) => { a.pause(); a.currentTime = 600 }))
      await shot(page, info, `print-mid-${lang}`)
      await page.evaluate(() => document.getAnimations().forEach((a) => a.finish()))
    }

    const price = formatShekels(14_900, lang)!
    await expect(slip.getByTestId('receipt-price')).toContainText(price)
    await expect(slip.getByTestId('receipt-price')).toContainText(r.testNote)
    await expect(slip.getByTestId('receipt-total')).toContainText(price)
    await expect(slip.getByTestId('receipt-ref')).toContainText(ref)
    await expect(slip.getByTestId('receipt-date')).toContainText(today())
    await expect(slip.getByTestId('receipt-vat')).toContainText(d.commerce.plans.placeholderBadge)
    await expect(slip.getByTestId('receipt-seller')).toContainText(d.commerce.plans.placeholderBadge)
    await expect(slip).toContainText(r.testCard)
    await expect(slip).toContainText(d.commerce.groups['4-5'])
    await expect(slip.getByRole('button', { name: r.print })).toBeVisible()
    await expect(slip.getByRole('link', { name: d.commerce.checkout.toLibrary })).toHaveAttribute('href', new RegExp(`/${lang}/app/library/?$`))
    // "4–5" reads left to right inside Arabic and Hebrew.
    const ltr = slip.locator('bdi[dir="ltr"]', { hasText: '4–5' })
    await expect(ltr).toHaveCount(1)
    await noSideScroll(page)
    if (lang === 'en' || lang === 'ar') await shot(page, info, `done-${lang}`)

    // Settings, payment history: the same slip opens again.
    await page.goto(`${lang}/app/settings/`)
    await passGate(page)
    const pay = page.getByTestId('payment').filter({ hasText: ref })
    await pay.getByTestId('receipt-toggle').click()
    await expect(pay.getByTestId('receipt-ref')).toContainText(ref)
    await expect(pay.getByTestId('receipt-price')).toContainText(price)
    await expect(pay.getByTestId('receipt-date')).toContainText(today())
    await page.evaluate(() => document.getAnimations().forEach((a) => a.finish()))
    await noSideScroll(page)
    if (lang === 'en' || lang === 'ar') await pay.screenshot({ path: `${SHOTS}/settings-${lang}-${info.project.name}.png` })
    expect(errors).toEqual([])
  })
}

test('no price set: the slip shows the test amount, marked "test, nothing charged"; still under reduced motion', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await seed(page, 'en', [])
  await buy(page, 'en')
  const slip = page.getByTestId('receipt')
  await expect(slip.getByTestId('receipt-price')).toContainText(formatShekels(0, 'en')!)
  await expect(slip.getByTestId('receipt-price')).toContainText(en.commerce.receipt.testNote)
  // Nothing moves: the slip is simply there.
  expect(await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)).toBe(0)
  await shot(page, info, 'done-placeholder-reduced-en')
})

test('"Save / print" prints the slip alone', async ({ page }) => {
  await seed(page, 'en', [{ ageGroup: '4-5', months: 3, priceAgorot: 14_900 }])
  await buy(page, 'en')
  await page.emulateMedia({ media: 'print' })
  await expect(page.getByTestId('receipt').getByTestId('receipt-ref')).toBeVisible()
  await expect(page.getByTestId('receipt-print')).toBeHidden()
  await expect(page.getByText(en.commerce.checkout.successTitle)).toBeHidden()
})
