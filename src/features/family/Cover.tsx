import type { CSSProperties } from 'react'
import type { StorySummary } from '@/data/types'
import { emblemMask } from '@/library/emblems'
import { mix } from '@/library/engine'
import { coverDiscColour, coverGround, coverTint } from '@/features/reader/typelook'
import { motifOf } from '@/library/motifs'
import type { ShelfBook } from '@/library/types'
import { IconLock } from './icons'

/**
 * A book's cover. With a cover picture (the story's first page until a real cover exists) the picture fills the
 * board. Without one (panel 9 Dec, finding 5), a designed cover instead of a labelled stand-in: a warm board in one
 * of the cast's colours, a large soft emblem running off its edge, and the story's title set on it in the site's
 * type, at 14 px or more. On a board too small for the title at that size (list rows, "continue"), the emblem alone:
 * the title is real text right beside it there. Nothing on it says "no cover": it is the book's cover until a
 * painted one replaces it.
 */
const INK = '#12313a'

/** The book's colours and motif for the shelf and its cover: the story's own (src/library/motifs.ts). */
export function shelfBookOf(s: Pick<StorySummary, 'id'>): ShelfBook {
  const { emblem, colour } = motifOf(s.id)
  // cloth: the spine and the back on the shelf (the story's colour, a little deeper); foil: the cover's ground.
  return { id: s.id, ready: true, palette: { cloth: mix(colour, '#1d2a2e', 0.12), ink: INK, foil: coverGround(colour) }, emblem }
}

export function Cover({ story, locked, className = '', style }: { story: Pick<StorySummary, 'id' | 'coverUrl'> & { title?: string }; locked?: boolean; className?: string; style?: CSSProperties }) {
  const b = shelfBookOf(story)
  const { colour } = motifOf(story.id)
  const mask = emblemMask(b.emblem)
  const masked = { background: coverTint(colour), maskImage: mask, WebkitMaskImage: mask, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskPosition: 'center', WebkitMaskPosition: 'center' } as CSSProperties
  return (
    <span className={`@container relative block overflow-hidden rounded-[6px] shadow-[0_1px_2px_rgb(0_0_0/0.14),0_8px_20px_-10px_rgb(18_49_58/0.4)] ${className}`} style={{ background: b.palette.foil, ...style }} aria-hidden="true">
      {story.coverUrl ? (
        <img src={story.coverUrl} alt="" draggable={false} className="absolute inset-0 size-full object-cover" loading="lazy" decoding="async" />
      ) : (
        // The same designed cover as the book's own first page in the reader (features/reader/TypePage.tsx): a fine
        // frame, the story's motif on a disc of light, the title under it. On a board too small for the title at
        // 14 px (list rows, "continue"), the motif alone, in the middle: the title is real text beside it there.
        <span className="absolute inset-0" data-testid="cover-designed">
          <span className="absolute inset-[5%] rounded-[4px] border opacity-40 @[6.5rem]:rounded-[7px]" style={{ borderColor: coverTint(colour) }} />
          <span className="absolute start-1/2 top-1/2 grid aspect-square w-[58%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full @[6.5rem]:top-[13%] @[6.5rem]:w-[50%] @[6.5rem]:translate-y-0 rtl:translate-x-1/2" style={{ background: coverDiscColour(colour) }}>
            <span className="size-[60%]" style={masked} />
          </span>
          {story.title && (
            <span className="absolute inset-x-[11%] top-[55%] hidden text-center font-semibold text-balance @[6.5rem]:line-clamp-3 @[6.5rem]:block"
              style={{ color: INK, fontSize: 'clamp(14px, 11cqi, 24px)', lineHeight: 1.22 }}>
              {story.title}
            </span>
          )}
        </span>
      )}
      {/* The spine's shadow, on the binding side. */}
      <span className="absolute inset-y-0 start-0 w-[7%] bg-gradient-to-r from-black/20 to-transparent rtl:bg-gradient-to-l" />
      {locked && (
        <span className="absolute inset-0 grid place-items-center bg-[#12313a]/35">
          <span className="grid size-12 place-items-center rounded-full bg-white/92 text-ink shadow"><IconLock className="size-6" /></span>
        </span>
      )}
    </span>
  )
}
