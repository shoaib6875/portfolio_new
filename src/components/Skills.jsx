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
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          Skills
        </motion.h2>

        <div className="mt-5 grid grid-cols-2 items-start gap-3 md:grid-cols-3 lg:grid-cols-5">
          {Object.entries(skills).map(([category, items], categoryIndex) => (
            <motion.div
              key={category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={reveal}
              custom={categoryIndex}
              className="card p-3"
            >
              <motion.h3
                variants={reveal}
                className="mb-2 text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-dim)' }}
              >
                {category}
              </motion.h3>
              <div className="flex flex-wrap gap-1.5">
                {items.map((skill, index) => {
                  const Icon = iconMap[skill.icon] || Code
                  return (
                    <motion.div
                      key={skill.name}
                      variants={reveal}
                      custom={index}
                      whileHover={{ y: -2 }}
                      className="pill cursor-default !gap-1.5 !rounded-md !px-2.5 !py-1 !text-xs"
                    >
                      <Icon size={12} style={{ color: 'var(--accent)' }} />
                      {skill.name}
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
