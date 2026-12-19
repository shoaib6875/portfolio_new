import { motion } from 'framer-motion'
import { ArrowUpRight, Github, Globe2, Server } from 'lucide-react'
import { projects } from '../data/portfolioData'

const badgeClass = {
  emerald: 'badge-live',
  blue: 'badge-done',
  amber: 'badge-wip',
  violet: 'badge-build',
}

const cardVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      variants={cardVariants}
      custom={index}
      whileHover={{ y: -3 }}
      className={`card group flex h-full flex-col overflow-hidden ${project.featured ? 'card-featured' : ''}`}
    >
      {project.featured && (
        <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 opacity-75 transition-opacity group-hover:opacity-100" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
              {project.category || (project.featured ? 'Featured project' : 'Project')}
            </p>
            <h3 className="text-lg font-bold leading-tight tracking-tight" style={{ color: 'var(--text)' }}>
              {project.shortName || project.name}
            </h3>
          </div>
          <span className={`badge shrink-0 ${badgeClass[project.statusColor] || 'badge-done'}`}>
            {project.status}
          </span>
        </div>

        <p className="mb-3 line-clamp-2 text-xs leading-5 sm:text-[13px]" style={{ color: 'var(--text-muted)' }}>
          {project.description}
        </p>

        {project.features?.length > 0 && (
          <ul className="mb-4 space-y-1.5">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex min-w-0 items-center gap-2 text-xs leading-5" style={{ color: 'var(--text-muted)' }}>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} />
                <span className="truncate">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{ color: 'var(--text-muted)', background: 'var(--accent-soft)', border: '1px solid color-mix(in srgb, var(--accent) 16%, var(--border))' }}
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t pt-3" style={{ borderColor: 'var(--border)' }}>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary !px-3 !py-1.5 !text-[11px]">
              <Globe2 size={13} /> Live Demo <ArrowUpRight size={12} />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-1.5 !text-[11px]">
              <Github size={13} /> GitHub <ArrowUpRight size={12} />
            </a>
          )}
          {project.apiUrl && (
            <a href={project.apiUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost !px-3 !py-1.5 !text-[11px]">
              <Server size={13} /> API <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.32 }}
        >
          <p className="mb-2 text-sm font-medium uppercase tracking-wider" style={{ color: 'var(--accent)' }}>Projects</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>Selected work</h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
            Full-stack products built around thoughtful workflows, reliable systems, and useful insights.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-7 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
