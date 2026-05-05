const links = [
  {
    label: 'GitHub',
    href: 'https://github.com/michaelebelle',
    primary: false,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/michael-ebelle/',
    primary: false,
  },
  {
    label: 'Resume',
    href: '/resume.pdf',
    primary: true,
  },
]

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-4xl mx-auto pt-14">
      <p className="text-blue-400 text-sm font-mono mb-4 tracking-wide">Hi, I&apos;m</p>
      <h1 className="text-5xl sm:text-6xl font-bold text-zinc-50 mb-4 tracking-tight">
        Michael Ebelle
      </h1>
      <h2 className="text-xl sm:text-2xl text-zinc-400 mb-6 font-light">
        Senior Software Engineer &mdash; Backend &amp; ML/AI Systems
      </h2>
      <p className="text-zinc-400 max-w-lg mb-10 leading-relaxed">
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
                ? 'bg-blue-500 hover:bg-blue-400 text-white'
                : 'border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100'
            }`}
          >
            {label}
          </a>
        ))}
      </div>
    </section>
  )
}
