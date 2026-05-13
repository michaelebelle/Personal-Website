const skills = [
  'Python', 'Go', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis',
  'ML Pipelines', 'LLMs / RAG', 'AWS', 'Docker', 'Kubernetes',
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto border-t border-zinc-200">
      <p className="text-sm font-mono text-blue-600 mb-2 tracking-wide">About</p>
      <h2 className="text-3xl font-bold text-zinc-900 mb-10 tracking-tight">A bit about me</h2>
      <div className="grid sm:grid-cols-2 gap-12">
        <div className="space-y-4 text-zinc-500 leading-relaxed">
          <p>
            I&apos;m a Senior Software Engineer with experience building high-throughput backend systems,
            distributed data pipelines, and ML infrastructure at scale. My work sits at the
            intersection of software engineering and applied machine learning.
          </p>
          <p>
            I&apos;m deepening my expertise in LLM applications and AI systems — from fine-tuning
            and RAG pipelines to production-grade model serving. I care about shipping things
            that actually work in the real world, not just in notebooks.
          </p>
        </div>
        <div>
          <p className="text-xs text-zinc-400 mb-4 font-mono uppercase tracking-widest">Tech I work with</p>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-xs rounded border border-zinc-200 text-zinc-500 bg-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
