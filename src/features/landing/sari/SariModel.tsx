import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js'
import modelUrl from '../assets/sari.glb?url'

/**
 * Sari, the boy hero: the rigged 3D model of the first build, brought back on the owner's word (30 Nov 2026).
 * Carried from origin/laptop/landing-v2 (src/design/SariModel.tsx, public/models/sari.glb): 1.1 units tall,
 * feet on y = 0, facing +Z. This component draws him and breathes; Acting.tsx acts on top of it.
 */
export function useSari() {
  return useGLTF(modelUrl)
}

/** Extra bone rotations (Euler XYZ, radians) layered on the bind pose. Found by test renders of this rig. */
const IDLE: Record<string, [number, number, number]> = { LeftArm: [0, 0, -0.62], RightArm: [0, 0, 0.62], LeftForeArm: [0, 0, -0.15], RightForeArm: [0, 0, 0.15] }
const LAYERED = ['LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm', 'Spine01', 'Head', 'RightHand']
const _e = new THREE.Euler()
const _q = new THREE.Quaternion()

export function SariModel(props: Omit<React.ComponentProps<'group'>, 'children'>) {
  const gltf = useSari()
  const scene = useMemo(() => {
    const s = cloneSkinned(gltf.scene)
    s.traverse((o) => {
      const m = o as THREE.SkinnedMesh
      if (m.isMesh) {
        m.frustumCulled = false
        const mat = m.material as THREE.MeshStandardMaterial
        if (mat.map) mat.map.anisotropy = 4
        mat.envMapIntensity = 0.9
      }
    })
    return s
  }, [gltf.scene])
  const bones = useMemo(() => {
    const map: Record<string, THREE.Bone> = {}
    scene.traverse((o) => {
      if ((o as THREE.Bone).isBone) map[o.name] = o as THREE.Bone
    })
    return map
  }, [scene])
  // bind-pose rotations of the bones the standing layer touches (restored every frame, so nothing accumulates)
  const rest = useMemo(() => {
    const map: Record<string, THREE.Quaternion> = {}
    for (const name of LAYERED) if (bones[name]) map[name] = bones[name].quaternion.clone()
    return map
  }, [bones])
  const t = useRef(0)
  useEffect(
    () => () => {
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.isMesh) m.geometry.dispose()
      })
    },
    [scene],
  )

  useFrame((_, delta) => {
    t.current += Math.min(delta, 1 / 30)
    const breathe = Math.sin(t.current * 1.7)
    const sway = Math.sin(t.current * 0.9)
    for (const name of LAYERED) bones[name]?.quaternion.copy(rest[name])
    const apply = (name: string, x: number, y: number, z: number) => bones[name]?.quaternion.multiply(_q.setFromEuler(_e.set(x, y, z)))
    for (const name of ['LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm']) apply(name, 0, 0, IDLE[name][2])
    apply('Spine01', breathe * 0.018, sway * 0.03, 0)
    apply('Head', -0.02 + breathe * 0.012, sway * 0.09, 0)
  })

  return (
    <group {...props} dispose={null}>
      <primitive object={scene} />
    </group>
  )
}
