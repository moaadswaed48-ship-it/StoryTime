import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import ar from '../src/i18n/ar/index.ts'
import en from '../src/i18n/en/index.ts'

/**
 * The page layouts of a picture book, on the pilot book B03 (src/reader/layouts.ts; content/SCHEMA.md, "Page
 * layouts"): every page at 390, 768 and 1440 px in English and Arabic, with the real fonts and the real pictures.
 * On every page in view: the words are real text inside the page, at or above the minimum size, nothing scrolls or
 * is cut, no line sits on a part of the picture the page keeps clear, and the ink has at least 4.5:1 contrast (WCAG
 * AA) against what is really behind every line, measured from a screenshot with the words taken away. The book uses
 * at least four different layouts at every size and never the same one three pages running. Also: the flat book (reduced motion, no WebGL) shows the same layouts.
 * Screenshots: qa/out/book-layouts/<lang>-<width>-p<position>.jpg.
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


const INK = [0x26, 0x22, 0x1d] as const

/** The layouts in view, with what the page says about each, and the contrast of the ink against what is behind every line. */
async function inspect(page: Page) {
  // 1. Geometry, with the words in place.
  const pages = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-page-no]:not([data-testid="reader"])')]
      .filter((el) => el.getBoundingClientRect().width > 0 && getComputedStyle(el).visibility !== 'hidden')
      .map((el) => {
        const box = el.getBoundingClientRect()
        const text = el.querySelector<HTMLElement>('[data-testid="page-text"]')!
        const lines = [...text.querySelectorAll<HTMLElement>('p > span')].map((line) => {
          const words = [...line.querySelectorAll<HTMLElement>('[data-w]')].map((w) => w.getBoundingClientRect())
          const x0 = Math.min(...words.map((w) => w.left))
          const x1 = Math.max(...words.map((w) => w.right))
          const r = line.getBoundingClientRect()
          return { x: x0, y: r.top, w: x1 - x0, h: r.height, boxX: r.left, boxW: r.width }
        })
        return {
          n: Number(el.dataset.pageNo),
          box: { x: box.left, y: box.top, w: box.width, h: box.height },
          layout: text.dataset.layout!,
          keepHit: text.dataset.keepHit,
          overflow: text.dataset.overflow,
          font: Number(text.dataset.fontSize),
          min: Number(text.dataset.minFont),
          words: text.innerText.replace(/\s+/g, ' ').trim(),
          lines,
        }
      }),
  )
  // 2. What is behind the words: the same screen with the words hidden, read back pixel by pixel in the browser.
  await page.addStyleTag({ content: '[data-testid="page-text"] { visibility: hidden !important }' }).then((tag) => tag.evaluate((el) => (el as HTMLElement).setAttribute('data-probe', '1')))
  const shot = await page.screenshot({ type: 'png' })
  await page.evaluate(() => document.querySelector('style[data-probe]')?.remove())
  const worst = await page.evaluate(
    async ({ url, pages, ink }) => {
      const img = new Image()
      img.src = url
      await img.decode()
      const c = document.createElement('canvas')
      c.width = img.naturalWidth
      c.height = img.naturalHeight
      const g = c.getContext('2d', { willReadFrequently: true })!
      g.drawImage(img, 0, 0)
      const k = img.naturalWidth / window.innerWidth
      const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
      const lum = (r: number, gg: number, b: number) => 0.2126 * lin(r / 255) + 0.7152 * lin(gg / 255) + 0.0722 * lin(b / 255)
      const inkL = lum(ink[0], ink[1], ink[2])
      return pages.map((p) => {
        let min = 99
        for (const l of p.lines) {
          const x = Math.max(0, Math.floor(l.x * k))
          const y = Math.max(0, Math.floor(l.y * k))
          const w = Math.max(1, Math.min(c.width - x, Math.ceil(l.w * k)))
          const h = Math.max(1, Math.min(c.height - y, Math.ceil(l.h * k)))
          const d = g.getImageData(x, y, w, h).data
          for (let q = 0; q < d.length; q += 4) {
            const L = lum(d[q]!, d[q + 1]!, d[q + 2]!)
            const ratio = (Math.max(L, inkL) + 0.05) / (Math.min(L, inkL) + 0.05)
            if (ratio < min) min = ratio
          }
        }
        return Math.round(min * 100) / 100
      })
    },
    { url: `data:image/png;base64,${shot.toString('base64')}`, pages, ink: INK },
  )
  return pages.map((p, i) => ({ ...p, contrast: worst[i]! }))
}

const report: Record<string, unknown> = {}

