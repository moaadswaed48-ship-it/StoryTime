import { memo, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { dirOf, type Lang } from '@/i18n/config'
import type { ZoneLayout } from '@/reader/zone'
import { ArtPlaceholder } from '@/features/family/Placeholder'
import { IconArrow } from '@/features/family/icons'
import { INK, PAPER, TITLE_BAND, textWeight, titleSize, washStyle } from './paint'
import { TypeCover, TypePaper } from './TypePage'
import { coverLayout, type TypeLook } from './typelook'

/**
 * One page as real DOM: the picture filling the page, the paper wash, and the words over it as selectable text that
 * a screen reader reads. Each word is its own span so the read-along can mark the word being said. The lines are
 * the ones the layout computed, so they match the painted page used while turning.
 */
export type PageModel =
  | { kind: 'story'; pageNo: number; text: string; picture: string | null; layout: ZoneLayout; type?: TypeLook; first?: boolean }
  | { kind: 'title'; title: string; credit: string; picture: string | null; note?: string; type?: TypeLook; picturesNote?: string }
  | { kind: 'end'; paper?: string }
  | { kind: 'blank'; paper?: string }

type Box = { left: number; top: number; width: number; height: number }

export const PageView = memo(function PageView({ page, box, lang, activeWord, end, onImageError, hidden, placeholderLabel, moreLabel }: {
  page: PageModel
  box: Box
  lang: Lang
  /** Index of the word being read on this page, or -1. */
  activeWord: number
  /** The end page's content (buttons), drawn by the reader. */
  end?: ReactNode
  onImageError?: (url: string) => void
  hidden?: boolean
  /** The words on the marked stand-in shown while a page has no picture yet. */
  placeholderLabel?: string
  /** The words on the "more" button of a page whose words do not all fit (largest text on a small screen). */
  moreLabel?: string
}) {
  const textRef = useRef<HTMLDivElement>(null)
  const layout = page.kind === 'story' ? page.layout : null
  // Only when even the whole page at the smallest allowed type cannot hold the words (zone.ts, rule 3) does the box
  // scroll. Then a visible "more" button and a fade say that words follow, until the last line is in view
  // (review 30 Nov, finding 2: half a page hidden with nothing on screen saying so).
  const [moreBelow, setMoreBelow] = useState(false)
  useEffect(() => {
    const el = textRef.current
    if (!el || !layout?.overflow) return void setMoreBelow(false)
    // Words are hidden only past the box's bottom padding: a box that scrolls by less than that shows every word.
    const slack = Math.max(2, layout.padY)
    const check = () => setMoreBelow(el.scrollTop + el.clientHeight < el.scrollHeight - slack)
    check()
    el.addEventListener('scroll', check, { passive: true })
    return () => el.removeEventListener('scroll', check)
  }, [layout])
  const dir = dirOf(lang)
  const common = 'absolute overflow-hidden'
  // The end and the closing blank of a book without pictures keep its warm paper.
  const paper = (page.kind === 'end' || page.kind === 'blank') && page.paper ? page.paper : PAPER
  const style = { ...box, background: paper, color: INK, visibility: hidden ? 'hidden' : undefined } as CSSProperties
  if (page.kind === 'blank') return <div className={common} style={style} aria-hidden="true" />
  if (page.kind === 'end') {
    return (
      <div className={`${common} pointer-events-auto flex flex-col items-center justify-center gap-5 overflow-y-auto px-6 py-6 text-center`} style={style} dir={dir} data-testid="end-page">
        {end}
      </div>
    )
  }
  if (page.kind === 'title') {
    // The cover (panel 9 Dec, findings 9 and 21): the picture at full strength, the title once, on a soft band of
    // paper at the foot, with "A StoryTime story" and, while there is no recording, the one "Voice coming soon" note.
    const size = titleSize(box.width)
    return (
      <div className={common} style={style} dir={dir} data-testid="title-page">
        {page.picture && <img src={page.picture} alt="" draggable={false} className="absolute inset-0 size-full object-cover" />}
        {/* No pictures yet: the book's designed cover (its colour and motif), and one small honest note, here only. */}
        {!page.picture && page.type && <TypeCover look={page.type} width={box.width} height={box.height} />}
        {page.picture && <div aria-hidden="true" className="absolute inset-x-0 bottom-0" style={{ top: `${TITLE_BAND * 100}%`, background: `linear-gradient(to bottom, color-mix(in srgb, ${PAPER} 0%, transparent), ${PAPER} 30%)` }} />}
        <div className="absolute inset-x-[9%] flex flex-col items-center gap-2 text-center" style={{ top: !page.picture && page.type ? coverLayout(box.width, box.height).titleTop : `${(TITLE_BAND + 0.1) * 100}%` }}>
          <h2 className="leading-tight font-semibold text-balance" lang={lang} style={{ fontSize: size }}>{page.title}</h2>
          <p className="text-ink/75">{page.credit}</p>
          {(page.note || page.picturesNote) && (
            <p className="mt-1 flex flex-wrap items-center justify-center gap-1.5 text-sm font-medium text-ink">
              {page.note && <span className="rounded-full bg-[#fff9ec]/85 px-3 py-1" data-testid="listen-soon">{page.note}</span>}
              {page.picturesNote && <span className="rounded-full bg-[#fff9ec]/85 px-3 py-1" data-testid="pictures-soon">{page.picturesNote}</span>}
            </p>
          )}
        </div>
      </div>
    )
  }
  const l = page.layout
  const more = () => {
    const el = textRef.current
    if (!el) return
    const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ top: Math.max(l.lineHeight, el.clientHeight - l.lineHeight), behavior: reduce ? 'auto' : 'smooth' })
  }
  let k = 0
  return (
    <div className={common} style={style} data-page-no={page.pageNo}>
      {page.picture && <img src={page.picture} alt="" draggable={false} className="absolute inset-0 size-full object-cover" onError={() => onImageError?.(page.picture!)} />}
      {!page.picture && (page.type
        ? <TypePaper look={page.type} width={box.width} height={box.height} rtl={dir === 'rtl'} first={!!page.first} pageNo={page.pageNo} />
        : <ArtPlaceholder label={placeholderLabel} tagAt={l.v === 'top' ? 'bottom' : 'top'} />)}
      {l.layout === 'type' ? null : l.washes
        ? l.washes.map((wash, wi) => (
            // A designed layout's paper: a soft-edged shape. It runs past the page's edges, so only the side toward
            // the picture is soft. Still, like the picture: nothing here moves.
            <svg key={wi} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible" data-testid="page-wash" style={{ filter: `blur(${wash.blur}px)` }}>
              <path d={wash.d} fill={PAPER} fillOpacity={wash.alpha} />
            </svg>
          ))
        : <div aria-hidden="true" className="absolute" style={washStyle(l)} />}
      <div
        ref={textRef}
        className={`absolute select-text ${l.rows ? 'pointer-events-none' : 'pointer-events-auto'}`}
        style={l.rows
          ? { left: l.box.x, top: l.box.y, width: l.box.w, height: l.box.h }
          : { left: l.box.x, top: l.box.y, width: l.box.w, height: l.box.h, padding: `${l.padY}px ${l.padX}px`, overflowY: l.overflow ? 'auto' : 'visible' }}
        lang={lang}
        dir={dir}
        data-testid="page-text"
        data-font-size={l.fontSize}
        data-min-font={l.minFont}
        data-overflow={l.overflow ? 'true' : 'false'}
        data-layout={l.layout ?? 'band'}
        data-keep-hit={l.keepHit ? 'true' : 'false'}
      >
        <p style={{ fontSize: l.fontSize, lineHeight: `${l.lineHeight}px`, fontWeight: textWeight(lang) }}>
          {l.lines.map((line, li) => (
            // A designed layout places every line itself (physical page px; the words start at the reading side).
            <span key={li} className={l.rows ? 'pointer-events-auto absolute block whitespace-nowrap' : 'block whitespace-nowrap'}
              style={l.rows ? { left: l.rows[li]!.x - l.box.x, top: l.rows[li]!.y - l.box.y, width: l.rows[li]!.w, height: l.lineHeight } : undefined}>
              {line.split(' ').map((word, wi, all) => {
                const index = k++
                return (
                  <span key={wi}>
                    <span data-w={index} className={`rounded-[0.3em] [box-decoration-break:clone] transition-colors duration-150 motion-reduce:transition-none ${index === activeWord ? 'bg-[#ffd98a]' : ''}`}>{word}</span>
                    {wi < all.length - 1 ? ' ' : ''}
                  </span>
                )
              })}
              {li < l.lines.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
      {moreBelow && (
        <>
          <div aria-hidden="true" className="pointer-events-none absolute" style={{ left: l.box.x, top: l.box.y + l.box.h - l.lineHeight, width: l.box.w, height: l.lineHeight, background: `linear-gradient(to bottom, transparent, ${PAPER})` }} />
          <button type="button" onClick={more} data-testid="page-more" dir={dirOf(lang)}
            className="pointer-events-auto absolute inline-flex min-h-11 min-w-11 items-center gap-1 rounded-full bg-ink px-3 text-base font-semibold text-paper shadow-md"
            style={{ top: l.box.y + l.box.h - 50, insetInlineEnd: (dirOf(lang) === 'rtl' ? l.box.x : box.width - l.box.x - l.box.w) + 6 }}>
            {moreLabel}
            <IconArrow className="size-5 rotate-90" />
          </button>
        </>
      )}
    </div>
  )
})
