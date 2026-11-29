import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const IVORY = '#f4f0e6'
const EBONY = '#14120f'
const BRASS = '#b08d57'
const BRASS_LIGHT = '#d9b564'
const BRASS_DEEP = '#8f6f3f'
const KEY_WHITE = '#fbf8f0'

const isReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- the grand piano ---------- */

function WhiteKey({ x, z, w }) {
  return (
    <mesh position={[x, 0, z]}>
      <boxGeometry args={[w * 0.92, 0.06, 0.62]} />
      <meshStandardMaterial color={KEY_WHITE} roughness={0.55} />
    </mesh>
  )
}

function BlackKey({ x, z, w }) {
  return (
    <mesh position={[x, 0.05, z - 0.12]}>
      <boxGeometry args={[w * 0.5, 0.09, 0.36]} />
      <meshStandardMaterial color={EBONY} roughness={0.4} />
    </mesh>
  )
}

function Keyboard({ y, z }) {
  const whites = 14
  const w = 1.9 / whites
  const keys = []
  const blackAfter = [0, 1, 3, 4, 5]
  for (let i = 0; i < whites; i += 1) {
    const x = -0.95 + w * (i + 0.5)
    keys.push(<WhiteKey key={`w${i}`} x={x} z={z} w={w} />)
    if (blackAfter.includes(i % 7)) {
      keys.push(<BlackKey key={`b${i}`} x={x + w * 0.5} z={z} w={w} />)
    }
  }
  return <group position={[0, y, 0]}>{keys}</group>
}

function GrandPiano({ paused, pose, dark }) {
  const root = useRef(null)
  const body = dark ? '#4a4132' : EBONY

  useFrame((state) => {
    const g = root.current
    if (!g) return
    const t = state.clock.elapsedTime
    const aspect = state.viewport.width / state.viewport.height
    const narrow = aspect < 1.1
    const targetScale = narrow ? 0.62 : 0.72
    const baseY = narrow ? -1.15 : -1.6
    const baseX = narrow ? 0 : -1.85
    g.scale.setScalar(THREE.MathUtils.lerp(g.scale.x, targetScale, 0.1))
    g.position.x = THREE.MathUtils.lerp(g.position.x, baseX, 0.1)
    if (!paused) g.position.y = baseY + Math.sin(t * 0.7) * 0.05
    else g.position.y = baseY
    g.rotation.y = pose.current.y
    g.rotation.x = pose.current.x
  })

  return (
    <group ref={root} scale={0.92} rotation={[0.12, -0.5, 0]}>
      {/* body / case */}
      <mesh position={[0, 0.02, -0.15]}>
        <boxGeometry args={[2.0, 0.42, 1.55]} />
        <meshStandardMaterial color={body} roughness={0.32} metalness={0.08} />
      </mesh>

      {/* open lid */}
      <group position={[0, 0.24, -0.15]} rotation={[-0.62, 0, 0]}>
        <mesh position={[0, 0.3, 0]}>
          <boxGeometry args={[1.94, 0.04, 1.5]} />
          <meshStandardMaterial color={body} roughness={0.3} metalness={0.12} />
        </mesh>
        <mesh position={[0, 0.31, 0]}>
          <boxGeometry args={[1.7, 0.02, 1.28]} />
          <meshStandardMaterial color={BRASS} roughness={0.45} metalness={0.5} />
        </mesh>
      </group>

      {/* lid prop stick — at the right-hand corner, leaning from the rim up to the lid underside */}
      <mesh position={[0.9, 0.465, 0.181]} rotation={[-0.62, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.021, 0.577, 8]} />
        <meshStandardMaterial color={BRASS_DEEP} roughness={0.4} metalness={0.5} />
      </mesh>

      {/* keyboard bed + keys */}
      <mesh position={[0, 0.0, 0.72]}>
        <boxGeometry args={[2.08, 0.1, 0.9]} />
        <meshStandardMaterial color={body} roughness={0.4} />
      </mesh>
      <Keyboard y={0.07} z={0.82} />

      {/* music desk */}
      <mesh position={[0, 0.42, 0.28]} rotation={[-0.9, 0, 0]}>
        <boxGeometry args={[1.2, 0.02, 0.5]} />
        <meshStandardMaterial color={body} roughness={0.45} />
      </mesh>

      {/* legs */}
      {[
        [-0.82, -0.2, 0.55],
        [0.82, -0.2, 0.55],
        [0, -0.2, -0.72],
      ].map((p, i) => (
        <mesh key={i} position={p}>
          <cylinderGeometry args={[0.06, 0.05, 0.62, 12]} />
          <meshStandardMaterial color={body} roughness={0.4} />
        </mesh>
      ))}

      {/* pedals */}
      {[-0.12, 0, 0.12].map((x) => (
        <mesh key={x} position={[x, -0.42, 0.62]}>
          <boxGeometry args={[0.06, 0.02, 0.16]} />
          <meshStandardMaterial color={BRASS} roughness={0.4} metalness={0.55} />
        </mesh>
      ))}

      {/* brass fallboard trim */}
      <mesh position={[0, 0.19, 0.34]}>
        <boxGeometry args={[2.02, 0.03, 0.02]} />
        <meshStandardMaterial color={BRASS} roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  )
}

/* ---------- floating notation ---------- */

function NoteShape({ color }) {
  return (
    <group>
      <mesh position={[0, -0.16, 0]} scale={[1, 0.78, 1]}>
        <sphereGeometry args={[0.16, 18, 18]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0.13, 0.15, 0]}>
        <cylinderGeometry args={[0.024, 0.024, 0.62, 8]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      <mesh position={[0.25, 0.4, 0]}>
        <boxGeometry args={[0.18, 0.1, 0.03]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </group>
  )
}

function DoubleNote({ color }) {
  return (
    <group>
      {[-0.24, 0.24].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, -0.18, 0]} scale={[1, 0.78, 1]}>
            <sphereGeometry args={[0.14, 16, 16]} />
            <meshStandardMaterial color={color} roughness={0.4} />
          </mesh>
          <mesh position={[0.12, 0.12, 0]}>
            <cylinderGeometry args={[0.024, 0.024, 0.6, 8]} />
            <meshStandardMaterial color={color} roughness={0.4} />
          </mesh>
        </group>
      ))}
      <mesh position={[0.12, 0.44, 0]}>
        <boxGeometry args={[0.72, 0.1, 0.04]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
    </group>
  )
}

function FloatNote({ def, index, paused, dark }) {
  const group = useRef(null)
  const placed = useRef(false)
  const [type, colorKey, xFactor, y, z, scale, speed] = def
  // Keep notes in the outer margins so they never sit on the reading column.
  const edgeFactor = (Math.sign(xFactor) || 1) * (0.64 + Math.abs(xFactor) * 0.36)
  const color =
    colorKey === 'brass'
      ? dark
        ? BRASS_LIGHT
        : BRASS
      : colorKey === 'ink'
        ? dark
          ? IVORY
          : EBONY
        : IVORY
  const phase = index * 1.7

  useFrame((state) => {
    const g = group.current
    if (!g) return
    const aspect = state.viewport.width / state.viewport.height
    const halfW = 0.4142 * (8 - z) * aspect
    const mobileScale = Math.min(1, 0.62 + (aspect / 1.78) * 0.38)

    if (paused) {
      if (!placed.current) {
        g.position.x = (halfW - 0.2) * edgeFactor
        g.scale.setScalar(scale * mobileScale)
        placed.current = true
      }
      return
    }

    const t = state.clock.elapsedTime
    g.position.x = (halfW - 0.2) * edgeFactor
    g.position.y = y + Math.sin(t * speed + phase) * 0.18
    g.scale.setScalar(scale * mobileScale)
    g.rotation.set(0, t * speed * 0.4, Math.sin(t * speed * 0.8 + phase) * 0.12)
  })

  return (
    <group ref={group} position={[0, y, z]} scale={scale}>
      {type === 'double' ? <DoubleNote color={color} /> : <NoteShape color={color} />}
    </group>
  )
}

