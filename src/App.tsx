import { Commits, Pipeline } from './components/Commits'
import { Hero, Nav } from './components/Hero'
import { About, Contact, Experience, Footer, Projects, Skills } from './components/Sections'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Commits />
        <Pipeline />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
