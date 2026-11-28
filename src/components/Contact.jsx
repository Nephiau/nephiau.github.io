import { useReveal } from '../hooks/useReveal'
import { SectionHeader } from './ornaments'

const CONTACTS = [
  {
    id: 'whatsapp',
    tone: 'cyan',
    icon: '/assets/whatsapp.webp',
    label: '0808 9292 3232',
    href: '#',
  },
  {
    id: 'discord',
    tone: 'yellow',
    icon: '/assets/discord.webp',
    label: 'Nephiau',
    href: '#',
  },
  {
    id: 'instagram',
    tone: 'pink',
    icon: '/assets/instagram.webp',
    label: '@raihanzayyannabil',
    href: 'https://www.instagram.com/raihanzayyannabil/',
  },
]

const BOX_TONES = {
  cyan: {
    chip: 'bg-cyan/30',
    border: 'hover:border-cyan-deep',
    glow: 'hover:drop-shadow-[0_0_22px_rgba(169,220,227,0.7)]',
  },
  yellow: {
    chip: 'bg-yellow/30',
    border: 'hover:border-yellow-deep',
    glow: 'hover:drop-shadow-[0_0_22px_rgba(245,218,142,0.7)]',
  },
  pink: {
    chip: 'bg-pink/30',
    border: 'hover:border-pink-deep',
    glow: 'hover:drop-shadow-[0_0_22px_rgba(246,198,208,0.7)]',
  },
}

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Say Hello" title="Contact" tone="pink" />
        <p
          data-reveal
          className="mx-auto mb-14 max-w-md text-center text-sm leading-relaxed text-ink/60 md:mb-20"
        >
          [ A friendly one-liner inviting people to reach out — commissions,
          questions, or just to chat. ]
        </p>
        <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
          {CONTACTS.map((c) => {
            const external = c.href.startsWith('http')
            const t = BOX_TONES[c.tone]
            return (
              <a
                key={c.id}
                href={c.href}
                data-reveal
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className={`group flex w-full max-w-xs flex-col items-center gap-4 rounded-lg border-2 border-ink/15 bg-card px-8 py-10 transition duration-300 hover:-translate-y-1.5 ${t.border} ${t.glow}`}
              >
                <span
                  className={`flex h-20 w-20 items-center justify-center rounded-full ${t.chip}`}
                >
                  <img
                    src={c.icon}
                    alt=""
                    className="h-11 w-11 object-contain transition duration-300 group-hover:scale-110"
                  />
                </span>
                <p className="font-display text-xl text-ink">{c.label}</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
