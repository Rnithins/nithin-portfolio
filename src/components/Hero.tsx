import { useRef, useState, type MouseEvent } from 'react'
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react'
import { profile, skills, stats } from '../data'
import { Button, WordReveal } from './ui'
import { CountUp } from './effects'

const ease = [0.22, 1, 0.36, 1] as const
const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease },
})

const roles = ['AI & ML Engineer', 'Backend Developer', 'AI Automation']

function Marquee() {
  const items = Array.from(new Set(skills.flatMap((s) => s.items)))
  const row = [...items, ...items]
  return (
    <div className="marquee-mask relative mt-24 overflow-hidden border-y border-line py-6" aria-label="Technologies I work with">
      <div className="marquee flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-muted/80 sm:text-xl">
            {t}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true)
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60])
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Mouse tilt on the photo
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 120, damping: 18 })
  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section ref={ref} id="home" className="relative overflow-hidden pt-32 md:pt-40">
      {/* Backdrop: fine grid fading out + warm glow */}
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <motion.div
        aria-hidden
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full bg-accent/15 blur-[150px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div style={{ y: textY, opacity: fadeOut }}>
          <motion.p {...fade(0)} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Available for opportunities
          </motion.p>

          <h1 className="mt-8 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.75rem]">
            <WordReveal text={`Hi, I'm ${profile.firstName}.`} accent={[`${profile.firstName}.`]} delay={0.15} inView={false} />
          </h1>

          <motion.ul {...fade(0.55)} className="mt-7 flex flex-wrap items-center gap-2 font-display text-sm font-semibold text-fg/90 sm:gap-3 sm:text-xl" aria-label="Roles">
            {roles.map((r, i) => (
              <li key={r} className="flex items-center gap-3 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 sm:border-0 sm:bg-transparent sm:p-0">
                {i > 0 && <span aria-hidden className="hidden text-accent sm:inline">|</span>}
                {r}
              </li>
            ))}
          </motion.ul>

          <motion.p {...fade(0.7)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I'm a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I build intelligent
            applications, scalable backend systems, and modern web experiences by combining AI, machine learning, and full-stack development.
          </motion.p>

          <motion.div {...fade(0.85)} className="mt-10 flex flex-wrap gap-4">
            <Button href="#projects">Explore My Work <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></Button>
            <Button href="#contact" variant="ghost">Let's Connect <ArrowUpRight size={16} /></Button>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          {/* Soft pulsing frame + accent corner */}
          <motion.div
            aria-hidden
            animate={{ opacity: [0.35, 0.8, 0.35] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-4 rounded-[2.5rem] border border-accent/25"
          />
          <div aria-hidden className="absolute -right-3 -top-3 h-16 w-16 rounded-tr-[2.25rem] border-r-2 border-t-2 border-accent" />
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={() => { mx.set(0); my.set(0) }}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
            className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]"
          >
            {photoOk ? (
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                onError={() => setPhotoOk(false)}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                loading="eager"
              />
            ) : (
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-surface-2 to-surface">
                <span className="font-display text-8xl font-extrabold tracking-tight text-fg/10">RN</span>
              </div>
            )}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 1.1 }, x: { delay: 1.1, duration: 0.8, ease }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 } }}
            className="absolute -bottom-5 -left-4 flex items-center gap-3 rounded-2xl border border-line bg-surface/85 px-4 py-3 shadow-2xl backdrop-blur-xl sm:-left-8"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-[#080808]"><Sparkles size={17} /></span>
            <span>
              <span className="block text-sm font-semibold">Open to Opportunities</span>
              <span className="block text-xs text-muted">AI/ML · Backend · Automation</span>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.dl {...fade(1)} className="relative mx-auto mt-24 grid max-w-6xl grid-cols-1 px-5 sm:grid-cols-3 sm:px-8">
        {stats.map((s, i) => (
          <div key={s.label} className={`group py-6 sm:py-8 ${i > 0 ? 'border-t border-line sm:border-t-0 sm:border-l sm:pl-10' : ''}`}>
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="mt-2 font-display text-4xl font-bold tracking-tight transition-colors duration-300 group-hover:text-accent sm:text-6xl">
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </motion.dl>

      <Marquee />
    </section>
  )
}
