import { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import { useReveal } from '../hooks/useReveal'
import { CircleTag, SectionHeader } from './ornaments'

const CARDS = [
  {
    id: 'experience',
    label: 'Experience',
    sub: 'Career Journey',
    body: '[ Your journey so far — school, self-taught milestones, internships, freelance work. A short list works great. ]',
  },
  {
    id: 'capability',
    label: 'Capability',
    sub: 'Technical Skill',
    icons: ['html2.webp', 'css.png', 'javascript.png', 'react.png'],
    body: '[ The stack you are comfortable shipping with, and how you use it. ]',
  },
  {
    id: 'mastery',
    label: 'Mastery',
    sub: 'Specialty Sector',
    icons: ['UIUX.webp', 'frontend.webp', 'design.webp'],
    body: '[ What you specialize in — UI/UX, front-end engineering, visual design. ]',
  },
]

function Panel({ card }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    animate(ref.current, {
      opacity: [0, 1],
      translateY: [-10, 0],
      duration: 450,
      ease: 'outQuad',
    })
  }, [])

  return (
    <div
      ref={ref}
      className="mt-6 w-full border-2 border-gold/50 bg-purple-deep/40 p-5 text-sm leading-relaxed text-gold/80"
    >
      <p>{card.body}</p>
      {card.icons && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          {card.icons.map((icon) => (
            <img
              key={icon}
              src={`/assets/${icon}`}
              alt={icon.replace(/\.[a-z]+$/, '')}
              className="h-10 w-10 object-contain"
            />
          ))}
        </div>
      )}
    </div>
  )
}

function AboutCard({ card, open, onToggle }) {
  return (
    <div data-reveal className="flex w-full flex-col items-center">
      <CircleTag label={card.label} active={open} onClick={onToggle} />
      <div className="mt-5 bg-gold px-4 py-1.5 text-center text-[11px] font-medium uppercase tracking-[0.25em] text-purple">
        {card.sub}
      </div>
      {open && <Panel card={card} />}
    </div>
  )
}

export default function About() {
  const ref = useReveal()
  const [open, setOpen] = useState(null)

  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Personal Insight" title="About Me" />
        <p
          data-reveal
          className="mx-auto mb-14 max-w-xl text-center text-sm leading-relaxed text-gold/70 md:mb-20 md:text-base"
        >
          [ One sentence about what drives your work — the circles below open
          up for details. ]
        </p>
        <div className="grid grid-cols-1 items-start gap-14 md:grid-cols-3 md:gap-8">
          {CARDS.map((card) => (
            <AboutCard
              key={card.id}
              card={card}
              open={open === card.id}
              onToggle={() => setOpen(open === card.id ? null : card.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
