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
 *      A classroom holds its larger floor first, giving up the wide margins before it gives up size;
 *   3. only when the whole page at the minimum cannot hold the words does the box scroll (`overflow`).
 * Nothing mirrors by hand: the lines start at the reading side, and the corner ornament sits at the far side.
 */
import { wrap } from './layout'
import { frameOf, lineHeightOf, type Rect, type Script, type ZoneInput, type ZoneLayout } from './zone'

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
  const { start, floor, roomFloor } = frameOf(i)
  const orn = typeOrnaments(i.pageW, i.pageH, i.rtl, !!i.first)
  // Two settings: the generous one, and a tighter one (narrower margins, the line height of a picture page) that a
  // long page on a small phone falls back to before any word would leave the page.
  const settings = [
    { side: Math.round(clamp(i.pageW * 0.11, 20, 84)), line: LINE[i.script], air: 1 },
    { side: Math.round(clamp(i.pageW * 0.065, 14, 48)), line: lineHeightOf(i.script, 100) / 100, air: 0.35 },
  ]
  const frame = (set: (typeof settings)[number]) => {
    const top = Math.round(orn.top.cy + orn.top.size / 2 + clamp(i.pageH * 0.03, 10, 28) * set.air)
    const bottom = Math.round(i.pageH - orn.foot.cy + orn.foot.font + clamp(i.pageH * 0.02, 8, 20) * set.air)
    return { ...set, top, w: i.pageW - 2 * set.side, room: i.pageH - top - bottom }
  }
  const fit = (f: ReturnType<typeof frame>, font: number) => {
    const lineHeight = Math.round(font * f.line)
    const lines = wrap(i.text, f.w, (s) => i.measure(s, font))
    const longest = Math.max(0, ...i.text.split(/\s+/).filter(Boolean).map((word) => i.measure(word, font)))
    return { f, font, lineHeight, lines, h: lines.length * lineHeight, tooWide: longest > f.w + 0.5 }
  }
  const best = (n: number, from: number, to: number) => {
    const f = frame(settings[n]!)
    for (let font = Math.max(to, from); font >= to - 0.01; font -= 0.5) {
      const c = fit(f, Math.max(to, font))
      if (c.h <= f.room && !c.tooWide) return c
    }
    return null
  }
  let chosen: ReturnType<typeof fit> | null = null
  if (i.classroom) {
    // A classroom reads from the back of the room: it wants the largest words the page can hold more than it wants
    // wide margins. A typographic page is already set large, so the classroom reaches for 1.3 times the everyday
    // size, takes the tighter setting when that buys visibly larger words (5% or more), holds its own higher floor
    // in both settings, and only then goes down toward the normal floor (as on a picture page).
    const big = Math.max(start, frameOf({ ...i, classroom: false }).start * 1.3) * GENEROUS
    const wide = best(0, big, roomFloor)
    const tight = best(1, big, roomFloor)
    chosen = wide && tight ? (tight.font >= wide.font * 1.05 ? tight : wide) : (wide ?? tight ?? best(1, roomFloor, floor))
  } else {
    chosen = best(0, start * GENEROUS, floor) ?? best(1, start * GENEROUS, floor)
  }
  const overflow = !chosen
  if (!chosen) chosen = fit(frame(settings[1]!), floor)
  const { f } = chosen
  const h = Math.min(chosen.h, f.room)
  // A little above the middle, as a printed page sits: the eye reads the optical centre as the centre.
  const y = Math.round(f.top + (f.room - h) * 0.42)
  const box = { x: f.side, y, w: f.w, h }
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
