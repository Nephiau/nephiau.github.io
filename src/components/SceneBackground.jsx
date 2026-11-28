import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const PALETTE = {
  cyan: '#a9dce3',
  yellow: '#f5da8e',
  pink: '#f6c6d0',
}

// world units spanned by the full page height (camera maps scroll onto this)
const SPAN = 26

// [type, color, edgeFactor (-1..1), y, z, scale, speed]
const SHAPES = [
  ['torus', 'cyan', -1.0, 1.2, -2, 0.9, 0.22],
  ['pill', 'yellow', 1.0, -1.8, -1.5, 0.75, 0.3],
  ['ico', 'pink', 0.95, 3.4, -3, 0.7, 0.2],
  ['sphere', 'pink', -0.65, -4.6, -2.5, 0.5, 0.34],
  ['torusKnot', 'cyan', 0.9, -8.6, -2.5, 0.5, 0.18],
  ['pill', 'pink', -1.0, -7.0, -1.5, 0.65, 0.26],
  ['ico', 'yellow', -0.95, -11.8, -3, 0.75, 0.22],
  ['torus', 'yellow', 1.0, -14.4, -2, 0.8, 0.24],
  ['sphere', 'cyan', -0.9, -16.8, -2.5, 0.5, 0.3],
  ['pill', 'cyan', 0.88, -19.8, -1.5, 0.6, 0.28],
  ['ico', 'pink', -1.0, -22.6, -3, 0.7, 0.2],
]

function geometryFor(type) {
  switch (type) {
    case 'torus':
      return new THREE.TorusGeometry(0.55, 0.22, 16, 40)
    case 'pill':
      return new THREE.CapsuleGeometry(0.26, 0.72, 8, 20)
    case 'ico':
      return new THREE.IcosahedronGeometry(0.68, 0)
    case 'sphere':
      return new THREE.SphereGeometry(0.48, 24, 24)
    case 'torusKnot':
      return new THREE.TorusKnotGeometry(0.42, 0.15, 120, 20)
    default:
      return new THREE.SphereGeometry(0.5, 24, 24)
  }
}

function FloatingShape({ def, index }) {
  const mesh = useRef(null)
  const [type, colorKey, xFactor, y, z, scale, speed] = def
  const geo = useMemo(() => geometryFor(type), [type])
  const phase = index * 1.7

  useFrame((state) => {
    if (!mesh.current) return
    const t = state.clock.elapsedTime
    mesh.current.rotation.x = t * speed * 0.7 + phase
    mesh.current.rotation.y = t * speed
    mesh.current.rotation.z =
      type === 'pill' ? 0.5 : Math.sin(t * speed * 0.5 + phase) * 0.3
    mesh.current.position.y = y + Math.sin(t * speed + phase) * 0.18
    // hug the screen edge at the shape's own depth so shapes stay clear
    // of the centered content column on wide screens
    const aspect = state.viewport.width / state.viewport.height
    const halfW = 0.4142 * (8 - z) * aspect
    mesh.current.position.x = (halfW - 0.2) * xFactor
    // tone shapes down on narrow screens so they don't crowd the text
    const mobileScale = Math.min(1, 0.6 + (aspect / 1.78) * 0.4)
    mesh.current.scale.setScalar(scale * mobileScale)
  })

  return (
    <mesh ref={mesh} geometry={geo} scale={scale} position={[0, y, z]}>
      <meshStandardMaterial
        color={PALETTE[colorKey]}
        roughness={0.45}
        metalness={0.05}
        flatShading={type === 'ico'}
      />
    </mesh>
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
          <FloatingShape key={i} def={def} index={i} />
        ))}
        <CameraRig reduced={reduced} />
      </Canvas>
    </div>
  )
}
