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
          <div data-reveal className="mb-6 flex items-center gap-3">
            <Bar className="h-1.5 w-14" />
            <span className="text-xs uppercase tracking-[0.35em] text-gold/80">
              Portfolio
            </span>
          </div>
          <h1 data-reveal className="font-display text-7xl leading-none md:text-9xl">
            Nephia
          </h1>
          <p
            data-reveal
            className="mt-5 font-display text-2xl italic text-gold/90 md:text-3xl"
          >
            Front-End Engineer
          </p>
          <p
            data-reveal
            className="mt-6 max-w-md text-sm leading-relaxed text-gold/70 md:text-base"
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
              className="text-xs uppercase tracking-[0.25em] text-gold/80 underline decoration-gold/50 underline-offset-8 transition hover:text-gold hover:decoration-gold"
            >
              Get in touch →
            </a>
          </div>
        </div>

        <div data-reveal className="h-[340px] md:h-[540px]">
          <Suspense fallback={null}>
            <CrystalCanvas />
          </Suspense>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-cue absolute bottom-8 left-1/2 text-[10px] uppercase tracking-[0.35em] text-gold/60 transition hover:text-gold"
      >
        scroll
      </a>
    </section>
  )
}
