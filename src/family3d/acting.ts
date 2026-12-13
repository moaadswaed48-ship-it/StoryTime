import * as THREE from 'three'

/**
 * Gestures for the 3D family (scripts/3d-pilot): written once, by bone name, as turns in the figure's own frame
 * (x toward their left, y up, z forward), so the same code plays on every character rigged by the same script.
 * Every pose is built from the bind pose each frame: nothing accumulates and any moment can be shown.
 * No running: the owner's wish.
 */
export type FamilyAct = 'idle' | 'wave' | 'dance' | 'bow' | 'cheer' | 'clap' | 'hug' | 'jump' | 'peek' | 'spin' | 'think'
/** The gestures a visitor can ask for, in button order (idle is the rest between them). */
export const FAMILY_ACTS: Exclude<FamilyAct, 'idle'>[] = ['wave', 'dance', 'jump', 'clap', 'spin', 'bow', 'cheer', 'think', 'peek', 'hug']
export const ACT_SECONDS: Record<FamilyAct, number> = { idle: 4, wave: 2.8, dance: 3.7, bow: 3.0, cheer: 2.7, clap: 2.9, hug: 3.1, jump: 2.3, peek: 3.1, spin: 2.5, think: 3.5 }
/** The moment that shows each gesture best (still pictures, reduced motion). */
export const ACT_APEX: Record<FamilyAct, number> = { idle: 0, wave: 1.25, dance: 1.55, bow: 1.4, cheer: 1.0, clap: 1.2, hug: 1.6, jump: 0.98, peek: 0.95, spin: 1.05, think: 1.35 }

/** Gestures during which a prop in the left hand is put away. */
const PROP_AWAY: ReadonlySet<FamilyAct> = new Set(['clap', 'hug', 'peek', 'think'])

type Turn = [x: number, y: number, z: number]
export type PoseOut = { turns: Record<string, Turn>; hips: Turn; /** Height of a hop (model units). */ lift: number; /** Size of a prop held in the hand (Jiddo's walking stick): 1 shown, 0 tucked away. */ prop: number }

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
  for (const s of ['Left', 'Right']) for (const b of ['Arm', 'ForeArm', 'Hand', 'UpLeg', 'Leg', 'Foot']) if (!bones[s + b]) throw new Error(`rig has no ${s + b}`)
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

/** Both arms at once: `fn(side, sg)` with sg = +1 for the left arm, -1 for the right. Turns are mirrored by the caller. */
const SIDES: [string, number][] = [['Left', 1], ['Right', -1]]
/** A thrown arc (a jump): 0 at a and b, 1 half-way. */
const arc = (t: number, a: number, b: number) => {
  const u = (t - a) / (b - a)
  return u <= 0 || u >= 1 ? 0 : 4 * u * (1 - u)
}
const mix = (a: number, b: number, t: number) => a + (b - a) * t

/**
 * An arm, from hanging by the side: `fwd` swings it forward, `out` lifts it sideways, `in_` turns the elbow's hinge
 * toward the middle, `bend` folds the elbow, all in radians. One description serves both arms.
 */
function arm(T: PoseOut['turns'], side: string, sg: number, w: number, fwd: number, out: number, in_: number, bend: number, bendOut = 0) {
  const a = T[side + 'Arm'] ?? [0, 0, 0]
  const f = T[side + 'ForeArm'] ?? [0, 0, 0]
  T[side + 'Arm'] = [mix(a[0], -fwd, w), mix(a[1], -sg * in_, w), mix(a[2], sg * out, w)]
  T[side + 'ForeArm'] = [mix(f[0], -bend, w), f[1], mix(f[2], sg * bendOut, w)]
}