const SHAPES = [
  ['note', 'brass', -1.0, 1.4, -2, 0.8, 0.22],
  ['double', 'ink', 0.98, -1.6, -1.6, 0.7, 0.26],
  ['note', 'ink', -0.7, 3.6, -3, 0.6, 0.2],
  ['double', 'brass', 0.9, -4.8, -2.4, 0.5, 0.3],
  ['note', 'brass', -1.0, -7.4, -1.6, 0.7, 0.24],
  ['double', 'brass', 1.0, -11.6, -2.8, 0.66, 0.22],
  ['note', 'ink', -0.9, -16.4, -2.2, 0.6, 0.28],
  ['double', 'ink', 0.9, -21.2, -3, 0.62, 0.2],
  ['note', 'ink', 0.55, 2.2, -3.4, 0.5, 0.32],
  ['double', 'brass', -0.5, -2.6, -3.2, 0.48, 0.28],
  ['note', 'brass', 0.72, -6.2, -3.6, 0.55, 0.26],
  ['note', 'ink', -0.95, -9.2, -3.8, 0.44, 0.3],
  ['double', 'ink', 0.5, -13.2, -2.6, 0.5, 0.24],
  ['note', 'brass', -0.6, -14.8, -3.4, 0.52, 0.22],
  ['double', 'brass', -0.85, -18.6, -2.4, 0.46, 0.3],
  ['note', 'ink', 0.82, -19.8, -3.2, 0.5, 0.26],
  ['note', 'brass', 0.35, -23.6, -2.8, 0.42, 0.32],
  ['double', 'ink', -0.45, -25.2, -3.6, 0.44, 0.24],
  ['note', 'brass', 0.2, 5.4, -4.2, 0.4, 0.26],
  ['double', 'ink', -0.3, -0.4, -4.6, 0.38, 0.3],
  ['note', 'ink', 0.75, -3.8, -4.4, 0.42, 0.22],
  ['double', 'brass', -0.72, -5.6, -4.8, 0.36, 0.28],
  ['note', 'brass', 0.25, -8.4, -4.2, 0.4, 0.24],
  ['double', 'ink', -0.6, -10.6, -4.6, 0.38, 0.32],
  ['note', 'ink', 0.68, -12.4, -4.4, 0.4, 0.26],
  ['double', 'brass', -0.25, -17.6, -4.8, 0.36, 0.3],
  ['note', 'brass', 0.55, -22.2, -4.2, 0.38, 0.22],
  ['double', 'ink', -0.8, -24.4, -4.6, 0.34, 0.28],
  ['note', 'ink', 0.15, -26.6, -4.4, 0.36, 0.3],
  ['double', 'brass', 0.9, -27.8, -4, 0.34, 0.24],
]

/* ---------- camera rig ---------- */

function CameraRig({ paused }) {
  const kRef = useRef(26 / 4400)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const measure = () => {
      kRef.current = 26 / Math.max(document.documentElement.scrollHeight, 1)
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
    if (paused) return
    const targetY = -window.scrollY * kRef.current
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.08)
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mouse.current.x * 0.3, 0.05)
    state.camera.lookAt(0, state.camera.position.y * 0.6, 0)
  })

  return null
}

/* ---------- canvas root ---------- */

export default function PianoScene() {
  const paused = useMemo(() => isReduced(), [])
  const pose = useRef({ x: 0, y: 0.3 })
  const drag = useRef({ active: false, lastX: 0, lastY: 0 })
  const [dark, setDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark',
  )

  useEffect(() => {
    const root = document.documentElement
    const sync = () => setDark(root.dataset.theme === 'dark')
    sync()
    const obs = new MutationObserver(sync)
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])

  const onPointerDown = (e) => {
    drag.current.active = true
    drag.current.lastX = e.clientX
    drag.current.lastY = e.clientY
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {
      /* synthetic pointer */
    }
  }

  const onPointerMove = (e) => {
    if (!drag.current.active) return
    const dx = e.clientX - drag.current.lastX
    const dy = e.clientY - drag.current.lastY
    drag.current.lastX = e.clientX
    drag.current.lastY = e.clientY
    pose.current.y += dx * 0.006
    pose.current.x = THREE.MathUtils.clamp(pose.current.x + dy * 0.003, -0.4, 0.5)
  }

  const endDrag = () => {
    drag.current.active = false
  }

  return (
    <div
      aria-hidden='true'
      className='pointer-events-auto fixed inset-0 z-0 cursor-grab touch-pan-y select-none active:cursor-grabbing'
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Canvas
        camera={{ position: [0, 0, 7.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={dark ? 0.7 : 0.95} />
        <directionalLight position={[3, 4, 5]} intensity={dark ? 1.4 : 1.15} color='#fff2d6' />
        <directionalLight position={[-4, -1, -3]} intensity={dark ? 0.5 : 0.7} color='#dfe6ff' />
        <directionalLight position={[0, -3, 2]} intensity={dark ? 0.35 : 0.5} color='#f0d9b5' />
        <GrandPiano paused={paused} pose={pose} dark={dark} />
        {SHAPES.map((def, i) => (
          <FloatNote key={i} def={def} index={i} paused={paused} dark={dark} />
        ))}
        <CameraRig paused={paused} />
      </Canvas>
    </div>
  )
}
