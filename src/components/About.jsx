import { motion } from 'framer-motion'
import { about } from '../data/portfolioData'

const reveal = {
  hidden: { opacity: 0, y: 12 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          About Me
        </motion.h2>

        <div className="mt-5 grid items-center gap-5 lg:grid-cols-[1.4fr_1fr] lg:gap-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="space-y-3"
          >
            <motion.p variants={reveal} custom={0} className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-muted)' }}>
              {about.intro}
            </motion.p>
            <motion.p variants={reveal} custom={1} className="text-sm leading-relaxed" style={{ color: 'var(--text-dim)' }}>
              {about.body}
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-3 gap-2"
          >
            {about.stats.map((stat, index) => (
              <motion.div key={stat.label} variants={reveal} custom={index} className="card min-w-0 p-3">
                <p className="text-[9px] font-semibold uppercase tracking-wider sm:text-[10px]" style={{ color: 'var(--text-dim)' }}>
                  {stat.label}
                </p>
                <p className="mt-1 text-xs font-semibold leading-tight sm:text-sm" style={{ color: 'var(--text)' }}>
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
