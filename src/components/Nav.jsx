import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

const SECTION_COLORS = {
  top: '#a9dce3',
  about: '#a9dce3',
  projects: '#f5da8e',
  contact: '#f6c6d0',
}

/** Thin ornament bar under the nav: fills with scroll progress and
    recolors to the accent of the section currently on screen. */
function ScrollProgress() {
  const bar = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(1, window.scrollY / max) : 0
      let active = 'top'
      for (const id of ['about', 'projects', 'contact']) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) {
          active = id
        }
      }
      if (bar.current) {
        bar.current.style.width = `${pct * 100}%`
        bar.current.style.background = SECTION_COLORS[active]
      }
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return <div ref={bar} className="absolute bottom-0 left-0 h-[2px] w-0" />
}

export default function Nav({ theme, onToggleTheme }) {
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
      <nav className="fixed inset-x-0 top-0 z-50 border-b-2 border-ink/10 bg-paper/90 backdrop-blur-sm">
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

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle dark mode"
              className="cursor-pointer text-ink transition hover:opacity-60"
            >
              {theme === 'dark' ? (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="cursor-pointer text-ink md:hidden"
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
        </div>
        <ScrollProgress />
      </nav>

      {open && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-paper md:hidden"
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
