/**
 * The page layouts of a picture book: how the words and the picture sit together (pure maths, no DOM; unit-tested in
 * tests/layouts.test.ts). A page of story.json names its layout (content/SCHEMA.md):
 *
 *   corner  the picture fills the page; the words float in a calm corner on a soft, rounded pool of paper;
 *   split   the first sentences in one calm area and the rest in another, each on its own pool of paper;
 *   wrap    the words flow round the subject: every line is as long as the picture's subject leaves room for;
 *   wave    the picture ends in a hand-drawn wave and the words sit on the paper past it;
 *   band    the classic band across the top or bottom (src/reader/zone.ts), used sparingly.
 *
 * Rules, in order:
 *   1. the type sizes are the ones of zone.ts: never below the age group's minimum;
 *   2. words never sit on a part of the picture the page lists in `keep` (faces, the key action);
 *   3. a layout that cannot hold the words inside its calm area, clear of `keep`, at an allowed type size, steps down to the simpler one (wrap and split to corner, every one to the band), so a small screen or a larger chosen text size
 *      degrades instead of overflowing. Only the band may grow over the picture and, at the very last, scroll;
 *   4. "start" and "end" mirror with the reading direction; "left" and "right" stay with the picture, which never
 *      flips. Inside its box a line always starts at the reading side;
 *   5. the paper under the words is solid enough for AA contrast whatever the picture: every glyph lies at least one
 *      blur radius inside its paper shape (PAPER_MIN_ALPHA; measured over the real art in e2e/book-layouts.spec.ts).
 */
import type { KeepBox, PageDesign, PagePlace, PageZone } from '@/data/types'
import { wrap as wrapLines } from './layout'
import { BAND_MAX, FALLBACK_ZONE, frameOf, layoutZone, lineHeightOf, type Rect, type ZoneInput, type ZoneLayout } from './zone'

export type PageInput = ZoneInput & {
  design?: PageDesign | null
  /** Seeds the hand-drawn edges, so a page keeps its own wave. */
  pageNo?: number
  /** Width over height of the picture (it covers the page, centred). Book pictures are 3:4. */
  artAspect?: number
}

export const ART_ASPECT = 0.75
/** Paper strength under the words of a pool (corner, split, wrap) and of a wave. */
export const POOL_ALPHA = 0.94
export const WAVE_ALPHA = 1
/** The weakest paper that still gives ink on it 4.5:1 over a black picture (ink #26221d, paper #fbf8f1). */
export const PAPER_MIN_ALPHA = 0.56

type Size = PageZone['size']
const CORNER_W: Record<Size, number> = { s: 0.5, m: 0.6, l: 0.7 }
const CORNER_MAX: Record<Size, number> = { s: 0.34, m: 0.46, l: 0.58 }
const SPLIT_W: Record<Size, number> = { s: 0.52, m: 0.6, l: 0.68 }
const WRAP_MAX: Record<Size, number> = { s: 0.4, m: 0.52, l: 0.64 }
/** How far below the page's natural type size a wave page may go (its paper costs height) before the band takes over. */
const WAVE_SHRINK = 0.85
/** Each half of a split page, and both together, as shares of the page height. */
const SPLIT_PART_MAX = 0.42
const SPLIT_BOTH_MAX = 0.68

type Phys = 'left' | 'right' | 'full'
const physOf = (side: PagePlace['side'], rtl: boolean): Phys =>
  side === 'full' ? 'full' : side === 'left' || side === 'right' ? side : (side === 'start') !== rtl ? 'left' : 'right'

/** A `keep` box of the picture in page CSS px (the picture covers the page, centred, like object-fit: cover). */
export function keepOnPage(keep: KeepBox[] | undefined, pageW: number, pageH: number, aspect = ART_ASPECT): Rect[] {
  const w = Math.max(pageW, pageH * aspect)
  const h = w / aspect
  const ox = (pageW - w) / 2
  const oy = (pageH - h) / 2
  return (keep ?? []).map(([x, y, kw, kh]) => ({ x: ox + x * w, y: oy + y * h, w: kw * w, h: kh * h }))
}

const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

/**
 * Cuts a page's words in two at the end of a sentence, as near the middle as the sentences allow (a little before
 * it, so the opening is the shorter half). A sentence that ends inside quotation marks is not a cut: the line that
 * follows ("…" he said) belongs to it. Null when the page is one sentence. Nothing is added or removed.
 */
