/**
 * <FamilyStage>: the 3D family, one at a time, with a way to switch between them and a row of big picture buttons
 * that make them move. Touch, mouse and keyboard. With reduced motion the same model shows still poses; without
 * WebGL (or while a model is still on its way) a pre-drawn picture stands there. The canvas rests when it is off
 * screen. Models are fetched one by one, only when their character is chosen.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react'
import { GestureIcon } from '@/hero3d/icons.tsx'
import { ACT_APEX, ACT_SECONDS, FAMILY_ACTS, type FamilyAct } from './acting'
import { stillUrl, type FamilyId } from './cast'
import FamilyCanvas, { type FamilyState } from './FamilyCanvas'
import './family.css'

type Act = Exclude<FamilyAct, 'idle'>
/** live: moving 3D · still: 3D shown as still poses (reduced motion) · flat: pictures only (no WebGL). */
export type FamilyMode = 'live' | 'still' | 'flat'
export type FamilyLabels = { stage: string; choose: string; move: string; next: string; previous: string; gestures: Record<Act, string> }

declare global {
  interface Window {
    /** Test hook (only with the `debug` prop): show one exact moment of one character. */
    __family?: { ready: () => boolean; ids: FamilyId[]; acts: FamilyAct[]; seconds: Record<string, number>; apex: Record<string, number>; show: (id: FamilyId, act: FamilyAct, t?: number, yawDeg?: number) => Promise<void>; shot: (type?: string) => string }
  }
}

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

export type FamilyStageProps = {
  /** Who can be chosen, in order. */
  ids: FamilyId[]
  /** Names in the page's language. */
  names: Record<FamilyId, string>
  /** Small face pictures for the chooser. */
  faces: Record<FamilyId, string>
  labels: FamilyLabels
  /** Reading direction of the page: the key light comes from the side the words start on. */
  rtl?: boolean
  initial?: FamilyId
  /** Forces a mode (tests, the lab). */
  mode?: FamilyMode
  /** Exposes window.__family for screenshots and still pictures. */
  debug?: boolean
  className?: string
}

