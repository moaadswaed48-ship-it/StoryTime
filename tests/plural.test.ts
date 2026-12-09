import { describe, expect, it } from 'vitest'
import ar from '@/i18n/ar/stories'
import da from '@/i18n/da/stories'
import en from '@/i18n/en/stories'
import he from '@/i18n/he/stories'
import { plural } from '@/i18n/plural'

/** Panel 9 Dec, finding 10: a number and its noun agree in every language ("نحو 10 دقائق", never "نحو 10 دقيقة"). */
describe('numbers with nouns', () => {
  it('Arabic: 3 to 10 take the plural, 11 and up the singular', () => {
    const m = ar.activity.minutes
    expect(plural('ar', 1, m)).toBe('نحو دقيقة واحدة')
    expect(plural('ar', 2, m)).toBe('نحو دقيقتين')
    expect(plural('ar', 3, m)).toBe('نحو 3 دقائق')
    expect(plural('ar', 10, m)).toBe('نحو 10 دقائق')
    expect(plural('ar', 11, m)).toBe('نحو 11 دقيقة')
    expect(plural('ar', 15, m)).toBe('نحو 15 دقيقة')
    expect(plural('ar', 100, m)).toBe('نحو 100 دقيقة')
  })
  it('Hebrew, English and Danish', () => {
    expect(plural('he', 10, he.activity.minutes)).toBe('כ־10 דקות')
    expect(plural('en', 1, en.activity.minutes)).toBe('About 1 minute')
    expect(plural('en', 10, en.activity.minutes)).toBe('About 10 minutes')
    expect(plural('da', 1, da.activity.minutes)).toBe('Cirka 1 minut')
    expect(plural('da', 15, da.activity.minutes)).toBe('Cirka 15 minutter')
  })
})
