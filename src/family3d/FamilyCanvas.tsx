import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, useGLTF } from '@react-three/drei'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { ACT_SECONDS, applyPose, poseAt, readRig, type FamilyAct } from './acting'
import { FAMILY_SCALE, modelUrl, type FamilyId } from './cast'

/**
 * Everything of the family stage that needs three.js: one character at a time on the same golden stage as Sari
 * (lens, lights, tone mapping, pool of light and soft shadow follow src/features/landing/sari/SariCanvas.tsx).
 * The page keeps a plain object (`FamilyState`) and this canvas reads it every frame.
 */
export type FamilyState = {
  who: FamilyId
  act: FamilyAct
  /** Seconds into the gesture; null = run on the clock from the moment `act` changed. */
  time: number | null
  /** The visitor's turn of the figure (radians). */
  yaw: number
  dragging: boolean
  /** Bumped by the page whenever something changed, so a paused canvas draws one more frame. */
  stamp: number
}

const FOV = 24
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
/** Height of the slice of world the camera shows: room for raised arms above the tallest of them. */
const VIEW = 1.4
const FLOOR = 0.09

function Lights({ side }: { side: number }) {
  return (
    <>
      <hemisphereLight args={['#fff6e4', '#7d8a72', 1.0]} />
      <directionalLight position={[side * 2.6, 3.4, 3.2]} intensity={2.2} color="#fff3df" />
      <directionalLight position={[-side * 2.6, 2.3, -3.1]} intensity={4.2} color="#ffc35a" />
      <directionalLight position={[side * 3.2, 1.6, -2.4]} intensity={1.2} color="#ffe2a6" />
      <Environment resolution={128} frames={1}>
        <color attach="background" args={['#1b2a2c']} />
        <Lightformer form="rect" intensity={2.6} color="#fff4e0" position={[side * 4, 4.5, 4]} scale={[7, 6, 1]} target={[0, 0.6, 0]} />
        <Lightformer form="rect" intensity={1.15} color="#e4f1ff" position={[-side * 5, 1.5, 3]} scale={[5, 5, 1]} target={[0, 0.6, 0]} />
        <Lightformer form="rect" intensity={4.2} color="#ffc65e" position={[-side * 3.5, 3, -5]} scale={[4, 7, 1]} target={[0, 0.6, 0]} />
        <Lightformer form="circle" intensity={1.0} color="#d9b877" position={[0, -3, 0]} scale={[12, 12, 1]} target={[0, 0.6, 0]} />
      </Environment>
    </>
  )
}

