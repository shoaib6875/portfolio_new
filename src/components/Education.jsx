import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/portfolioData'

export default function Education() {
  return (
    <section id="education" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Education
        </motion.h2>

        <div className="relative mt-5">
          <div
            className="absolute bottom-3 left-2.5 top-3 w-px sm:left-3"
            style={{ background: 'linear-gradient(to bottom, var(--accent), var(--accent-2), var(--border))' }}
          />

          {education.map((item, index) => (
            <motion.article
              key={`${item.institution}-${item.degree}`}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="relative mb-3 pl-8 last:mb-0 sm:pl-10"
            >
              <span
                className="absolute left-1 top-4 flex h-4 w-4 items-center justify-center rounded-full sm:left-1.5"
                style={{ border: '2px solid var(--accent)', background: 'var(--bg)' }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
              </span>

              <div className="card p-3 sm:p-4">
                <div className="flex min-w-0 items-start gap-2.5">
                  <div
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <GraduationCap size={16} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                      <h3 className="text-sm font-semibold sm:text-base" style={{ color: 'var(--text)' }}>
                        {item.degree}
                      </h3>
                      <span
                        className="w-fit shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium"
                        style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                      {item.institution}
                    </p>
                    {item.highlight && (
                      <p className="mt-0.5 text-xs" style={{ color: 'var(--text-dim)' }}>
                        {item.highlight}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
