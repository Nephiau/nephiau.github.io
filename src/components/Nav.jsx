import { useEffect, useRef, useState } from 'react'
import { SITE } from '../content'
import { useTheme } from '../lib/useTheme'
import ThemeToggle from './ThemeToggle'
import { startMusic, pauseMusic, musicEnabled, setMusicEnabled } from '../lib/audio'

const LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const LINK_CLASS =
  'text-[13px] font-medium tracking-[-0.005em] text-ink-soft transition-colors hover:text-ink underline decoration-rule decoration-1 underline-offset-4 hover:decoration-accent-deep'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  const [sound, setSound] = useState(musicEnabled)
  const btnRef = useRef(null)
  const { theme, toggle } = useTheme()

  const toggleSound = () => {
    const next = !sound
    setSound(next)
    setMusicEnabled(next)
    if (next) startMusic()
    else pauseMusic()
  }

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 bg-transparent transition-colors ${
        past ? 'border-b border-rule' : 'border-b border-transparent'
      }`}
    >
      <div className='mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-6 px-5 md:px-8'>
        <a href='#top' className='flex items-baseline gap-3'>
          <span className='font-brand text-[17px] font-semibold tracking-[-0.02em] leading-none text-ink'>{SITE.name}</span>
          <span className='text-[12.5px] text-ink-soft'>/ front-end</span>
        </a>

        <div className='flex items-center gap-5 md:gap-8'>
          <nav className='hidden items-center gap-7 md:flex' aria-label='Primary'>
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} className={LINK_CLASS}>
                {link.label}
              </a>
            ))}
          </nav>

          <a href='#contact' className='hidden items-center text-[12.5px] font-medium text-ink md:inline-flex'>
            <span className='mr-1.5 inline-block h-1.5 w-1.5 bg-accent-deep' aria-hidden='true' />
            Open to work
          </a>

          <button
            type='button'
            aria-pressed={sound}
            aria-label={sound ? 'Mute soundtrack' : 'Play soundtrack'}
            title={sound ? 'Mute soundtrack' : 'Play soundtrack'}
            onClick={toggleSound}
            className='text-[13px] leading-none text-ink-soft transition-colors hover:text-ink'
          >
            <span aria-hidden='true'>{sound ? '♪' : '♪̸'}</span>
          </button>

          <ThemeToggle theme={theme} onToggle={toggle} />

          <button
            ref={btnRef}
            type='button'
            aria-label={open ? 'Close contents' : 'Open contents'}
            aria-expanded={open}
            aria-controls='nav-contents'
            onClick={() => setOpen((v) => !v)}
            className='text-[12.5px] font-medium text-ink md:hidden'
          >
            {open ? 'Close' : 'Contents'}
          </button>
        </div>
      </div>

      <nav
        id='nav-contents'
        hidden={!open}
        aria-label='Contents'
        className='border-t border-rule md:hidden'
      >
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className='flex items-center justify-between border-b border-rule px-5 py-3.5 text-[13px] font-medium text-ink'
          >
            {link.label}
            <span aria-hidden='true'>→</span>
          </a>
        ))}
      </nav>
    </header>
  )
}
