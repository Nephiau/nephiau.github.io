import { useEffect, useRef } from 'react'
import { reduceMotion } from '../lib/motion'

const GLYPHS = ['♪', '♫', '♩', '♬', '♭', '♯']
const MAX = 26
const LIFE = 1100

/**
 * A trail of fading musical-note glyphs that follows the pointer.
 * Canvas-based, no dependencies. Disabled on touch and for reduced motion.
 */
export default function CursorTrail() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (reduceMotion()) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const notes = []
    const pointer = { x: 0, y: 0, px: 0, py: 0, active: false }
    let lastEmit = 0
    let raf = 0

    const onMove = (e) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      if (!pointer.active) {
        pointer.px = e.clientX
        pointer.py = e.clientY
        pointer.active = true
      }
    }
    const onLeave = () => {
      pointer.active = false
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    const palette = () => {
      const dark = document.documentElement.dataset.theme === 'dark'
      return dark ? '217, 181, 100' : '143, 111, 63'
    }

    const tick = (now) => {
      const age = now - lastEmit
      const dx = pointer.x - pointer.px
      const dy = pointer.y - pointer.py
      const speed = Math.hypot(dx, dy)

      if (pointer.active && speed > 1.2 && age > 42) {
        notes.push({
          x: pointer.x + (Math.random() - 0.5) * 10,
          y: pointer.y + (Math.random() - 0.5) * 10,
          vx: -dx * 0.06 + (Math.random() - 0.5) * 0.5,
          vy: -dy * 0.06 - 0.35 - Math.random() * 0.4,
          rot: (Math.random() - 0.5) * 0.7,
          vr: (Math.random() - 0.5) * 0.02,
          size: 14 + Math.random() * 12,
          born: now,
          glyph: GLYPHS[(Math.random() * GLYPHS.length) | 0],
        })
        lastEmit = now
        pointer.px = pointer.x
        pointer.py = pointer.y
        if (notes.length > MAX) notes.shift()
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      const rgb = palette()

      for (let i = notes.length - 1; i >= 0; i -= 1) {
        const n = notes[i]
        const t = (now - n.born) / LIFE
        if (t >= 1) {
          notes.splice(i, 1)
          continue
        }
        const alpha = Math.max(0, 1 - t) * 0.85
        n.x += n.vx
        n.y += n.vy
        n.vy += 0.012
        n.rot += n.vr

        ctx.save()
        ctx.translate(n.x, n.y)
        ctx.rotate(n.rot)
        ctx.globalAlpha = alpha
        ctx.fillStyle = `rgb(${rgb})`
        ctx.font = `${n.size}px "Instrument Serif", Georgia, serif`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(n.glyph, 0, 0)
        ctx.restore()
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className='pointer-events-none fixed inset-0 z-30'
    />
  )
}