export function FamilyStage({ ids, names, faces, labels: L, rtl = false, initial, mode: forced, debug, className }: FamilyStageProps) {
  const [index, setIndex] = useState(() => Math.max(0, ids.indexOf(initial ?? ids[0])))
  const [mode, setMode] = useState<FamilyMode | null>(null)
  const [visible, setVisible] = useState(true)
  const [active, setActive] = useState<FamilyAct>('idle')
  const [arrived, setArrived] = useState<FamilyId | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const who = ids[index] ?? ids[0]
  const state = useRef<FamilyState>({ who, act: 'idle', time: null, yaw: 0, dragging: false, stamp: 0 }).current
  const wake = useCallback(() => void state.stamp++, [state])

  // which mode: no WebGL → pictures; reduced motion → still poses; else live
  useEffect(() => {
    if (forced) return setMode(forced)
    if (!hasWebGL()) return setMode('flat')
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const set = () => setMode(mq.matches ? 'still' : 'live')
    set()
    mq.addEventListener('change', set)
    return () => mq.removeEventListener('change', set)
  }, [forced])

  // draw only while on screen and the tab is in front
  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    let onScreen = true
    const update = () => setVisible(onScreen && document.visibilityState === 'visible')
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      update()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', update)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // what the canvas shows: live gestures run on its clock and end by themselves; still poses hold their best moment
  useEffect(() => {
    if (debug) return
    state.who = who
    state.act = active
    state.time = mode === 'live' ? null : ACT_APEX[active]
    if (mode !== 'live') state.yaw = 0
    wake()
    if (mode !== 'live' || active === 'idle') return
    const id = window.setTimeout(() => setActive('idle'), ACT_SECONDS[active] * 1000)
    return () => window.clearTimeout(id)
  }, [state, who, active, mode, debug, wake])

  const act = useCallback(
    (g: Act) => {
      if (mode === 'live') {
        // pressing again restarts it
        setActive('idle')
        state.act = 'idle'
        requestAnimationFrame(() => requestAnimationFrame(() => setActive(g)))
      } else setActive((was) => (was === g ? 'idle' : g))
    },
    [mode, state],
  )
  const go = useCallback(
    (to: number) => {
      const n = ids.length
      setIndex(((to % n) + n) % n)
      setActive('idle')
      state.yaw = 0
    },
    [ids.length, state],
  )

  // a sideways drag turns the character; a tap says hello; let go and they turn back to the front
  const drag = useRef<{ id: number; x: number; moved: boolean } | null>(null)
  const home = useRef(0)
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (mode === 'flat' || (e.target as HTMLElement).closest('button')) return
    drag.current = { id: e.pointerId, x: e.clientX, moved: false }
  }
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId || mode !== 'live') return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true
      state.dragging = true
      window.clearTimeout(home.current)
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    if (d.moved) {
      state.yaw += dx * 0.012
      d.x = e.clientX
      wake()
    }
  }
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    state.dragging = false
    if (!d.moved && e.type === 'pointerup') act('wave')
    else if (d.moved) home.current = window.setTimeout(() => ((state.yaw = 0), wake()), 2600)
  }
  useEffect(() => () => window.clearTimeout(home.current), [])

  // arrow keys move along a row of buttons (and follow the reading direction)
  const onRowKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return
    const buttons = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('button')]
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    if (at < 0) return
    const isRtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const step = (e.key === 'ArrowRight') !== isRtl ? 1 : -1
    const to = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : (at + step + buttons.length) % buttons.length
    buttons[to].focus()
    e.preventDefault()
  }

  // test hook
  const arrivedRef = useRef<FamilyId | null>(null)
  arrivedRef.current = arrived
  useEffect(() => {
    // __TEST_HOOKS__ is off in a launch build, so the hook's code is left out of it (launch check 12 Dec).
    if (!__TEST_HOOKS__ || !debug || mode === null || mode === 'flat') return
    const frame = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))
    window.__family = {
      ready: () => arrivedRef.current !== null,
      ids,
      acts: ['idle', ...FAMILY_ACTS],
      seconds: ACT_SECONDS,
      apex: ACT_APEX,
      show: async (id, a, t, yawDeg = 0) => {
        const i = ids.indexOf(id)
        if (i < 0) throw new Error(`no character ${id}`)
        Object.assign(state, { who: id, act: a, time: t ?? ACT_APEX[a], yaw: (yawDeg * Math.PI) / 180 })
        setIndex(i)
        for (let n = 0; n < 600 && arrivedRef.current !== id; n++) await new Promise((r) => setTimeout(r, 50))
        wake()
        await frame()
        wake()
        await frame()
      },
      shot: (type = 'image/png') => stageRef.current?.querySelector('canvas')?.toDataURL(type, 0.9) ?? '',
    }
    return () => void delete window.__family
  }, [debug, mode, ids, state, wake])

  const onReady = useCallback((id: FamilyId) => setArrived(id), [])
  const onLost = useCallback(() => setMode('flat'), [])
  const gestureList = useMemo(() => FAMILY_ACTS, [])
  if (!who) return null
  const here = arrived === who
  // with the test hook the canvas draws every frame, so a moment asked for is on screen two frames later
  const running = debug ? mode !== 'flat' : mode === 'live' && visible

  return (
    <section className={`fam ${className ?? ''}`} aria-label={L.stage}>
      <div
        ref={stageRef}
        className="fam__stage"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        data-family-mode={mode ?? 'pending'}
        data-family-who={who}
        data-family-ready={mode === 'flat' || here ? 'yes' : 'no'}
      >
        <span className="fam__glow" aria-hidden="true" />
        {/* the picture: shown without WebGL, and under the canvas until the model has arrived */}
        {(mode === 'flat' || !here) && <img className="fam__still" src={stillUrl(who, mode === 'flat' ? active : 'idle')} alt={mode === 'flat' ? names[who] : ''} width={480} height={600} decoding="async" draggable={false} />}
        {mode && mode !== 'flat' && (
          <div className="fam__canvas" style={{ opacity: here ? 1 : 0 }}>
            <FamilyCanvas who={who} state={state} onReady={onReady} onLost={onLost} running={running} label={names[who]} side={rtl ? 1 : -1} keep={!!debug} />
          </div>
        )}
        {ids.length > 1 && (
          <>
            <button type="button" onClick={() => go(index - 1)} aria-label={L.previous} className="fam__step fam__step--prev">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <button type="button" onClick={() => go(index + 1)} aria-label={L.next} className="fam__step fam__step--next">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </>
        )}
      </div>

      <p className="fam__name" aria-live="polite"><bdi>{names[who]}</bdi></p>

      {ids.length > 1 && (
        <div role="group" aria-label={L.choose} className="fam__faces" onKeyDown={onRowKey}>
          {ids.map((id, i) => (
            <button key={id} type="button" onClick={() => go(i)} aria-label={names[id]} aria-pressed={i === index} data-family-face={id}>
              <img src={faces[id]} alt="" width={160} height={160} loading="lazy" decoding="async" draggable={false} />
            </button>
          ))}
        </div>
      )}

      <div role="group" aria-label={L.move} className="fam__acts" onKeyDown={onRowKey}>
        {gestureList.map((g) => (
          <button key={g} type="button" onClick={() => act(g)} aria-label={L.gestures[g]} aria-pressed={active === g} data-gesture={g}>
            <GestureIcon act={g} className="fam__icon" />
          </button>
        ))}
      </div>
    </section>
  )
}
