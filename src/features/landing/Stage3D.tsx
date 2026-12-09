import { useCallback, useEffect, useRef, useState, type ComponentType, type PointerEvent as ReactPointerEvent } from 'react'
import { hasModel, type FamilyId } from '@/family3d/cast'
import type { FamilyStageProps } from '@/family3d/FamilyStage'
import type { Lang } from '@/i18n/config'
import { dirOf } from '@/i18n/config'
import type { LandingDict } from '@/i18n/landing-schema'
import amir from './assets/face-amir.webp?url'
import baba from './assets/face-baba.webp?url'
import jiddo from './assets/face-jiddo.webp?url'
import layla from './assets/face-layla.webp?url'
import lulu from './assets/face-lulu.webp?url'
import mama from './assets/face-mama.webp?url'
import maya from './assets/face-maya.webp?url'
import sari from './assets/face-sari.webp?url'
import teta from './assets/face-teta.webp?url'
import sariStill from './assets/sari-still.webp?url'
import { DRAG, WAVE_MS, newRuntime, type Runtime, type SariAction } from './sari/runtime'

type SariCanvasProps = { rt: Runtime; onReady: () => void; onLost: () => void; running: boolean; label: string }

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

/** True once the element has come within `margin` of the screen (and, with `once` false, while it stays there). */
function useNear(ref: React.RefObject<Element | null>, margin: string, once = true) {
  const [near, setNear] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true)
        if (once) io.disconnect()
      } else if (!once) setNear(false)
    }, { rootMargin: margin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, margin, once])
  return near
}

/**
 * Sari in 3D: the model of the first build on a golden stage. Drag turns him, a tap makes him wave, two big
 * buttons make him stand or wave (no running: the owner's wish). Without WebGL (or before the model has arrived) his picture stands there;
 * with reduced motion he stands still and only moves when a button is pressed.
 */
