import { useRef, type MouseEvent, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Splits text into words that slide up from behind a mask, one after another. */
export function WordReveal({ text, className = '', delay = 0, accent = [] as string[], inView = true }: { text: string; className?: string; delay?: number; accent?: string[]; inView?: boolean }) {
  const words = text.split(' ')
  const anim = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } }
    : { initial: 'hidden', animate: 'show' }
  return (
    <motion.span className={className} {...anim} transition={{ staggerChildren: 0.07, delayChildren: delay }} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${accent.includes(w) ? 'text-accent' : ''}`}
            variants={{ hidden: { y: '110%', rotate: 4 }, show: { y: '0%', rotate: 0, transition: { duration: 0.9, ease } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  )
}

export function Section({ id, eyebrow, title, intro, children }: { id: string; eyebrow: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <Reveal>
        <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
      </Reveal>
      <h2 id={`${id}-title`} className="font-display text-4xl font-bold tracking-tight sm:text-6xl">
        <WordReveal text={title} />
      </h2>
      {intro && (
        <Reveal delay={0.15}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p>
        </Reveal>
      )}
      <div className="mt-16">{children}</div>
    </section>
  )
}

/** Wraps children so they drift toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })
  function onMove(e: MouseEvent) {
    const r = ref.current!.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * strength)
    y.set((e.clientY - r.top - r.height / 2) * strength)
  }
  return (
    <motion.span ref={ref} onMouseMove={onMove} onMouseLeave={() => { x.set(0); y.set(0) }} style={{ x: sx, y: sy }} className="inline-flex">
      {children}
    </motion.span>
  )
}

export function Button({ href, children, variant = 'primary', download, external }: { href: string; children: ReactNode; variant?: 'primary' | 'ghost'; download?: boolean; external?: boolean }) {
  const base = 'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold transition-colors duration-300'
  const styles =
    variant === 'primary'
      ? 'bg-accent text-[#080808] shadow-[0_10px_40px_-12px_rgba(255,107,53,0.7)]'
      : 'border border-line text-fg hover:border-accent hover:text-accent'
  return (
    <Magnetic>
      <a href={href} className={`${base} ${styles}`} download={download} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {variant === 'primary' && (
          <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
        )}
        <span className="relative inline-flex items-center gap-2">{children}</span>
      </a>
    </Magnetic>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-line bg-surface-2 px-3 py-1 text-xs font-medium text-muted">{children}</span>
}
