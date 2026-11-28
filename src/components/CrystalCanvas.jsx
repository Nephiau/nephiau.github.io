import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PALETTE = { cyan: '#a9dce3', yellow: '#f5da8e', pink: '#f6c6d0' }
const INK = '#3b3844'

// orbiting ensemble: [type, radius, speed, tilt, color, ...]
const ORBITERS = [
  { type: 'note', radius: 2.15, speed: 0.45, tilt: 0.25, color: 'yellow' },
  { type: 'note', radius: 2.35, speed: -0.35, tilt: -0.3, color: 'pink' },
  { type: 'note', radius: 2.0, speed: 0.5, tilt: 0.5, color: 'cyan' },
  { type: 'shard', radius: 1.8, speed: -0.5, tilt: 0.7, color: 'cyan', size: 0.13, kind: 'octa' },
  { type: 'shard', radius: 2.0, speed: 0.42, tilt: -0.6, color: 'pink', size: 0.15, kind: 'tetra' },
  { type: 'shard', radius: 1.9, speed: -0.38, tilt: 0.15, color: 'yellow', size: 0.12, kind: 'octa' },
]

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

function NoteRiser({ color, offset, paused }) {
  const group = useRef(null)
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color,
        roughness: 0.45,
        transparent: true,
        opacity: 0,
      }),
    [color],
  )

  useFrame((state) => {
    if (paused || !group.current) return
    const elapsed = state.clock.elapsedTime
    const t = (elapsed + offset) % 2.8
    const p = t / 2.8
    group.current.position.y = 0.55 + p * 1.15
    group.current.position.x = -0.25 + Math.sin((elapsed + offset) * 2.2) * 0.14
    group.current.rotation.y = (elapsed + offset) * 1.1
    material.opacity = p < 0.2 ? p / 0.2 : Math.max(0, 1 - (p - 0.2) / 0.8)
  })

  return (
    <group ref={group} position={[-0.25, 0.55, 0]}>
      <mesh material={material}>
        <sphereGeometry args={[0.11, 14, 14]} />
      </mesh>
      <mesh material={material} position={[0.09, 0.22, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 0.44]} />
      </mesh>
      <mesh material={material} position={[0.19, 0.38, 0]}>
        <boxGeometry args={[0.13, 0.08, 0.02]} />
      </mesh>
    </group>
  )
}

