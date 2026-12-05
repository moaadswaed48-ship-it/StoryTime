import { useEffect, useRef, useState, type ComponentType, type PointerEvent as ReactPointerEvent } from 'react'
import { useSearchParams } from 'react-router'
import { LabButton } from './Button'
import type { PilotAct } from './pilot3d/acting'
import type { PilotState } from './pilot3d/PilotCanvas'

type CanvasProps = { state: PilotState; onReady: () => void }
const ACTS: PilotAct[] = ['idle', 'wave', 'dance']

/**
 * 3D pilot (5 Dec 2026): Maya made free of charge from her approved sheet (scripts/3d-pilot), shown on the same
 * stage as Sari on the landing page. Drag to turn her; the buttons play a gesture.
 * For screenshots: ?qa=1 shows only the stage, ?act=wave&t=1.2 freezes a moment, ?yaw=35 turns her (degrees);
 * window.__pilot.set({ act, time, yaw }) changes them without a reload.
 */
export default function Pilot3dLab() {
  const [params] = useSearchParams()
  const qa = params.get('qa') === '1'
  const first = (ACTS as string[]).includes(params.get('act') ?? '') ? (params.get('act') as PilotAct) : 'idle'
  const state = useRef<PilotState>({ act: first, time: params.has('t') ? Number(params.get('t')) : null, yaw: THREE_DEG * Number(params.get('yaw') ?? 0), dragging: false }).current
  const [act, setAct] = useState<PilotAct>(first)
  const [ready, setReady] = useState(false)
  const [Canvas3D, setCanvas3D] = useState<ComponentType<CanvasProps> | null>(null)
  useEffect(() => {
    import('./pilot3d/PilotCanvas').then((m) => setCanvas3D(() => m.default))
    const w = window as unknown as { __pilot?: unknown }
    w.__pilot = { set: (next: Partial<PilotState> & { yawDeg?: number }) => (Object.assign(state, next), next.yawDeg !== undefined && (state.yaw = THREE_DEG * next.yawDeg), next.act && setAct(next.act)) }
    return () => void delete w.__pilot
  }, [state])
  const drag = useRef({ id: -1, x: 0 })
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = { id: e.pointerId, x: e.clientX }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current.id !== e.pointerId) return
    state.yaw += (e.clientX - drag.current.x) * 0.012
    drag.current.x = e.clientX
  }
  const stage = (
    <div
      data-pilot={ready ? 'ready' : 'pending'}
      className="relative mx-auto aspect-[3/4] w-full max-w-[26rem] touch-pan-y overflow-hidden rounded-[2rem]"
      style={{ background: 'radial-gradient(120% 90% at 50% 30%, #23464a 0%, #12292c 60%, #0c1d20 100%)' }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={() => (drag.current.id = -1)}
      onPointerCancel={() => (drag.current.id = -1)}
    >
      {Canvas3D && <Canvas3D state={state} onReady={() => setReady(true)} />}
    </div>
  )
  if (qa) return <main className="p-0">{stage}</main>
  return (
    <main className="flex flex-col items-center gap-4 p-3 pb-10">
      {stage}
      <div className="flex flex-wrap justify-center gap-2">
        {ACTS.map((a) => (
          <LabButton key={a} aria-pressed={act === a} onClick={() => ((state.act = a), (state.time = null), setAct(a))}>{a}</LabButton>
        ))}
      </div>
      <p className="max-w-prose text-center text-sm text-ink-muted">Maya, made free of charge from her approved sheet (pilot, 5 Dec 2026). Drag to turn her.</p>
    </main>
  )
}

const THREE_DEG = Math.PI / 180
