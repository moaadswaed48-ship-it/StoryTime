import { describe, expect, it } from 'vitest'
import { isGrownUpYear } from '@/features/account/ParentGate'

/** Panel 9 Dec, finding 11: the grown-up check asks for a birth year that makes the person 18 or older. */
describe('grown-up check', () => {
  const now = new Date('2026-12-09T12:00:00Z')
  it('accepts an adult birth year', () => {
    expect(isGrownUpYear('1985', now)).toBe(true)
    expect(isGrownUpYear('2008', now)).toBe(true)
    expect(isGrownUpYear('1920', now)).toBe(true)
    // An Arabic or Persian keyboard's digits are the same numbers.
    expect(isGrownUpYear('١٩٦٠', now)).toBe(true)
    expect(isGrownUpYear('۱۹۶۰', now)).toBe(true)
  })
  it("refuses a child's year, nonsense and short input", () => {
    expect(isGrownUpYear('2021', now)).toBe(false)
    expect(isGrownUpYear('2009', now)).toBe(false)
    expect(isGrownUpYear('1800', now)).toBe(false)
    expect(isGrownUpYear('85', now)).toBe(false)
    expect(isGrownUpYear('', now)).toBe(false)
  })
})
