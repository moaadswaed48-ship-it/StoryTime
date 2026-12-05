import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { checkStory, designOf, layoutProblems, type LangJson, type StoryJson } from '@/content/schema'
import type { AgeGroup, PageDesign } from '@/data/types'
import { LANGS, isRtl } from '@/i18n/config'
import { stageFor } from '@/reader/layout'
import { keepOnPage, layoutPage, PAPER_MIN_ALPHA, POOL_ALPHA, splitSentences, waveAt, type PageInput } from '@/reader/layouts'
import { layoutZone, MIN_FONT, scriptOf, TEXT_SCALES, type MeasureAt, type Rect, type ZoneLayout } from '@/reader/zone'

/**
 * The page layouts of a picture book (src/reader/layouts.ts, content/SCHEMA.md "Page layouts"). The measure is the
 * estimate of tests/zone.test.ts; the browser walk (e2e/book-layouts.spec.ts) checks the same rules with the real
 * fonts and measures the contrast over the real pictures.
 */
const WIDTH = { arabic: 0.52, hebrew: 0.56, latin: 0.54 }
const measureFor = (lang: string): MeasureAt => (s, px) => s.replace(/\p{M}/gu, '').length * px * WIDTH[scriptOf(lang)]
const ROOT = new URL('../content/stories/', import.meta.url).pathname
const read = <T>(p: string) => JSON.parse(readFileSync(p, 'utf8')) as T
const base = { pageW: 390, pageH: 648, rtl: false, group: '4-5' as AgeGroup, scale: 0, script: 'latin' as const, measure: measureFor('en'), zone: { side: 'full' as const, v: 'bottom' as const, size: 'm' as const }, pageNo: 3 }
const TEXT = 'Maya drew a sun. A giant sun, big and round and yellow. It took her all morning.'
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
/** Where the glyphs of every line lie (a line starts at the reading side of its box). */
const inks = (l: ZoneLayout, i: PageInput): Rect[] =>
  (l.rows ?? []).map((r) => {
    const tw = Math.min(r.w, i.measure(r.text, l.fontSize))
    return { x: i.rtl ? r.x + r.w - tw : r.x, y: r.y, w: tw, h: l.lineHeight }
  })

