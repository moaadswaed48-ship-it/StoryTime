import type { CSSProperties } from 'react'
import type { ZoneLayout } from '@/reader/zone'
import type { Lang } from '@/i18n/config'
import { ARABIC_FONT } from '@/ui/fonts'

/**
 * The look of a book page, shared by the two ways it is shown: as real DOM text at rest (PageView) and painted into
 * the curl engine's texture while a page turns (paintPage). Both use the same layout (src/reader/zone.ts) and the
 * same lines, so the turning page matches the resting one.
 */
export const PAPER = '#fbf8f1'
export const PAPER_RGB: [number, number, number] = [0xfb / 255, 0xf8 / 255, 0xf1 / 255]
export const INK = '#26221d'
/** The cover: where its paper band begins (share of the page height), and the title's size for a page width. */
export const TITLE_BAND = 0.58
export const titleSize = (pageW: number) => Math.round(Math.min(40, Math.max(24, pageW * 0.07)))
export const WASH_ALPHA = 0.9
/** Page text weight: 500 in Latin and Hebrew; Arabic in Noto Naskh Arabic at its regular 400 (owner, 4 Dec). */
export const TEXT_WEIGHT = 500
export const textWeight = (lang: Lang): number => (lang === 'ar' ? 400 : TEXT_WEIGHT)

let fontFamily = 'system-ui, sans-serif'
/** The reader's font: the page's own font stack, and Noto Naskh Arabic for an Arabic book (whatever the site's language). */
export function readerFont(lang?: Lang): string {
  if (lang === 'ar') return ARABIC_FONT
  if (typeof document !== 'undefined') fontFamily = getComputedStyle(document.body).fontFamily || fontFamily
  return fontFamily
}

let ctx: CanvasRenderingContext2D | null = null
const widths = new Map<string, number>()
/** Forgets measured widths (call once a web font has loaded, so lines are measured in it, not in a stand-in). */
export function clearMeasures() {
  widths.clear()
}
/** Width of a run of text at a size, in the reader's font for `lang` (canvas measure, cached). */
export function measureIn(lang: Lang, text: string, px: number): number {
  const key = `${lang}|${px}|${text}`
  const hit = widths.get(key)
  if (hit !== undefined) return hit
  if (!ctx) ctx = document.createElement('canvas').getContext('2d')
  if (!ctx) return text.length * px * 0.55
  ctx.font = `${textWeight(lang)} ${px}px ${readerFont(lang)}`
  const w = ctx.measureText(text).width
  if (widths.size > 4000) widths.clear()
  widths.set(key, w)
  return w
}
/** Width of a run of text at a size, in the site's font (a book in Latin or Hebrew script). */
export function measureAt(text: string, px: number): number {
  return measureIn('en', text, px)
}

/** CSS for the paper wash: paper colour, faded to nothing over `fade` px at every edge (bands reach past the page). */
export function washStyle(l: ZoneLayout): CSSProperties {
  const f = `${l.fade}px`
  const mask = `linear-gradient(to right, transparent, #000 ${f}, #000 calc(100% - ${f}), transparent), linear-gradient(to bottom, transparent, #000 ${f}, #000 calc(100% - ${f}), transparent)`
  return {
    left: l.wash.x,
    top: l.wash.y,
    width: l.wash.w,
    height: l.wash.h,
    background: `color-mix(in srgb, ${PAPER} ${WASH_ALPHA * 100}%, transparent)`,
    maskImage: mask,
    WebkitMaskImage: mask,
    maskComposite: 'intersect',
    WebkitMaskComposite: 'source-in',
  } as CSSProperties
}

/** Draws a picture so it covers the box, centred (object-fit: cover). */
export function drawCover(g: CanvasRenderingContext2D, img: CanvasImageSource & { width: number; height: number }, w: number, h: number) {
  const iw = (img as HTMLImageElement).naturalWidth || img.width
  const ih = (img as HTMLImageElement).naturalHeight || img.height
  if (!iw || !ih) return
  const s = Math.max(w / iw, h / ih)
  const dw = iw * s
  const dh = ih * s
  g.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
}

