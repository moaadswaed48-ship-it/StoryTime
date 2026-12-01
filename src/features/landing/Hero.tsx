import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import type { LandingDict } from '@/i18n/landing-schema'
import heroSm from './assets/hero-sm.webp?url'
import hero from './assets/hero.webp?url'
import monarch from './assets/monarch.webp?url'
import { loadGsap } from './motion'

/** A small monarch in flight, cut out of the hero picture itself, so it belongs to it. */
function Butterfly({ size, beat, className }: { size: number; beat: number; className: string }) {
  return (
    <span className={`lp-bf ${className}`} style={{ '--s': `${size}px`, '--beat': `${beat}s` } as CSSProperties}>
      <span className="lp-bf__fly">
        <img className="lp-bf__wings" src={monarch} alt="" width={199} height={188} decoding="async" draggable={false} />
      </span>
    </span>
  )
}

/**
 * The first screen: the owner's own picture, a stack of old books on a green peak above the clouds (the
 * picture of the first build, docs/landing/OLD-VS-NEW.md says which file and why), in golden light.
 * Depth: the picture, the butterflies and the words are separate layers; they answer the pointer by different
 * amounts, and scrolling walks into the picture: it comes closer, the words lift away and the mist rises until
 * the page is paper. The art is never mirrored: for Arabic and Hebrew the picture slides aside instead.
 * Rest state (reduced motion, no script): one still screen with the same picture and words.
 */
export function Hero({ t, motion, children }: { t: LandingDict['hero']; motion: boolean; children: ReactNode }) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || !motion) return
    let dead = false
    let revert = () => {}
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead) return
      const cleanups: (() => void)[] = []
      const ctx = gsap.context(() => {
        const q = gsap.utils.selector(el)
        // entrance: the picture settles and the butterflies fly in (the words are simply there: nothing delays reading)
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from(q('.lp-plate__in'), { scale: 1.12, duration: 2.4, ease: 'power3.out' }, 0)
          .from(q('.lp-bf'), { x: (i: number) => (i % 2 ? 220 : -220), y: 140, autoAlpha: 0, duration: 2.2, stagger: 0.22, ease: 'power2.out' }, 0.5)
        // life: each butterfly wanders around its own place, never the same path twice
        const wander = gsap.utils.toArray<HTMLElement>(q('.lp-bf__fly')).map((b, i) =>
          gsap.to(b, { x: 'random(-46, 46)', y: 'random(-34, 34)', rotation: 'random(-22, 22)', duration: 'random(2.6, 4.4)', ease: 'sine.inOut', repeat: -1, repeatRefresh: true, delay: i * 0.4 }),
        )
        // scroll: walk into the picture
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5 }, defaults: { ease: 'none' } })
          .to(q('.lp-plate__zoom'), { scale: 1.24, duration: 1 }, 0)
          .to(q('.lp-hero__copy'), { yPercent: -22, autoAlpha: 0, duration: 0.5, ease: 'power1.in' }, 0)
          .to(q('.lp-bfs'), { yPercent: -26, scale: 1.2, duration: 1 }, 0)
          .to(q('.lp-mist'), { yPercent: -62, duration: 0.7, ease: 'power1.inOut' }, 0.3)
        // nothing flies while the hero is off screen
        ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => (wander.forEach((w) => w.paused(!s.isActive)), el.classList.toggle('is-off', !s.isActive)) })
        // depth: far things move a little, near things more (pointer on wide screens, tilt on phones where given)
        const layers = ([['.lp-plate__par', 14, 8], ['.lp-bfs', 44, 24]] as const).map(([sel, ax, ay]) => {
          const node = q(sel)[0]
          return { ax, ay, x: gsap.quickTo(node, 'x', { duration: 1.1, ease: 'power3.out' }), y: gsap.quickTo(node, 'y', { duration: 1.1, ease: 'power3.out' }) }
        })
        const lean = (nx: number, ny: number) => layers.forEach((l) => (l.x(-nx * l.ax), l.y(-ny * l.ay)))
        const onMove = (e: PointerEvent) => e.pointerType === 'mouse' && lean((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1)
        const onTilt = (e: DeviceOrientationEvent) => {
          if (e.gamma == null || e.beta == null) return
          lean(gsap.utils.clamp(-1, 1, e.gamma / 24), gsap.utils.clamp(-1, 1, (e.beta - 45) / 28))
        }
        if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          el.addEventListener('pointermove', onMove)
          cleanups.push(() => el.removeEventListener('pointermove', onMove))
        } else {
          window.addEventListener('deviceorientation', onTilt)
          cleanups.push(() => window.removeEventListener('deviceorientation', onTilt))
        }
      }, el)
      revert = () => (cleanups.forEach((c) => c()), ctx.revert())
    })
    return () => {
      dead = true
      revert()
    }
  }, [motion])

  return (
    <section ref={root} className="lp-hero" aria-labelledby="hero-title">
      <div className="lp-hero__pin">
        <div className="lp-plate">
          <div className="lp-plate__par">
            <div className="lp-plate__zoom">
              <div className="lp-plate__in">
                <img className="lp-plate__img" src={hero} srcSet={`${heroSm} 1280w, ${hero} 2560w`} sizes="(max-width: 899px) 150vw, 112vw" alt={t.pictureAlt} width={2560} height={1429} decoding="async" fetchPriority="high" draggable={false} />
              </div>
            </div>
          </div>
        </div>
        <div className="lp-hero__light" aria-hidden="true" />
        <div className="lp-bfs" aria-hidden="true">
          <Butterfly size={38} beat={0.24} className="lp-bf--1" />
          <Butterfly size={28} beat={0.2} className="lp-bf--2" />
          <Butterfly size={48} beat={0.28} className="lp-bf--3" />
        </div>
        <div className="lp-wrap lp-hero__copy">
          <h1 id="hero-title" className="lp-h1 lp-in">{t.title}</h1>
          <p className="lp-hero__lead lp-in">{t.lead}</p>
          {children}
        </div>
        <div className="lp-mist" aria-hidden="true" />
      </div>
    </section>
  )
}
