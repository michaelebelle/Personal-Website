export default function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="font-semibold tracking-tight text-zinc-100">ME</span>
        <div className="flex gap-6 text-sm text-zinc-400">
          <a href="#about" className="hover:text-zinc-100 transition-colors">About</a>
          <a href="#projects" className="hover:text-zinc-100 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-zinc-100 transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  )
}
