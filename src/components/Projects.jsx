import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { Bar, SectionHeader } from './ornaments'

const PROJECTS = [
  { tone: 'cyan' },
  { tone: 'yellow' },
  { tone: 'pink' },
  { tone: 'cyan' },
]

const TONES = {
  cyan: {
    bar: 'bg-cyan',
    dash: 'border-cyan-deep/40 group-hover:border-cyan-deep/80',
    back: 'bg-cyan',
  },
  yellow: {
    bar: 'bg-yellow',
    dash: 'border-yellow-deep/40 group-hover:border-yellow-deep/80',
    back: 'bg-yellow',
  },
  pink: {
    bar: 'bg-pink',
    dash: 'border-pink-deep/40 group-hover:border-pink-deep/80',
    back: 'bg-pink',
  },
}

function ProjectCard({ tone }) {
  const t = TONES[tone]
  const [flipped, setFlipped] = useState(false)

  return (
    <article
      data-reveal
      tabIndex={0}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onFocus={() => setFlipped(true)}
      onBlur={() => setFlipped(false)}
      onClick={() => setFlipped((v) => !v)}
      className="group relative cursor-pointer perspective-[1400px] transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(59,56,68,0.14)]"
    >
      <div
        className={`relative aspect-[4/5] w-full transform-3d md:aspect-[4/3] motion-safe:transition-transform motion-safe:duration-700 ${
          flipped ? 'rotate-y-180' : ''
        } md:group-hover:rotate-y-180`}
      >
        {/* front */}
        <div className="absolute inset-0 flex flex-col border-2 border-ink/15 bg-card p-5 backface-hidden">
          <Bar tone={tone} className="h-1.5 w-12" />
          <div
            className={`mt-5 flex flex-1 flex-col items-center justify-center gap-2 border-2 border-dashed text-ink/40 transition group-hover:text-ink/60 ${t.dash}`}
          >
            <span className="font-display text-xl tracking-[0.25em]">
              IMAGE HERE
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em]">
              project screenshot
            </span>
          </div>
          <div className="mt-4 flex items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl text-ink">[ Project Title ]</h3>
            <span className="text-[10px] uppercase tracking-[0.25em] text-ink/40">
              flip ↻
            </span>
          </div>
        </div>

        {/* back */}
        <div
          className={`absolute inset-0 flex rotate-y-180 flex-col gap-4 border-2 border-accent-ink/25 p-6 backface-hidden ${t.back}`}
        >
          <Bar tone="accentInk" className="h-1.5 w-12 opacity-60" />
          <h3 className="font-display text-2xl text-accent-ink">
            [ Project Title ]
          </h3>
          <p className="text-sm leading-relaxed text-accent-ink/75">
            [ Details for this project — what problem it solves, how it was
            built, and what you learned. This longer text lives on the back of
            the card. ]
          </p>
          <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em] text-accent-ink/70">
            <span className="border border-accent-ink/30 px-2 py-1">
              [ stack ]
            </span>
            <span className="border border-accent-ink/30 px-2 py-1">
              [ stack ]
            </span>
            <span className="border border-accent-ink/30 px-2 py-1">
              [ stack ]
            </span>
          </div>
          <div className="mt-auto flex gap-6 pt-2 text-xs uppercase tracking-[0.2em]">
            <a
              href="#"
              onClick={(e) => e.stopPropagation()}
              className="text-accent-ink underline underline-offset-4 transition hover:opacity-60"
            >
              Live ↗
            </a>
            <a
              href="#"
              onClick={(e) => e.stopPropagation()}
              className="text-accent-ink underline underline-offset-4 transition hover:opacity-60"
            >
              Source ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const ref = useReveal()

  return (
    <section id="projects" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Selected Work" title="Projects" tone="yellow" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={i} tone={p.tone} />
          ))}
        </div>
      </div>
    </section>
  )
}
