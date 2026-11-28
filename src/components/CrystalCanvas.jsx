import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PALETTE = { cyan: '#a9dce3', yellow: '#f5da8e', pink: '#f6c6d0' }

// orbiting shards: [radius, speed, orbit tilt, color, size, kind]
const SATELLITES = [
  { radius: 2.3, speed: 0.5, tilt: 0.55, color: 'cyan', size: 0.16, kind: 'octa' },
  { radius: 2.05, speed: -0.42, tilt: -0.85, color: 'yellow', size: 0.18, kind: 'tetra' },
  { radius: 1.8, speed: 0.66, tilt: 1.0, color: 'pink', size: 0.13, kind: 'octa' },
  { radius: 2.2, speed: -0.32, tilt: 0.25, color: 'pink', size: 0.14, kind: 'tetra' },
  { radius: 2.45, speed: 0.38, tilt: -0.45, color: 'cyan', size: 0.12, kind: 'octa' },
  { radius: 2.5, speed: 0.3, tilt: 0.95, color: 'yellow', size: 0.12, kind: 'tetra' },
]

function CrystalCluster({ theme, paused }) {
  const group = useRef(null)
  const main = useRef(null)
  const core = useRef(null)
  const cage = useRef(null)
  const ringA = useRef(null)
  const ringB = useRef(null)
  const orbits = useRef([])

  const geos = useMemo(() => {
    return {
      main: new THREE.IcosahedronGeometry(1.32, 1),
      core: new THREE.IcosahedronGeometry(0.6, 0),
      cage: new THREE.IcosahedronGeometry(1.62, 1),
      ringA: new THREE.TorusGeometry(2.0, 0.028, 12, 140),
      ringB: new THREE.TorusGeometry(2.42, 0.02, 12, 140),
      shards: SATELLITES.map((s) =>
        s.kind === 'octa'
          ? new THREE.OctahedronGeometry(s.size)
          : new THREE.TetrahedronGeometry(s.size),
      ),
    }
  }, [])

  const colors = useMemo(() => {
    const dark = theme === 'dark'
    return {
      shell: dark ? '#d9e3e9' : '#eef4f5',
      shellOpacity: dark ? 0.92 : 0.97,
      wire: dark ? '#f2eff8' : '#3b3844',
      wireOpacity: dark ? 0.5 : 0.32,
      coreEmissive: dark ? 0.5 : 0.25,
      ringOpacity: dark ? 0.95 : 0.85,
    }
  }, [theme])

  useFrame((state, delta) => {
    if (paused) return
    const t = state.clock.elapsedTime

    main.current.rotation.y += delta * 0.26
    main.current.rotation.x = Math.sin(t * 0.33) * 0.15
    main.current.scale.setScalar(1 + Math.sin(t * 1.05) * 0.02)

    core.current.rotation.y -= delta * 0.6
    core.current.rotation.z += delta * 0.25

    cage.current.rotation.y -= delta * 0.1
    cage.current.rotation.x += delta * 0.06

    ringA.current.rotation.y += delta * 0.18
    ringA.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.07
    ringB.current.rotation.y -= delta * 0.14
    ringB.current.rotation.x = 1.85 + Math.cos(t * 0.3) * 0.07

    SATELLITES.forEach((s, i) => {
      const g = orbits.current[i]
      if (!g) return
      g.rotation.y = i * 1.05 + t * s.speed
      const shard = g.children[0]
      shard.rotation.x += delta * 1.4
      shard.rotation.z += delta * 0.9
    })

    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      state.pointer.x * 0.32,
      0.05,
    )
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -state.pointer.y * 0.22,
      0.05,
    )
    group.current.position.y = Math.sin(t * 0.8) * 0.1
  })

  return (
    <group ref={group}>
      {/* faceted shell */}
      <mesh ref={main} geometry={geos.main}>
        <meshStandardMaterial
          color={colors.shell}
          metalness={0.12}
          roughness={0.35}
          flatShading
          transparent
          opacity={colors.shellOpacity}
        />
      </mesh>

      {/* glowing core */}
      <mesh ref={core} geometry={geos.core} rotation={[0.6, 0.4, 0]}>
        <meshStandardMaterial
          color={PALETTE.pink}
          emissive="#d5778e"
          emissiveIntensity={colors.coreEmissive}
          roughness={0.3}
          flatShading
        />
      </mesh>

      {/* wireframe cage */}
      <mesh ref={cage} geometry={geos.cage} scale={1.01}>
        <meshBasicMaterial
          color={colors.wire}
          wireframe
          transparent
          opacity={colors.wireOpacity}
        />
      </mesh>

      {/* gyroscopic rings */}
      <mesh ref={ringA} geometry={geos.ringA} rotation={[1.15, 0, 0]}>
        <meshStandardMaterial
          color={PALETTE.cyan}
          roughness={0.5}
          transparent
          opacity={colors.ringOpacity}
        />
      </mesh>
      <mesh ref={ringB} geometry={geos.ringB} rotation={[1.85, 0, 0]}>
        <meshStandardMaterial
          color={PALETTE.pink}
          roughness={0.5}
          transparent
          opacity={colors.ringOpacity}
        />
      </mesh>

      {/* orbiting shards */}
      {SATELLITES.map((s, i) => (
        <group
          key={i}
          ref={(el) => (orbits.current[i] = el)}
          rotation={[s.tilt, i * 1.05, 0]}
        >
          <mesh geometry={geos.shards[i]} position={[s.radius, 0, 0]}>
            <meshStandardMaterial
              color={PALETTE[s.color]}
              roughness={0.4}
              flatShading
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}

export default function CrystalCanvas({ theme }) {
  const paused = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  return (
    <Canvas
      camera={{ position: [0, 0, 5.4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 4, 5]} intensity={1.25} color="#ffedc4" />
      <directionalLight position={[-4, -2, -3]} intensity={1} color="#f6c6d4" />
      <directionalLight position={[0, -3, 2]} intensity={0.6} color="#bfe6ea" />
      <CrystalCluster theme={theme} paused={paused} />
    </Canvas>
  )
}
