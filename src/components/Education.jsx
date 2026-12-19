import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <p className="section-kicker">03 / LEARNING</p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Education
        </motion.h2>

        <div className="timeline-rail mt-6 space-y-3">
          {education.map((item, index) => (
            <motion.article
              key={`${item.institution}-${item.degree}`}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.34, delay: index * 0.07 }}
              className="timeline-row"
            >
              <span className="timeline-node" />
              <div className="card timeline-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="timeline-icon"><GraduationCap size={17} /></span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold tracking-tight sm:text-base" style={{ color: 'var(--text)' }}>
                      {item.degree}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                      {item.institution}
                    </p>
                    {item.highlight && (
                      <p className="mt-1 text-xs" style={{ color: 'var(--text-dim)' }}>
                        {item.highlight}
                      </p>
                    )}
                  </div>
                </div>
                <span className="timeline-tag whitespace-nowrap sm:ml-auto">{item.dates}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
