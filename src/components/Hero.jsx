import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Braces, Briefcase, Cloud, Github, GraduationCap, Linkedin, MapPin, Server } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const keyDetails = [
  { label: 'Final-Year B.Tech IT Student · MSIT Delhi (2027)', icon: GraduationCap },
  { label: 'Ex-Technical Intern (Summer) · Ikeda Limited', icon: Briefcase },
  { label: 'New Delhi, India', icon: MapPin },
]

function RotatingRole({ roles }) {
  const shouldReduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (shouldReduceMotion || roles.length < 2) return undefined

    const intervalId = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length)
    }, 2800)

    return () => window.clearInterval(intervalId)
  }, [roles.length, shouldReduceMotion])

  const activeRole = shouldReduceMotion ? roles[0] : roles[index] || roles[0]

  return (
    <div className="hero-role mt-3 text-base font-semibold tracking-tight sm:text-lg" aria-live="polite" aria-atomic="true">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeRole}
          initial={{ opacity: 0, y: 9 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -9 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="hero-role-text"
          style={{ color: 'var(--accent-cyan)' }}
        >
          {activeRole}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function HeroVisual() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className="hero-visual relative mx-auto w-full max-w-[34rem]">
      <div className="hero-stack-depth hero-stack-depth-back" aria-hidden="true" />
      <div className="hero-stack-depth hero-stack-depth-front" aria-hidden="true" />
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 6, rotateY: -5 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: [0, -5, 0], rotateX: 0, rotateY: 0 }}
        transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1], y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' } }}
        whileHover={shouldReduceMotion ? undefined : { rotateX: -2, rotateY: 3, y: -4 }}
        style={{ transformPerspective: 1100, transformStyle: 'preserve-3d' }}
        className="hero-terminal glass card-featured relative z-10"
      >
        <div className="terminal-chrome">
          <div className="flex items-center gap-1.5">
            <span className="terminal-dot bg-rose-400" />
            <span className="terminal-dot bg-amber-300" />
            <span className="terminal-dot bg-emerald-400" />
          </div>
          <span className="terminal-file">shoaib.config.js</span>
          <span className="terminal-live"><span /> PROFILE</span>
        </div>

        <div className="terminal-content">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="terminal-kicker">DEVELOPER PROFILE</p>
              <p className="mt-1 text-sm font-semibold text-slate-100">Backend · Full-Stack · Cloud</p>
            </div>
            <div className="terminal-mark"><Braces size={18} /></div>
          </div>

          <div className="terminal-code" aria-label="Code sample">
            <p><span className="code-line-number">01</span><span className="code-purple">const</span> shoaib = {'{'}</p>
            <p className="pl-7"><span className="code-cyan">role</span>: <span className="code-green">'AI Development'</span>,</p>
            <p className="pl-7"><span className="code-cyan">focus</span>: <span className="code-green">'Backend & Cloud'</span>,</p>
            <p className="pl-7"><span className="code-cyan">stack</span>: [</p>
            <p className="pl-12"><span className="code-green">'Java'</span>, <span className="code-green">'Spring Boot'</span>,</p>
            <p className="pl-12"><span className="code-green">'React'</span>, <span className="code-green">'AWS'</span></p>
            <p className="pl-7">],</p>
            <p className="pl-7"><span className="code-cyan">build</span>: <span className="code-purple">true</span></p>
            <p>{'}'}<span className="text-slate-500">;</span></p>
          </div>

          <div className="terminal-footer">
            <span><span className="terminal-status-dot" /> BUILT FOR RELIABILITY</span>
            <span>JAVA · CLOUD · AI</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, -6, 0], rotate: [0, 1, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="hero-float-card hero-float-top glass"
      >
        <span className="hero-float-icon"><Cloud size={15} /></span>
        <span><b>AWS</b><small>Cloud infrastructure</small></span>
      </motion.div>
      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, 5, 0], rotate: [0, -1, 0] }}
        transition={{ duration: 4.7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="hero-float-card hero-float-bottom glass"
      >
        <span className="hero-float-icon"><Server size={15} /></span>
        <span><b>Spring Boot</b><small>API architecture</small></span>
      </motion.div>
      <span className="hero-particle hero-particle-one" />
      <span className="hero-particle hero-particle-two" />
      <span className="hero-particle hero-particle-three" />
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero-section relative overflow-hidden pb-12 pt-28 sm:pt-32 md:pb-16">
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="hero-kicker"
          >
            HELLO, I&apos;M
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-none text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
            style={{ color: 'var(--text)' }}
          >
            <span className="text-gradient">{personalInfo.name}</span>
          </motion.h1>

          <RotatingRole roles={personalInfo.roles} />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.22 }}
            className="mt-3 max-w-xl text-sm leading-7 sm:text-base"
            style={{ color: 'var(--text-muted)' }}
          >
            I enjoy building practical APIs and full-stack products that solve real problems.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.24 }}
            className="hero-info-strip"
            aria-label="Background highlights"
          >
            {keyDetails.map(({ label, icon: Icon }) => (
              <li className="hero-info-item" key={label}>
                <Icon size={14} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.3 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowUpRight size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Let&apos;s Connect <ArrowDownRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.38 }}
            className="mt-6 flex items-center gap-2"
          >
            <span className="hero-social-label">FIND ME</span>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
          </motion.div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
