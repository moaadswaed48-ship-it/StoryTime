/**
 * Shared state of the Sari stage (carried from the first build, src/features/sari/runtime.ts on
 * origin/laptop/landing-v2). Fast values live here, not in React state: the pointer handlers write them and the
 * render loop reads them.
 */
export type SariAction = 'idle' | 'run' | 'wave'

export interface Runtime {
  /** Which side the words are on, as a screen direction: +1 right (Arabic, Hebrew), -1 left. He turns toward them. */
  side: 1 | -1
  action: SariAction
  /** The visitor's own turn (rad), on top of the resting turn. */
  yaw: number
  /** Turn speed (rad/s) kept after a throw. */
  vel: number
  dragging: boolean
  /** Time of the last touch (ms): he eases back to the front a few seconds after it. */
  lastInput: number
  /** The turn actually shown this frame (rad). */
  shown: number
  /** 0..1: how much of the run is blended in. */
  run: number
  /** Pointer place over the stage, -1..1. */
  px: number
  py: number
  /** Reduced motion: no easing, no looking around; one still stand. */
  reduced: boolean
  /** Set when he appears, for the entrance turn (ms). */
  introAt: number
}

export const newRuntime = (side: 1 | -1): Runtime => ({ side, action: 'idle', yaw: 0, vel: 0, dragging: false, lastInput: 0, shown: 0, run: 0, px: 0, py: 0, reduced: false, introAt: 0 })

/** Resting turn (rad): a three-quarter stand toward the words; his head turns back to the visitor. */
export const REST_YAW = 0.38
/** While running he turns further toward the words, so the stride reads. */
export const RUN_YAW = 0.62
/** Drag sensitivity (rad per px). */
export const DRAG = 0.0085
/** A one-off wave lasts this long (ms). */
export const WAVE_MS = 2600

export const wrapAngle = (a: number) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI
