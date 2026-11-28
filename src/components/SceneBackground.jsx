import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PALETTE = { cyan: '#a9dce3', yellow: '#f5da8e', pink: '#f6c6d0' }
const INK = '#3b3844'

// world units spanned by the full page height (camera maps scroll onto this)
const SPAN = 26

// music-themed decorations: [type, color, edgeFactor (-1..1), y, z, scale, speed]
const SHAPES = [
  ['note', 'cyan', -1.0, 1.2, -2, 0.9, 0.22],
  ['headphones', 'yellow', 1.0, -1.8, -1.5, 0.75, 0.3],
  ['eq', 'pink', 0.95, 3.4, -3, 0.7, 0.2],
  ['doubleNote', 'pink', -0.65, -4.6, -2.5, 0.55, 0.34],
  ['wave', 'cyan', 0.9, -8.6, -2.5, 0.6, 0.18],
  ['note', 'pink', -1.0, -7.0, -1.5, 0.7, 0.26],
  ['vinyl', 'yellow', -0.95, -11.8, -3, 0.75, 0.22],
  ['headphones', 'pink', 1.0, -14.4, -2, 0.7, 0.24],
  ['piano', 'cyan', -0.9, -16.8, -2.5, 0.6, 0.3],
  ['eq', 'cyan', 0.88, -19.8, -1.5, 0.6, 0.28],
  ['doubleNote', 'yellow', -1.0, -22.6, -3, 0.7, 0.2],
]

function NoteShape({ color }) {
  return (
    <group>
      <mesh position={[0, -0.15, 0]} scale={[1, 0.8, 1]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0.13, 0.15, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.6]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      <mesh position={[0.24, 0.38, 0]}>
        <boxGeometry args={[0.16, 0.1, 0.03]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
    </group>
  )
}

function DoubleNoteShape({ color }) {
  return (
    <group>
      {[-0.22, 0.22].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, -0.18, 0]} scale={[1, 0.8, 1]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color={color} roughness={0.45} />
          </mesh>
          <mesh position={[0.12, 0.12, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 0.6]} />
            <meshStandardMaterial color={color} roughness={0.45} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.12, 0.42, 0]}>
        <boxGeometry args={[0.68, 0.1, 0.04]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
    </group>
  )
}

function HeadphonesShape({ color }) {
  return (
    <group rotation={[0, 0, 0.2]}>
      <mesh>
        <torusGeometry args={[0.45, 0.045, 10, 40, Math.PI]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh position={[0.45 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.12, 0.12, 0.1, 20]} />
            <meshStandardMaterial color={color} roughness={0.45} />
          </mesh>
          <mesh position={[0.53 * s, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.07, 0.07, 0.03, 20]} />
            <meshStandardMaterial color={INK} roughness={0.45} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function EqShape({ color, reduced }) {
  const bars = useRef([])
  const peaks = [0.3, 0.55, 0.4, 0.7, 0.35]

  useFrame((state) => {
    if (reduced) return
    const t = state.clock.elapsedTime
    bars.current.forEach((b, i) => {
      if (!b) return
      const h = 0.15 + Math.abs(Math.sin(t * (1.2 + i * 0.35) + i * 1.3)) * peaks[i]
      b.scale.y = h / 0.5
      b.position.y = h / 2
    })
  })

  return (
    <group>
      {peaks.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (bars.current[i] = el)}
          position={[(i - 2) * 0.17, 0.25, 0]}
        >
          <boxGeometry args={[0.09, 0.5, 0.09]} />
          <meshStandardMaterial color={color} roughness={0.45} />
        </mesh>
      ))}
    </group>
  )
}

function WaveShape({ color }) {
  return (
    <group>
      {[0.22, 0.42, 0.62].map((r, i) => (
        <mesh key={r} rotation={[0, 0, -Math.PI / 2 - 0.45]}>
          <torusGeometry
            args={[r, 0.035, 8, 40, Math.PI / 1.6]}
          />
          <meshStandardMaterial
            color={color}
            roughness={0.45}
            transparent
            opacity={1 - i * 0.28}
          />
        </mesh>
      ))}
    </group>
  )
}

