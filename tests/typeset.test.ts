import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import type { LangJson, StoryJson } from '@/content/schema'
import type { AgeGroup } from '@/data/types'
import { LANGS, isRtl } from '@/i18n/config'
import { motifOf } from '@/library/motifs'
import { layoutTypeset, typeOrnaments } from '@/reader/typeset'
import { layoutZone, MIN_FONT, scriptOf, TEXT_SCALES, type MeasureAt } from '@/reader/zone'

/**
 * The typographic page of a book without pictures (src/reader/typeset.ts). The measure is an estimate, as in
 * tests/zone.test.ts; the browser tests check the same rules with the real fonts.
 */
const WIDTH = { arabic: 0.52, hebrew: 0.56, latin: 0.54 }
const measureFor = (lang: string): MeasureAt => (s, px) => s.replace(/\p{M}/gu, '').length * px * WIDTH[scriptOf(lang)]
const ROOT = new URL('../content/stories/', import.meta.url).pathname
const read = <T>(p: string) => JSON.parse(readFileSync(p, 'utf8')) as T
const SIZES = { phone: [390, 700], 'phone-small': [320, 560], tablet: [560, 720], desktop: [608, 760] } as const
const base = { pageW: 390, pageH: 700, zone: null, rtl: false, group: '4-5' as AgeGroup, scale: 0, script: 'latin' as const, measure: measureFor('en') }

describe('typographic page', () => {
  it('sets the words larger than a picture page does, inside wide margins, clear of the ornaments', () => {
    const text = 'Every autumn evening, the sun slipped down behind the hills.'
    const type = layoutTypeset({ ...base, text })
    const band = layoutZone({ ...base, text })
    expect(type.layout).toBe('type')
    expect(type.fontSize).toBeGreaterThan(band.fontSize)
    expect(type.box.x).toBeGreaterThanOrEqual(390 * 0.1)
    expect(type.box.x * 2 + type.box.w).toBe(390)
    const o = typeOrnaments(390, 700, false, false)
    expect(type.box.y).toBeGreaterThan(o.top.cy + o.top.size / 2)
    expect(type.box.y + type.box.h).toBeLessThan(o.foot.cy - o.foot.font / 2)
    expect(type.overflow).toBe(false)
  })

  it('classroom mode sets the words at least as large, never below its own floor while they fit, and never off the page', () => {
    for (const text of ['Rain drummed on the kindergarten roof. Tap, tap, tap. It was show-and-tell day. Maya had brought something small from home. She kept it hidden in her hand.', 'The end.']) {
      for (const [pageW, pageH] of [[533, 758], [390, 700], [608, 760]] as const) {
        const plain = layoutTypeset({ ...base, pageW, pageH, text })
        const room = layoutTypeset({ ...base, pageW, pageH, text, classroom: true })
        expect(room.fontSize).toBeGreaterThanOrEqual(plain.fontSize)
        expect(room.overflow).toBe(false)
        expect(room.box.y + room.box.h).toBeLessThanOrEqual(pageH)
      }
    }
    const short = layoutTypeset({ ...base, pageW: 608, pageH: 760, text: 'The end.', classroom: true })
    expect(short.fontSize).toBeGreaterThanOrEqual(layoutTypeset({ ...base, pageW: 608, pageH: 760, text: 'The end.' }).fontSize * 1.3 - 0.01)
  })

  it('the opening flourish of the first page is larger and stands between two rules; other pages carry the small motif', () => {
    const first = typeOrnaments(390, 700, false, true)
    const later = typeOrnaments(390, 700, false, false)
    expect(first.top.size).toBeGreaterThan(later.top.size)
    expect(first.top.rule).toBeGreaterThan(0)
    expect(later.top.rule).toBe(0)
  })

  it('the corner ornament sits at the far side: right for English, left for Arabic and Hebrew', () => {
    const ltr = typeOrnaments(390, 700, false, false).corner
    const rtl = typeOrnaments(390, 700, true, false).corner
    expect(ltr.x + ltr.w / 2).toBeGreaterThan(195)
    expect(rtl.x + rtl.w / 2).toBeLessThan(195)
    // Mirror images of each other.
    expect(rtl.x).toBe(390 - ltr.x - ltr.w)
  })

  it('never goes below the minimum type size; a very long page scrolls instead', () => {
    const long = Array.from({ length: 220 }, () => 'word').join(' ')
    const l = layoutTypeset({ ...base, pageW: 320, pageH: 480, text: long })
    expect(l.fontSize).toBe(MIN_FONT['4-5'])
    expect(l.overflow).toBe(true)
  })

  // Every page of every real story, in every language, on every screen, at the normal and the largest text size:
  // at or above the minimum size, and (at the normal size) every word on the page without scrolling.
  const ids = existsSync(ROOT) ? readdirSync(ROOT).filter((d) => !d.startsWith('sample-') && existsSync(`${ROOT}${d}/story.json`)) : []
  it(`all ${ids.length} stories fit as typographic pages in four languages`, () => {
    expect(ids.length).toBeGreaterThan(40)
    for (const id of ids) {
      const story = read<StoryJson>(`${ROOT}${id}/story.json`)
      const group = story.ageGroups[0] as AgeGroup
      for (const lang of LANGS) {
        const words = read<LangJson>(`${ROOT}${id}/${lang}.json`)
        for (const [name, [pageW, pageH]] of Object.entries(SIZES)) {
          for (const scale of [0, TEXT_SCALES.length - 1]) {
            words.pages.forEach((p, i) => {
              const l = layoutTypeset({ pageW, pageH, zone: null, rtl: isRtl(lang), group, scale, script: scriptOf(lang), text: p.text, measure: measureFor(lang), first: i === 0 })
              const where = `${id} ${lang} page ${p.n} ${name} scale ${scale}`
              expect(l.fontSize, where).toBeGreaterThanOrEqual(MIN_FONT[group] * TEXT_SCALES[scale]! - 0.01)
              if (scale === 0) expect(l.overflow, where).toBe(false)
              expect(l.box.y + l.box.h, where).toBeLessThanOrEqual(pageH)
            })
          }
        }
      }
    }
  })

  it('every real story has a motif of its own choosing, and neighbours on a shelf do not share one', () => {
    for (const shelf of ['a', 'b', 'c']) {
      const motifs = Array.from({ length: 15 }, (_, i) => motifOf(`${shelf}${String(i + 1).padStart(2, '0')}`))
      motifs.forEach((m, i) => {
        if (i) expect(`${m.emblem}`, `${shelf}${i + 1}`).not.toBe(motifs[i - 1]!.emblem)
        if (i) expect(m.colour, `${shelf}${i + 1}`).not.toBe(motifs[i - 1]!.colour)
      })
      expect(new Set(motifs.map((m) => m.emblem)).size).toBe(15)
    }
    // A story that is not listed still gets a stable one.
    expect(motifOf('sample-a')).toEqual(motifOf('sample-a'))
  })
})
