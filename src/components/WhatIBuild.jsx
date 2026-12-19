import { motion } from 'framer-motion'
import { Server, Layers, Cloud } from 'lucide-react'
import { whatIBuild } from '../data/portfolioData'

const icons = { Server, Layers, Cloud }

export default function WhatIBuild() {
  return (
    <section className="section-pad relative">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <p className="section-kicker">06 / FOCUS AREAS</p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.3 }}
          className="section-heading text-3xl font-semibold tracking-tight sm:text-4xl"
          style={{ color: 'var(--text)' }}
        >
          What I build
        </motion.h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {whatIBuild.map((item, i) => {
            const Icon = icons[item.icon] || Server
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: i * 0.06 }}
                whileHover={{ y: -4, rotateX: 1 }}
                style={{ transformPerspective: 900, transformStyle: 'preserve-3d' }}
                className="card focus-card p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="focus-card-icon"><Icon size={18} /></div>
                  <span className="focus-card-index">0{i + 1}</span>
                </div>
                <h3 className="mt-4 text-base font-semibold" style={{ color: 'var(--text)' }}>{item.title}</h3>
                <p className="mt-1.5 text-xs leading-6 sm:text-sm" style={{ color: 'var(--text-muted)' }}>{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
