import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PALETTE = { cyan: '#a9dce3', yellow: '#f5da8e', pink: '#f6c6d0' }

// orbiting ensemble: [type, radius, speed, tilt, color, ...]
const ORBITERS = [
  { type: 'note', radius: 2.15, speed: 0.45, tilt: 0.25, color: 'yellow' },
  { type: 'note', radius: 2.35, speed: -0.35, tilt: -0.3, color: 'pink' },
  { type: 'note', radius: 2.0, speed: 0.5, tilt: 0.5, color: 'cyan' },
  { type: 'shard', radius: 1.8, speed: -0.5, tilt: 0.7, color: 'cyan', size: 0.13, kind: 'octa' },
  { type: 'shard', radius: 2.0, speed: 0.42, tilt: -0.6, color: 'pink', size: 0.15, kind: 'tetra' },
  { type: 'shard', radius: 1.9, speed: -0.38, tilt: 0.15, color: 'yellow', size: 0.12, kind: 'octa' },
]

function tailCurve(sign) {
  return new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.6 * sign, 1.55, -0.35),
      new THREE.Vector3(1.12 * sign, 1.3, -0.45),
      new THREE.Vector3(1.3 * sign, 0.6, -0.38),
      new THREE.Vector3(1.15 * sign, -0.15, -0.3),
      new THREE.Vector3(0.95 * sign, -0.8, -0.22),
    ]),
    32,
    0.15,
    12,
    false,
  )
}

function Note({ color }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.13, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0.11, 0.24, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.48]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0.22, 0.42, 0]}>
        <boxGeometry args={[0.15, 0.09, 0.02]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
    </group>
  )
}

