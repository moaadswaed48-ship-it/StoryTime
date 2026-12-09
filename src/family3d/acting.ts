import * as THREE from 'three'

/**
 * Gestures for the 3D pilot character (scripts/3d-pilot): written once, by bone name, as turns in the figure's own
 * frame (x toward her left, y up, z forward), so the same code would play on any character rigged by the same
 * script. Every pose is built from the bind pose each frame: nothing accumulates and any moment can be shown.
 */
export type PilotAct = 'idle' | 'wave' | 'dance'
export const ACT_SECONDS: Record<PilotAct, number> = { idle: 4, wave: 2.8, dance: 3.7 }

type Turn = [x: number, y: number, z: number]
type PoseOut = { turns: Record<string, Turn>; hips: Turn }

const TAU = Math.PI * 2
const io = (t: number) => t * t * (3 - 2 * t)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
/** 0 -> 1 -> 0: rises from a over `rise`, falls to b over `fall`. */
const win = (t: number, a: number, b: number, rise = 0.25, fall = rise) => io(clamp01((t - a) / rise)) * io(clamp01((b - t) / fall))

export type Rig = {
  bones: Record<string, THREE.Bone>
  restQ: Record<string, THREE.Quaternion>
  /** Bind orientation of each bone in the model's frame. */
  worldQ: Record<string, THREE.Quaternion>
  hipsP: THREE.Vector3
  thigh: number
  shin: number
  /** How far the arms must come down from the bind pose (arms held out) to hang by her sides (rad). */
  hang: number
  order: string[]
}

export function readRig(root: THREE.Object3D): Rig {
  const bones: Rig['bones'] = {}
  const restQ: Rig['restQ'] = {}
  const worldQ: Rig['worldQ'] = {}
  const order: string[] = []
  root.updateWorldMatrix(true, true)
  const inv = new THREE.Quaternion()
  root.getWorldQuaternion(inv).invert()
  root.traverse((o) => {
    if (!(o as THREE.Bone).isBone) return
    bones[o.name] = o as THREE.Bone
    restQ[o.name] = o.quaternion.clone()
    worldQ[o.name] = o.getWorldQuaternion(new THREE.Quaternion()).premultiply(inv)
    order.push(o.name)
  })
  const at = (n: string) => bones[n].getWorldPosition(new THREE.Vector3())
  const arm = at('LeftHand').sub(at('LeftArm'))
  const hang = Math.max(0, Math.atan2(Math.abs(arm.x), -arm.y) - 0.3)
  return { bones, restQ, worldQ, order, hang, hipsP: bones.Hips.position.clone(), thigh: at('LeftUpLeg').distanceTo(at('LeftLeg')), shin: at('LeftLeg').distanceTo(at('LeftFoot')) }
}

/** Keeps both feet where they stand while the hips drop by `drop` and shift sideways by `shift` (model units). */
function plantLegs(rig: Rig, out: PoseOut, drop: number, shift: number) {
  const len = rig.thigh + rig.shin
  const reach = Math.max(len * 0.6, len - drop)
  const bend = Math.acos(Math.min(1, reach / len))
  const lean = -Math.asin(Math.max(-0.5, Math.min(0.5, shift / len)))
  for (const s of ['Left', 'Right']) {
    out.turns[s + 'UpLeg'] = [-bend, 0, lean]
    out.turns[s + 'Leg'] = [2 * bend, 0, 0]
    out.turns[s + 'Foot'] = [-bend, 0, -lean]
  }
  out.hips[0] += shift
  out.hips[1] -= drop
}