function SariStage({ lang, t }: { lang: Lang; t: LandingDict['stage'] }) {
  const stage = useRef<HTMLDivElement>(null)
  const near = useNear(stage, '45% 0px')
  const visible = useNear(stage, '40px 0px', false)
  const rtRef = useRef<Runtime | null>(null)
  rtRef.current ??= newRuntime(dirOf(lang) === 'rtl' ? 1 : -1)
  const rt = rtRef.current
  const [Canvas3D, setCanvas3D] = useState<ComponentType<SariCanvasProps> | null>(null)
  const [flat, setFlat] = useState(false)
  const [ready, setReady] = useState(false)
  const [mode, setMode] = useState<SariAction>('idle')
  const [waving, setWaving] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [busy, setBusy] = useState(true)
  const timers = useRef<{ wave?: number; calm?: number }>({})
  const action: SariAction = waving ? 'wave' : mode

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const set = () => setReduced(mq.matches)
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [])
  useEffect(() => {
    if (!near) return
    if (!hasWebGL()) return setFlat(true)
    let alive = true
    import('./sari/SariCanvas').then((m) => alive && setCanvas3D(() => m.default), () => alive && setFlat(true))
    return () => void (alive = false)
  }, [near])
  useEffect(() => {
    rt.action = action
    rt.reduced = reduced
  }, [rt, action, reduced])

  /** With reduced motion the stage draws only for a moment after something was asked of it. */
  const poke = useCallback(() => {
    rt.lastInput = performance.now()
    setBusy(true)
    window.clearTimeout(timers.current.calm)
    timers.current.calm = window.setTimeout(() => setBusy(false), 2200)
  }, [rt])
  const wave = useCallback(() => {
    setWaving(true)
    poke()
    window.clearTimeout(timers.current.wave)
    timers.current.wave = window.setTimeout(() => (setWaving(false), poke()), WAVE_MS)
  }, [poke])
  const choose = (next: SariAction) => {
    if (next === 'wave') return wave()
    window.clearTimeout(timers.current.wave)
    setWaving(false)
    setMode(next)
    poke()
  }
  useEffect(() => {
    const held = timers.current
    return () => (window.clearTimeout(held.wave), window.clearTimeout(held.calm))
  }, [])
  // he says hello once when he first appears (never by himself with reduced motion)
  const greeted = useRef(false)
  useEffect(() => {
    if (!ready || !visible || greeted.current) return
    greeted.current = true
    poke()
    if (reduced) return
    const id = window.setTimeout(wave, 900)
    return () => window.clearTimeout(id)
  }, [ready, visible, reduced, wave, poke])

  const drag = useRef({ id: -1, x: 0, t: 0, moved: 0 })
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (flat || (e.pointerType === 'mouse' && e.button !== 0)) return
    drag.current = { id: e.pointerId, x: e.clientX, t: performance.now(), moved: 0 }
  }
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    rt.px = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))
    rt.py = Math.max(-1, Math.min(1, 1 - ((e.clientY - r.top) / r.height) * 2))
    const d = drag.current
    if (d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    const now = performance.now()
    d.moved += Math.abs(dx)
    if (d.moved > 8) {
      if (!rt.dragging) {
        rt.dragging = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      rt.yaw += dx * DRAG
      rt.vel = (dx * DRAG) / Math.max(0.008, (now - d.t) / 1000)
      poke()
    }
    d.x = e.clientX
    d.t = now
  }
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (d.id !== e.pointerId) return
    drag.current.id = -1
    if (!rt.dragging && e.type === 'pointerup') wave()
    rt.dragging = false
    if (reduced) rt.vel = 0
    poke()
  }

  // Stand and Wave only: the owner asked for no running (22-25 Nov; panel 9 Dec, finding 13).
  const acts: [SariAction, string][] = [['idle', t.stand], ['wave', t.wave]]
  return (
    <div className="lp-sari">
      <div
        ref={stage}
        className="lp-sari__stage"
        data-sari={flat ? 'flat' : ready ? 'ready' : 'pending'}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => ((rt.px = 0), (rt.py = 0))}
      >
        <span className="lp-sari__glow" aria-hidden="true" />
        {/* his picture: shown without WebGL, and under the canvas until the model has arrived */}
        {(flat || !ready) && <img className="lp-sari__still" src={sariStill} alt={flat ? t.stillAlt : ''} width={330} height={737} loading="lazy" decoding="async" draggable={false} />}
        {!flat && Canvas3D && <Canvas3D rt={rt} onReady={() => setReady(true)} onLost={() => setFlat(true)} running={visible && (!reduced || busy)} label={t.sariLabel} />}
      </div>
      {!flat && (
        <>
          <p className="lp-sari__hint">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 3.2 0 1 0 16 0M4 12a8 3.2 0 0 1 12.5-2.6M16.5 6.4v3.2h-3.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
            {t.hint}
          </p>
          <div role="group" aria-label={t.sariLabel} className="lp-sari__acts">
            {acts.map(([a, label]) => (
              <button key={a} type="button" aria-pressed={action === a} data-sari-act={a} onClick={() => choose(a)}>
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

const FACES: Record<FamilyId, string> = { sari, maya, amir, lulu, mama, baba, teta, jiddo, layla }
/** The friends beside Sari, who stands on his own stage as the model of the first build. */
const FRIENDS = (['maya', 'amir', 'lulu', 'mama', 'baba', 'teta', 'jiddo', 'layla'] as FamilyId[]).filter(hasModel)

/**
 * The 3D family (src/family3d): models made from the approved cast sheets. The stage and three.js are loaded only
 * when the panel comes near the screen, and each model only when its character is chosen, so nothing here slows
 * the first paint.
 */
function Figures({ lang, names, labels }: { lang: Lang; names: Record<FamilyId, string>; labels: LandingDict['stage']['labels'] }) {
  const box = useRef<HTMLDivElement>(null)
  const near = useNear(box, '45% 0px')
  const [Stage, setStage] = useState<ComponentType<FamilyStageProps> | null>(null)
  useEffect(() => {
    if (!near) return
    let alive = true
    import('@/family3d/FamilyStage').then((m) => alive && setStage(() => m.FamilyStage), () => {})
    return () => void (alive = false)
  }, [near])
  return (
    <div ref={box} className="lp-figures">
      {Stage && <Stage ids={FRIENDS} names={names} faces={FACES} labels={labels} rtl={dirOf(lang) === 'rtl'} />}
    </div>
  )
}

/**
 * The 3D section: Sari (the model of the first build) beside the family in 3D (owner, 9 Dec 2026: go ahead).
 */
export function Stage3D({ lang, t, names }: { lang: Lang; t: LandingDict['stage']; names: Record<FamilyId, string> }) {
  return (
    <section aria-labelledby="lp-stage-title" className="lp-stage lp-night">
      <div className="lp-wrap lp-stage__in">
        <div className="lp-stage__copy" data-reveal>
          <h2 id="lp-stage-title" className="lp-h2">{t.title}</h2>
          <p className="lp-lead">{t.lead}</p>
        </div>
        <SariStage lang={lang} t={t} />
        <div className="lp-stage__others" data-reveal>
          <h3 className="lp-h3">{t.othersTitle}</h3>
          <p className="lp-lead">{t.othersLead}</p>
          <Figures lang={lang} names={names} labels={t.labels} />
        </div>
      </div>
    </section>
  )
}
