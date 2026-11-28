const BG_TONES = {
  ink: 'bg-ink',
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

const CIRCLE_TONES = {
  cyan: {
    border: 'border-cyan-deep',
    glow: 'drop-shadow-[0_0_18px_rgba(169,220,227,0.8)]',
    hover: 'hover:drop-shadow-[0_0_18px_rgba(169,220,227,0.8)]',
  },
  yellow: {
    border: 'border-yellow-deep',
    glow: 'drop-shadow-[0_0_18px_rgba(245,218,142,0.8)]',
    hover: 'hover:drop-shadow-[0_0_18px_rgba(245,218,142,0.8)]',
  },
  pink: {
    border: 'border-pink-deep',
    glow: 'drop-shadow-[0_0_18px_rgba(246,198,208,0.8)]',
    hover: 'hover:drop-shadow-[0_0_18px_rgba(246,198,208,0.8)]',
  },
}

export function CircleTag({ label, tone = 'cyan', className = '', active = false, onClick }) {
  const t = CIRCLE_TONES[tone]
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={active}
      className={`flex aspect-square w-full max-w-48 cursor-pointer select-none flex-col items-center justify-center rounded-full border-[3px] font-display text-2xl text-ink transition duration-300 hover:scale-[1.04] ${t.border} ${t.hover} ${
        active ? t.glow : ''
      } ${className}`}
    >
      {label}
    </button>
  )
}
