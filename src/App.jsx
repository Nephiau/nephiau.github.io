import { lazy, Suspense } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Divider } from './components/ornaments'

const SceneBackground = lazy(() => import('./components/SceneBackground'))

export default function App() {
  return (
    <div className="relative min-h-screen bg-paper font-body text-ink">
      <Suspense fallback={null}>
        <SceneBackground />
      </Suspense>
      <div className="relative z-10">
        <Nav />
        <main>
          <Hero />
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
