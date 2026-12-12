import type { CSSProperties } from 'react'
import { num } from '@/i18n/helpers'
import { emblemMask } from '@/library/emblems'
import { typeOrnaments } from '@/reader/typeset'
import { COVER, coverLayout, ORNAMENT, type TypeLook } from './typelook'
import { INK } from './paint'

const maskOf = (look: TypeLook): CSSProperties => {
  const mask = emblemMask(look.emblem)
  return { background: look.tint, maskImage: mask, WebkitMaskImage: mask, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskPosition: 'center', WebkitMaskPosition: 'center' } as CSSProperties
}

/**
 * The paper and ornaments of a typographic page (a page with no picture yet): everything but the words, which
 * PageView sets on top. Decoration only, hidden from screen readers; nothing here moves.
 */
export function TypePaper({ look, width, height, rtl, first, pageNo }: { look: TypeLook; width: number; height: number; rtl: boolean; first: boolean; pageNo: number }) {
  const o = typeOrnaments(width, height, rtl, first)
  const rule = (left: number, top: number, w: number) => <span className="absolute rounded-full" style={{ left, top: top - 0.75, width: w, height: 1.5, background: look.tint, opacity: ORNAMENT.rule }} />
  return (
    <span aria-hidden="true" className="absolute inset-0 block overflow-hidden" style={{ background: look.paper }} data-testid="type-paper">
      <span className="absolute" style={{ left: o.corner.x, top: o.corner.y, width: o.corner.w, height: o.corner.h, opacity: ORNAMENT.corner, ...maskOf(look) }} />
      <span className="absolute" style={{ left: o.top.cx - o.top.size / 2, top: o.top.cy - o.top.size / 2, width: o.top.size, height: o.top.size, opacity: first ? ORNAMENT.topFirst : ORNAMENT.top, ...maskOf(look) }} />
      {o.top.rule > 0 && rule(o.top.cx - o.top.size / 2 - o.top.gap - o.top.rule, o.top.cy, o.top.rule)}
      {o.top.rule > 0 && rule(o.top.cx + o.top.size / 2 + o.top.gap, o.top.cy, o.top.rule)}
      {rule(o.foot.cx - o.foot.gap - o.foot.font * 0.6 - o.foot.rule, o.foot.cy, o.foot.rule)}
      {rule(o.foot.cx + o.foot.gap + o.foot.font * 0.6, o.foot.cy, o.foot.rule)}
      <span className="absolute -translate-x-1/2 -translate-y-1/2 tabular-nums" dir="ltr" style={{ left: o.foot.cx, top: o.foot.cy, fontSize: o.foot.font, lineHeight: 1, color: INK, opacity: ORNAMENT.folio }}>{num(pageNo)}</span>
    </span>
  )
}

/** The designed cover of a book without pictures: the story's colour, a fine frame, its motif on a disc of light. */
export function TypeCover({ look, width, height }: { look: TypeLook; width: number; height: number }) {
  const disc = coverLayout(width, height)
  const inset = Math.round(width * COVER.frame)
  const e = Math.round(disc.d * COVER.emblem)
  return (
    <span aria-hidden="true" className="absolute inset-0 block overflow-hidden" style={{ background: look.ground }} data-testid="type-cover">
      <span className="absolute rounded-[10px]" style={{ inset, border: `1.5px solid ${look.tint}`, opacity: 0.4 }} />
      <span className="absolute rounded-full" style={{ left: disc.x, top: disc.y, width: disc.d, height: disc.d, background: look.disc }} />
      <span className="absolute" style={{ left: disc.x + (disc.d - e) / 2, top: disc.y + (disc.d - e) / 2, width: e, height: e, ...maskOf(look) }} />
    </span>
  )
}

/** The motif on a disc: the end page of a book without pictures wears it where a picture book shows its last picture. */
export function TypeMedallion({ look, className = '' }: { look: TypeLook; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full ${className}`} style={{ background: look.ground }}>
      <span className="size-[58%]" style={maskOf(look)} />
    </span>
  )
}