export function splitSentences(text: string): [string, string] | null {
  const words = text.split(/\s+/).filter(Boolean)
  const total = words.join(' ').length
  let best = -1
  let bestScore = Infinity
  let chars = 0
  for (let k = 0; k < words.length - 1; k++) {
    chars += words[k]!.length + 1
    // A sentence end, or a colon that opens a quotation ("…and called:" / "«…»").
    if (!/[.!?؟…]$/u.test(words[k]!) && !(/:$/.test(words[k]!) && /^[«“„"״]/u.test(words[k + 1]!))) continue
    const score = Math.abs(chars / total - 0.45)
    if (score < bestScore) {
      bestScore = score
      best = k
    }
  }
  if (best < 0) return null
  return [words.slice(0, best + 1).join(' '), words.slice(best + 1).join(' ')]
}

// ---- hand-drawn edges ----------------------------------------------------------------------------------------
function seeded(seed: number) {
  let a = (seed * 0x9e3779b1) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const r1 = (v: number) => Math.round(v * 10) / 10

/** A wave across the page: its height at x, between -1 and 1 (two slow swells, different on every page). */
export function waveAt(x: number, pageW: number, seed: number, echo = false): number {
  const rnd = seeded(seed * 2 + (echo ? 7 : 1))
  const p1 = rnd() * Math.PI * 2
  const p2 = rnd() * Math.PI * 2
  const f1 = 0.9 + rnd() * 0.5
  const f2 = 2.1 + rnd() * 0.9
  const t = (x / pageW) * Math.PI * 2
  return 0.62 * Math.sin(t * f1 + p1) + 0.38 * Math.sin(t * f2 + p2)
}

/** Paper from a wave to the page's top or bottom edge (and past it, so only the wave side is soft). */
function wavePath(pageW: number, pageH: number, y0: number, amp: number, seed: number, to: 'top' | 'bottom', echo: boolean): string {
  const out = 80
  const pts: string[] = []
  const steps = 40
  for (let k = 0; k <= steps; k++) {
    const x = -out + ((pageW + 2 * out) * k) / steps
    pts.push(`${r1(x)} ${r1(y0 + amp * waveAt(x, pageW, seed, echo))}`)
  }
  const edge = to === 'bottom' ? pageH + out : -out
  return `M${pts.join(' L')} L${pageW + out} ${edge} L${-out} ${edge} Z`
}

/** A soft, uneven pool of paper round a box; `open` sides run off the page so they stay solid. */
function poolPath(box: Rect, grow: number, sigma: number, open: { left: boolean; right: boolean; top: boolean; bottom: boolean }, pageW: number, pageH: number, seed: number): string {
  const far = 6 * sigma
  const x0 = open.left ? -far : box.x - grow
  const x1 = open.right ? pageW + far : box.x + box.w + grow
  const y0 = open.top ? -far : box.y - grow
  const y1 = open.bottom ? pageH + far : box.y + box.h + grow
  const rnd = seeded(seed + 31)
  const base = Math.min(0.5 * Math.min(x1 - x0, y1 - y0), 5 * sigma)
  const r = [0, 1, 2, 3].map(() => base * (0.72 + 0.28 * rnd())) // top-left, top-right, bottom-right, bottom-left
  const k = 0.5523
  const [tl, tr, br, bl] = r as [number, number, number, number]
  return [
    `M${r1(x0 + tl)} ${r1(y0)}`,
    `L${r1(x1 - tr)} ${r1(y0)}`,
    `C${r1(x1 - tr + tr * k)} ${r1(y0)} ${r1(x1)} ${r1(y0 + tr - tr * k)} ${r1(x1)} ${r1(y0 + tr)}`,
    `L${r1(x1)} ${r1(y1 - br)}`,
    `C${r1(x1)} ${r1(y1 - br + br * k)} ${r1(x1 - br + br * k)} ${r1(y1)} ${r1(x1 - br)} ${r1(y1)}`,
    `L${r1(x0 + bl)} ${r1(y1)}`,
    `C${r1(x0 + bl - bl * k)} ${r1(y1)} ${r1(x0)} ${r1(y1 - bl + bl * k)} ${r1(x0)} ${r1(y1 - bl)}`,
    `L${r1(x0)} ${r1(y0 + tl)}`,
    `C${r1(x0)} ${r1(y0 + tl - tl * k)} ${r1(x0 + tl - tl * k)} ${r1(y0)} ${r1(x0 + tl)} ${r1(y0)}`,
    'Z',
  ].join(' ')
}

// ---- the layouts ---------------------------------------------------------------------------------------------
type Row = { x: number; y: number; w: number; text: string }
type Ctx = {
  i: PageInput
  zone: PageZone
  W: number
  H: number
  m: number
  top: number
  bottom: number
  hardMax: number
  keep: Rect[]
  seed: number
  minFont: number
}
type Block = { box: Rect; rows: Row[]; lines: string[]; padX: number; padY: number; side: Phys; v: PagePlace['v'] }

/** Where the glyphs of a line lie: the line starts at the reading side of its box. */
function inkOf(c: Ctx, row: Row, font: number, lh: number): Rect {
  const tw = Math.min(row.w, c.i.measure(row.text, font))
  return { x: c.i.rtl ? row.x + row.w - tw : row.x, y: row.y, w: tw, h: lh }
}
function clear(c: Ctx, rows: Row[], font: number, lh: number): boolean {
  const air = font * 0.25
  return rows.every((row) => {
    const k = inkOf(c, row, font, lh)
    const grown = { x: k.x - air, y: k.y, w: k.w + 2 * air, h: k.h }
    return !c.keep.some((keep) => overlaps(grown, keep))
  })
}

/** One block of words at a place: as wide as its share of the page (never narrower than `minEm` letters), then
 *  drawn in to hug its longest line. Null when a word is wider than the page allows. */
function block(c: Ctx, font: number, text: string, place: PagePlace, share: number, minEm: number): Block | null {
  const { W, H, m, i } = c
  const lh = lineHeightOf(i.script, font)
  const padY = Math.round(font * 0.55)
  let padX = Math.round(font * 0.8)
  const side = physOf(place.side, i.rtl)
  const full = W - 2 * m
  let w = side === 'full' ? full : Math.round(Math.min(full, Math.max(W * share, font * minEm)))
  const at = (s: string) => i.measure(s, font)
  const longest = Math.max(0, ...text.split(/\s+/).filter(Boolean).map(at))
  if (longest > w - 2 * padX) {
    w = Math.min(full, Math.ceil(longest) + 2 * padX)
    if (longest > w - 2 * padX) padX = Math.max(Math.round(font * 0.25), Math.floor((w - longest) / 2))
    if (longest > w - 2 * padX + 0.5) return null
  }
  const lines = wrapLines(text, w - 2 * padX, at)
  if (side !== 'full') w = Math.min(w, Math.ceil(Math.max(...lines.map(at))) + 2 * padX)
  const h = lines.length * lh + 2 * padY
  const x = side === 'right' ? W - m - w : m
  const y = place.v === 'top' ? c.top : place.v === 'bottom' ? H - c.bottom - h : Math.max(c.top, Math.round((H - h) / 2))
  const rows = lines.map((line, k) => ({ x: x + padX, y: y + padY + k * lh, w: w - 2 * padX, text: line }))
  return { box: { x, y, w, h }, rows, lines, padX, padY, side, v: place.v }
}

const union = (rs: Rect[]): Rect => {
  const x = Math.min(...rs.map((r) => r.x))
  const y = Math.min(...rs.map((r) => r.y))
  return { x, y, w: Math.max(...rs.map((r) => r.x + r.w)) - x, h: Math.max(...rs.map((r) => r.y + r.h)) - y }
}

function done(c: Ctx, name: NonNullable<ZoneLayout['layout']>, font: number, blocks: Block[], washes: NonNullable<ZoneLayout['washes']>, sigma: number): ZoneLayout {
  const box = union(blocks.map((b) => b.box))
  const first = blocks[0]!
  const wide = blocks.every((b) => b.side === 'full')
  return {
    box,
    padX: first.padX,
    padY: first.padY,
    fontSize: font,
    lineHeight: lineHeightOf(c.i.script, font),
    lines: blocks.flatMap((b) => b.lines),
    kind: wide ? 'band' : 'column',
    side: wide ? 'full' : first.side,
    v: first.v,
    wash: { x: box.x - sigma, y: box.y - sigma, w: box.w + 2 * sigma, h: box.h + 2 * sigma },
    fade: Math.round(sigma),
    overflow: false,
    minFont: c.minFont,
    layout: name,
    rows: blocks.flatMap((b) => b.rows),
    washes,
    keepHit: false,
  }
}

const poolFor = (c: Ctx, b: Block, font: number, n: number) => {
  const sigma = font * 0.7
  const open = { left: b.side !== 'right', right: b.side !== 'left', top: b.v === 'top', bottom: b.v === 'bottom' }
  // A block that hugs its words leaves its far side on the page: only a full-width block runs off both sides.
  if (b.side === 'left') open.right = false
  if (b.side === 'right') open.left = false
  return { d: poolPath(b.box, sigma * 1.5, sigma, open, c.W, c.H, c.seed * 13 + n), alpha: POOL_ALPHA, blur: r1(sigma) }
}

function corner(c: Ctx, font: number, place: PagePlace): ZoneLayout | null {
  const b = block(c, font, c.i.text, place, CORNER_W[c.zone.size], 13)
  if (!b) return null
  if (b.box.h > Math.min(c.hardMax, c.H * CORNER_MAX[c.zone.size])) return null
  if (!clear(c, b.rows, font, lineHeightOf(c.i.script, font))) return null
  return done(c, 'corner', font, [b], [poolFor(c, b, font, 0)], font * 0.7)
}

function split(c: Ctx, font: number, places: [PagePlace, PagePlace]): ZoneLayout | null {
  const parts = splitSentences(c.i.text)
  if (!parts) return null
  const lh = lineHeightOf(c.i.script, font)
  const a = block(c, font, parts[0], places[0], SPLIT_W[c.zone.size], 10.5)
  const b = block(c, font, parts[1], places[1], SPLIT_W[c.zone.size], 10.5)
  if (!a || !b) return null
  if (Math.max(a.box.h, b.box.h) > c.H * SPLIT_PART_MAX || a.box.h + b.box.h > Math.min(c.hardMax, c.H * SPLIT_BOTH_MAX)) return null
  const [upper, lower] = a.box.y <= b.box.y ? [a, b] : [b, a]
  if (upper.box.y + upper.box.h + lh > lower.box.y) return null
  if (!clear(c, [...a.rows, ...b.rows], font, lh)) return null
  return done(c, 'split', font, [a, b], [poolFor(c, a, font, 0), poolFor(c, b, font, 1)], font * 0.7)
}

function wave(c: Ctx, font: number): ZoneLayout | null {
  const v = c.zone.v
  if (v === 'middle') return null
  const b = block(c, font, c.i.text, { side: 'full', v }, 1, 0)
  if (!b) return null
  if (b.box.h > Math.min(c.hardMax, c.H * BAND_MAX[c.zone.size])) return null
  const lh = lineHeightOf(c.i.script, font)
  const sigma = Math.min(10, Math.max(5, font * 0.3))
  const amp = Math.min(24, Math.max(11, c.W * 0.034))
  const dir = v === 'bottom' ? -1 : 1
  // The wave's crest nearest the words stays a blur and a half away from their box.
  const near = v === 'bottom' ? b.box.y - 1.5 * sigma : b.box.y + b.box.h + 1.5 * sigma
  const y0 = near + dir * amp
  const y0Echo = y0 + dir * amp * 0.8
  const reach = y0Echo + dir * (amp + sigma) // how far into the picture the paper goes
  if (c.keep.some((k) => (v === 'bottom' ? k.y + k.h > reach : k.y < reach))) return null
  if (!clear(c, b.rows, font, lh)) return null
  const washes = [
    { d: wavePath(c.W, c.H, y0Echo, amp, c.seed, v, true), alpha: 0.5, blur: r1(sigma * 1.4) },
    { d: wavePath(c.W, c.H, y0, amp, c.seed, v, false), alpha: WAVE_ALPHA, blur: r1(sigma) },
  ]
  return done(c, 'wave', font, [b], washes, sigma)
}

/** The classic band, kept clear of the picture's kept parts (the type goes down a size before the band covers one). */
function band(c: Ctx, font: number): ZoneLayout | null {
  const b = block(c, font, c.i.text, { side: 'full', v: c.zone.v }, 1, 0)
  if (!b) return null
  if (b.box.h > Math.min(c.hardMax, c.H * BAND_MAX[c.zone.size])) return null
  if (!clear(c, b.rows, font, lineHeightOf(c.i.script, font))) return null
  return done(c, 'band', font, [b], [poolFor(c, b, font, 0)], font * 0.7)
}

/** Free room on a line of the page for words that start from `side`: from that margin to the first kept part. */
function roomAt(c: Ctx, y: number, lh: number, side: 'left' | 'right', x0: number, x1: number, gap: number): [number, number] {
  let a = x0
  let b = x1
  for (const k of c.keep) {
    // The kept box, grown by `gap`, with rounded corners, so the words follow a curve round it, not a step.
    const kx0 = k.x - gap
    const kx1 = k.x + k.w + gap
    const ky0 = k.y - gap * 0.5
    const ky1 = k.y + k.h + gap * 0.5
    if (y + lh <= ky0 || y >= ky1) continue
    const r = Math.min((kx1 - kx0) / 2, (ky1 - ky0) / 2, gap * 3)
    const yc = Math.min(Math.max((ky0 + ky1) / 2, y), y + lh)
    const d = Math.min(yc - ky0, ky1 - yc)
    const inset = d < r ? r - Math.sqrt(r * r - (r - d) * (r - d)) : 0
    if (kx1 - inset <= a || kx0 + inset >= b) continue
    if (side === 'left') b = Math.min(b, kx0 + inset)
    else a = Math.max(a, kx1 - inset)
  }
  return [a, Math.max(a, b)]
}

function wrapRound(c: Ctx, font: number, place: PagePlace): ZoneLayout | null {
  if (!c.keep.length || place.v === 'middle') return null
  const { W, H, m, i } = c
  const lh = lineHeightOf(i.script, font)
  const padY = Math.round(font * 0.55)
  const padX = Math.round(font * 0.7)
  const phys = physOf(place.side, i.rtl)
  const side: 'left' | 'right' = phys === 'full' ? (i.rtl ? 'right' : 'left') : phys
  const x0 = m + padX
  const x1 = W - m - padX
  const at = (s: string) => i.measure(s, font)
  const words = i.text.split(/\s+/).filter(Boolean)
  const maxH = Math.min(c.hardMax, H * WRAP_MAX[c.zone.size])
  const maxLines = Math.floor((maxH - 2 * padY) / lh)
  const minW = font * 7

  // Pours the words into lines that start at `y`; null when a line has no room or the lines run out.
  const pour = (y: number, count: number): { rows: Row[]; room: [number, number][] } | null => {
    const rows: Row[] = []
    const room: [number, number][] = []
    let k = 0
    for (let n = 0; n < count && k < words.length; n++) {
      let [a, b] = roomAt(c, y + n * lh, lh, side, x0, x1, font * 0.7)
      // Past the subject the lines open out again little by little, so the edge of the words stays one curve (and a
      // right-to-left line, which starts at that edge, does not jump away from the lines above it).
      const prev = room[n - 1]
      if (prev && side === 'left') b = Math.min(b, prev[1] + font * 2.5)
      if (prev && side === 'right') a = Math.max(a, prev[0] - font * 2.5)
      if (b - a < minW) return null
      let line = words[k]!
      if (at(line) > b - a) return null
      k++
      while (k < words.length && at(`${line} ${words[k]!}`) <= b - a) line += ` ${words[k++]!}`
      rows.push({ x: a, y: y + n * lh, w: b - a, text: line })
      room.push([a, b])
    }
    return k === words.length ? { rows, room } : null
  }
  let got: ReturnType<typeof pour> = null
  if (place.v === 'top') got = pour(c.top + padY, maxLines)
  else for (let n = 1; n <= maxLines && !got; n++) got = pour(H - c.bottom - padY - n * lh, n)
  if (!got || !clear(c, got.rows, font, lh)) return null
  // A wrap that met nothing is a plain block: the corner draws that better.
  if (got.room.every(([a, b]) => a === x0 && b === x1)) return null

  const { rows, room } = got
  const sigma = font * 0.7
  const far = 6 * sigma
  const g = sigma * 1.3
  const yTop = place.v === 'top' ? -far : rows[0]!.y - padY - g
  const yEnd = place.v === 'bottom' ? H + far : rows[rows.length - 1]!.y + lh + padY + g
  // The paper follows the words of every line (and its neighbours, so it has no notches), never past the room the
  // picture leaves; on the side the words start from it runs off the page. The blur rounds the steps.
  const e = font * 1.4
  const ink = rows.map((r) => inkOf(c, r, font, lh))
  const near3 = (n: number) => ink.slice(Math.max(0, n - 1), n + 2)
  const left = room.map(([a], n) => (side === 'left' ? -far : Math.max(a - g, Math.min(...near3(n).map((k) => k.x)) - e)))
  const right = room.map(([, b], n) => {
    if (side === 'right') return W + far
    const x = Math.min(b + g, Math.max(...near3(n).map((k) => k.x + k.w)) + e)
    return x >= x1 ? W + far : x
  })
  const ys = rows.map((r, n) => [n === 0 ? yTop : r.y, n === rows.length - 1 ? yEnd : r.y + lh] as const)
  const down = right.flatMap((x, n) => [`${r1(x)} ${r1(ys[n]![0])}`, `${r1(x)} ${r1(ys[n]![1])}`])
  const up = left.flatMap((x, n) => [`${r1(x)} ${r1(ys[n]![0])}`, `${r1(x)} ${r1(ys[n]![1])}`]).reverse()
  const d = `M${[...down, ...up].join(' L')} Z`
  const box = union(rows.map((r) => ({ x: r.x - padX, y: r.y, w: r.w + 2 * padX, h: lh })))
  const b: Block = { box: { x: box.x, y: box.y - padY, w: box.w, h: box.h + 2 * padY }, rows, lines: rows.map((r) => r.text), padX, padY, side, v: place.v }
  return done(c, 'wrap', font, [b], [{ d, alpha: POOL_ALPHA, blur: r1(sigma) }], sigma)
}

/** The layout of one page: its declared layout where it fits, else the simpler one (see the rules above). */
export function layoutPage(i: PageInput): ZoneLayout {
  const f = frameOf(i)
  const zone = i.zone ?? FALLBACK_ZONE
  const keep = keepOnPage(i.design?.keep, i.pageW, i.pageH, i.artAspect)
  const c: Ctx = { i, zone, W: i.pageW, H: i.pageH, m: f.margin, top: f.top, bottom: f.bottom, hardMax: f.hardMax, keep, seed: i.pageNo ?? 1, minFont: f.floor }
  const d = i.design
  let found: ZoneLayout | null = null
  if (d) {
    const main: PagePlace = { side: zone.side, v: zone.v }
    const first = d.areas?.[0] ?? main
    const places: [PagePlace, PagePlace] = [
      d.areas?.[0] ?? { side: zone.side === 'full' ? 'start' : zone.side, v: 'top' },
      d.areas?.[1] ?? { side: zone.side === 'end' ? 'start' : 'end', v: 'bottom' },
    ]
    const chain: ((font: number) => ZoneLayout | null)[] =
      d.layout === 'wave' ? [(s) => wave(c, s)]
      : d.layout === 'split' ? [(s) => split(c, s, places), (s) => corner(c, s, main)]
      : d.layout === 'wrap' ? [(s) => wrapRound(c, s, first), (s) => corner(c, s, first)]
      : d.layout === 'corner' ? [(s) => corner(c, s, first)]
      : []
    chain.push((s) => band(c, s))
    // A layout shrinks the type toward the floor to fit before it steps down (a wave only a little: its paper costs
    // height, and small type beside a big picture is worse than a band).
    const floor = f.floor
    chain.forEach((build, n) => {
      // Classroom mode (words for a whole room) does not trade size for a layout: a design is used only where the
      // big words fit as they are; otherwise the classic band grows over the picture, as it always did there.
      const to = i.classroom ? f.start : n < chain.length - 1 && d.layout === 'wave' ? Math.max(floor, f.start * WAVE_SHRINK) : floor
      for (let font = f.start; !found && font >= to - 0.01; font -= 0.5) found = build(Math.max(to, font))
    })
    if (found) return found
  }
  const l = layoutZone(i)
  const rows = l.lines.map((text, k) => ({ x: l.box.x + l.padX, y: l.box.y + l.padY + k * l.lineHeight, w: l.box.w - 2 * l.padX, text }))
  return { ...l, layout: 'band', keepHit: !clear(c, rows, l.fontSize, l.lineHeight) }
}