function VinylPlayer({ paused, pose }) {
  const root = useRef(null)
  const platter = useRef(null)
  const arm = useRef(null)
  const ringA = useRef(null)
  const ringB = useRef(null)

  const geos = useMemo(
    () => ({
      ringA: new THREE.TorusGeometry(2.05, 0.028, 12, 140),
      ringB: new THREE.TorusGeometry(2.5, 0.02, 12, 140),
      cable: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.08, -0.05, -0.72),
          new THREE.Vector3(-1.32, -0.3, -0.95),
          new THREE.Vector3(-1.42, -0.6, -0.85),
          new THREE.Vector3(-1.5, -0.85, -0.7),
        ]),
        20,
        0.025,
        10,
        false,
      ),
    }),
    [],
  )

  useFrame((state) => {
    if (paused) return
    const t = state.clock.elapsedTime

    platter.current.rotation.y = t * 1.5
    arm.current.rotation.y = 2.03 + Math.sin(t * 0.5) * 0.035

    // rotation only changes while the visitor drags the player
    root.current.position.y = Math.sin(t * 0.9) * 0.08
    root.current.rotation.y = pose.current.y
    root.current.rotation.x = pose.current.x
  })

  return (
    <group ref={root} scale={0.85}>
      {/* plinth */}
      <mesh>
        <boxGeometry args={[2.3, 0.26, 1.7]} />
        <meshStandardMaterial color={PALETTE.cyan} roughness={0.5} />
      </mesh>

      {/* brand plate */}
      <mesh position={[0.55, -0.05, 0.86]}>
        <boxGeometry args={[0.34, 0.035, 0.06]} />
        <meshStandardMaterial color={PALETTE.yellow} roughness={0.4} />
      </mesh>

      {/* feet */}
      {[
        [-0.95, -0.18, -0.68],
        [0.95, -0.18, -0.68],
        [-0.95, -0.18, 0.68],
        [0.95, -0.18, 0.68],
      ].map((p, i) => (
        <mesh key={i} position={p}>
          <cylinderGeometry args={[0.08, 0.08, 0.1, 16]} />
          <meshStandardMaterial color={INK} roughness={0.45} />
        </mesh>
      ))}

      {/* platter base (static) */}
      <mesh position={[-0.28, 0.155, -0.05]}>
        <cylinderGeometry args={[0.78, 0.78, 0.05, 48]} />
        <meshStandardMaterial color={INK} roughness={0.4} />
      </mesh>

      {/* spinning slipmat + record */}
      <group ref={platter} position={[-0.28, 0.185, -0.05]}>
        <mesh>
          <cylinderGeometry args={[0.74, 0.74, 0.02, 48]} />
          <meshStandardMaterial
            color={PALETTE.cyan}
            roughness={0.5}
            transparent
            opacity={0.5}
          />
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.72, 0.72, 0.05, 48]} />
          <meshStandardMaterial color={INK} roughness={0.3} />
        </mesh>
        {[0.4, 0.55].map((r) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.048, 0]}>
            <torusGeometry args={[r, 0.008, 8, 64]} />
            <meshStandardMaterial
              color={PALETTE.cyan}
              roughness={0.4}
              transparent
              opacity={0.45}
            />
          </mesh>
        ))}
        <mesh position={[0, 0.028, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.056, 32]} />
          <meshStandardMaterial color={PALETTE.pink} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.018, 0.018, 0.09, 12]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
      </group>

      {/* tonearm: pivot, arm, headshell, cartridge, counterweight */}
      <group position={[0.72, 0.2, -0.55]}>
        <mesh>
          <cylinderGeometry args={[0.1, 0.1, 0.14, 20]} />
          <meshStandardMaterial color={INK} roughness={0.45} />
        </mesh>
        <group ref={arm} rotation={[0, 2.03, 0]}>
          <mesh position={[0, 0.05, -0.5]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.03, 0.03, 1.0, 12]} />
            <meshStandardMaterial color={PALETTE.yellow} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.05, -1.02]}>
            <boxGeometry args={[0.09, 0.06, 0.2]} />
            <meshStandardMaterial color={INK} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.005, -1.05]}>
            <boxGeometry args={[0.06, 0.045, 0.09]} />
            <meshStandardMaterial color={INK} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.05, 0.14]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.1, 16]} />
            <meshStandardMaterial color={PALETTE.pink} roughness={0.45} />
          </mesh>
        </group>
        {/* cue lever */}
        <mesh position={[-0.24, 0.06, 0.25]} rotation={[0, 0, 0.35]}>
          <boxGeometry args={[0.04, 0.12, 0.03]} />
          <meshStandardMaterial color={PALETTE.pink} roughness={0.45} />
        </mesh>
      </group>

      {/* knobs */}
      <mesh position={[0.85, 0.18, 0.55]}>
        <cylinderGeometry args={[0.07, 0.07, 0.1, 20]} />
        <meshStandardMaterial color={PALETTE.yellow} roughness={0.45} />
      </mesh>
      <mesh position={[0.58, 0.18, 0.62]}>
        <cylinderGeometry args={[0.07, 0.07, 0.1, 20]} />
        <meshStandardMaterial color={PALETTE.pink} roughness={0.45} />
      </mesh>

      {/* pitch slider */}
      <mesh position={[0.25, 0.135, 0.58]}>
        <boxGeometry args={[0.55, 0.02, 0.12]} />
        <meshStandardMaterial color={INK} roughness={0.45} />
      </mesh>
      <mesh position={[0.15, 0.16, 0.58]}>
        <boxGeometry args={[0.08, 0.05, 0.14]} />
        <meshStandardMaterial color={PALETTE.yellow} roughness={0.45} />
      </mesh>

      {/* switch */}
      <mesh position={[-0.85, 0.17, 0.55]}>
        <boxGeometry args={[0.16, 0.08, 0.1]} />
        <meshStandardMaterial color={INK} roughness={0.45} />
      </mesh>

      {/* 45 adapter */}
      <mesh position={[-1.0, 0.16, -0.6]}>
        <cylinderGeometry args={[0.09, 0.09, 0.06, 20]} />
        <meshStandardMaterial color={INK} roughness={0.45} />
      </mesh>

      {/* open dust cover */}
      <group position={[0, 0.13, -0.83]} rotation={[-1.0, 0, 0]}>
        {[-0.75, 0.75].map((x) => (
          <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 0.16, 16]} />
            <meshStandardMaterial color={INK} roughness={0.45} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.75]}>
          <boxGeometry args={[2.24, 0.02, 1.5]} />
          <meshStandardMaterial
            color="#cfeef0"
            roughness={0.15}
            transparent
            opacity={0.13}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* audio cable */}
      <mesh geometry={geos.cable}>
        <meshStandardMaterial color={INK} roughness={0.45} />
      </mesh>

      {/* rising notes */}
      <NoteRiser color={PALETTE.pink} offset={0} paused={paused} />
      <NoteRiser color={PALETTE.yellow} offset={1.4} paused={paused} />

      {/* gyroscopic aura rings */}
      <mesh ref={ringA} geometry={geos.ringA} rotation={[1.15, 0, 0]}>
        <meshStandardMaterial
          color={PALETTE.cyan}
          roughness={0.5}
          transparent
          opacity={0.85}
        />
      </mesh>
      <mesh ref={ringB} geometry={geos.ringB} rotation={[1.85, 0, 0]}>
        <meshStandardMaterial
          color={PALETTE.pink}
          roughness={0.5}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* orbiting notes + shards */}
      {ORBITERS.map((o, i) => (
        <group key={i} rotation={[o.tilt, i * 1.05, 0]}>
          <OrbitMotion speed={o.speed} index={i} paused={paused}>
            <group position={[o.radius, 0, 0]}>
              {o.type === 'note' ? (
                <Note color={PALETTE[o.color]} />
              ) : (
                <mesh>
                  {o.kind === 'octa' ? (
                    <octahedronGeometry args={[o.size]} />
                  ) : (
                    <tetrahedronGeometry args={[o.size]} />
                  )}
                  <meshStandardMaterial
                    color={PALETTE[o.color]}
                    roughness={0.4}
                    flatShading
                  />
                </mesh>
              )}
            </group>
          </OrbitMotion>
        </group>
      ))}
    </group>
  )
}

