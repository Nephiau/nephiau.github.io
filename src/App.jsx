import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Divider } from './components/ornaments'

export default function App() {
  return (
    <div className="min-h-screen bg-purple font-body text-gold">
      <Nav />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Projects />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