export function poseAt(rig: Rig, act: FamilyAct, t: number): PoseOut {
  const out: PoseOut = { turns: {}, hips: [0, 0, 0], lift: 0, prop: 1 }
  const T = out.turns
  // always: they breathe and their weight drifts a little
  const breath = Math.sin(t * TAU / 4)
  T.Spine01 = [0.018 * breath, 0, 0]
  T.Head = [-0.012 * breath, 0.04 * Math.sin(t * TAU / 8), 0]
  T.LeftArm = [0, 0, 0.02 + 0.015 * breath]
  T.RightArm = [0, 0, -0.02 - 0.015 * breath]
  T.Ponytail = [0.03 * Math.sin(t * TAU / 4 - 0.8), 0, 0.02 * Math.sin(t * TAU / 8)]
  let drop = 0.002 * (1 - breath)
  let shift = 0.006 * Math.sin(t * TAU / 8)
  /** Height of a hop (model units): the whole figure leaves the floor. */
  let lift = 0

  if (act === 'wave') {
    const up = win(t, 0.15, 2.5, 0.5, 0.45)
    const swing = win(t, 0.7, 2.1, 0.2, 0.25) * Math.sin((t - 0.7) * TAU * 2.25)
    // the right arm lifts out to the side, the forearm stands up and swings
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
    T.Hips = [0, 0.14 * sx * g, -0.07 * sx * g]
    T.Spine = [0, -0.12 * sx * g, 0.1 * sx * g]
    T.Spine01 = [0.03 * bob * g, -0.2 * sx * g, 0.05 * sx * g]
    T.Head = [0.06 * bob * g, 0.14 * sx * g, -0.1 * sx * g]
    // the arms pump in turn: elbows out to the sides, hands up by the head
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

  if (act === 'bow') {
    // a stage bow: one arm folds across the waist, the other sweeps out, the back bends, and up again
    const g = win(t, 0.2, 2.7, 0.75, 0.7)
    const dip = win(t, 0.55, 2.35, 0.6, 0.6)
    T.Spine = [0.34 * dip, 0, 0]
    T.Spine01 = [0.3 * dip + 0.018 * breath, 0, 0]
    T.Neck = [0.12 * dip, 0, 0]
    T.Head = [0.16 * dip, 0, 0]
    arm(T, 'Right', -1, g, 0.45, 0.05, 1.15, 1.5)
    arm(T, 'Left', 1, g, -0.35, 0.75, 0, 0.15)
    T.Ponytail = [-0.5 * dip, 0, 0]
    T.Ponytail01 = [-0.4 * dip, 0, 0]
    out.hips[2] = -0.03 * dip
    drop += 0.02 * dip
  }

  if (act === 'cheer') {
    // a burst of joy: a little crouch, then both arms flung high with two hops
    const c = win(t, 0.05, 0.6, 0.25, 0.2)
    const up = win(t, 0.4, 2.35, 0.3, 0.4)
    const hop = arc(t, 0.55, 1.1) + 0.7 * arc(t, 1.25, 1.75)
    const shake = Math.sin((t - 0.6) * TAU * 2.6) * win(t, 0.7, 2.1, 0.2, 0.3)
    for (const [s, sg] of SIDES) {
      arm(T, s, sg, up, 0.25, 2.45 + 0.1 * shake * sg, 0, 0, 0.3 + 0.18 * shake)
      T[s + 'Hand'] = [0, 0, sg * 0.25 * shake * up]
    }
    T.Spine01 = [-0.1 * up + 0.14 * c, 0, 0.04 * shake * up]
    T.Head = [-0.2 * up + 0.12 * c, 0, 0.05 * shake * up]
    T.Ponytail = [0.25 * hop, 0, 0.12 * shake]
    T.Ponytail01 = [0.3 * hop, 0, 0.16 * shake]
    drop += 0.05 * c
    lift = 0.085 * hop
  }

  if (act === 'clap') {
    // arms open, then the hands meet in front of the chest again and again while the body bounces
    const g = win(t, 0.1, 2.6, 0.4, 0.4)
    const live = win(t, 0.56, 2.2, 0.05, 0.15)
    const gap = Math.pow(Math.abs(Math.sin((Math.PI * (t - 0.56)) / 0.32)), 0.75)
    const open = (1 - live) * 0.45 + live * 0.34 * gap
    const hit = (1 - gap) * live
    for (const [s, sg] of SIDES) arm(T, s, sg, g, 0.7, 0.04 + 0.1 * open, 1.2 - 1.3 * open, 1.4)
    T.Spine01 = [0.05 * g + 0.03 * hit, 0, 0]
    T.Head = [-0.04 * g + 0.05 * hit, 0, 0.08 * Math.sin((Math.PI * (t - 0.56)) / 0.64) * live]
    T.Ponytail = [0.08 * hit, 0, 0]
    drop += 0.012 * g + 0.014 * hit
  }

  if (act === 'hug') {
    // arms thrown wide, then a big squeeze with a happy rock from side to side
    const wide = win(t, 0.1, 1.15, 0.4, 0.4)
    const hold = win(t, 0.85, 2.8, 0.45, 0.45)
    const rock = Math.sin((t - 1.1) * TAU * 0.9) * win(t, 1.2, 2.7, 0.3, 0.3)
    for (const [s, sg] of SIDES) {
      arm(T, s, sg, wide, 0.3, 1.35, 0, 0.1)
      arm(T, s, sg, hold, 1.0, 0.08, 1.35, 1.3)
    }
    T.Spine = [0, 0, 0.07 * rock]
    T.Spine01 = [-0.1 * wide * (1 - hold) + 0.1 * hold, 0, 0.06 * rock]
    T.Head = [-0.1 * wide * (1 - hold) + 0.06 * hold, 0, 0.16 * hold + 0.08 * rock]
    T.Ponytail = [0, 0, -0.2 * rock]
    T.Ponytail01 = [0, 0, -0.25 * rock]
    shift += 0.02 * rock
    drop += 0.012 * hold
  }

  if (act === 'jump') {
    // crouch, spring up with the arms high, land soft and settle
    const c = win(t, 0.05, 0.68, 0.35, 0.14)
    const air = arc(t, 0.58, 1.38)
    const up = win(t, 0.44, 1.5, 0.3, 0.4)
    const land = win(t, 1.36, 2.2, 0.14, 0.5)
    for (const [s, sg] of SIDES) {
      arm(T, s, sg, c, -0.5, 0.2, 0, 0.3)
      arm(T, s, sg, up, 0.35, 2.3, 0, 0, 0.25)
      arm(T, s, sg, land * (1 - up), 0.3, 0.7, 0, 0.5)
    }
    T.Spine = [0.16 * c + 0.1 * land, 0, 0]
    T.Spine01 = [0.14 * c - 0.1 * up + 0.08 * land, 0, 0]
    T.Head = [-0.1 * c - 0.16 * up + 0.08 * land, 0, 0]
    T.Ponytail = [0.5 * air - 0.3 * land, 0, 0]
    T.Ponytail01 = [0.6 * air - 0.4 * land, 0, 0]
    drop += 0.075 * c + 0.06 * land
    lift = 0.14 * air
  }

  if (act === 'peek') {
    // peek-a-boo: hide behind both hands, steal one look, then "boo!"
    const hide = win(t, 0.1, 1.95, 0.4, 0.16)
    const look = win(t, 1.1, 1.6, 0.18, 0.18)
    const boo = win(t, 1.9, 2.85, 0.14, 0.45)
    for (const [s, sg] of SIDES) {
      arm(T, s, sg, hide, 1.25, 0.05 + 0.3 * look * (sg > 0 ? 1 : 0), 1.1 - 0.5 * look * (sg > 0 ? 1 : 0), 2.15)
      arm(T, s, sg, boo, 0.5, 1.15, 0, 0, 1.3)
    }
    T.Spine01 = [0.1 * hide - 0.08 * boo, 0, 0]
    T.Head = [0.14 * hide - 0.14 * boo, 0, -0.14 * look]
    T.Ponytail = [-0.15 * hide + 0.2 * boo, 0, 0]
    drop += 0.03 * hide
    lift = 0.03 * arc(t, 1.92, 2.3)
  }

  if (act === 'spin') {
    // wind up, hop and twirl all the way round, land with the arms out
    const wind = win(t, 0.05, 0.6, 0.35, 0.12)
    const u = clamp01((t - 0.5) / 1.15)
    const turn = u * u * (3 - 2 * u)
    const air = arc(t, 0.52, 1.45)
    const settle = win(t, 1.5, 2.3, 0.15, 0.5)
    T.Hips = [0, -0.5 * wind + TAU * turn + 0.12 * settle * Math.sin((t - 1.5) * 9), 0]
    for (const [s, sg] of SIDES) {
      arm(T, s, sg, wind, 0.2 * sg, 0.3, 0, 0.5)
      arm(T, s, sg, Math.max(air, 0.8 * settle), 0.1, 1.15, 0, 0.15)
    }
    T.Spine01 = [0.05 * wind, 0.2 * wind, 0]
    T.Head = [0, 0.25 * wind, 0.06 * settle]
    T.Ponytail = [0.1, 0, -0.5 * air]
    T.Ponytail01 = [0.1, 0, -0.5 * air]
    drop += 0.04 * wind + 0.03 * settle
    lift = 0.06 * air
  }

  if (act === 'think') {
    // hand to the chin, eyes up … then a bright idea
    const g = win(t, 0.15, 2.5, 0.5, 0.3)
    const idea = win(t, 2.3, 3.25, 0.16, 0.4)
    const hum = Math.sin(t * TAU * 0.7) * g
    arm(T, 'Right', -1, g, 1.0, 0.02, 1.05, 2.35)
    arm(T, 'Left', 1, g, 0.3, 0.02, 1.05, 1.45)
    arm(T, 'Right', -1, idea, 0.45, 1.5, 0, 0, 1.45)
    arm(T, 'Left', 1, idea * (1 - g), 0, 0.3, 0, 0.2)
    T.Spine = [0, 0, -0.05 * g]
    T.Spine01 = [0.02 * g - 0.06 * idea, 0.08 * g, -0.03 * g]
    T.Head = [-0.12 * g - 0.1 * idea, 0.16 * g - 0.1 * idea, -0.16 * g + 0.03 * hum]
    T.Ponytail = [0, 0, 0.12 * g]
    shift += -0.012 * g
    lift = 0.03 * arc(t, 2.3, 2.7)
  }

  // A walking stick stays in the hand while that arm hangs or swings wide; in gestures that bring the hand to the body
  // or the face (it would cross them) it is put away for the length of the gesture.
  if (PROP_AWAY.has(act)) out.prop = 1 - win(t, 0.02, ACT_SECONDS[act] - 0.12, 0.22, 0.28)

  // the turns above are written from arms hanging by the sides; the bind pose holds them out
  T.LeftArm[2] -= rig.hang
  T.RightArm[2] += rig.hang
  plantLegs(rig, out, drop, shift)
  out.hips[1] += lift
  out.lift = lift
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
  rig.bones.Stick?.scale.setScalar(Math.max(0.0001, pose.prop))
  // the rig object carries no turn of its own, so the hips bone moves in the model's axes
  rig.bones.Hips.position.set(rig.hipsP.x + pose.hips[0], rig.hipsP.y + pose.hips[1], rig.hipsP.z + pose.hips[2])
}
