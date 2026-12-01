import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Lang } from '@/i18n/config'
import { dirOf } from '@/i18n/config'
import type { LandingDict } from '@/i18n/landing-schema'
import doPic from './assets/part-do.webp?url'
import listenPic from './assets/part-listen.webp?url'
import readPic from './assets/part-read.webp?url'
import watchPic from './assets/part-watch.webp?url'
import { Icon } from './icons'
import { loadGsap } from './motion'

const PARTS = ['read', 'listen', 'watch', 'do'] as const
const PICS = { read: readPic, listen: listenPic, watch: watchPic, do: doPic } as const

/**
 * What is inside every story: read, listen, watch, do. With motion, one pinned screen: four picture cards lie
 * fanned like a hand of cards and the page's travel deals them one after the other, while the words beside them
 * change with the card on top (the "ways" deck of the first build, now with four parts and the approved cast).
 * Rest state (reduced motion, no script, short screens): the four cards stand side by side with all their words.
 * The pictures are drawn for this page; they are not pages of any book (CLAUDE.md rule 6).
 */
export function Inside({ t, lang, motion }: { t: LandingDict['inside']; lang: Lang; motion: boolean }) {
  const track = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = track.current
    if (!el || !motion) return
    let dead = false
    let revert = () => {}
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead) return
      flushSync(() => setLive(true)) // the pinned layout must be in place before anything is measured
      const sign = dirOf(lang) === 'rtl' ? -1 : 1
      /** Where a card rests when it is `i` places from the front of the deck. */
      const pose = (i: number) => ({ xPercent: i * 7 * sign, yPercent: -i * 2.6, rotation: i * 4.5 * sign, scale: 1 - i * 0.06, autoAlpha: i > 2 ? 0 : 1 })
      /** Where the front card goes when its turn is over: up and away, toward the outer edge. */
      const away = { xPercent: 112 * sign, yPercent: -30, rotation: 22 * sign, autoAlpha: 0 }
      // one frame later, so the pinned layout (set by `live`) is in place before anything is measured
      const raf = requestAnimationFrame(() => {
        if (dead) return
        const ctx = gsap.context(() => {
          const cards = gsap.utils.toArray<HTMLElement>('.lp-part__card', el)
          const n = cards.length
          cards.forEach((c, i) => gsap.set(c, { ...pose(i), zIndex: n - i, transformOrigin: '50% 110%' }))
          const tl = gsap.timeline({
            defaults: { ease: 'power2.inOut', duration: 0.6 },
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.6,
              onUpdate: (self) => {
                // the words change when the next card is half-way to the front (each deal runs from step + 0.2 to step + 0.8)
                const next = Math.min(n - 1, Math.floor(self.progress * (n - 1 + 0.2) + 0.5))
                setActive((now) => (now === next ? now : next))
              },
            },
          })
          for (let step = 0; step < n - 1; step++) {
            tl.to(cards[step], away, step + 0.2)
            for (let j = step + 1; j < n; j++) tl.to(cards[j], pose(j - step - 1), step + 0.2)
          }
          tl.to({}, { duration: 0.2 }, n - 1) // a breath on the last card before the page moves on
          ScrollTrigger.refresh()
        }, el)
        revert = () => ctx.revert()
      })
      const stop = revert
      revert = () => (cancelAnimationFrame(raf), stop())
    })
    return () => {
      dead = true
      revert()
      setLive(false)
      setActive(0)
    }
  }, [motion, lang])

  return (
    <section aria-labelledby="lp-inside-title" className={`lp-inside${live ? ' is-live' : ''}`}>
      <div className="lp-wrap lp-head" data-reveal>
        <h2 id="lp-inside-title" className="lp-h2">{t.title}</h2>
        <p className="lp-lead">{t.lead}</p>
        <p className="lp-story">
          <span className="lp-story__title">{t.storyTitle}</span>
          <span className="lp-chip"><bdi>{t.storyGroup}</bdi></span>
          <span className="lp-story__line">{t.storyLine}</span>
        </p>
      </div>
      <div ref={track} className="lp-inside__track">
        <div className="lp-inside__pin lp-wrap">
          {/* where we are in the four parts (decorative: the headings below say the same) */}
          <ol className="lp-tabs" aria-hidden="true">
            {PARTS.map((k, i) => (
              <li key={k} className={i === active ? 'is-on' : undefined}>
                <Icon name={k} />
                {t[k].name}
              </li>
            ))}
          </ol>
          <ol className="lp-parts">
            {PARTS.map((k, i) => (
              <li key={k} className={`lp-part${i === active ? ' is-on' : ''}`}>
                <figure className="lp-part__card">
                  <img src={PICS[k]} alt={t[k].picture} width={720} height={964} loading="lazy" decoding="async" draggable={false} />
                </figure>
                <div className="lp-part__txt">
                  <h3 className="lp-h3">
                    <span className="lp-part__n" aria-hidden="true">{i + 1}</span>
                    {t[k].name}
                  </h3>
                  <p>{t[k].text}</p>
                  {k === 'read' && (
                    <figure className="lp-excerpt">
                      <figcaption>{t.excerptLabel}</figcaption>
                      <blockquote lang={lang}>{t.excerpt}</blockquote>
                    </figure>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="lp-wrap">
        <p role="note" className="lp-status">{t.status}</p>
      </div>
    </section>
  )
}
