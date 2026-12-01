import { useEffect, useState, type RefObject } from 'react'

/** The page moves only for visitors who have not asked for less motion, on screens tall enough to pin a section. */
export const MOTION_QUERY = '(prefers-reduced-motion: no-preference) and (min-height: 540px)'

/** True in the browser once we know motion is welcome. False on the server and with reduced motion: the rest state. */
export function useMotionOk() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(MOTION_QUERY)
    const set = () => setOk(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])
  return ok
}

/**
 * GSAP and its ScrollTrigger, fetched only after the page has loaded and the browser is idle, so the motion code
 * never competes with the first picture and the words for a slow phone's connection.
 */
let gsapReady: Promise<{ gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger }> | null = null
export function loadGsap() {
  gsapReady ??= new Promise<void>((done) => {
    // Safari has no requestIdleCallback: a short wait does the same job there
    const idle = () => (typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(() => done(), { timeout: 1500 }) : setTimeout(done, 200))
    if (document.readyState === 'complete') idle()
    else window.addEventListener('load', idle, { once: true })
  })
    .then(() => Promise.all([import('gsap'), import('gsap/ScrollTrigger')]))
    .then(([{ gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger)
      return { gsap, ScrollTrigger }
    })
  return gsapReady
}

/**
 * Page-wide scroll life for the landing page, switched on only when motion is welcome:
 *  - `[data-reveal]` blocks rise into place the first time they come on screen (CSS does the move);
 *  - `[data-par="12"]` pictures drift by that many percent of their height while their frame crosses the screen.
 * Without it (reduced motion, no script, short screens) every block simply stands where it belongs.
 */
export function useScrollLife(root: RefObject<HTMLElement | null>, on: boolean) {
  useEffect(() => {
    const el = root.current
    if (!el || !on) return
    el.classList.add('lp-live')
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    el.querySelectorAll('[data-reveal]').forEach((n) => io.observe(n))
    let dead = false
    let revert = () => {}
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (dead) return
      const ctx = gsap.context(() => {
        el.querySelectorAll<HTMLElement>('[data-par]').forEach((n) => {
          const p = Number(n.dataset.par) || 8
          gsap.fromTo(n, { yPercent: -p }, { yPercent: p, ease: 'none', scrollTrigger: { trigger: n.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.4 } })
        })
      }, el)
      // sections below change height as pictures and the 3D stages arrive: measure the scroll places again
      let timer = 0
      const ro = new ResizeObserver(() => {
        window.clearTimeout(timer)
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 200)
      })
      ro.observe(el)
      revert = () => (ro.disconnect(), window.clearTimeout(timer), ctx.revert())
    })
    return () => {
      dead = true
      io.disconnect()
      revert()
      el.classList.remove('lp-live')
      el.querySelectorAll('.is-in').forEach((n) => n.classList.remove('is-in'))
    }
  }, [root, on])
}
