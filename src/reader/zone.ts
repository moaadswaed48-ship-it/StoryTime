/**
 * Where a page's words sit over its picture: pure maths, no DOM, so it is unit-tested (tests/zone.test.ts).
 *
 * The page's `zone` (content/SCHEMA.md) names the calm area of the picture: a side ("start" = the reading side, so
 * right in Arabic and Hebrew, left otherwise; or "full" width), a height (top, middle, bottom) and a size. The words
 * are laid out there on a soft paper wash that fades into the art. Rules, in order:
 *   1. the type never drops below the age group's minimum size (times the reader's chosen text size);
 *   2. it starts at the age group's natural size for the page and shrinks toward that minimum only to keep the
 *      words inside the calm area;
 *   3. if the words still do not fit, the wash grows over more of the picture (a side column first becomes a
 *      full-width band), up to the whole page; only past that does the box scroll (`overflow`).
 * A side column narrower than about eleven characters becomes a full-width band (phones in portrait).
 *
 * Classroom mode (a teacher showing the book on one large screen) starts bigger and has a higher floor: it grows the
 * wash over the picture before it shrinks the words, and only when even the whole page cannot hold them at the
 * classroom floor (a long page on a phone) does it go down toward the normal floor, so a page never scrolls because
 * of classroom mode.
 */
import type { AgeGroup, PageZone } from '@/data/types'
import { wrap } from './layout'

/** Width of a run of text at a type size (CSS px), in the reader's font. */
export type MeasureAt = (text: string, fontPx: number) => number
export type Script = 'arabic' | 'hebrew' | 'latin'

/** The smallest type each age group may see (CSS px, before the reader's own text-size choice). */
export const MIN_FONT: Record<AgeGroup, number> = { '2-3': 24, '4-5': 22, '6-8': 19 }
/** Natural size as a share of the page width, and its ceiling. */
const NATURAL: Record<AgeGroup, [number, number]> = { '2-3': [0.07, 36], '4-5': [0.06, 32], '6-8': [0.05, 27] }
/** Classroom mode: the floor, the natural size and its ceiling, as multiples of the normal ones. */
export const CLASSROOM_BOOST = { min: 1.5, natural: 1.6, cap: 1.7 } as const
/** The reader's text-size steps (multipliers). Step 0 is the normal size. */
export const TEXT_SCALES = [1, 1.15, 1.3, 1.5] as const

const LINE: Record<Script, number> = { arabic: 1.8, hebrew: 1.55, latin: 1.45 }
const COLUMN: Record<PageZone['size'], number> = { s: 0.42, m: 0.52, l: 0.62 }
export const BAND_MAX: Record<PageZone['size'], number> = { s: 0.3, m: 0.42, l: 0.56 }
const COLUMN_MAX: Record<PageZone['size'], number> = { s: 0.5, m: 0.66, l: 0.82 }
export const FALLBACK_ZONE: PageZone = { side: 'full', v: 'bottom', size: 'm' }

export const scriptOf = (lang: string): Script => (lang === 'ar' ? 'arabic' : lang === 'he' ? 'hebrew' : 'latin')

export type ZoneInput = {
  pageW: number
  pageH: number
  zone: PageZone | null
  rtl: boolean
  group: AgeGroup
  /** Index into TEXT_SCALES. */
  scale: number
  script: Script
  text: string
  measure: MeasureAt
  /** Classroom mode: bigger words for a room looking at one screen. */
  classroom?: boolean
  /** Room kept free at the top and bottom of the page (CSS px), e.g. for a page number. */
  insetTop?: number
  insetBottom?: number
}

export type Rect = { x: number; y: number; w: number; h: number }

export type ZoneLayout = {
  /** The text box (its padding included), in page CSS px. */
  box: Rect
  padX: number
  padY: number
  fontSize: number
  lineHeight: number
  lines: string[]
  /** "band": full page width; "column": a side column. */
  kind: 'band' | 'column'
  /** The physical side of a column (after mirroring); "full" for a band. */
  side: 'left' | 'right' | 'full'
  v: PageZone['v']
  /** The paper wash: the box grown by `fade` on every side, where it fades to nothing. */
  wash: Rect
  fade: number
  /** True only when even the whole page at the minimum size cannot hold the words: the box then scrolls. */
  overflow: boolean
  /** The smallest size this page was allowed to use. */
  minFont: number
  /** The page layout in use (src/reader/layouts.ts). Absent: the classic band or column above. "type": a page with
   *  no picture yet, set as a typographic page (src/reader/typeset.ts). */
  layout?: 'band' | 'wave' | 'corner' | 'split' | 'wrap' | 'type'
  /**
   * The lines of a designed layout, each in its own place (page CSS px; the words start at the reading side of the
   * line's box). When present, the page is drawn from these and `box` is the rectangle around them all.
   */
  rows?: { x: number; y: number; w: number; text: string }[]
  /** The paper under the words of a designed layout: soft-edged shapes (SVG path data in page CSS px). */
  washes?: { d: string; alpha: number; blur: number }[]
  /** True when words sit on a part of the picture the page asked to keep clear (only the last-resort band can). */
  keepHit?: boolean
}

const round = (v: number) => Math.round(v)

