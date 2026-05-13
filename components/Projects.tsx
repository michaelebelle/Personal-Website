type ProjectStatus = 'In Progress' | 'Coming Soon'

interface Project {
  name: string
  description: string
  status: ProjectStatus
  tags: string[]
}

const projects: Project[] = [
  {
    name: 'Journal App',
    description: 'A personal journaling application. Full-stack with a focus on clean UX and data ownership.',
    status: 'In Progress',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    name: 'Sports Analytics',
    description: 'MMA and sports data analysis tools. Statistical modeling and betting market insights.',
    status: 'Coming Soon',
    tags: ['Python', 'ML', 'FastAPI', 'Data'],
  },
  {
    name: 'Technical Writing',
    description: 'Notes, deep dives, and writeups on backend engineering, ML systems, and LLM applications.',
    status: 'Coming Soon',
    tags: ['ML/AI', 'Backend', 'Engineering'],
  },
]

const statusColors: Record<ProjectStatus, string> = {
  'In Progress': 'text-blue-600',
  'Coming Soon': 'text-zinc-400',
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-4xl mx-auto border-t border-zinc-200">
      <p className="text-sm font-mono text-blue-600 mb-2 tracking-wide">Work</p>
      <h2 className="text-3xl font-bold text-zinc-900 mb-10 tracking-tight">Projects</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div
            key={project.name}
            className="p-5 rounded-lg border border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between mb-3 gap-2">
              <h3 className="font-semibold text-zinc-800 text-sm">{project.name}</h3>
              <span className={`text-xs shrink-0 font-mono ${statusColors[project.status]}`}>
                {project.status}
              </span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed mb-4">{project.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs text-zinc-400">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
