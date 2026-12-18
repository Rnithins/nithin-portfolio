import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import { profile } from './data'
import { BackToTop, CursorGlow, Grain, ScrollProgress, SmoothScroll } from './components/effects'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-[#080808]">
        Skip to content
      </a>
      <SmoothScroll />
      <ScrollProgress />
      <CursorGlow />
      <Grain />
      <Navbar />
      <main id="main" className="relative z-[2]">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="relative z-[2] border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} {profile.name}. Designed & built with care.</p>
          <a href="#home" className="hover:text-accent">Back to top ↑</a>
        </div>
      </footer>
      <BackToTop />
    </>
  )
}