function VinylShape({ color }) {
  return (
    <group rotation={[0.45, 0, 0.2]}>
      <mesh>
        <cylinderGeometry args={[0.5, 0.5, 0.05, 40]} />
        <meshStandardMaterial color={INK} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.033, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.055, 32]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.036, 0]}>
        <torusGeometry args={[0.33, 0.012, 8, 48]} />
        <meshStandardMaterial
          color={color}
          roughness={0.4}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  )
}

function PianoShape({ color }) {
  return (
    <group rotation={[0.45, 0, 0]}>
      <mesh position={[0, -0.06, 0]}>
        <boxGeometry args={[1.34, 0.07, 0.58]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      {[-0.3, -0.1, 0.1, 0.3].map((x) => (
        <mesh key={x} position={[x, 0.025, 0.02]}>
          <boxGeometry args={[0.16, 0.07, 0.48]} />
          <meshStandardMaterial color="#ffffff" roughness={0.4} />
        </mesh>
      ))}
      {[-0.2, 0, 0.2].map((x) => (
        <mesh key={x} position={[x, 0.085, -0.12]}>
          <boxGeometry args={[0.09, 0.07, 0.26]} />
          <meshStandardMaterial color={INK} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

function shapeFor(type, color, reduced) {
  switch (type) {
    case 'note':
      return <NoteShape color={color} />
    case 'doubleNote':
      return <DoubleNoteShape color={color} />
    case 'headphones':
      return <HeadphonesShape color={color} />
    case 'eq':
      return <EqShape color={color} reduced={reduced} />
    case 'wave':
      return <WaveShape color={color} />
    case 'vinyl':
      return <VinylShape color={color} />
    case 'piano':
      return <PianoShape color={color} />
    default:
      return <NoteShape color={color} />
  }
}

function FloatingShape({ def, index, reduced }) {
  const group = useRef(null)
  const placed = useRef(false)
  const [type, colorKey, xFactor, y, z, scale, speed] = def
  const color = PALETTE[colorKey]
  const phase = index * 1.7

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const aspect = state.viewport.width / state.viewport.height
    const halfW = 0.4142 * (8 - z) * aspect
    const mobileScale = Math.min(1, 0.6 + (aspect / 1.78) * 0.4)

    if (reduced) {
      if (!placed.current) {
        g.position.x = (halfW - 0.2) * xFactor
        g.scale.setScalar(scale * mobileScale)
        placed.current = true
      }
      return
    }

    const t = state.clock.elapsedTime
    g.position.x = (halfW - 0.2) * xFactor
    g.position.y = y + Math.sin(t * speed + phase) * 0.18
    g.scale.setScalar(scale * mobileScale)

    switch (type) {
      case 'eq':
        g.rotation.set(0, Math.sin(t * 0.3 + phase) * 0.25, 0)
        break
      case 'headphones':
        g.rotation.set(0.15, t * speed * 0.6, 0.2)
        break
      case 'vinyl':
        g.rotation.set(0.45, t * speed * 2.2, 0.2)
        break
      case 'wave':
        g.rotation.set(0.3, t * speed * 0.5, 0)
        break
      default:
        g.rotation.set(0, t * speed * 0.4, Math.sin(t * speed * 0.8 + phase) * 0.12)
    }
  })

  return (
    <group ref={group} position={[0, y, z]} scale={scale}>
      {shapeFor(type, color, reduced)}
    </group>
  )
}

function CameraRig({ reduced }) {
  const kRef = useRef(SPAN / 4400)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const measure = () => {
      const docH = document.documentElement.scrollHeight
      kRef.current = SPAN / Math.max(docH, 1)
    }
    measure()
    window.addEventListener('resize', measure)
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  useFrame((state) => {
    if (reduced) return
    const targetY = -window.scrollY * kRef.current
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      targetY,
      0.08,
    )
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      mouse.current.x * 0.25,
      0.05,
    )
  })

  return null
}

export default function SceneBackground() {
  const reduced = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 5]} intensity={1.1} color="#ffedc4" />
        <directionalLight position={[-4, -2, -3]} intensity={0.8} color="#f6c6d4" />
        <directionalLight position={[0, -3, 2]} intensity={0.5} color="#bfe6ea" />
        {SHAPES.map((def, i) => (
          <FloatingShape key={i} def={def} index={i} reduced={reduced} />
        ))}
        <CameraRig reduced={reduced} />
      </Canvas>
    </div>
  )
}
