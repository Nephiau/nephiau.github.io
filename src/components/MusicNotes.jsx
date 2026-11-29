import { useEffect, useRef } from 'react'
import { animate, reduceMotion, stagger } from '../lib/motion'

const GLYPHS = ['♪', '♫', '♩', '♬', '𝄞', '♭', '♯', '♮', '𝄢']

/* A handful of note glyphs drifting on staff lines. anime.js drives the motion. */
export default function MusicNotes({ count = 14, className = '' }) {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || reduceMotion()) return
    const notes = root.querySelectorAll('[data-note]')
    if (!notes.length) return

    const anims = []
    notes.forEach((el, i) => {
      const drift = 18 + (i % 4) * 7
      const sway = 10 + (i % 3) * 6
      anims.push(
        animate(el, {
          translateY: [0, -drift, 0],
          translateX: [0, sway, -sway, 0],
          rotate: [-6 + (i % 5) * 3, 6 - (i % 5) * 3],
          opacity: [0.35, 1, 0.35],
          duration: 4200 + (i % 5) * 900,
          loop: true,
          alternate: true,
          ease: 'inOutSine',
          delay: stagger(220),
        }),
      )
    })

    return () => anims.forEach((a) => a.revert())
  }, [count])

  const notes = Array.from({ length: count }, (_, i) => {
    const glyph = GLYPHS[i % GLYPHS.length]
    const left = 6 + ((i * 61) % 88)
    const top = 8 + ((i * 37) % 82)
    const size = 20 + ((i * 13) % 34)
    const accent = i % 4 === 0
    return (
      <span
        key={i}
        data-note
        aria-hidden='true'
        className={`absolute select-none ${accent ? 'text-accent-deep' : 'text-ink/80'}`}
        style={{
          left: `${left}%`,
          top: `${top}%`,
          fontSize: `${size}px`,
          lineHeight: 1,
          willChange: 'transform, opacity',
        }}
      >
        {glyph}
      </span>
    )
  })

  return (
    <div
      ref={rootRef}
      aria-hidden='true'
      className={`music-sheet relative overflow-hidden border border-rule ${className}`}
    >
      <div className='staff absolute inset-0 px-4 py-6' aria-hidden='true'>
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} />
        ))}
      </div>
      {notes}
    </div>
  )
}
