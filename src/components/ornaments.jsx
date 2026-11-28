const BG_TONES = {
  ink: 'bg-ink',
  accentInk: 'bg-accent-ink',
  cyan: 'bg-cyan',
  yellow: 'bg-yellow',
  pink: 'bg-pink',
}

const GLYPH_TONES = {
  cyan: 'text-cyan-deep',
  yellow: 'text-yellow-deep',
  pink: 'text-pink-deep',
}

export function Bar({ tone = 'ink', className = '', ...rest }) {
  return <div className={`h-2 ${BG_TONES[tone]} ${className}`} {...rest} />
}

export function Line({ tone = 'ink', className = '', ...rest }) {
  return <div className={`h-[3px] ${BG_TONES[tone]} ${className}`} {...rest} />
}

export function Divider({ tone = 'cyan' }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-5 px-[6vw] py-16">
      <span className="h-px flex-1 bg-ink/15" />
      <span className={`font-display text-lg tracking-[0.4em] ${GLYPH_TONES[tone]}`}>
        =====
      </span>
      <span className="h-px flex-1 bg-ink/15" />
    </div>
  )
}

export function SectionHeader({ kicker, title, tone = 'cyan' }) {
  return (
    <header className="mb-14 flex flex-col items-center text-center md:mb-20">
      <div data-reveal className="mb-4 flex items-center gap-3">
        <Bar tone={tone} className="h-1.5 w-10" />
        <span className="text-xs uppercase tracking-[0.35em] text-ink/60">
          {kicker}
        </span>
        <Bar tone={tone} className="h-1.5 w-10" />
      </div>
      <h2 data-reveal className="font-display text-4xl text-ink md:text-5xl">
        {title}
      </h2>
      <Line data-reveal tone={tone} className="mt-5 w-44" />
    </header>
  )
}
