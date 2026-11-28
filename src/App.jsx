import { lazy, Suspense, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Divider } from './components/ornaments'
import { useAnimatedAnchors } from './utils/animatedScroll'

const SceneBackground = lazy(() => import('./components/SceneBackground'))

export default function App() {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light',
  )

  useAnimatedAnchors()

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    root.classList.toggle('dark', theme === 'dark')
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#26242e' : '#faf9f5')
    }
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // private mode etc. — theme just won't persist
    }
    const t = setTimeout(() => root.classList.remove('theme-anim'), 500)
    return () => clearTimeout(t)
  }, [theme])

  return (
    <div className="relative min-h-screen bg-paper font-body text-ink">
      <Suspense fallback={null}>
        <SceneBackground />
      </Suspense>
      <div className="relative z-10">
        <Nav
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        />
        <main>
          <Hero theme={theme} />
          <Divider tone="cyan" />
          <About />
          <Divider tone="yellow" />
          <Projects />
          <Divider tone="pink" />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
