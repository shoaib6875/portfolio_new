import { motion } from 'framer-motion'
import { Briefcase, CalendarDays, ExternalLink, MapPin } from 'lucide-react'
import { experience } from '../data/portfolioData'

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <p className="section-kicker">02 / CAREER</p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Experience
        </motion.h2>

        <div className="timeline-rail mt-6 space-y-3">
          {experience.map((item, index) => (
            <motion.article
              key={item.company}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.34, delay: index * 0.07 }}
              className="timeline-row"
            >
              <span className="timeline-node" />
              <div className="card timeline-card p-4 sm:p-5">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <span className="timeline-tag"><Briefcase size={12} /> {item.type}</span>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight sm:text-xl" style={{ color: 'var(--text)' }}>
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium">
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="experience-company-link"
                      >
                        {item.company}
                        <ExternalLink size={13} aria-hidden="true" />
                      </a>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs" style={{ color: 'var(--text-dim)' }}>
                    {item.dates && (
                      <p className="inline-flex items-center gap-1.5">
                        <CalendarDays size={13} /> {item.dates}
                      </p>
                    )}
                    <p className="inline-flex items-center gap-1.5">
                      <MapPin size={13} /> {item.location}
                    </p>
                  </div>
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-6" style={{ color: 'var(--text-muted)' }}>
                  {item.description}
                </p>
                <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex items-start gap-2 text-xs leading-5 sm:text-[13px]" style={{ color: 'var(--text-dim)' }}>
                      <span className="timeline-bullet" />
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
