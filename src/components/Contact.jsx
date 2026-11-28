import { useReveal } from '../hooks/useReveal'
import { Bar } from './ornaments'

const CONTACTS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    tone: 'cyan',
    icon: '/assets/whatsapp.webp',
    label: '0808 9292 3232',
    href: '#',
  },
  {
    id: 'discord',
    name: 'Discord',
    tone: 'yellow',
    icon: '/assets/discord.webp',
    label: 'Nephiau',
    href: '#',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    tone: 'pink',
    icon: '/assets/instagram.webp',
    label: '@raihanzayyannabil',
    href: 'https://www.instagram.com/raihanzayyannabil/',
  },
]

const ROW_TONES = {
  cyan: {
    chip: 'bg-cyan/30',
    border: 'hover:border-cyan-deep',
    glow: 'hover:drop-shadow-[0_0_22px_rgba(169,220,227,0.45)]',
  },
  yellow: {
    chip: 'bg-yellow/30',
    border: 'hover:border-yellow-deep',
    glow: 'hover:drop-shadow-[0_0_22px_rgba(245,218,142,0.45)]',
  },
  pink: {
    chip: 'bg-pink/30',
    border: 'hover:border-pink-deep',
    glow: 'hover:drop-shadow-[0_0_22px_rgba(246,198,208,0.45)]',
  },
}

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        {/* statement */}
        <div>
          <div data-reveal className="mb-5 flex items-center gap-3">
            <Bar tone="pink" className="h-1.5 w-10" />
            <span className="text-xs uppercase tracking-[0.35em] text-ink/60">
              Say Hello
            </span>
            <Bar tone="pink" className="h-1.5 w-10" />
          </div>
          <h2
            data-reveal
            className="font-display text-4xl leading-tight text-ink md:text-6xl"
          >
            Let's make
            <br />
            something <span className="italic text-pink-deep">fun</span>.
          </h2>
          <p
            data-reveal
            className="mt-5 max-w-md text-sm leading-relaxed text-ink/60 md:text-base"
          >
            [ A line or two about what people can reach out for — commissions,
            collabs, or just to talk shop. ]
          </p>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#" className="btn-outline">
              Email me ↗
            </a>
            <span className="text-xs tracking-[0.2em] text-ink/40">
              [ wire this to your email ]
            </span>
          </div>
        </div>

        {/* channels */}
        <div>
          <div className="space-y-4">
            {CONTACTS.map((c) => {
              const external = c.href.startsWith('http')
              const t = ROW_TONES[c.tone]
              return (
                <a
                  key={c.id}
                  href={c.href}
                  data-reveal
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className={`group flex items-center gap-5 border-2 border-ink/15 bg-card px-5 py-4 transition duration-300 hover:-translate-y-1 ${t.border} ${t.glow}`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${t.chip}`}
                  >
                    <img
                      src={c.icon}
                      alt=""
                      className="h-7 w-7 object-contain transition duration-300 group-hover:scale-110"
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] uppercase tracking-[0.3em] text-ink/50">
                      {c.name}
                    </span>
                    <span className="block truncate font-display text-xl text-ink">
                      {c.label}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-lg text-ink/40 transition duration-300 group-hover:translate-x-1 group-hover:text-ink"
                  >
                    ↗
                  </span>
                </a>
              )
            })}
          </div>
          <div
            data-reveal
            className="mt-6 flex items-center gap-3 text-xs tracking-[0.15em] text-ink/50"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan" />
            usually replies within [ a day ]
          </div>
        </div>
      </div>
    </section>
  )
}