function OrbitMotion({ speed, index, paused, children }) {
  const ref = useRef(null)

  useFrame((state) => {
    if (paused || !ref.current) return
    ref.current.rotation.y = index * 1.05 + state.clock.elapsedTime * speed
  })

  return <group ref={ref}>{children}</group>
}

export default function CrystalCanvas() {
  const paused = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  const pose = useRef({ x: 0, y: 0 })
  const drag = useRef({ active: false, lastX: 0, lastY: 0 })

  const onPointerDown = (e) => {
    drag.current.active = true
    drag.current.lastX = e.clientX
    drag.current.lastY = e.clientY
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      // synthetic/disconnected pointers can't capture — drag still works
    }
  }

  const onPointerMove = (e) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.lastX
    const dy = e.clientY - drag.current.lastY
    drag.current.lastX = e.clientX
    drag.current.lastY = e.clientY
    pose.current.y += dx * 0.008
    pose.current.x = THREE.MathUtils.clamp(
      pose.current.x + dy * 0.005,
      -0.5,
      0.5,
    )
  }

  const endDrag = () => {
    drag.current.active = false
  }

  return (
    <div
      className="h-full w-full cursor-grab touch-pan-y select-none active:cursor-grabbing"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[3, 4, 5]} intensity={1.25} color="#ffedc4" />
        <directionalLight position={[-4, -2, -3]} intensity={1} color="#f6c6d4" />
        <directionalLight position={[0, -3, 2]} intensity={0.6} color="#bfe6ea" />
        <VinylPlayer paused={paused} pose={pose} />
      </Canvas>
    </div>
  )
}
