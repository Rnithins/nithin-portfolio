import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Brain, Cloud, Code2, Cpu, LayoutTemplate, Server, Wrench, type LucideIcon } from 'lucide-react'
import { skills } from '../data'
import { Section } from './ui'

const icons: Record<string, LucideIcon> = { code: Code2, brain: Brain, server: Server, layout: LayoutTemplate, cloud: Cloud, cpu: Cpu, wrench: Wrench }

export default function Skills() {
  const [active, setActive] = useState(0)
  const group = skills[active]
  const Icon = icons[group.icon]

  return (
    <Section id="skills" eyebrow="Technical skills" title="The toolkit I build with." intro="From model training to deployment — the languages, frameworks and platforms I use to ship.">
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div role="tablist" aria-label="Skill categories" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {skills.map((s, i) => {
            const I = icons[s.icon]
            const on = i === active
            return (
              <button
                key={s.title}
                role="tab"
                aria-selected={on}
                aria-controls="skill-panel"
                onClick={() => setActive(i)}
                className={`relative flex shrink-0 items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-medium transition-colors ${on ? 'text-fg' : 'text-muted hover:text-fg'}`}
              >
                {on && <motion.span layoutId="skill-pill" className="absolute inset-0 rounded-2xl border border-line bg-surface" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <I size={18} className={`relative ${on ? 'text-accent' : ''}`} />
                <span className="relative whitespace-nowrap">{s.title}</span>
              </button>
            )
          })}
        </div>

        <div id="skill-panel" role="tabpanel" className="relative min-h-[320px] overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-12">
          <div aria-hidden className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
          <AnimatePresence mode="wait">
            <motion.div key={group.title} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="relative">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent"><Icon size={22} /></span>
                <div>
                  <h3 className="font-display text-2xl font-bold">{group.title}</h3>
                  <p className="text-sm text-muted">{group.items.length} technologies</p>
                </div>
              </div>
              <ul className="mt-10 flex flex-wrap gap-3">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="rounded-2xl border border-line bg-surface-2 px-5 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
