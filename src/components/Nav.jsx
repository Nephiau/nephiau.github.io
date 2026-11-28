import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open || !menuRef.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    animate(menuRef.current.querySelectorAll('a'), {
      opacity: [0, 1],
      translateY: [-18, 0],
      duration: 500,
      delay: stagger(70),
      ease: 'outQuad',
    })
  }, [open])

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-gold/70 bg-purple/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3">
            <img src="/assets/crystal.png" alt="" className="h-7 w-7" />
            <span className="font-display text-2xl">Nephia</span>
          </a>

          <div className="hidden items-center gap-10 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-link text-xs uppercase tracking-[0.25em]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="cursor-pointer text-gold md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M3 7h18M3 12h18M3 17h18" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-purple md:hidden"
        >
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-display text-4xl"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
