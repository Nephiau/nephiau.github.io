import { useReveal } from '../hooks/useReveal'
import { Bar, SectionHeader } from './ornaments'

const GLYPH_TONES = {
  cyan: 'text-cyan-deep',
  yellow: 'text-yellow-deep',
  pink: 'text-pink-deep',
}

const DOT_TONES = {
  cyan: 'bg-cyan',
  yellow: 'bg-yellow',
  pink: 'bg-pink',
}

const TILE_TONES = {
  cyan: 'hover:border-cyan-deep hover:drop-shadow-[0_0_18px_rgba(169,220,227,0.55)]',
  yellow: 'hover:border-yellow-deep hover:drop-shadow-[0_0_18px_rgba(245,218,142,0.55)]',
  pink: 'hover:border-pink-deep hover:drop-shadow-[0_0_18px_rgba(246,198,208,0.55)]',
}

const FACTS = [
  { k: '[ Based in ]', v: '[ City, Country ]' },
  { k: '[ Experience ]', v: '[ X years ]' },
  { k: '[ Currently ]', v: '[ Open to work ]' },
]

const EXPERIENCE = [
  {
    period: '[ 2023 — Present ]',
    role: '[ Front-End Developer — Company ]',
    desc: '[ One line about what you do there and what you shipped. ]',
    tone: 'cyan',
  },
  {
    period: '[ 2022 — 2023 ]',
    role: '[ Freelance Web Developer ]',
    desc: '[ One line about the clients you helped and the sites you built. ]',
    tone: 'yellow',
  },
  {
    period: '[ 2021 — 2022 ]',
    role: '[ Learned the craft ]',
    desc: '[ One line about how you got into front-end development. ]',
    tone: 'pink',
  },
]

const SKILLS = [
  { icon: 'html2.webp', label: 'HTML' },
  { icon: 'css.png', label: 'CSS' },
  { icon: 'javascript.png', label: 'JavaScript' },
  { icon: 'react.png', label: 'React' },
]

const MASTERY = [
  {
    icon: 'UIUX.webp',
    label: 'UI/UX',
    tone: 'cyan',
    desc: '[ Interfaces that feel as good as they look. ]',
  },
  {
    icon: 'frontend.webp',
    label: 'Front-End',
    tone: 'yellow',
    desc: '[ Pixel-faithful, performant builds. ]',
  },
  {
    icon: 'design.webp',
    label: 'Design',
    tone: 'pink',
    desc: '[ From moodboard to polished visual system. ]',
  },
]

function SubHead({ num, title, tone }) {
  return (
    <div data-reveal className="mb-8 flex items-center gap-4">
      <span className={`font-display text-2xl italic ${GLYPH_TONES[tone]}`}>
        {num}
      </span>
      <Bar tone={tone} className="h-1.5 w-10" />
      <h3 className="font-display text-2xl text-ink md:text-3xl">{title}</h3>
      <span className="h-px flex-1 bg-ink/15" />
    </div>
  )
}

export default function About() {
  const ref = useReveal()

  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Personal Insight" title="About Me" tone="cyan" />
        <p
          data-reveal
          className="mx-auto mb-16 max-w-xl text-center text-sm leading-relaxed text-ink/60 md:mb-20 md:text-base"
        >
          [ One sentence about what drives your work. ]
        </p>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* portrait + quick facts */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div data-reveal className="border-2 border-ink/15 bg-card p-4">
              <div className="flex aspect-[4/5] flex-col items-center justify-center gap-2 border-2 border-dashed border-ink/30 text-ink/40">
                <span className="font-display text-xl tracking-[0.25em]">
                  PORTRAIT HERE
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em]">
                  4:5 photo of you
                </span>
              </div>
            </div>
            <div
              data-reveal
              className="mt-6 space-y-3 border-2 border-ink/15 bg-card p-5"
            >
              {FACTS.map((f) => (
                <div
                  key={f.k}
                  className="flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="text-ink/50">{f.k}</span>
                  <span className="text-right">{f.v}</span>
                </div>
              ))}
            </div>
          </aside>

          {/* numbered dossier blocks */}
          <div className="space-y-16 lg:col-span-7">
            <div>
              <SubHead num="01" title="Experience" tone="cyan" />
              <ol className="ml-2 space-y-10 border-l-2 border-ink/15 pl-8">
                {EXPERIENCE.map((e) => (
                  <li key={e.role} data-reveal className="relative">
                    <span
                      className={`absolute -left-[41px] top-1.5 h-4 w-4 rounded-full ring-4 ring-paper ${DOT_TONES[e.tone]}`}
                    />
                    <p className="text-xs uppercase tracking-[0.25em] text-ink/50">
                      {e.period}
                    </p>
                    <h4 className="mt-1.5 font-display text-xl text-ink">
                      {e.role}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-ink/60">
                      {e.desc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <SubHead num="02" title="Capability" tone="yellow" />
              <div data-reveal className="flex flex-wrap gap-3">
                {SKILLS.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-2.5 border-2 border-ink/15 bg-card px-4 py-2.5 transition duration-300 hover:-translate-y-1 hover:border-ink/35"
                  >
                    <img
                      src={`/assets/${s.icon}`}
                      alt={s.label}
                      className="h-6 w-6 object-contain"
                    />
                    <span className="text-sm">{s.label}</span>
                  </div>
                ))}
                <div className="flex items-center border-2 border-dashed border-ink/25 px-4 py-2.5 text-sm text-ink/40 transition hover:border-ink/40 hover:text-ink/60">
                  [ more skills ]
                </div>
              </div>
            </div>

            <div>
              <SubHead num="03" title="Mastery" tone="pink" />
              <div className="grid gap-4 sm:grid-cols-3">
                {MASTERY.map((m) => (
                  <div
                    key={m.label}
                    data-reveal
                    className={`border-2 border-ink/15 bg-card p-5 transition duration-300 hover:-translate-y-1.5 ${TILE_TONES[m.tone]}`}
                  >
                    <img
                      src={`/assets/${m.icon}`}
                      alt={m.label}
                      className="h-10 w-10 object-contain"
                    />
                    <h4 className="mt-4 font-display text-xl text-ink">
                      {m.label}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink/60">
                      {m.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
