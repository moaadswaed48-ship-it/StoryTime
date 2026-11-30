import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { priceBlocksOrder } from '@/data/rules'
import ar from '@/i18n/ar'
import da from '@/i18n/da'
import en from '@/i18n/en'
import he from '@/i18n/he'

/**
 * Checkout with no price (site finishing, 30 Nov 2026): the screen switches "Continue" off on the same rule that
 * create_order() refuses with price_not_set, so the family never meets that refusal. The browser side is
 * e2e/checkout-no-price.spec.ts; the database side tests/db/access.test.ts and tests/db/owner-part2.test.ts.
 */
describe('priceBlocksOrder: the checkout follows the server rule', () => {
  it('blocks a pass with no price through a real payment company', () => {
    expect(priceBlocksOrder(null, 'cardcom')).toBe(true)
    expect(priceBlocksOrder(null, 'stand-in')).toBe(true)
  })
  it('lets a priced pass through, and lets the test checkout try a pass with no price (as create_order does)', () => {
    expect(priceBlocksOrder(4990, 'cardcom')).toBe(false)
    expect(priceBlocksOrder(4990, 'test')).toBe(false)
    expect(priceBlocksOrder(null, 'test')).toBe(false)
  })
  it('is the rule of the newest create_order() in SQL', () => {
    const dir = 'supabase/migrations'
    const files = readdirSync(dir).filter((f) => f.endsWith('.sql')).sort()
    const last = files.filter((f) => /function\s+(public\.)?create_order\s*\(/i.test(readFileSync(join(dir, f), 'utf8'))).at(-1)!
    expect(readFileSync(join(dir, last), 'utf8')).toMatch(/if v_price is null and p_provider <> 'test' then raise exception 'price_not_set'/)
  })
})

describe('review 30 Nov: the words say what the page does', () => {
  for (const d of [en, ar, he, da]) {
    const t = d.commerce.checkout
    it(`with no pass priced, the page does not send the family to "the other passes" (${t.title})`, () => {
      expect(t.noPriceNoneLead).not.toBe(t.noPriceLead)
    })
    it(`the test checkout's removed-price line is not the "cannot be bought" line (${t.title})`, () => {
      expect(t.priceRemovedTestLead).not.toBe(t.priceRemovedLead)
      expect(t.priceRemovedTestLead).not.toContain('{price}')
    })
  }
})

describe('the reason is written in all four languages', () => {
  it('has a title, a reason and the test-mode note, none empty and none left in English', () => {
    for (const d of [ar, da, he]) {
      for (const k of ['noPriceTitle', 'noPriceLead', 'noPriceNoneLead', 'noPriceTestNote', 'priceRemovedTestLead'] as const) {
        expect(d.commerce.checkout[k].trim()).not.toBe('')
        expect(d.commerce.checkout[k]).not.toBe(en.commerce.checkout[k])
      }
    }
  })
})
