import type { CSSProperties } from 'react'
import type { StorySummary } from '@/data/types'
import { hashString } from '@/lib/seeded'
import { emblemMask } from '@/library/emblems'
import { mix } from '@/library/engine'
import type { Emblem, ShelfBook } from '@/library/types'
import { IconLock } from './icons'

/**
 * A book's cover. With a cover picture (the story's first page until a real cover exists) the picture fills the
 * board. Without one (panel 9 Dec, finding 5), a designed cover instead of a labelled stand-in: a warm board in one
 * of the cast's colours, a large soft emblem running off its edge, and the story's title set on it in the site's
 * type, at 14 px or more. On a board too small for the title at that size (list rows, "continue"), the emblem alone:
 * the title is real text right beside it there. Nothing on it says "no cover": it is the book's cover until a
 * painted one replaces it.
 */
/** The cast's own colours (src/cast/cast.ts, approved 30 Nov): Sami, Lulu, Noor, Adam, Sari, Maya, Omar, Layla, Hala, Dana. */
const CAST_COLOURS = ['#f0b63c', '#e8705a', '#3f9a8f', '#5a79c4', '#d4a03a', '#7b3a5e', '#4f8a5c', '#5f9a8c', '#c25a36', '#e48a9e']
const PAPER = '#fff6e6'
const INK = '#12313a'
const EMBLEMS: Emblem[] = ['sun', 'moon', 'drop', 'flower', 'seed', 'rainbow', 'shell', 'book', 'lantern', 'starfish', 'olive', 'clock']

export function shelfBookOf(s: Pick<StorySummary, 'id'>): ShelfBook {
  const h = hashString(s.id)
  const colour = CAST_COLOURS[h % CAST_COLOURS.length]!
  // cloth: the spine and the back on the shelf (the cast colour, a little deeper); foil: the cover's warm ground.
  return { id: s.id, ready: true, palette: { cloth: mix(colour, '#1d2a2e', 0.12), ink: INK, foil: mix(colour, PAPER, 0.8) }, emblem: EMBLEMS[(h >>> 4) % EMBLEMS.length]! }
}

export function Cover({ story, locked, className = '', style }: { story: Pick<StorySummary, 'id' | 'coverUrl'> & { title?: string }; locked?: boolean; className?: string; style?: CSSProperties }) {
  const b = shelfBookOf(story)
  const mask = emblemMask(b.emblem)
  const motif = mix(b.palette.cloth, PAPER, 0.25)
  return (
    <span className={`@container relative block overflow-hidden rounded-[6px] shadow-[0_1px_2px_rgb(0_0_0/0.14),0_8px_20px_-10px_rgb(18_49_58/0.4)] ${className}`} style={{ background: b.palette.foil, ...style }} aria-hidden="true">
      {story.coverUrl ? (
        <img src={story.coverUrl} alt="" draggable={false} className="absolute inset-0 size-full object-cover" loading="lazy" decoding="async" />
      ) : (
        <span className="absolute inset-0" data-testid="cover-designed">
          {/* A warm glow from the top corner, then the emblem, large and soft, running off the board. */}
          <span className="absolute inset-0" style={{ background: `radial-gradient(120% 70% at 85% 0%, ${mix(PAPER, '#ffffff', 0.5)}cc, transparent 60%)` }} />
          <span className="absolute -end-[18%] bottom-[-14%] aspect-square w-[92%] opacity-55" style={{ background: motif, maskImage: mask, WebkitMaskImage: mask, maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat' } as CSSProperties} />
          <span className="absolute start-[10%] top-[9%] h-[3px] w-[22%] rounded-full" style={{ background: b.palette.cloth }} />
          {story.title && (
            <span className="absolute inset-x-[10%] top-[15%] hidden font-semibold text-balance @[6.5rem]:line-clamp-4 @[6.5rem]:block"
              style={{ color: INK, fontSize: 'clamp(14px, 13cqi, 26px)', lineHeight: 1.22 }}>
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
