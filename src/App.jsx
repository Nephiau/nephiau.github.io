import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Divider } from './components/ornaments'

export default function App() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink">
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
  )
}
