import { lazy, Suspense } from 'react'
import { useReveal } from '../hooks/useReveal'
import { Bar } from './ornaments'

const CrystalCanvas = lazy(() => import('./CrystalCanvas'))

export default function Hero() {
  const ref = useReveal()

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 pb-24 pt-28 md:grid-cols-2 md:gap-6 md:pt-24">
        <div className="flex flex-col items-start">
          <div data-reveal className="mb-6 flex items-center gap-2">
            <Bar tone="cyan" className="h-1.5 w-8" />
            <Bar tone="yellow" className="h-1.5 w-8" />
            <Bar tone="pink" className="h-1.5 w-8" />
            <span className="ml-2 text-xs uppercase tracking-[0.35em] text-ink/60">
              Portfolio
            </span>
          </div>
          <h1 data-reveal className="font-display text-7xl leading-none text-ink md:text-9xl">
            Nephia
          </h1>
          <p
            data-reveal
            className="mt-5 font-display text-2xl italic text-ink/75 md:text-3xl"
          >
            Front-End Engineer
          </p>
          <p
            data-reveal
            className="mt-6 max-w-md text-sm leading-relaxed text-ink/60 md:text-base"
          >
            [ Short intro — who you are, what you build, and what makes your
            work fun. Two sentences is plenty. ]
          </p>
          <div data-reveal className="mt-10 flex flex-wrap items-center gap-6">
            <a href="#projects" className="btn-outline">
              View Projects
            </a>
            <a
              href="#contact"
              className="text-xs uppercase tracking-[0.25em] text-ink/70 underline decoration-pink underline-offset-8 transition hover:text-ink hover:decoration-pink-deep"
            >
              Get in touch →
            </a>
          </div>
        </div>

        <div data-reveal className="flex flex-col">
          <div className="h-[340px] md:h-[540px]">
            <Suspense fallback={null}>
              <CrystalCanvas />
            </Suspense>
          </div>
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-ink/35">
            drag to spin
          </p>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-cue absolute bottom-8 left-1/2 text-[10px] uppercase tracking-[0.35em] text-ink/50 transition hover:text-ink"
      >
        scroll
      </a>
    </section>
  )
}
