import { Suspense, lazy, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Capabilities from './components/Capabilities'
import About from './components/About'
import Contact from './components/Contact'
import IntroScreen from './components/IntroScreen'
import CursorTrail from './components/CursorTrail'

const PianoScene = lazy(() => import('./components/PianoScene'))

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [loaded])

  return (
    <div className='relative min-h-dvh bg-paper text-ink'>
      {!loaded ? <IntroScreen onDone={() => setLoaded(true)} /> : null}

      <Suspense fallback={null}>
        <PianoScene />
      </Suspense>

      <CursorTrail />

      <a
        href='#main'
        className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper focus:text-sm'
      >
        Skip to content
      </a>

      <div className='paper-texture' aria-hidden='true' />

      <div className={`relative z-10 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        <Nav />
        <main id='main' tabIndex={-1} className='outline-none'>
          <Hero />
          <Work />
          <Capabilities />
          <About />
          <Contact />
        </main>
      </div>
    </div>
  )
}
