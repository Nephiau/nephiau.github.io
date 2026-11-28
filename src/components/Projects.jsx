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
    link: 'decoration-cyan-deep/50 hover:decoration-cyan-deep',
  },
  yellow: {
    bar: 'bg-yellow',
    dash: 'border-yellow-deep/40 group-hover:border-yellow-deep/80',
    link: 'decoration-yellow-deep/50 hover:decoration-yellow-deep',
  },
  pink: {
    bar: 'bg-pink',
    dash: 'border-pink-deep/40 group-hover:border-pink-deep/80',
    link: 'decoration-pink-deep/50 hover:decoration-pink-deep',
  },
}

function ProjectCard({ tone }) {
  const t = TONES[tone]
  return (
    <article
      data-reveal
      className="group flex flex-col border-2 border-ink/15 bg-card transition duration-300 hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_14px_34px_rgba(59,56,68,0.12)]"
    >
      <div
        className={`mx-5 mt-5 flex aspect-[16/10] flex-col items-center justify-center gap-2 border-2 border-dashed text-ink/40 transition ${t.dash} group-hover:text-ink/60`}
      >
        <span className="font-display text-xl tracking-[0.25em]">
          IMAGE HERE
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em]">
          project screenshot
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Bar tone={tone} className="h-1.5 w-12" />
        <h3 className="font-display text-2xl text-ink">[ Project Title ]</h3>
        <p className="text-sm leading-relaxed text-ink/60">
          [ One or two lines: what this project does, what you built it with,
          and anything you're proud of. ]
        </p>
        <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em] text-ink/60">
          <span className="border border-ink/20 px-2 py-1">[ stack ]</span>
          <span className="border border-ink/20 px-2 py-1">[ stack ]</span>
          <span className="border border-ink/20 px-2 py-1">[ stack ]</span>
        </div>
        <div className="mt-auto flex gap-6 pt-3 text-xs uppercase tracking-[0.2em]">
          <a
            href="#"
            className={`text-ink/70 underline underline-offset-4 transition hover:text-ink ${t.link}`}
          >
            Live ↗
          </a>
          <a
            href="#"
            className={`text-ink/70 underline underline-offset-4 transition hover:text-ink ${t.link}`}
          >
            Source ↗
          </a>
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
