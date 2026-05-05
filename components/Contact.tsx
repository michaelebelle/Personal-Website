const links = [
  {
    label: 'GitHub',
    sub: 'github.com/michaelebelle',
    href: 'https://github.com/michaelebelle',
  },
  {
    label: 'LinkedIn',
    sub: 'linkedin.com/in/michael-ebelle',
    href: 'https://www.linkedin.com/in/michael-ebelle/',
  },
  {
    label: 'Resume',
    sub: 'Download PDF',
    href: '/resume.pdf',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 max-w-4xl mx-auto border-t border-zinc-800/50">
      <p className="text-sm font-mono text-blue-400 mb-2 tracking-wide">Contact</p>
      <h2 className="text-3xl font-bold text-zinc-50 mb-4 tracking-tight">Let&apos;s connect</h2>
      <p className="text-zinc-400 mb-10 max-w-md leading-relaxed">
        Open to interesting problems, collaborations, and conversations about
        backend systems and ML/AI.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        {links.map(({ label, sub, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-4 rounded-lg border border-zinc-800 bg-zinc-900/50 hover:border-zinc-600 hover:bg-zinc-900 transition-all group"
          >
            <div>
              <p className="text-sm font-medium text-zinc-100 group-hover:text-white transition-colors">
                {label}
              </p>
              <p className="text-xs text-zinc-500">{sub}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
