import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer, useGLTF } from '@react-three/drei'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { ACT_SECONDS, applyPose, poseAt, readRig, type PilotAct } from './acting'
import modelUrl from './maya-pilot.glb?url'

/**
 * The pilot character on the landing page's Sari stage: the same lens, lights, tone mapping, golden pool and
 * soft shadow as src/features/landing/sari/SariCanvas.tsx (copied, because the landing files are not to be
 * touched during the pilot). Lab only.
 */
export type PilotState = { act: PilotAct; /** seconds into the gesture; null = run on the clock */ time: number | null; yaw: number; dragging: boolean }

const FOV = 24
const TAN = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const TALL = 1.16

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

function Floor() {
  const tex = useMemo(() => ({ pool: softDisc([[0, 0.95], [0.18, 0.62], [0.45, 0.24], [0.75, 0.06], [1, 0]]), shade: softDisc([[0, 0.92], [0.35, 0.6], [0.7, 0.16], [1, 0]]) }), [])
  useEffect(() => () => Object.values(tex).forEach((t) => t.dispose()), [tex])
  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} renderOrder={1}>
        <planeGeometry args={[1.25, 1.25]} />
        <meshBasicMaterial map={tex.pool} color="#f5b63f" transparent opacity={0.5} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.003, -0.02]} renderOrder={2}>
        <planeGeometry args={[1.05, 0.8]} />
        <meshBasicMaterial map={tex.shade} color="#04181b" transparent opacity={0.66} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

function Maya({ state, onReady }: { state: PilotState; onReady: () => void }) {
  const gltf = useGLTF(modelUrl, false, true, (loader) => loader.setMeshoptDecoder(MeshoptDecoder))
  const scene = useMemo(() => {
    const s = cloneSkinned(gltf.scene)
    s.traverse((o) => {
      const m = o as THREE.SkinnedMesh
      if (!m.isMesh) return
      m.frustumCulled = false
      const mat = m.material as THREE.MeshStandardMaterial
      if (mat.map) mat.map.anisotropy = 8
      // Her colours come from the approved picture, which already holds its own soft light. So most of the picture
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
  const clock = useRef(0)
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => {
    onReady()
    invalidate()
  }, [onReady, invalidate])
  useFrame((three, delta) => {
    clock.current += Math.min(delta, 1 / 20)
    const span = ACT_SECONDS[state.act]
    const t = state.time ?? clock.current % (span + (state.act === 'idle' ? 0 : 0.6))
    applyPose(rig, poseAt(rig, state.act, Math.min(t, span)))
    if (group.current) group.current.rotation.y = state.yaw
    const { camera, size } = three
    const aspect = size.width / Math.max(1, size.height)
    const dist = Math.max(TALL / 0.8 / (2 * TAN), 1.0 / (2 * TAN * aspect))
    const cy = 2 * dist * TAN * (0.5 - 0.13)
    camera.position.set(0, cy + 0.42, dist)
    camera.lookAt(0, cy, 0)
  })
  return (
    <group ref={group}>
      <primitive object={scene} />
    </group>
  )
}

const GL = { antialias: true, alpha: true, toneMapping: THREE.NeutralToneMapping, toneMappingExposure: 0.99, preserveDrawingBuffer: true }

export default function PilotCanvas({ state, onReady, side = -1 }: { state: PilotState; onReady: () => void; side?: number }) {
  return (
    <Canvas className="!absolute inset-0" camera={{ fov: FOV, near: 0.1, far: 40, position: [0, 0.95, 5] }} gl={GL} dpr={[1, 2]}>
      <Lights side={side} />
      <Floor />
      <Suspense fallback={null}>
        <Maya state={state} onReady={onReady} />
      </Suspense>
    </Canvas>
  )
}