for (const lang of ['en', 'ar'] as const) {
  test(`B03 page layouts (${lang}): every page at 390, 768 and 1440 px`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'sets its own sizes')
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    await parentWithPass(page, lang, `layouts-${lang}@example.test`)
    const story = JSON.parse(readFileSync('content/stories/b03/story.json', 'utf8')) as { pages: { n: number; layout: string }[] }
    const text = JSON.parse(readFileSync(`content/stories/b03/${lang}.json`, 'utf8')) as { pages: { n: number; text: string }[] }
    for (const size of SIZES) {
      await page.setViewportSize({ width: size.w, height: size.h })
      await page.goto(`${lang}/app/story/b03/read`)
      const reader = page.getByTestId('reader')
      await expect(reader).not.toHaveAttribute('data-mode', 'loading', { timeout: 20_000 })
      await page.evaluate(() => document.fonts.ready)
      const positions = Number(await reader.getAttribute('data-positions'))
      const used = new Map<number, string>()
      // An open book shows page 1 beside the title page, at position 0.
      for (let pos = 0; pos <= positions - 1; pos++) {
        await goTo(page, pos)
        const seen = await inspect(page)
        if (!seen.length) continue
        for (const img of await page.locator('[data-page-no]:not([data-testid="reader"]):visible img').all()) {
          await expect.poll(() => img.evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true)
        }
        for (const p of seen) {
          const where = `${lang} ${size.w}px page ${p.n} (${p.layout})`
          used.set(p.n, p.layout)
          expect(p.words, where).toBe(text.pages[p.n - 1]!.text.split(/\s+/).join(' ')) // real text, all of it, in order
          expect(p.overflow, where).toBe('false')
          expect(p.keepHit, where).toBe('false')
          expect(p.font, where).toBeGreaterThanOrEqual(p.min - 0.01)
          expect(p.min, where).toBeGreaterThanOrEqual(22)
          for (const l of p.lines) {
            // Every line lies inside its page and inside its own box (nothing cut, nothing past the paper).
            expect(l.x, where).toBeGreaterThanOrEqual(p.box.x - 0.5)
            expect(l.x + l.w, where).toBeLessThanOrEqual(p.box.x + p.box.w + 0.5)
            expect(l.y, where).toBeGreaterThanOrEqual(p.box.y - 0.5)
            expect(l.y + l.h, where).toBeLessThanOrEqual(p.box.y + p.box.h + 0.5)
            expect(l.x, where).toBeGreaterThanOrEqual(l.boxX - 1)
            expect(l.x + l.w, where).toBeLessThanOrEqual(l.boxX + l.boxW + 1)
          }
          expect(p.contrast, `${where}: contrast of the ink against what is behind the words`).toBeGreaterThanOrEqual(4.5)
        }
        await page.screenshot({ path: `qa/out/book-layouts/${lang}-${size.w}-p${String(pos).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 84 })
      }
      expect(used.size, `${lang} ${size.w}px: every story page was seen`).toBe(story.pages.length)
      const list = story.pages.map((p) => used.get(p.n)!)
      report[`${lang}-${size.w}`] = list
      expect(new Set(list).size, `${lang} ${size.w}px layouts: ${list.join(' ')}`).toBeGreaterThanOrEqual(4)
      for (let k = 0; k + 2 < list.length; k++) expect(list[k] === list[k + 1] && list[k] === list[k + 2], `${lang} ${size.w}px, three pages in a row alike: ${list.join(' ')}`).toBe(false)
      // Arabic mirrors the reading side, never the picture: every line starts at the right of its box.
      if (lang === 'ar') {
        await goTo(page, 2)
        for (const p of await inspect(page)) for (const l of p.lines) expect(Math.abs(l.x + l.w - (l.boxX + l.boxW)), `ar page ${p.n}`).toBeLessThan(3)
      }
    }
    info.attach('layouts', { body: JSON.stringify(report, null, 1), contentType: 'application/json' })
    console.log(`layouts in use (${lang}):`, JSON.stringify(report))
    expect(errors).toEqual([])
  })
}

test('B03 page layouts: the flat book (reduced motion, no page-turn engine) shows the same designed pages', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'the phone is enough')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await parentWithPass(page, 'en', 'layouts-flat@example.test')
  const seen: string[] = []
  for (let n = 1; n <= 13; n++) {
    // The flat book has no page-turn engine to drive: each page is opened by its own address.
    await page.goto(`en/app/story/b03/read?page=${n}`)
    await expect(page.getByTestId('reader')).toHaveAttribute('data-mode', 'flat', { timeout: 20_000 })
    await expect(page.locator(`[data-page-no="${n}"]:not([data-testid="reader"]):visible`)).toHaveCount(1)
    const text = page.locator('[data-page-no]:not([data-testid="reader"]):visible [data-testid="page-text"]')
    await expect(text).toHaveCount(1)
    await expect(text).toHaveAttribute('data-overflow', 'false')
    seen.push((await text.getAttribute('data-layout'))!)
    // The paper is still: no animation or transition on it.
    for (const wash of await page.getByTestId('page-wash').filter({ visible: true }).all()) {
      expect(await wash.evaluate((el) => getComputedStyle(el).animationName + getComputedStyle(el).transitionDuration)).toBe('none0s')
    }
  }
  expect(new Set(seen).size, seen.join(' ')).toBeGreaterThanOrEqual(4)
})
