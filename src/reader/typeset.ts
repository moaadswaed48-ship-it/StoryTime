/**
 * The typographic page: how a page of a book that has no picture yet is set (pure maths, no DOM; unit-tested in
 * tests/typeset.test.ts). Instead of a stand-in for the missing picture, the words are the page: warm paper, wide
 * margins, generous type in the middle of the page, the story's motif as a small ornament above and a page number
 * below (drawn by src/features/reader/TypePage.tsx and, during a page turn, by paint.ts from the same numbers).
 *
 * Rules, the same as for a picture page (src/reader/zone.ts):
 *   1. the type never drops below the age group's minimum size (times the reader's chosen text size);
 *   2. it starts a step above the picture page's natural size (there is no picture to leave room for) and shrinks
 *      toward the minimum only to keep every word on the page;
 *   3. only when the whole page at the minimum cannot hold the words does the box scroll (`overflow`).
 * Nothing mirrors by hand: the lines start at the reading side, and the corner ornament sits at the far side.
 */
import { wrap } from './layout'
import { frameOf, type Rect, type Script, type ZoneInput, type ZoneLayout } from './zone'

/** Line height as a multiple of the type size: more air than over a picture. */
const LINE: Record<Script, number> = { arabic: 1.9, hebrew: 1.7, latin: 1.6 }
/** How much larger than a picture page's natural size the words start. */
const GENEROUS = 1.18

export type TypesetInput = ZoneInput & {
  /** The first page of the story carries the opening flourish, which takes more room at the top. */
  first?: boolean
}

export type TypeOrnaments = {
  /** The motif above the words: its centre and size. On the first page it is larger and stands between two rules. */
  top: { cx: number; cy: number; size: number; rule: number; gap: number }
  /** The page number's centre line and type size, and the short rules beside it. */
  foot: { cx: number; cy: number; font: number; rule: number; gap: number }
  /** The large, faint motif running off the far bottom corner. */
  corner: Rect
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

/** Where the ornaments of a typographic page sit (page CSS px). */
export function typeOrnaments(pageW: number, pageH: number, rtl: boolean, first: boolean): TypeOrnaments {
  const size = Math.round(clamp(pageW * 0.085, 24, 44) * (first ? 1.5 : 1))
  const corner = Math.round(Math.min(pageW * 0.78, pageH * 0.5))
  return {
    top: { cx: pageW / 2, cy: Math.round(pageH * (first ? 0.1 : 0.075)), size, rule: first ? Math.round(clamp(pageW * 0.16, 36, 110)) : 0, gap: Math.round(size * 0.45) },
    foot: { cx: pageW / 2, cy: Math.round(pageH - clamp(pageH * 0.055, 22, 44)), font: Math.round(clamp(pageW * 0.036, 14, 18)), rule: Math.round(clamp(pageW * 0.07, 18, 40)), gap: 12 },
    corner: { x: rtl ? -Math.round(corner * 0.3) : pageW - Math.round(corner * 0.7), y: pageH - Math.round(corner * 0.72), w: corner, h: corner },
  }
}

export function layoutTypeset(i: TypesetInput): ZoneLayout {
  const { start, floor } = frameOf(i)
  const orn = typeOrnaments(i.pageW, i.pageH, i.rtl, !!i.first)
  const side = Math.round(clamp(i.pageW * 0.11, 20, 84))
  const top = Math.round(orn.top.cy + orn.top.size / 2 + clamp(i.pageH * 0.03, 10, 28))
  const bottom = Math.round(i.pageH - orn.foot.cy + orn.foot.font + clamp(i.pageH * 0.02, 8, 20))
  const w = i.pageW - 2 * side
  const room = i.pageH - top - bottom
  const fit = (font: number) => {
    const lineHeight = Math.round(font * LINE[i.script])
    const lines = wrap(i.text, w, (s) => i.measure(s, font))
    const longest = Math.max(0, ...i.text.split(/\s+/).filter(Boolean).map((word) => i.measure(word, font)))
    return { font, lineHeight, lines, h: lines.length * lineHeight, tooWide: longest > w + 0.5 }
  }
  let chosen: ReturnType<typeof fit> | null = null
  for (let font = Math.max(floor, start * GENEROUS); font >= floor - 0.01; font -= 0.5) {
    const f = fit(Math.max(floor, font))
    if (f.h <= room && !f.tooWide) {
      chosen = f
      break
    }
  }
  const overflow = !chosen
  if (!chosen) chosen = fit(floor)
  const h = Math.min(chosen.h, room)
  // A little above the middle, as a printed page sits: the eye reads the optical centre as the centre.
  const y = Math.round(top + (room - h) * 0.42)
  const box = { x: side, y, w, h }
  return {
    box,
    padX: 0,
    padY: 0,
    fontSize: chosen.font,
    lineHeight: chosen.lineHeight,
    lines: chosen.lines,
    kind: 'band',
    side: 'full',
    v: 'middle',
    wash: { x: 0, y: 0, w: 0, h: 0 },
    fade: 0,
    overflow,
    minFont: floor,
    layout: 'type',
  }
}