describe('page layouts', () => {
  it('cuts a page in two at a sentence end, never inside a quotation, and loses nothing', () => {
    expect(splitSentences('One two three. Four five six. Seven eight nine.')).toEqual(['One two three.', 'Four five six. Seven eight nine.'])
    // "!” he called." is one sentence: the cut falls before the quotation, not inside or right after it.
    expect(splitSentences('Baba Karim leaned over. “That’s the biggest sun!” he called. Maya laughed.')).toEqual(['Baba Karim leaned over.', '“That’s the biggest sun!” he called. Maya laughed.'])
    // A colon that opens a quotation is a cut.
    expect(splitSentences('انحنى بابا كريم ونادى: «هذه أكبر شمس!» فضحكت مايا.')).toEqual(['انحنى بابا كريم ونادى:', '«هذه أكبر شمس!» فضحكت مايا.'])
    expect(splitSentences('Only one sentence here.')).toBeNull()
    const [a, b] = splitSentences(TEXT)!
    expect(`${a} ${b}`).toBe(TEXT)
  })

  it('maps a keep box of the picture onto the page the way the picture covers it', () => {
    // A 3:4 picture on a taller page is cropped at the sides; on a wider page, at the top and bottom.
    const [tall] = keepOnPage([[0.5, 0.5, 0.25, 0.25]], 300, 500)
    expect(tall).toEqual({ x: 150, y: 250, w: 93.75, h: 125 })
    const [wide] = keepOnPage([[0, 0, 0.5, 0.5]], 600, 400)
    expect(wide).toEqual({ x: 0, y: -200, w: 300, h: 400 })
  })

  it('a page with no layout is the classic band, unchanged', () => {
    const plain = layoutPage({ ...base, text: TEXT })
    const legacy = layoutZone({ ...base, text: TEXT })
    expect(plain).toEqual({ ...legacy, layout: 'band', keepHit: false })
    expect(plain.rows).toBeUndefined()
  })

  it('corner: start and end mirror with the reading direction; left and right stay with the picture', () => {
    const design = (side: 'start' | 'left'): PageDesign => ({ layout: 'corner', areas: [{ side, v: 'top' }] })
    const big = { ...base, pageW: 700, pageH: 880, text: 'Short words here.' }
    const ltr = layoutPage({ ...big, design: design('start') })
    const rtl = layoutPage({ ...big, design: design('start'), rtl: true })
    expect([ltr.layout, ltr.side, rtl.side]).toEqual(['corner', 'left', 'right'])
    expect(rtl.box.x + rtl.box.w).toBeCloseTo(700 - ltr.box.x, 0)
    expect(layoutPage({ ...big, design: design('left'), rtl: true }).side).toBe('left')
    // The block hugs its words: it is not a band.
    expect(ltr.box.w).toBeLessThan(700 * 0.6)
    expect(ltr.washes).toHaveLength(1)
  })

  it('split: the first sentences in one place, the rest in another, in reading order', () => {
    const l = layoutPage({ ...base, text: TEXT, design: { layout: 'split' } })
    expect(l.layout).toBe('split')
    expect(l.washes).toHaveLength(2)
    expect(l.lines.join(' ')).toBe(TEXT)
    const ys = l.rows!.map((r) => r.y)
    expect(ys[0]).toBeLessThan(120) // top
    expect(ys[ys.length - 1]!).toBeGreaterThan(648 - 120) // bottom
    expect(Math.max(...ys.slice(1).map((y, k) => y - ys[k]!))).toBeGreaterThan(l.lineHeight * 2) // a gap for the picture
    // One sentence cannot be split: the page steps down.
    expect(layoutPage({ ...base, text: 'Only one sentence here.', design: { layout: 'split' } }).layout).not.toBe('split')
  })

  it('wrap: the lines beside a kept part of the picture are shorter, and the paper follows them', () => {
    // A subject in the top right: the first lines stop short of it, the later ones run the full width.
    const design: PageDesign = { layout: 'wrap', areas: [{ side: 'left', v: 'top' }], keep: [[0.62, 0, 0.3, 0.2]] }
    const input = { ...base, text: `${TEXT} ${TEXT}`, design }
    const l = layoutPage(input)
    expect(l.layout).toBe('wrap')
    const widths = l.rows!.map((r) => r.w)
    expect(widths[0]!).toBeLessThan(widths[widths.length - 1]! - 40)
    expect(l.lines.join(' ')).toBe(`${TEXT} ${TEXT}`)
    const keep = keepOnPage(design.keep, 390, 648)
    for (const ink of inks(l, input)) for (const k of keep) expect(overlaps(ink, k)).toBe(false)
    // In Arabic the same lines start at the right, against the curve.
    const ar = layoutPage({ ...input, rtl: true })
    expect(ar.layout).toBe('wrap')
    expect(ar.side).toBe('left')
    // Nothing to flow round: the corner draws it.
    expect(layoutPage({ ...input, design: { ...design, keep: [[0.4, 0.8, 0.2, 0.1]] } }).layout).toBe('corner')
  })

  it('wave: the words sit past the wave, at least a blur and a half beyond its nearest crest', () => {
    for (const v of ['top', 'bottom'] as const) {
      const l = layoutPage({ ...base, zone: { side: 'full', v, size: 'm' }, text: TEXT, design: { layout: 'wave' } })
      expect(l.layout).toBe('wave')
      expect(l.washes).toHaveLength(2)
      const solid = l.washes![1]!
      expect(solid.alpha).toBe(1)
      // Read the wave back from its path: the first 41 points are the wave itself.
      const pts = solid.d.slice(1).split(' L').slice(0, 41).map((p) => p.split(' ').map(Number))
      const ys = pts.map((p) => p[1]!)
      if (v === 'bottom') expect(Math.max(...ys)).toBeLessThanOrEqual(l.box.y - 1.5 * solid.blur + 0.2)
      else expect(Math.min(...ys)).toBeGreaterThanOrEqual(l.box.y + l.box.h + 1.5 * solid.blur - 0.2)
      expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(6) // it is a wave, not a line
    }
    // Every page has its own wave, and a wave stays between -1 and 1.
    expect(waveAt(100, 390, 2)).not.toBeCloseTo(waveAt(100, 390, 3), 3)
    for (let x = 0; x <= 390; x += 13) expect(Math.abs(waveAt(x, 390, 5))).toBeLessThanOrEqual(1)
  })

  it('steps down to the simpler layout instead of overflowing: small page, larger text, classroom', () => {
    const design: PageDesign = { layout: 'corner', areas: [{ side: 'start', v: 'top' }] }
    const long = Array.from({ length: 70 }, (_, k) => `word${k}`).join(' ')
    const l = layoutPage({ ...base, text: long, design })
    expect(l.layout).toBe('band')
    expect(l.fontSize).toBeGreaterThanOrEqual(MIN_FONT['4-5'])
    expect(l.lines.join(' ')).toBe(long)
    // The reader's largest text size keeps its own floor in every layout.
    for (const layout of ['corner', 'split', 'wave', 'wrap', 'band'] as const) {
      for (let s = 0; s < TEXT_SCALES.length; s++) {
        const x = layoutPage({ ...base, scale: s, text: TEXT, design: { layout, keep: [[0.3, 0.4, 0.4, 0.2]] } })
        expect(x.fontSize, `${layout} scale ${s}`).toBeGreaterThanOrEqual(MIN_FONT['4-5'] * TEXT_SCALES[s]! - 0.01)
        expect(x.lines.join(' '), `${layout} scale ${s}`).toBe(TEXT)
      }
    }
    // Classroom mode does not trade size for a layout: the words are as big as the classic band gives them.
    const input = { ...base, pageW: 900, pageH: 1100, text: `${TEXT} ${TEXT} ${TEXT}`, design, classroom: true }
    expect(layoutPage(input).fontSize).toBe(layoutZone(input).fontSize)
    expect(layoutPage({ ...input, text: 'Short words here.' }).layout).toBe('corner')
  })

  it('the paper under the words is strong enough for AA contrast on any picture', () => {
    // Ink #26221d on paper #fbf8f1 at this strength over black, by the WCAG formula.
    const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    const lum = (r: number, g: number, b: number) => 0.2126 * lin(r / 255) + 0.7152 * lin(g / 255) + 0.0722 * lin(b / 255)
    const ink = lum(0x26, 0x22, 0x1d)
    const over = (a: number) => lum(0xfb * a, 0xf8 * a, 0xf1 * a)
    expect((over(PAPER_MIN_ALPHA) + 0.05) / (ink + 0.05)).toBeGreaterThanOrEqual(4.5)
    // A glyph lies at least 1.5 blur radii inside its pool: the blurred edge has reached 93 % of the pool there.
    expect(POOL_ALPHA * 0.93).toBeGreaterThan(PAPER_MIN_ALPHA)
  })

  it('rejects layout fields that are not well formed', () => {
    const zone = { side: 'full' as const, v: 'top' as const, size: 'm' as const }
    expect(layoutProblems({ zone })).toEqual([])
    expect(layoutProblems({ zone, layout: 'wave', keep: [[0.1, 0.1, 0.2, 0.2]] })).toEqual([])
    expect(layoutProblems({ zone, layout: 'cloud' }).join()).toMatch(/unknown layout/)
    expect(layoutProblems({ zone, layout: 'corner', keep: [[0.9, 0.1, 0.2, 0.2]] }).join()).toMatch(/keep box/)
    expect(layoutProblems({ zone, layout: 'split', areas: [{ side: 'left', v: 'top' }] }).join()).toMatch(/two areas/)
    expect(layoutProblems({ zone: { ...zone, side: 'start' }, layout: 'wave' }).join()).toMatch(/full-width zone/)
    expect(layoutProblems({ zone, layout: 'wrap' }).join()).toMatch(/keep box to flow round/)
    expect(designOf({ zone, layout: 'cloud' as never })).toBeNull()
    expect(designOf({ zone, layout: 'corner', keep: [[0.1, 0.1, 0.2, 0.2]] })).toEqual({ layout: 'corner', keep: [[0.1, 0.1, 0.2, 0.2]] })
  })

  // ---- every designed story folder ---------------------------------------------------------------------------
  const folders = readdirSync(ROOT).filter((id) => ['story.json', ...LANGS.map((l) => `${l}.json`)].every((f) => existsSync(`${ROOT}${id}/${f}`)))
  const designed = folders.filter((id) => read<StoryJson>(`${ROOT}${id}/story.json`).pages.some((p) => p.layout))
  it('B03 is designed', () => expect(designed).toContain('b03'))
  // The book area of the reader at 390 x 844, 768 x 1024 and 1440 x 900 (measured in the browser), a small phone, and
  // a phone held sideways.
  const PAGES = { phone: [390, 648], tablet: [768, 828], desktop: [569, 712], 'phone-small': [320, 560], sideways: [stageFor(844, 258).pageW, stageFor(844, 258).pageH] } as const
  for (const id of designed) {
    const story = read<StoryJson>(`${ROOT}${id}/story.json`)
    const group = story.ageGroups[0]!
    const all = (lang: (typeof LANGS)[number], w: number, h: number, scale = 0) => {
      const json = read<LangJson>(`${ROOT}${id}/${lang}.json`)
      return story.pages.map((p) => {
        const input: PageInput = { pageW: w, pageH: h, zone: p.zone, design: designOf(p), pageNo: p.n, rtl: isRtl(lang), group, scale, script: scriptOf(lang), text: json.pages[p.n - 1]!.text, measure: measureFor(lang) }
        return { p, input, l: layoutPage(input) }
      })
    }

    it(`${id}: its layout fields are well formed and every page has keep boxes`, () => {
      const langs = Object.fromEntries(LANGS.map((l) => [l, read<LangJson>(`${ROOT}${id}/${l}.json`)]))
      expect(checkStory(story, langs).filter((x) => x.includes('story.json'))).toEqual([])
      for (const p of story.pages) {
        expect(designOf(p), `page ${p.n}`).not.toBeNull()
        expect(p.keep?.length, `page ${p.n}`).toBeGreaterThan(0)
      }
    })

    it(`${id}: every page, language and screen: minimum size kept, nothing lost, nothing scrolls, every line on the page`, () => {
      for (const [name, [w, h]] of Object.entries(PAGES)) {
        for (const lang of LANGS) {
          for (const scale of [0, 1]) {
            for (const { p, input, l } of all(lang, w, h, scale)) {
              const where = `${id} p${p.n} ${lang} ${name} scale ${scale} (${l.layout})`
              expect(l.fontSize, where).toBeGreaterThanOrEqual(MIN_FONT[group] * TEXT_SCALES[scale]! - 0.01)
              expect(l.lines.join(' '), where).toBe(input.text.split(/\s+/).join(' '))
              if (scale === 0) expect(l.overflow, where).toBe(false)
              for (const r of l.rows ?? []) {
                expect(input.measure(r.text, l.fontSize), where).toBeLessThanOrEqual(r.w + 0.5)
                expect(r.x, where).toBeGreaterThanOrEqual(0)
                expect(r.x + r.w, where).toBeLessThanOrEqual(w)
                expect(r.y, where).toBeGreaterThanOrEqual(0)
                expect(r.y + l.lineHeight, where).toBeLessThanOrEqual(h)
              }
            }
          }
        }
      }
    })

    it(`${id}: on a phone, a tablet and a desktop spread no words sit on a face or the key action, in any language`, () => {
      for (const name of ['phone', 'tablet', 'desktop'] as const) {
        const [w, h] = PAGES[name]
        for (const lang of LANGS) {
          for (const { p, input, l } of all(lang, w, h)) {
            const where = `${id} p${p.n} ${lang} ${name} (${l.layout})`
            expect(l.keepHit, where).toBe(false)
            const keep = keepOnPage(p.keep, w, h)
            for (const ink of inks(l, input)) for (const k of keep) expect(overlaps(ink, k), where).toBe(false)
          }
        }
      }
    })

    // (That no three pages in a row share a layout is checked with the real fonts, in e2e/book-layouts.spec.ts: this
    // estimate is generous and reads one Arabic wave page on a phone as a line too long.)
    it(`${id}: the book is varied on a phone and on a desktop spread, in every language`, () => {
      for (const name of ['phone', 'desktop'] as const) {
        for (const lang of LANGS) {
          const used = all(lang, PAGES[name][0], PAGES[name][1]).map((x) => x.l.layout!)
          const where = `${id} ${lang} ${name}: ${used.join(' ')}`
          expect(new Set(used).size, where).toBeGreaterThanOrEqual(4)
          for (const layout of new Set(used)) expect(used.filter((u) => u === layout).length, where).toBeLessThanOrEqual(Math.ceil(used.length / 2))
        }
      }
    })
  }

  it('storytool checks the layout fields the same way', () => {
    const cwd = fileURLToPath(new URL('..', import.meta.url))
    const py = [
      'import json, sys',
      'sys.path.insert(0, "docs/story-room/pilots/tools")',
      'import storytool',
      'a = json.loads(sys.stdin.read())',
      'print(json.dumps([storytool.page_layout_errors(x["pages"], x.get("texts")) for x in a]))',
    ].join('\n')
    const zone = { side: 'full', v: 'top', size: 'm' }
    const keep = [[0.1, 0.1, 0.2, 0.2]]
    const b03 = read<StoryJson>(`${ROOT}b03/story.json`)
    const texts = Object.fromEntries(LANGS.map((l) => [l, read<LangJson>(`${ROOT}b03/${l}.json`).pages.map((p) => p.text)]))
    const cases = [
      { pages: b03.pages, texts },
      { pages: [{ n: 1, zone, image: null }] },
      { pages: [{ n: 1, zone, layout: 'cloud', image: null }] },
      { pages: [{ n: 1, zone, layout: 'wrap', image: null }] },
      { pages: [{ n: 1, zone, layout: 'corner', image: 'pages/01.webp' }] },
      { pages: [{ n: 1, zone, layout: 'split', keep, image: null }], texts: { en: ['Only one sentence here.'] } },
      { pages: [1, 2, 3, 4, 5, 6].map((n) => ({ n, zone, layout: 'band', keep, image: null })) },
      { pages: [{ n: 1, zone, layout: 'band', keep, image: null }, { n: 2, zone, image: null }] },
    ]
    const out = JSON.parse(execFileSync('python3', ['-c', py], { cwd, input: JSON.stringify(cases), encoding: 'utf8' })) as string[][]
    expect(out[0]).toEqual([])
    expect(out[1]).toEqual([])
    expect(out[2]!.join()).toMatch(/unknown layout/)
    expect(out[3]!.join()).toMatch(/keep box to flow round/)
    expect(out[4]!.join()).toMatch(/no keep boxes/)
    expect(out[5]!.join()).toMatch(/one sentence/)
    expect(out[6]!.join()).toMatch(/more than half/)
    expect(out[7]!.join()).toMatch(/designed whole or not at all/)
  })
})
