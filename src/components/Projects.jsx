import { motion } from 'framer-motion'
import { Activity, ArrowUpRight, CreditCard, Github, Globe2, ScanLine, Server } from 'lucide-react'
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

const previewIcons = [Activity, CreditCard, ScanLine]

function ProductPreview({ index }) {
  if (index === 0) {
    return (
      <div className="preview-workflow">
        {['LOGS', 'DEPLOY', 'METRICS', 'ANALYZE'].map((step, stepIndex) => (
          <div className="preview-workflow-step" key={step}>
            <span className={stepIndex === 3 ? 'is-current' : ''}>{String(stepIndex + 1).padStart(2, '0')}</span>
            <small>{step}</small>
          </div>
        ))}
      </div>
    )
  }

  if (index === 1) {
    return (
      <div className="preview-billing">
        <div className="preview-billing-label">
          <span>SUBSCRIPTION ANALYTICS</span>
          <strong>Billing overview</strong>
        </div>
        <div className="preview-chart" aria-hidden="true">
          {[28, 46, 35, 68, 51, 82, 64].map((height, barIndex) => (
            <span key={barIndex} style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="preview-detection">
      <span className="preview-detection-label">OBJECT DETECTION · YOLOv8</span>
      <span className="preview-detection-box preview-detection-box-one"><small>PERSON</small></span>
      <span className="preview-detection-box preview-detection-box-two"><small>OBJECT</small></span>
      <span className="preview-detection-crosshair" />
    </div>
  )
}

function ProjectCard({ project, index }) {
  const PreviewIcon = previewIcons[index] || Activity

  return (
    <motion.article
      variants={cardVariants}
      custom={index}
      whileHover={{ y: -5, rotateX: 1.2, rotateY: index % 2 === 0 ? -1.2 : 1.2 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{ transformPerspective: 1100, transformStyle: 'preserve-3d' }}
      className={`card project-card group flex h-full flex-col overflow-hidden ${project.featured ? 'card-featured' : ''}`}
    >
      <div className="project-preview">
        <div className="project-preview-chrome">
          <span className="project-preview-dot" />
          <span className="project-preview-dot" />
          <span className="project-preview-dot" />
          <span>{project.shortName || project.name}</span>
        </div>
        <div className="project-preview-body">
          <div className="project-preview-symbol"><PreviewIcon size={20} /></div>
          <ProductPreview index={index} />
          <span className="project-preview-index">0{index + 1}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[0.17em]" style={{ color: 'var(--accent)' }}>
              {project.category || (project.featured ? 'Selected project' : 'Machine learning')}
            </p>
            <h3 className="text-base font-semibold leading-tight tracking-tight sm:text-lg" style={{ color: 'var(--text)' }}>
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
          <ul className="mb-3 space-y-1">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature} className="flex min-w-0 items-center gap-2 text-[11px] leading-5" style={{ color: 'var(--text-muted)' }}>
                <span className="project-feature-dot" />
                <span className="truncate" title={feature}>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mb-4 flex flex-wrap gap-1.5">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="project-tech"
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
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <p className="section-kicker">04 / CASE STUDIES</p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.32 }}
        >
          <h2 className="section-heading text-3xl font-semibold tracking-tight sm:text-4xl" style={{ color: 'var(--text)' }}>Selected projects</h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
