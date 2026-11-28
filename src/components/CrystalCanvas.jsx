import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function Crystal({ paused }) {
  const group = useRef(null)
  const mesh = useRef(null)
  const geo = useMemo(() => new THREE.IcosahedronGeometry(1.6, 0), [])

  useFrame((state, delta) => {
    if (paused) return
    mesh.current.rotation.y += delta * 0.35
    mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.18

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.35,
      0.05,
    )
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.25,
      0.05,
    )
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12
  })

  return (
    <group ref={group}>
      <mesh ref={mesh} geometry={geo}>
        <meshStandardMaterial
          color="#f0f5f6"
          metalness={0.1}
          roughness={0.42}
          flatShading
        />
      </mesh>
      <mesh geometry={geo} scale={1.002}>
        <meshBasicMaterial color="#3b3844" wireframe transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

export default function CrystalCanvas() {
  const paused = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 5]} intensity={1.25} color="#ffedc4" />
      <directionalLight position={[-4, -2, -3]} intensity={1} color="#f6c6d4" />
      <directionalLight position={[0, -3, 2]} intensity={0.6} color="#bfe6ea" />
      <Crystal paused={paused} />
    </Canvas>
  )
}
