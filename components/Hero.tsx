const links = [
  { label: 'GitHub', href: 'https://github.com/michaelebelle', primary: false },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/michael-ebelle/', primary: false },
  { label: 'Resume', href: '/resume.pdf', primary: true },
]

export default function Hero() {
  return (
    <section className="flex flex-col justify-center px-6 max-w-4xl mx-auto pt-36 pb-24">
      <p className="text-blue-600 text-sm font-mono mb-2 tracking-wide">Hi, I&apos;m</p>
      <h1 className="text-5xl sm:text-6xl font-bold text-zinc-900 mb-3 tracking-tight">
        Michael Ebelle
      </h1>
      <h2 className="text-xl sm:text-2xl text-zinc-500 mb-5 font-light">
        Senior Software Engineer &mdash; Backend &amp; ML/AI Systems
      </h2>
      <p className="text-zinc-500 max-w-lg mb-8 leading-relaxed">
        Based in NYC. I build scalable backend systems and production ML pipelines,
        with a growing focus on LLM applications and AI-powered products.
      </p>
      <div className="flex gap-3 flex-wrap">
        {links.map(({ label, href, primary }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-5 py-2.5 rounded text-sm font-medium transition-all ${
              primary
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'border border-zinc-300 hover:border-zinc-400 text-zinc-600 hover:text-zinc-900'
            }`}
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  )
}
