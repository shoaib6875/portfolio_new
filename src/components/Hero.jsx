import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, ArrowRight } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

function RotatingRoles({ roles }) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIndex((p) => (p + 1) % roles.length), 2800)
    return () => clearInterval(t)
  }, [roles.length])

  return (
    <div className="relative h-8 overflow-hidden sm:h-9">
      {roles.map((role, i) => (
        <motion.span
          key={role}
          initial={false}
          animate={{ y: i === index ? 0 : i < index ? -36 : 36, opacity: i === index ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 text-lg font-semibold sm:text-xl"
          style={{ color: 'var(--accent)' }}
        >
          {role}
        </motion.span>
      ))}
    </div>
  )
}

function CodeWindow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="code-window">
        <div className="code-window-header">
          <div className="dot dot-red" />
          <div className="dot dot-yellow" />
          <div className="dot dot-green" />
          <span className="ml-3 font-mono text-xs text-slate-500">Shoaib.java</span>
        </div>
        <div className="space-y-1.5 p-5 font-mono text-[13px] leading-relaxed text-slate-300 sm:text-sm">
          <p><span className="text-violet-400">public class</span> <span className="text-cyan-300">Developer</span> {'{'}</p>
          <p className="pl-4"><span className="text-violet-400">String</span> name = <span className="text-emerald-400">"Shoaib Akhtar"</span>;</p>
          <p className="pl-4"><span className="text-violet-400">String</span> role = <span className="text-emerald-400">"Full-Stack Engineer"</span>;</p>
          <p className="pl-4"><span className="text-violet-400">String[]</span> stack = {'{'}</p>
          <p className="pl-8 text-emerald-400">"Java", "Spring Boot", "Next.js",</p>
          <p className="pl-8 text-emerald-400">"PostgreSQL", "AWS", "FastAPI"</p>
          <p className="pl-4">{'};'}</p>
          <p className="pl-4"><span className="text-violet-400">boolean</span> openToWork = <span className="text-orange-400">true</span>;</p>
          <p>{'}'}<span className="cursor-blink ml-0.5 inline-block h-4 w-1.5 bg-cyan-400 align-middle" /></p>
        </div>
      </div>
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-2 -top-3 rounded-lg px-3 py-1.5 text-xs font-medium shadow-lg sm:-right-5"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
      >
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--success)' }} />
        Spring Boot
      </motion.div>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute -bottom-2 -left-1 rounded-lg px-3 py-1.5 text-xs font-medium shadow-lg sm:-left-3"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
      >
        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
        AWS · Docker
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero-section relative flex flex-col items-center overflow-hidden pb-12 pt-24">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-6 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-8">
        <div className="max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.5rem] lg:leading-[1.12]"
            style={{ color: 'var(--text)' }}
          >
            Hi, I'm <span className="text-gradient">Shoaib Akhtar</span>
            <span style={{ color: 'var(--accent)' }}>.</span>
          </motion.h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.18 }} className="mt-4">
            <RotatingRoles roles={personalInfo.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
            className="mt-5 max-w-lg text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-muted)' }}
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.38 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" onClick={(event) => { event.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary">
              View Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" onClick={(event) => { event.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-ghost">
              Contact
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.48 }}
            className="mt-4 flex items-center gap-1"
          >
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="rounded-lg p-2 transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]" style={{ color: 'var(--text-dim)' }} aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg p-2 transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]" style={{ color: 'var(--text-dim)' }} aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </motion.div>
        </div>

        <div className="hidden lg:block"><CodeWindow /></div>
      </div>
      <div className="relative z-10 mx-auto w-full max-w-md px-5 lg:hidden"><CodeWindow /></div>
    </section>
  )
}