function ChibiMiku({ theme, paused }) {
  const root = useRef(null)
  const figure = useRef(null)
  const ringA = useRef(null)
  const ringB = useRef(null)
  const orbits = useRef([])

  const geos = useMemo(
    () => ({
      tailL: tailCurve(-1),
      tailR: tailCurve(1),
      ringA: new THREE.TorusGeometry(2.05, 0.028, 12, 140),
      ringB: new THREE.TorusGeometry(2.5, 0.02, 12, 140),
      shards: ORBITERS.map((o) =>
        o.type === 'shard'
          ? o.kind === 'octa'
            ? new THREE.OctahedronGeometry(o.size)
            : new THREE.TetrahedronGeometry(o.size)
          : null,
      ),
    }),
    [],
  )

  const c = useMemo(() => {
    const dark = theme === 'dark'
    return {
      skin: '#ffe4d4',
      hair: dark ? '#6fd0c9' : '#5fc4bd',
      outfit: dark ? '#4e4a60' : '#3f3b4a',
      shoes: dark ? '#3a364a' : '#2e2b38',
      eye: '#313d46',
      ringOpacity: dark ? 0.95 : 0.85,
      discOpacity: dark ? 0.5 : 0.45,
    }
  }, [theme])

  useFrame((state, delta) => {
    if (paused) return
    const t = state.clock.elapsedTime

    figure.current.rotation.y = t * 0.22
    root.current.position.y = Math.sin(t * 0.9) * 0.09
    root.current.rotation.y = THREE.MathUtils.lerp(
      root.current.rotation.y,
      state.pointer.x * 0.25,
      0.05,
    )
    root.current.rotation.x = THREE.MathUtils.lerp(
      root.current.rotation.x,
      -state.pointer.y * 0.18,
      0.05,
    )

    ringA.current.rotation.y += delta * 0.18
    ringA.current.rotation.x = 1.15 + Math.sin(t * 0.4) * 0.07
    ringB.current.rotation.y -= delta * 0.14
    ringB.current.rotation.x = 1.85 + Math.cos(t * 0.3) * 0.07

    ORBITERS.forEach((o, i) => {
      const g = orbits.current[i]
      if (!g) return
      g.rotation.y = i * 1.05 + t * o.speed
    })
  })

  return (
    <group ref={root}>
      <group ref={figure} position={[0, -0.32, 0]}>
        {/* head */}
        <mesh position={[0, 1.15, 0]}>
          <sphereGeometry args={[0.78, 32, 32]} />
          <meshStandardMaterial color={c.skin} roughness={0.55} />
        </mesh>

        {/* hair helmet + side locks */}
        <mesh position={[0, 1.42, -0.12]} scale={[1, 0.75, 0.95]}>
          <sphereGeometry args={[0.84, 32, 32]} />
          <meshStandardMaterial color={c.hair} roughness={0.5} />
        </mesh>
        {[-1, 1].map((s) => (
          <mesh
            key={s}
            position={[0.58 * s, 0.95, 0.42]}
            rotation={[0.15, 0, -0.12 * s]}
          >
            <capsuleGeometry args={[0.09, 0.55, 6, 14]} />
            <meshStandardMaterial color={c.hair} roughness={0.5} />
          </mesh>
        ))}

        {/* twin tails */}
        <mesh geometry={geos.tailL}>
          <meshStandardMaterial color={c.hair} roughness={0.5} />
        </mesh>
        <mesh geometry={geos.tailR}>
          <meshStandardMaterial color={c.hair} roughness={0.5} />
        </mesh>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[0.6 * s, 1.55, -0.35]}>
              <sphereGeometry args={[0.24, 20, 20]} />
              <meshStandardMaterial color={c.hair} roughness={0.5} />
            </mesh>
            <mesh
              position={[0.74 * s, 1.5, -0.3]}
              rotation={[0, 0.3 * s, 0.3 * s]}
            >
              <boxGeometry args={[0.13, 0.13, 0.13]} />
              <meshStandardMaterial color={PALETTE.pink} roughness={0.4} />
            </mesh>
            <mesh position={[0.95 * s, -0.8, -0.22]}>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial color={c.hair} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* bang clips */}
        <mesh position={[0.18, 1.6, 0.6]} rotation={[0, 0.2, 0.1]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial color={PALETTE.pink} roughness={0.4} />
        </mesh>
        <mesh position={[0.32, 1.52, 0.57]} rotation={[0, 0.2, 0.1]}>
          <boxGeometry args={[0.1, 0.1, 0.04]} />
          <meshStandardMaterial color={PALETTE.cyan} roughness={0.4} />
        </mesh>

        {/* headphones */}
        <mesh position={[0, 1.15, 0]}>
          <torusGeometry args={[0.82, 0.05, 12, 60, Math.PI]} />
          <meshStandardMaterial color={c.outfit} roughness={0.45} />
        </mesh>
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[0.76 * s, 1.15, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.17, 0.17, 0.12, 20]} />
              <meshStandardMaterial color={c.outfit} roughness={0.45} />
            </mesh>
            <mesh position={[0.84 * s, 1.15, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.1, 0.1, 0.03, 20]} />
              <meshStandardMaterial color={PALETTE.pink} roughness={0.4} />
            </mesh>
          </group>
        ))}

        {/* face */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[0.27 * s, 1.18, 0.7]} scale={[1, 1.5, 0.4]}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial color={c.eye} roughness={0.35} />
            </mesh>
            <mesh position={[0.24 * s, 1.25, 0.76]}>
              <sphereGeometry args={[0.028, 10, 10]} />
              <meshStandardMaterial color="#ffffff" />
            </mesh>
            <mesh position={[0.45 * s, 1.0, 0.55]} scale={[1, 0.6, 0.35]}>
              <sphereGeometry args={[0.07, 14, 14]} />
              <meshStandardMaterial
                color={PALETTE.pink}
                roughness={0.5}
                transparent
                opacity={0.75}
              />
            </mesh>
          </group>
        ))}

        {/* neck + torso */}
        <mesh position={[0, 0.52, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.14, 16]} />
          <meshStandardMaterial color={c.skin} roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.32, 0]}>
          <capsuleGeometry args={[0.3, 0.3, 8, 20]} />
          <meshStandardMaterial color={c.outfit} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.24, 0.045, 10, 32]} />
          <meshStandardMaterial color={c.hair} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.36, 0.29]} rotation={[-0.12, 0, 0]}>
          <boxGeometry args={[0.13, 0.3, 0.05]} />
          <meshStandardMaterial color={c.hair} roughness={0.45} />
        </mesh>

        {/* skirt */}
        <mesh position={[0, -0.12, 0]}>
          <cylinderGeometry args={[0.36, 0.58, 0.38, 24]} />
          <meshStandardMaterial color={c.outfit} roughness={0.5} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.585, 0.585, 0.035, 24]} />
          <meshStandardMaterial color={c.hair} roughness={0.45} />
        </mesh>

        {/* arms + hands */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh
              position={[0.4 * s, 0.35, 0]}
              rotation={[0, 0, -0.35 * s]}
            >
              <capsuleGeometry args={[0.085, 0.32, 6, 14]} />
              <meshStandardMaterial color={c.outfit} roughness={0.5} />
            </mesh>
            <mesh position={[0.52 * s, 0.12, 0]}>
              <sphereGeometry args={[0.095, 14, 14]} />
              <meshStandardMaterial color={c.skin} roughness={0.55} />
            </mesh>
          </group>
        ))}

        {/* legs, cuffs, shoes */}
        {[-1, 1].map((s) => (
          <group key={s}>
            <mesh position={[0.15 * s, -0.62, 0]}>
              <capsuleGeometry args={[0.09, 0.42, 6, 14]} />
              <meshStandardMaterial color={c.outfit} roughness={0.5} />
            </mesh>
            <mesh position={[0.15 * s, -0.38, 0]}>
              <cylinderGeometry args={[0.1, 0.1, 0.06, 16]} />
              <meshStandardMaterial color={c.hair} roughness={0.45} />
            </mesh>
            <mesh position={[0.15 * s, -0.95, 0.04]} scale={[1, 0.75, 1.3]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color={c.shoes} roughness={0.5} />
            </mesh>
          </group>
        ))}

        {/* floating display disc */}
        <mesh position={[0, -1.28, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.05, 40]} />
          <meshStandardMaterial
            color={PALETTE.cyan}
            roughness={0.5}
            transparent
            opacity={c.discOpacity}
          />
        </mesh>
      </group>

      {/* gyroscopic aura rings */}
      <mesh ref={ringA} geometry={geos.ringA} rotation={[1.15, 0, 0]}>
        <meshStandardMaterial
          color={PALETTE.cyan}
          roughness={0.5}
          transparent
          opacity={c.ringOpacity}
        />
      </mesh>
      <mesh ref={ringB} geometry={geos.ringB} rotation={[1.85, 0, 0]}>
        <meshStandardMaterial
          color={PALETTE.pink}
          roughness={0.5}
          transparent
          opacity={c.ringOpacity}
        />
      </mesh>

      {/* orbiting notes + shards */}
      {ORBITERS.map((o, i) => (
        <group
          key={i}
          ref={(el) => (orbits.current[i] = el)}
          rotation={[o.tilt, i * 1.05, 0]}
        >
          <group position={[o.radius, 0, 0]}>
            {o.type === 'note' ? (
              <Note color={PALETTE[o.color]} />
            ) : (
              <mesh geometry={geos.shards[i]}>
                <meshStandardMaterial
                  color={PALETTE[o.color]}
                  roughness={0.4}
                  flatShading
                />
              </mesh>
            )}
          </group>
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
      <ChibiMiku theme={theme} paused={paused} />
    </Canvas>
  )
}