/** The stand-in for a page with no picture yet, as ArtPlaceholder draws it in the DOM (hatching and a picture sign). */
function drawPlaceholder(g: CanvasRenderingContext2D, w: number, h: number) {
  g.save()
  g.fillStyle = '#f3eee3'
  g.fillRect(0, 0, w, h)
  g.strokeStyle = '#e9e3d5'
  g.lineWidth = 12
  for (let x = -h; x < w + h; x += 34) {
    g.beginPath()
    g.moveTo(x, 0)
    g.lineTo(x + h, h)
    g.stroke()
  }
  const s = Math.max(40, Math.min(96, w * 0.22)) / 48
  g.translate(w / 2 - 24 * s, h / 2 - 20 * s)
  g.scale(s, s)
  g.strokeStyle = 'rgba(38,34,29,0.35)'
  g.lineWidth = 2.5
  g.lineJoin = 'round'
  g.lineCap = 'round'
  g.beginPath()
  g.roundRect(3, 3, 42, 34, 4)
  g.moveTo(37, 13)
  g.arc(33, 13, 4, 0, Math.PI * 2)
  g.moveTo(5, 33)
  g.lineTo(18, 19)
  g.lineTo(27, 28)
  g.lineTo(32, 23)
  g.lineTo(43, 34)
  g.stroke()
  g.restore()
}

function drawWash(g: CanvasRenderingContext2D, l: ZoneLayout) {
  const { x, y, w, h } = l.wash
  if (w <= 0 || h <= 0) return
  const off = document.createElement('canvas')
  off.width = Math.max(1, Math.round(w))
  off.height = Math.max(1, Math.round(h))
  const o = off.getContext('2d')!
  o.fillStyle = PAPER
  o.globalAlpha = WASH_ALPHA
  o.fillRect(0, 0, off.width, off.height)
  o.globalAlpha = 1
  o.globalCompositeOperation = 'destination-in'
  const fx = Math.min(0.5, l.fade / off.width)
  const fy = Math.min(0.5, l.fade / off.height)
  const gx = o.createLinearGradient(0, 0, off.width, 0)
  gx.addColorStop(0, 'rgba(0,0,0,0)')
  gx.addColorStop(fx, 'rgba(0,0,0,1)')
  gx.addColorStop(1 - fx, 'rgba(0,0,0,1)')
  gx.addColorStop(1, 'rgba(0,0,0,0)')
  o.fillStyle = gx
  o.fillRect(0, 0, off.width, off.height)
  const gy = o.createLinearGradient(0, 0, 0, off.height)
  gy.addColorStop(0, 'rgba(0,0,0,0)')
  gy.addColorStop(fy, 'rgba(0,0,0,1)')
  gy.addColorStop(1 - fy, 'rgba(0,0,0,1)')
  gy.addColorStop(1, 'rgba(0,0,0,0)')
  o.fillStyle = gy
  o.fillRect(0, 0, off.width, off.height)
  g.drawImage(off, x, y)
}

/**
 * A soft-edged paper shape (a designed layout's wash), as the page shows it with an SVG path and a CSS blur. Canvas
 * filters are missing in Safari, so the soft edge is the shape's own shadow: the shape is drawn off the canvas and
 * only its blurred shadow lands on the page.
 */
function drawSoftPath(g: CanvasRenderingContext2D, wash: { d: string; alpha: number; blur: number }, scale: number) {
  if (typeof Path2D === 'undefined') return
  const away = 100000
  g.save()
  g.shadowColor = `rgba(251,248,241,${wash.alpha})`
  g.shadowBlur = wash.blur * 2 * scale
  g.shadowOffsetX = away * scale
  g.shadowOffsetY = 0
  g.translate(-away, 0)
  g.fillStyle = '#000'
  g.fill(new Path2D(wash.d))
  g.restore()
}

