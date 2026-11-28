import { useReveal } from '../hooks/useReveal'
import { SectionHeader } from './ornaments'

const PROJECTS = [0, 1, 2, 3]

function ProjectCard() {
  return (
    <article
      data-reveal
      className="group flex flex-col border-2 border-gold/50 bg-purple-deep/40 transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:drop-shadow-[0_0_22px_rgba(237,220,167,0.28)]"
    >
      <div className="mx-5 mt-5 flex aspect-[16/10] flex-col items-center justify-center gap-2 border-2 border-dashed border-gold/40 text-gold/50 transition group-hover:border-gold/60">
        <span className="font-display text-xl tracking-[0.25em]">
          IMAGE HERE
        </span>
        <span className="text-[10px] uppercase tracking-[0.3em]">
          project screenshot
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-2xl">[ Project Title ]</h3>
        <p className="text-sm leading-relaxed text-gold/70">
          [ One or two lines: what this project does, what you built it with,
          and anything you're proud of. ]
        </p>
        <div className="flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em] text-gold/60">
          <span className="border border-gold/40 px-2 py-1">[ stack ]</span>
          <span className="border border-gold/40 px-2 py-1">[ stack ]</span>
          <span className="border border-gold/40 px-2 py-1">[ stack ]</span>
        </div>
        <div className="mt-auto flex gap-6 pt-3 text-xs uppercase tracking-[0.2em]">
          <a
            href="#"
            className="underline decoration-gold/40 underline-offset-4 transition hover:text-gold hover:decoration-gold"
          >
            Live ↗
          </a>
          <a
            href="#"
            className="underline decoration-gold/40 underline-offset-4 transition hover:text-gold hover:decoration-gold"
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
        <SectionHeader kicker="Selected Work" title="Projects" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
          {PROJECTS.map((n) => (
            <ProjectCard key={n} />
          ))}
        </div>
      </div>
    </section>
  )
}
