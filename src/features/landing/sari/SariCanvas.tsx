import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { Acting } from './Acting'
import { SariModel } from './SariModel'
import { REST_YAW, RUN_YAW, wrapAngle, type Runtime } from './runtime'

/**
 * Everything of the Sari stage that needs three.js, in its own file so the landing page loads it only when the
 * stage comes near the screen. The stage of the first build (src/features/sari/Scene.tsx on
 * origin/laptop/landing-v2) without its autumn leaves and orange sun: the light is the warm gold of the approved
 * look (docs/film/reference/approved-look-30nov/).
 */

/** Lens: a long-ish portrait lens keeps a child's proportions honest. */
const FOV = 24
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
/** His height with the curls (units). */
const TALL = 1.16
const damp = (rate: number, dt: number) => 1 - Math.exp(-rate * dt)
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

/** A warm-white key from the side of the words, a golden rim from behind, a cool fill so the jeans stay teal. */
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

/** White disc that falls off smoothly to nothing: tinted by the material (pool of light, soft shadow). */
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

/** What he stands on: a round pool of golden light and a soft shadow that tightens while he runs. */
function Floor({ rt }: { rt: Runtime }) {
  const tex = useMemo(() => ({ pool: softDisc([[0, 0.95], [0.18, 0.62], [0.45, 0.24], [0.75, 0.06], [1, 0]]), shade: softDisc([[0, 0.92], [0.35, 0.6], [0.7, 0.16], [1, 0]]) }), [])
  useEffect(() => () => Object.values(tex).forEach((t) => t.dispose()), [tex])
  const body = useRef<THREE.Mesh>(null)
  useFrame(() => body.current?.scale.setScalar(1 - rt.run * 0.12))
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} renderOrder={1}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={tex.pool} color="#f5b63f" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh ref={body} rotation-x={-Math.PI / 2} position={[0, 0.003, -0.02]} renderOrder={2}>
        <planeGeometry args={[1.05, 0.8]} />
        <meshBasicMaterial map={tex.shade} color="#04181b" transparent opacity={0.66} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

/** The one clock of the stage: settles the turn (throw, easing home, entrance, run) and frames him for the stage's shape. */
function Director({ rt, turntable }: { rt: Runtime; turntable: React.RefObject<THREE.Group | null> }) {
  const s = useRef({ run: 0, px: 0, py: 0 })
  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 20)
    const now = performance.now()
    const v = s.current
    const calm = rt.reduced
    if (!rt.dragging) {
      if (rt.vel) {
        rt.yaw += rt.vel * dt
        rt.vel *= Math.exp(-3.2 * dt)
        if (Math.abs(rt.vel) < 0.02 || calm) rt.vel = 0
      }
      if (now - rt.lastInput > 2600) {
        rt.yaw = wrapAngle(rt.yaw)
        rt.yaw += (0 - rt.yaw) * (calm ? 1 : damp(2.3, dt))
        if (Math.abs(rt.yaw) < 0.0005) rt.yaw = 0
      }
    }
    rt.run += ((rt.action === 'run' ? 1 : 0) - rt.run) * (calm ? 1 : damp(4.5, dt))
    if (rt.run < 0.001 && rt.action !== 'run') rt.run = 0
    v.run += ((rt.action === 'run' ? RUN_YAW * rt.side : 0) - v.run) * (calm ? 1 : damp(5, dt))
    v.px += ((calm ? 0 : rt.px) - v.px) * damp(6, dt)
    v.py += ((calm ? 0 : rt.py) - v.py) * damp(6, dt)
    const intro = calm || !rt.introAt ? 1 : easeOutExpo(Math.min(1, (now - rt.introAt) / 1700))
    const g = turntable.current
    if (g) {
      rt.shown = REST_YAW * rt.side + rt.yaw + v.run + (1 - intro) * -1.25 * rt.side
      g.rotation.y = rt.shown
      g.scale.setScalar(0.93 + 0.07 * intro)
      g.rotation.x = rt.run * 0.05
    }
    const { camera, size } = state
    const aspect = size.width / Math.max(1, size.height)
    const dist = Math.max(TALL / 0.8 / (2 * TAN), 1.0 / (2 * TAN * aspect))
    const viewH = 2 * dist * TAN
    const cy = viewH * (0.5 - 0.13)
    camera.position.set(v.px * 0.16, cy + 0.42 - v.py * 0.06, dist)
    camera.lookAt(v.px * 0.02, cy, 0)
  })
  return null
}

function Ready({ rt, onReady }: { rt: Runtime; onReady: () => void }) {
  useEffect(() => {
    rt.introAt = performance.now()
    onReady()
  }, [rt, onReady])
  return null
}

const GL = { antialias: true, powerPreference: 'high-performance' as const, alpha: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 0.99 }

export default function SariCanvas({ rt, onReady, onLost, running, label }: { rt: Runtime; onReady: () => void; onLost: () => void; running: boolean; label: string }) {
  const turntable = useRef<THREE.Group>(null)
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ fov: FOV, near: 0.1, far: 40, position: [0, 0.95, 5] }}
      gl={GL}
      dpr={[1, 2]}
      frameloop={running ? 'always' : 'never'}
      onCreated={(state) => {
        const el = state.gl.domElement
        // the label goes on the canvas itself: on the wrapper <div> it would name nothing
        el.setAttribute('role', 'img')
        el.setAttribute('aria-label', label)
        el.addEventListener('webglcontextlost', (e) => (e.preventDefault(), onLost()))
      }}
    >
      <Lights side={rt.side} />
      <Director rt={rt} turntable={turntable} />
      <Floor rt={rt} />
      <group ref={turntable} rotation-y={REST_YAW * rt.side}>
        <Suspense fallback={null}>
          {/* SariModel draws him and breathes; what he does on this stage is acted on top (see Acting.tsx) */}
          <SariModel />
          <Acting rt={rt} turntable={turntable} />
          <Ready rt={rt} onReady={onReady} />
        </Suspense>
      </group>
    </Canvas>
  )
}