export function poseAt(rig: Rig, act: PilotAct, t: number): PoseOut {
  const out: PoseOut = { turns: {}, hips: [0, 0, 0] }
  const T = out.turns
  // always: she breathes and her weight drifts a little
  const breath = Math.sin(t * TAU / 4)
  T.Spine01 = [0.018 * breath, 0, 0]
  T.Head = [-0.012 * breath, 0.04 * Math.sin(t * TAU / 8), 0]
  T.LeftArm = [0, 0, 0.02 + 0.015 * breath]
  T.RightArm = [0, 0, -0.02 - 0.015 * breath]
  T.Ponytail = [0.03 * Math.sin(t * TAU / 4 - 0.8), 0, 0.02 * Math.sin(t * TAU / 8)]
  let drop = 0.002 * (1 - breath)
  let shift = 0.006 * Math.sin(t * TAU / 8)

  if (act === 'wave') {
    const up = win(t, 0.15, 2.5, 0.5, 0.45)
    const swing = win(t, 0.7, 2.1, 0.2, 0.25) * Math.sin((t - 0.7) * TAU * 2.25)
    // her right arm lifts out to the side, the forearm stands up and swings
    T.RightArm = [-0.25 * up, 0, -1.25 * up]
    T.RightForeArm = [0, 0, -1.35 * up - 0.38 * swing]
    T.RightHand = [0, 0, -0.25 * swing]
    T.LeftArm = [0, 0, 0.02 + 0.1 * up]
    T.Spine = [0, 0, 0.05 * up]
    T.Spine01 = [0.018 * breath, 0.06 * up, 0.04 * up]
    T.Head = [0, 0.1 * up, -0.12 * up - 0.03 * swing]
    T.Ponytail = [0, 0, 0.1 * up + 0.12 * Math.sin((t - 0.85) * TAU * 2.25) * win(t, 0.7, 2.3)]
    T.Ponytail01 = [0, 0, 0.15 * Math.sin((t - 0.98) * TAU * 2.25) * win(t, 0.7, 2.4)]
    shift += -0.012 * up
    drop += 0.012 * win(t, 0, 0.5, 0.2, 0.3)
  }

  if (act === 'dance') {
    const g = win(t, 0.1, 3.4, 0.4, 0.4)
    const beat = (t - 0.3) / 0.5
    const sx = Math.sin(Math.PI * beat)
    const bob = 0.5 - 0.5 * Math.cos(TAU * beat)
    const r = 0.5 + 0.5 * sx
    shift += 0.045 * sx * g
    drop += (0.012 + 0.03 * bob) * g
    out.hips[2] = 0
    T.Hips = [0, 0.14 * sx * g, -0.07 * sx * g]
    T.Spine = [0, -0.12 * sx * g, 0.1 * sx * g]
    T.Spine01 = [0.03 * bob * g, -0.2 * sx * g, 0.05 * sx * g]
    T.Head = [0.06 * bob * g, 0.14 * sx * g, -0.1 * sx * g]
    // the arms pump in turn: elbows out to the sides, hands up by her head
    const l = 1 - r
    T.RightArm = [-0.3 * g, 0, (-0.85 - 0.4 * r) * g]
    T.RightForeArm = [-0.25 * g, 0, (-1.25 - 0.25 * r) * g]
    T.RightHand = [0, 0, -0.2 * sx * g]
    T.LeftArm = [-0.3 * g, 0, (0.85 + 0.4 * l) * g]
    T.LeftForeArm = [-0.25 * g, 0, (1.25 + 0.25 * l) * g]
    T.LeftHand = [0, 0, -0.2 * sx * g]
    const lag = Math.sin(Math.PI * (beat - 0.35))
    T.Ponytail = [0.1 * bob * g, 0, -0.3 * lag * g]
    T.Ponytail01 = [0.08 * bob * g, 0, -0.3 * Math.sin(Math.PI * (beat - 0.6)) * g]
  }

  // the turns above are written from arms hanging by her sides; the bind pose holds them out
  T.LeftArm[2] -= rig.hang
  T.RightArm[2] += rig.hang
  plantLegs(rig, out, drop, shift)
  return out
}

const _e = new THREE.Euler()
const _d = new THREE.Quaternion()
const _w = new THREE.Quaternion()

/** Writes a pose onto the bones: bind pose first, then each turn, given in the model's frame, in the bone's own. */
export function applyPose(rig: Rig, pose: PoseOut) {
  for (const name of rig.order) {
    const bone = rig.bones[name]
    bone.quaternion.copy(rig.restQ[name])
    const turn = pose.turns[name]
    if (!turn) continue
    _d.setFromEuler(_e.set(turn[0], turn[1], turn[2], 'ZXY'))
    _w.copy(rig.worldQ[name])
    // local = rest · (W⁻¹ · D · W)
    bone.quaternion.multiply(_w.clone().invert().multiply(_d).multiply(_w))
  }
  // the rig object carries no turn of its own, so the hips bone moves in the model's axes
  rig.bones.Hips.position.set(rig.hipsP.x + pose.hips[0], rig.hipsP.y + pose.hips[1], rig.hipsP.z + pose.hips[2])
}
