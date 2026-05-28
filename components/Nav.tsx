export default function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 border-b border-zinc-200/80 bg-white/90 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <span className="font-semibold tracking-tight text-zinc-900">ME</span>
        <div className="flex gap-6 text-sm text-zinc-500">
          <a href="#about" className="hover:text-zinc-900 transition-colors">About</a>
          <a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a>
          <a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a>
          <a href="/challenge" className="hover:text-zinc-900 transition-colors">Challenge</a>
        </div>
      </div>
    </nav>
  )
}
