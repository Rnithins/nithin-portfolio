import { useRef, type MouseEvent } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects, type Project } from '../data'
import { Section } from './ui'

const ease = [0.22, 1, 0.36, 1] as const

function Card({ p, index, large }: { p: Project; index: number; large?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const sx = useSpring(mx, { stiffness: 150, damping: 20 })
  const sy = useSpring(my, { stiffness: 150, damping: 20 })
  const rotateX = useTransform(sy, [0, 1], [large ? 3 : 5, large ? -3 : -5])
  const rotateY = useTransform(sx, [0, 1], [large ? -3 : -5, large ? 3 : 5])
  const gx = useTransform(mx, (v) => `${v * 100}%`)
  const gy = useTransform(my, (v) => `${v * 100}%`)
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(255,107,53,0.16), transparent 65%)`

  function onMove(e: MouseEvent<HTMLElement>) {
    const r = ref.current!.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  function onLeave() {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <motion.article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 1200 }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-line bg-surface p-7 transition-colors duration-500 hover:border-accent/40 sm:p-9 ${large ? 'lg:p-12' : ''}`}
    >
      <motion.div aria-hidden style={{ background: glow }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between gap-4">
        <span className="font-display text-sm font-semibold text-muted transition-colors duration-300 group-hover:text-accent">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex gap-2">
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`} className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface transition-all duration-300 hover:scale-110 hover:border-accent hover:text-accent">
              <Github size={16} />
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo`} className="grid h-10 w-10 place-items-center rounded-full bg-accent text-[#080808] transition-transform duration-300 hover:rotate-45 hover:scale-110">
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>

      <h3 className={`relative mt-8 font-display font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-1 ${large ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{p.name}</h3>
      <p className="relative mt-2 text-sm font-medium text-accent">{p.tagline}</p>
      <span aria-hidden className="relative mt-5 block h-px w-10 bg-accent/60 transition-all duration-700 group-hover:w-24" />

      <ul className="relative mt-6 space-y-2.5 text-sm leading-relaxed text-muted">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-3"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />{pt}</li>
        ))}
      </ul>

      <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
        {p.tech.map((t, i) => (
          <span
            key={t}
            style={{ transitionDelay: `${i * 40}ms` }}
            className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-muted transition-colors duration-300 group-hover:border-accent/30 group-hover:text-fg"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

function Item({ children, i, className = '' }: { children: React.ReactNode; i: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40, scale: 0.97, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease }}
    >
      {children}
    </motion.div>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  return (
    <Section id="projects" eyebrow="Featured projects" title="Selected work." intro="AI systems, data pipelines and full-stack products — built end to end.">
      <div className="grid gap-5 lg:grid-cols-2">
        {featured.map((p, i) => (
          <Item key={p.name} i={i} className={i === 0 ? 'lg:col-span-2' : ''}>
            <Card p={p} index={i} large={i === 0} />
          </Item>
        ))}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Item key={p.name} i={i}>
            <Card p={p} index={featured.length + i} />
          </Item>
        ))}
      </div>
    </Section>
  )
}