/** The type sizes a page may use and the room it keeps free at its edges (shared with src/reader/layouts.ts). */
export function frameOf(i: ZoneInput) {
  const scale = TEXT_SCALES[Math.min(TEXT_SCALES.length - 1, Math.max(0, i.scale))]!
  const min = MIN_FONT[i.group]
  const [share, cap] = NATURAL[i.group]
  const boost = i.classroom ? CLASSROOM_BOOST : { min: 1, natural: 1, cap: 1 }
  // The natural size follows the page's shorter side, so one page across a phone held sideways starts no bigger than
  // an upright page and leaves its picture in view (upright and square pages: the width, as before).
  const natural = Math.max(min * boost.min, Math.min(cap * boost.cap, Math.min(i.pageW, i.pageH) * share * boost.natural))
  const start = natural * scale
  const floor = min * scale
  const roomFloor = min * boost.min * scale
  const margin = round(Math.min(40, Math.max(12, i.pageW * 0.045)))
  // Above and below, the margin follows the shorter side: a page wider than it is tall (a phone held sideways shows
  // one page across the screen) keeps its height for words, not for air. Upright and square pages are unchanged.
  const marginY = round(Math.min(40, Math.max(12, Math.min(i.pageW, i.pageH) * 0.045)))
  const top = marginY + (i.insetTop ?? 0)
  const bottom = marginY + (i.insetBottom ?? 0)
  return { start, floor, roomFloor, margin, top, bottom, hardMax: i.pageH - top - bottom }
}
export const lineHeightOf = (script: Script, font: number) => round(font * LINE[script])

export function layoutZone(i: ZoneInput): ZoneLayout {
  const zone = i.zone ?? FALLBACK_ZONE
  const { start, floor, roomFloor, margin, top, bottom, hardMax } = frameOf(i)
  const physLeft = zone.side === 'start' ? !i.rtl : zone.side === 'end' ? i.rtl : false

  const fit = (kind: 'band' | 'column', font: number) => {
    const lineHeight = round(font * LINE[i.script])
    const padY = round(font * 0.55)
    const w = kind === 'band' ? i.pageW - 2 * margin : round(i.pageW * COLUMN[zone.size] - margin)
    // Words are never split. One long word (b11's "Boom-boom-boom-boom." on a 320 px phone at the larger text size)
    // takes the room it needs from the side padding, down to a third of it, instead of running past the wash.
    let padX = round(font * 0.8)
    const longest = Math.max(0, ...i.text.split(/\s+/).filter(Boolean).map((word) => i.measure(word, font)))
    if (longest > w - 2 * padX) padX = Math.max(round(font * 0.25), Math.floor((w - longest) / 2))
    const inner = w - 2 * padX
    const lines = wrap(i.text, inner, (s) => i.measure(s, font))
    // Classroom mode: a size at which one word is wider than the box does not fit (the words go down a size).
    const tooWide = !!i.classroom && longest > inner + 0.5
    const h = tooWide ? Infinity : lines.length * lineHeight + 2 * padY
    return { kind, font, lineHeight, padX, padY, w, inner, lines, h }
  }
  const columnOk = (font: number) => i.pageW * COLUMN[zone.size] - margin - 2 * round(font * 0.8) >= font * 11
  const kinds: ('band' | 'column')[] = zone.side !== 'full' ? ['column', 'band'] : ['band']

  // Try the calm area first (shrinking toward the floor), then let it grow up to the whole page. Classroom mode
  // first holds its own higher floor in both, and only then goes down toward the normal floor on the whole page.
  const passes: ['zone' | 'page', number, number][] = i.classroom
    ? [['zone', start, roomFloor], ['page', start, roomFloor], ['page', roomFloor, floor]]
    : [['zone', start, floor], ['page', start, floor]]
  let chosen: ReturnType<typeof fit> | null = null
  for (const [limit, from, to] of passes) {
    for (const kind of kinds) {
      const maxH = limit === 'page' ? hardMax : Math.min(hardMax, i.pageH * (kind === 'band' ? BAND_MAX : COLUMN_MAX)[zone.size])
      for (let font = from; font >= to - 0.01; font -= 0.5) {
        if (kind === 'column' && !columnOk(font)) break
        const f = fit(kind, Math.max(to, font))
        if (f.h <= maxH) {
          chosen = f
          break
        }
      }
      if (chosen) break
    }
    if (chosen) break
  }
  const overflow = !chosen
  if (!chosen) chosen = fit('band', floor)
  const h = Math.min(chosen.h, hardMax)

  const kind = chosen.kind
  const x = kind === 'band' ? margin : physLeft ? margin : i.pageW - margin - chosen.w
  const y = zone.v === 'top' ? top : zone.v === 'bottom' ? i.pageH - bottom - h : Math.max(top, round((i.pageH - h) / 2))
  const box = { x, y, w: chosen.w, h }
  const fade = round(chosen.font * 1.6)
  // A band reaches past the page's sides (and past the edge it sits on), so only the side toward the art fades.
  const wash = kind === 'band'
    ? {
        x: -fade,
        w: i.pageW + 2 * fade,
        y: zone.v === 'top' ? -fade : y - fade,
        h: zone.v === 'top' ? y + h + 2 * fade : zone.v === 'bottom' ? i.pageH - y + 2 * fade : h + 2 * fade,
      }
    : { x: x - fade, y: y - fade, w: chosen.w + 2 * fade, h: h + 2 * fade }
  return {
    box,
    padX: chosen.padX,
    padY: chosen.padY,
    fontSize: chosen.font,
    lineHeight: chosen.lineHeight,
    lines: chosen.lines,
    kind,
    side: kind === 'band' ? 'full' : physLeft ? 'left' : 'right',
    v: zone.v,
    wash,
    fade,
    overflow,
    minFont: floor,
  }
}
