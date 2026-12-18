import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Award, BadgeCheck, Briefcase, GraduationCap, Megaphone, Trophy } from 'lucide-react'
import { certifications, education, timeline } from '../data'
import { Reveal, Section } from './ui'

const kindIcon = { Internship: Briefcase, Leadership: Megaphone, Hackathon: Trophy, Achievement: Award }

export default function Experience() {
  const olRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: olRef, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 25 })
  return (
    <>
      <Section id="experience" eyebrow="Experience & achievements" title="Where I've been building." >
        <ol ref={olRef} className="relative">
          <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
          <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-accent via-accent to-accent/30 shadow-[0_0_12px_rgba(255,107,53,0.8)]" />
          {timeline.map((t, i) => {
            const Icon = kindIcon[t.kind]
            return (
              <li key={t.title} className="relative pb-14 pl-10 last:pb-0 sm:pl-14">
                <motion.span initial={{ scale: 0.4, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, margin: "-120px" }} transition={{ type: "spring", stiffness: 300, damping: 18 }} className="absolute -left-[18px] top-0 z-10 grid h-9 w-9 place-items-center rounded-full border border-accent/40 bg-bg text-accent shadow-[0_0_0_6px_var(--bg)]">
                  <Icon size={16} />
                </motion.span>
                <Reveal delay={i * 0.05}>
                  <div className="rounded-[2rem] border border-line bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_30px_60px_-30px_rgba(255,107,53,0.35)] sm:p-9">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{t.kind}</span>
                      <span className="text-sm text-muted">{t.period}</span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold sm:text-2xl">{t.title}</h3>
                    <p className="mt-1 text-sm text-muted">{t.org}</p>
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted sm:text-base">
                      {t.points.map((p) => (
                        <li key={p} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" />{p}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic foundation.">
        <div className="grid gap-5 md:grid-cols-3">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.08}>
              <div className={`flex h-full flex-col rounded-[2rem] border p-8 ${i === 0 ? 'border-accent/40 bg-accent/[0.06]' : 'border-line bg-surface'}`}>
                <GraduationCap className="text-accent" size={24} />
                <p className="mt-6 text-sm text-muted">{e.period}</p>
                <h3 className="mt-2 font-display text-lg font-bold leading-snug">{e.degree}</h3>
                <p className="mt-2 text-sm text-muted">{e.school}</p>
                <p className="mt-auto pt-8 font-display text-3xl font-bold">{e.score}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="certifications" eyebrow="Certifications" title="Verified credentials.">
        <div className="grid gap-4 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div className="flex items-center gap-5 rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent"><BadgeCheck size={22} /></span>
                <div>
                  <h3 className="font-display font-semibold">{c.name}</h3>
                  <p className="text-sm text-muted">{c.issuer}</p>
                  {c.detail && <p className="mt-1 text-xs text-accent">{c.detail}</p>}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
