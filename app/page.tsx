import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Projects from '@/components/Projects'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="py-8 px-6 text-center text-xs text-zinc-400 border-t border-zinc-200">
        <p>© {new Date().getFullYear()} Michael Ebelle</p>
      </footer>
    </>
  )
}
