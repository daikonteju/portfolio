import Nav from './components/Nav.tsx'
import Hero from './components/Hero.tsx'
import About from './components/About.tsx'
import Projects from './components/Projects.tsx'
import Skills from './components/Skills.tsx'
import Contact from './components/Contact.tsx'
import { profile } from './data.ts'

export default function App() {
  return (
    <div className="min-h-screen bg-paper paper-grain font-sans text-ink leading-relaxed">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer>
        <div className="checker-strip h-3.5" />
        <p className="py-8 text-center font-hand text-3xl text-muted">
          made with love by {profile.name.split(' ')[0]}
        </p>
      </footer>
    </div>
  )
}