function softDisc(falloff: Array<[number, number]>): THREE.CanvasTexture {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d')!
  const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
  for (const [stop, alpha] of falloff) g.addColorStop(stop, `rgba(255,255,255,${alpha})`)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/** The pool of golden light and the soft shadow, which shrinks while the figure is in the air. */
function Floor({ air }: { air: { lift: number } }) {
  const tex = useMemo(() => ({ pool: softDisc([[0, 0.95], [0.18, 0.62], [0.45, 0.24], [0.75, 0.06], [1, 0]]), shade: softDisc([[0, 0.92], [0.35, 0.6], [0.7, 0.16], [1, 0]]) }), [])
  useEffect(() => () => Object.values(tex).forEach((t) => t.dispose()), [tex])
  const shade = useRef<THREE.Mesh>(null)
  useFrame(() => shade.current?.scale.setScalar(1 - Math.min(0.35, air.lift * 1.6)))
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} renderOrder={1}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={tex.pool} color="#f5b63f" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={shade} rotation-x={-Math.PI / 2} position={[0, 0.003, -0.02]} renderOrder={2}>
        <planeGeometry args={[1.05, 0.8]} />
        <meshBasicMaterial map={tex.shade} color="#04181b" transparent opacity={0.66} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Figure({ who, state, air, onReady }: { who: FamilyId; state: FamilyState; air: { lift: number }; onReady: (who: FamilyId) => void }) {
  const gltf = useGLTF(modelUrl(who), false, true, (loader) => loader.setMeshoptDecoder(MeshoptDecoder))
  const scene = useMemo(() => {
    const s = cloneSkinned(gltf.scene)
    s.traverse((o) => {
      const m = o as THREE.SkinnedMesh
      if (!m.isMesh) return
      m.frustumCulled = false
      const mat = (m.material as THREE.MeshStandardMaterial).clone()
      m.material = mat
      if (mat.map) mat.map.anisotropy = 8
      // The colours come from the approved picture, which already holds its own soft light. So most of the picture
      // glows as painted, and the stage lights only add a little shape and the golden rim on top.
      mat.emissiveMap = mat.map
      mat.emissive.set('#ffffff')
      mat.emissiveIntensity = 0.62
      mat.color.setScalar(0.42)
      mat.roughness = 0.85
      mat.envMapIntensity = 0.5
    })
    return s
  }, [gltf.scene])
  const rig = useMemo(() => readRig(scene), [scene])
  const group = useRef<THREE.Group>(null)
  const clock = useRef({ now: 0, act: state.act as FamilyAct, from: 0, yaw: state.yaw })
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    onReady(who)
    invalidate()
  }, [who, onReady, invalidate])
  useFrame((three, delta) => {
    const c = clock.current
    c.now += Math.min(delta, 1 / 20)
    if (c.act !== state.act) {
      c.act = state.act
      c.from = c.now
    }
    const span = ACT_SECONDS[state.act]
    const run = c.now - c.from
    const t = state.time ?? (state.act === 'idle' ? run % span : Math.min(run, span))
    const pose = poseAt(rig, state.act, t)
    applyPose(rig, pose)
    const scale = FAMILY_SCALE[who]
    air.lift = Math.max(0, pose.lift) * scale
    c.yaw = state.time !== null || state.dragging ? state.yaw : c.yaw + (state.yaw - c.yaw) * (1 - Math.exp(-14 * Math.min(delta, 1 / 20)))
    if (group.current) {
      group.current.rotation.y = c.yaw
      group.current.scale.setScalar(scale)
    }
    const { camera, size } = three
    const aspect = size.width / Math.max(1, size.height)
    const dist = Math.max(VIEW / (2 * TAN), 1.05 / (2 * TAN * aspect))
    const cy = 2 * dist * TAN * (0.5 - FLOOR) + air.lift * 0.6
    camera.position.set(0, cy + 0.42, dist)
    camera.lookAt(0, cy, 0)
  })
  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  )
}

/** Draws one more frame whenever the page says something changed (the canvas rests when nothing moves). */
function Wake({ state }: { state: FamilyState }) {
  const invalidate = useThree((s) => s.invalidate)
  const seen = useRef(-1)
  useFrame(() => {
    if (seen.current !== state.stamp) {
      seen.current = state.stamp
      invalidate()
    }
  })
  useEffect(() => {
    const id = window.setInterval(() => seen.current !== state.stamp && invalidate(), 120)
    return () => window.clearInterval(id)
  }, [state, invalidate])
  return null
}

export type FamilyCanvasProps = {
  who: FamilyId
  state: FamilyState
  onReady: (who: FamilyId) => void
  onLost: () => void
  /** true: draw every frame; false: draw only when the page asks (reduced motion, off screen). */
  running: boolean
  label: string
  /** Which side the key light comes from (-1 left, 1 right). */
  side?: number
  /** Keeps the drawing readable by scripts (screenshots, still pictures). */
  keep?: boolean
}

export default function FamilyCanvas({ who, state, onReady, onLost, running, label, side = -1, keep = false }: FamilyCanvasProps) {
  const air = useRef({ lift: 0 }).current
  const canvas = useRef<HTMLCanvasElement | null>(null)
  useEffect(() => {
    canvas.current?.setAttribute('aria-label', label)
  }, [label])
  const gl = useMemo(() => ({ antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 0.99, preserveDrawingBuffer: keep }), [keep])
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ fov: FOV, near: 0.1, far: 40, position: [0, 0.95, 5] }}
      gl={gl}
      dpr={[1, 2]}
      frameloop={running ? 'always' : 'demand'}
      onCreated={(three) => {
        const el = three.gl.domElement
        // the name goes on the canvas itself: on the wrapper <div> it would name nothing
        el.setAttribute('role', 'img')
        el.setAttribute('aria-label', label)
        canvas.current = el
        el.addEventListener('webglcontextlost', (e) => (e.preventDefault(), onLost()))
      }}
    >
      <Lights side={side} />
      <Floor air={air} />
      <Wake state={state} />
      <Suspense fallback={null}>
        <Figure key={who} who={who} state={state} air={air} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