export type PaintSpec =
  | { kind: 'story'; img: HTMLImageElement | null; layout: ZoneLayout; rtl: boolean; lang?: Lang }
  | { kind: 'title'; img: HTMLImageElement | null; title: string; credit: string; rtl: boolean; lang?: Lang }
  | { kind: 'end'; text: string; rtl: boolean; lang?: Lang }
  | { kind: 'blank' }

/** Paints one page at `w × h` device px; `scale` is device px per CSS px. */
export function paintPage(spec: PaintSpec, w: number, h: number, scale: number): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const g = c.getContext('2d')!
  g.fillStyle = PAPER
  g.fillRect(0, 0, w, h)
  g.scale(scale, scale)
  const cw = w / scale
  const ch = h / scale
  const lang = spec.kind === 'blank' ? undefined : spec.lang
  const family = readerFont(lang)
  if (spec.kind === 'story') {
    if (spec.img?.complete && spec.img.naturalWidth) drawCover(g, spec.img, cw, ch)
    else if (!spec.img) drawPlaceholder(g, cw, ch)
    const l = spec.layout
    if (l.washes) for (const wash of l.washes) drawSoftPath(g, wash, scale)
    else drawWash(g, l)
    g.fillStyle = INK
    g.font = `${lang ? textWeight(lang) : TEXT_WEIGHT} ${l.fontSize}px ${family}`
    g.textBaseline = 'middle'
    g.direction = spec.rtl ? 'rtl' : 'ltr'
    g.textAlign = spec.rtl ? 'right' : 'left'
    if (l.rows) for (const row of l.rows) g.fillText(row.text, spec.rtl ? row.x + row.w : row.x, row.y + l.lineHeight / 2)
    const x = spec.rtl ? l.box.x + l.box.w - l.padX : l.box.x + l.padX
    if (!l.rows) l.lines.forEach((line, i) => g.fillText(line, x, l.box.y + l.padY + i * l.lineHeight + l.lineHeight / 2))
  } else if (spec.kind === 'title') {
    // The same cover as PageView's: the picture at full strength, a soft paper band at the foot, the title on it.
    if (spec.img?.complete && spec.img.naturalWidth) drawCover(g, spec.img, cw, ch)
    const top = ch * TITLE_BAND
    const band = g.createLinearGradient(0, top, 0, ch)
    band.addColorStop(0, `rgba(${PAPER_RGB.map((v) => Math.round(v * 255)).join(',')},0)`)
    band.addColorStop(0.3, PAPER)
    band.addColorStop(1, PAPER)
    g.fillStyle = band
    g.fillRect(0, top, cw, ch - top)
    g.fillStyle = INK
    g.textAlign = 'center'
    g.textBaseline = 'top'
    g.direction = spec.rtl ? 'rtl' : 'ltr'
    const size = titleSize(cw)
    g.font = `600 ${size}px ${family}`
    const lines = wrapTitle(g, spec.title, cw * 0.84)
    const y0 = ch * (TITLE_BAND + 0.1)
    lines.forEach((line, i) => g.fillText(line, cw / 2, y0 + i * size * 1.25))
    g.font = `400 ${Math.max(14, Math.round(size * 0.45))}px ${family}`
    g.fillStyle = 'rgba(38,34,29,0.75)'
    g.fillText(spec.credit, cw / 2, y0 + lines.length * size * 1.25 + size * 0.3)
  } else if (spec.kind === 'end') {
    // The end page is plain paper while it turns; its picture, words and buttons are real DOM once it lands
    // (PageView), so nothing jumps between the painted and the live page.
  }
  return c
}

function wrapTitle(g: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const t = line ? `${line} ${w}` : w
    if (line && g.measureText(t).width > max) {
      lines.push(line)
      line = w
    } else line = t
  }
  if (line) lines.push(line)
  return lines
}
