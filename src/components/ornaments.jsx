export function Bar({ className = '', ...rest }) {
  return <div className={`h-2 bg-gold ${className}`} {...rest} />
}

export function Line({ className = '', ...rest }) {
  return <div className={`h-[3px] bg-gold ${className}`} {...rest} />
}

export function Divider() {
  return (
    <div aria-hidden="true" className="flex items-center gap-5 px-[6vw] py-16">
      <span className="h-px flex-1 bg-gold/60" />
      <span className="font-display text-lg tracking-[0.4em] text-gold/80">
        =====
      </span>
      <span className="h-px flex-1 bg-gold/60" />
    </div>
  )
}

export function SectionHeader({ kicker, title }) {
  return (
    <header className="mb-14 flex flex-col items-center text-center md:mb-20">
      <div data-reveal className="mb-4 flex items-center gap-3">
        <Bar className="h-1.5 w-10" />
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80">
          {kicker}
        </span>
        <Bar className="h-1.5 w-10" />
      </div>
      <h2 data-reveal className="font-display text-4xl md:text-5xl">
        {title}
      </h2>
      <Line data-reveal className="mt-5 w-44" />
    </header>
  )
}

export function CircleTag({ label, className = '', active = false, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={active}
      className={`flex aspect-square w-full max-w-48 cursor-pointer select-none flex-col items-center justify-center rounded-full border-[3px] border-gold font-display text-2xl text-gold transition duration-300 hover:scale-[1.04] hover:drop-shadow-[0_0_18px_rgba(237,220,167,0.45)] ${
        active ? 'drop-shadow-[0_0_18px_rgba(237,220,167,0.45)]' : ''
      } ${className}`}
    >
      {label}
    </button>
  )
}
