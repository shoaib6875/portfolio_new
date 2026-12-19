import { motion } from 'framer-motion'
import {
  Coffee, Leaf, Zap, Network, Atom, FileCode, Code2,
  Database, Cloud, Box, GitBranch, RefreshCw, Github, Code, Send,
} from 'lucide-react'
import { skills } from '../data/portfolioData'

const iconMap = {
  Coffee, Leaf, Zap, Network, Atom, FileCode, Code2,
  Database, Cloud, Box, GitBranch, RefreshCw, Github, Code, Send,
}

const categoryIcons = {
  Backend: Code2,
  Frontend: Atom,
  Databases: Database,
  'Cloud & DevOps': Cloud,
  Tools: GitBranch,
}

const reveal = {
  hidden: { opacity: 0, y: 10 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.26, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <p className="section-kicker">01 / TOOLKIT</p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Technical skills
        </motion.h2>

        <div className="skills-rows mt-5">
          {Object.entries(skills).map(([category, items], categoryIndex) => {
            const CategoryIcon = categoryIcons[category] || Code

            return (
              <motion.div
                key={category}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={reveal}
                custom={categoryIndex}
                className="skill-row grid grid-cols-[6.25rem_minmax(0,1fr)] items-start gap-3 py-2.5 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-4"
              >
                <motion.div variants={reveal} className="flex items-center gap-2">
                  <span className="skill-category-icon"><CategoryIcon size={15} /></span>
                  <h3 className="text-[9px] font-semibold uppercase leading-tight tracking-[0.1em] sm:text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {category}
                  </h3>
                </motion.div>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill, index) => {
                    const Icon = iconMap[skill.icon] || Code
                    return (
                      <motion.div
                        key={skill.name}
                        variants={reveal}
                        custom={index}
                        whileHover={{ y: -2 }}
                        className="pill skill-pill cursor-default !gap-1.5 !rounded-full !px-2.5 !py-1 !text-xs"
                      >
                        <Icon size={12} style={{ color: 'var(--accent)' }} />
                        {skill.name}
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
