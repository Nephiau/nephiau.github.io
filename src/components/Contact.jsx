import { useReveal } from '../hooks/useReveal'
import { SectionHeader } from './ornaments'

const CONTACTS = [
  {
    id: 'whatsapp',
    icon: '/assets/whatsapp.webp',
    label: '0808 9292 3232',
    href: '#',
  },
  {
    id: 'discord',
    icon: '/assets/discord.webp',
    label: 'Nephiau',
    href: '#',
  },
  {
    id: 'instagram',
    icon: '/assets/instagram.webp',
    label: '@raihanzayyannabil',
    href: 'https://www.instagram.com/raihanzayyannabil/',
  },
]

export default function Contact() {
  const ref = useReveal()

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader kicker="Say Hello" title="Contact" />
        <p
          data-reveal
          className="mx-auto mb-14 max-w-md text-center text-sm leading-relaxed text-gold/70 md:mb-20"
        >
          [ A friendly one-liner inviting people to reach out — commissions,
          questions, or just to chat. ]
        </p>
        <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
          {CONTACTS.map((c) => {
            const external = c.href.startsWith('http')
            return (
              <a
                key={c.id}
                href={c.href}
                data-reveal
                target={external ? '_blank' : undefined}
                rel={external ? 'noreferrer' : undefined}
                className="group flex w-full max-w-xs flex-col items-center gap-4 rounded-lg border-2 border-gold/60 px-8 py-10 transition duration-300 hover:-translate-y-1.5 hover:border-gold hover:drop-shadow-[0_0_22px_rgba(237,220,167,0.3)]"
              >
                <img
                  src={c.icon}
                  alt=""
                  className="h-14 w-14 object-contain transition duration-300 group-hover:scale-110"
                />
                <p className="font-display text-xl">{c.label}</p>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
