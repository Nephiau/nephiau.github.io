import { useEffect, useRef, useState } from 'react'
import { reduceMotion } from '../lib/motion'
import { startMusic } from '../lib/audio'

/* A short melody written left-to-right: staffStep counted up from the bottom line. */
const LINE = [
  { step: 2, kind: 'quarter' },
  { step: 3, kind: 'eighth' },
  { step: 4, kind: 'quarter' },
  { step: 2, kind: 'half' },
  { step: 5, kind: 'eighth' },
  { step: 4, kind: 'quarter' },
  { step: 1, kind: 'quarter' },
  { step: 3, kind: 'half' },
  { step: 0, kind: 'quarter' },
  { step: 2, kind: 'eighth' },
  { step: 6, kind: 'quarter' },
  { step: 4, kind: 'quarter' },
]

const STEP = 22 // vertical gap between staff lines
const STAFF_LINES = 5
const STAFF_H = STEP * (STAFF_LINES - 1)
const TOP = 92
const BOTTOM = 34
const LEFT = 84
const NOTE_GAP = 34
const NOTE_STEP_MS = 150
const OUTRO_MS = 3500

function NoteGlyph({ x, y, kind, index, playing }) {
  return (
    <g
      className={`intro-note ${playing ? 'is-playing' : ''}`}
      style={{ animationDelay: `${index * NOTE_STEP_MS}ms` }}
      transform={`translate(${x} ${y})`}
    >
      {kind === 'half' ? (
        <ellipse cx={0} cy={0} rx={6.2} ry={4.6} transform='rotate(-22)' fill='none' stroke='currentColor' strokeWidth='1.3' />
      ) : (
        <ellipse cx={0} cy={0} rx={6.2} ry={4.6} transform='rotate(-22)' fill='currentColor' />
      )}
      {kind !== 'whole' && (
        <line x1={5.4} y1={-1} x2={5.4} y2={-30} stroke='currentColor' strokeWidth='1.4' />
      )}
      {kind === 'eighth' && (
        <path d='M5.4 -30 q 9 2 7 11 q 1 -7 -7 -7 z' fill='currentColor' />
      )}
    </g>
  )
}

export default function IntroScreen({ onDone }) {
  const [started, setStarted] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const doneRef = useRef(false)

  const finish = () => {
    if (doneRef.current) return
    doneRef.current = true
    onDone?.()
  }

  /* The click is the user gesture that unlocks audio, so the track and the
     notes begin together, then the screen hands over to the site. */
  const begin = () => {
    if (started) return
    setStarted(true)
    startMusic()
    setLeaving(true)
    window.setTimeout(finish, reduceMotion() ? 600 : OUTRO_MS)
  }

  useEffect(() => () => window.clearTimeout(), [])

  const rightEdge = LEFT + (LINE.length - 1) * NOTE_GAP + 26
  const viewW = rightEdge + 26
  const viewH = TOP + STAFF_H + BOTTOM

  return (
    <div
      className={`intro-screen fixed inset-0 z-[100] flex flex-col items-center justify-center bg-paper ${
        leaving ? 'is-leaving' : ''
      }`}
    >
      <div className='mb-8 text-center'>
        <p className='font-brand text-[clamp(1.4rem,3.6vw,2.1rem)] font-semibold tracking-[-0.03em] leading-none text-ink'>
          Welcome
        </p>
        <p className='mt-2 text-[12.5px] text-ink-soft'>
          {started ? 'playing the first line…' : 'a blank sheet, ready when you are'}
        </p>
      </div>

      <svg
        viewBox={`0 0 ${viewW} ${viewH}`}
        className='text-ink overflow-visible'
        style={{ width: `min(${viewW}px, 88vw)` }}
        role='img'
        aria-label='A staff waiting to be written'
      >
        {Array.from({ length: STAFF_LINES }, (_, i) => (
          <line
            key={i}
            className='intro-line'
            style={{ animationDelay: `${i * 55}ms` }}
            x1={20}
            y1={TOP + i * STEP}
            x2={viewW - 20}
            y2={TOP + i * STEP}
            stroke='currentColor'
            strokeWidth='1'
            opacity='0.35'
          />
        ))}

        <text
          className='intro-clef'
          x={26}
          y={TOP + STEP * 3.5}
          fontSize='72'
          fill='currentColor'
          opacity='0.85'
        >
          𝄞
        </text>

        {LINE.map((n, i) => (
          <NoteGlyph
            key={i}
            x={LEFT + i * NOTE_GAP}
            y={TOP + (STAFF_LINES - 1 - n.step) * STEP}
            kind={n.kind}
            index={i}
            playing={started}
          />
        ))}
      </svg>

      {!started ? (
        <button
          type='button'
          onClick={begin}
          className='group mt-10 inline-flex items-center gap-3 border border-ink px-6 py-3 text-[13px] font-medium tracking-[-0.005em] text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper'
        >
          <span aria-hidden='true' className='text-[15px] leading-none'>
            ♪
          </span>
          Play
        </button>
      ) : (
        <div className='mt-10 h-px w-[min(320px,70vw)] overflow-hidden bg-rule'>
          <div className='intro-bar-fill h-full bg-ink' />
        </div>
      )}

      {!started ? (
        <p className='mt-4 text-[12px] text-ink-soft'>with sound</p>
      ) : null}
    </div>
  )
}
