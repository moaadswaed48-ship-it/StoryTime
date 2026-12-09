import { describe, expect, it } from 'vitest'
import ar from '@/i18n/ar/account'
import da from '@/i18n/da/account'
import en from '@/i18n/en/account'
import he from '@/i18n/he/account'
import { DEFAULT_CHILD_NAMES, shownName } from '@/features/family/useFamily'

/** Panel 9 Dec, finding 17: the default profile name is shown in the language being read. */
describe('default profile name', () => {
  it('the list matches the four dictionaries', () => {
    expect([...DEFAULT_CHILD_NAMES].sort()).toEqual([en, da, he, ar].map((d) => d.onboarding.childDefault).sort())
  })
  it('a default name follows the language; a real name never changes', () => {
    expect(shownName('Reader', ar.onboarding.childDefault)).toBe('ملف القراءة')
    expect(shownName('ملف القراءة', en.onboarding.childDefault)).toBe('Reader')
    expect(shownName('Lina', ar.onboarding.childDefault)).toBe('Lina')
  })
})
