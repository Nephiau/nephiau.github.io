import { useEffect, useRef } from 'react'
import { revealOnView } from '../lib/motion'

export function Meta({ children, className = '' }) {
  return <span className={`meta ${className}`}>{children}</span>
}

export function Datum({ children, className = '' }) {
  return <span className={`datum ${className}`}>{children}</span>
}

export function Stamp({ children, className = '' }) {
  return <span className={`stamp ${className}`}>{children}</span>
}

export function SectionHead({ title, figure, action }) {
  return (
    <div className='border-t-[1.5px] border-ink'>
      <div className='flex flex-wrap items-end justify-between gap-x-6 gap-y-2 pb-6 pt-4'>
        <h2 className='font-serif text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.0] tracking-[-0.018em] text-ink'>
          {title}
        </h2>
        <div className='flex items-baseline gap-6'>
          {action}
          {figure ? <span className='text-[13px] text-ink-soft'>{figure}</span> : null}
        </div>
      </div>
    </div>
  )
}

/* A five-line staff used as a quiet divider between sections. */
export function StaffDivider({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => revealOnView(ref.current, 'span', { y: 0, scaleFrom: 0, staggerMs: 90 }), [])

  return (
    <div ref={ref} className={`staff staff-wrap ${className}`} aria-hidden='true'>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}

const WHITE_KEYS = ['C', 'D', 'E', 'F', 'G', 'A', 'B']
const BLACK_AFTER = { C: true, D: true, F: true, G: true, A: true }

/* Static, decorative keyboard strip used as a structural rule. */
export function PianoRule({ octaves = 4, className = '' }) {
  const keys = []
  for (let o = 0; o < octaves; o += 1) {
    WHITE_KEYS.forEach((name) => {
      keys.push(
        <div key={`${o}-${name}`} className='wk'>
          {BLACK_AFTER[name] ? <span className='bk' /> : null}
        </div>,
      )
    })
  }
  return (
    <div className={`piano-rule ${className}`} aria-hidden='true'>
      {keys}
    </div>
  )
}
