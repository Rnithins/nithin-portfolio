import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data'
import { Button, Reveal } from './ui'

const field = 'w-full rounded-2xl border border-line bg-surface-2 px-5 py-4 text-sm text-fg placeholder:text-muted/70 outline-none transition-colors focus:border-accent'

export default function Contact() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Portfolio enquiry from ${d.get('name')}`)
    const body = encodeURIComponent(`${d.get('message')}\n\n— ${d.get('name')} (${d.get('email')})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const links = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: 'View my repositories', href: profile.github },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-line bg-surface p-8 sm:p-14">
        <div aria-hidden className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-accent/15 blur-[120px]" />
        <div className="relative grid gap-14 lg:grid-cols-2">
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">Contact</p>
            <h2 id="contact-title" className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              Let's Build Something <span className="text-accent">Amazing</span> Together.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              I'm always interested in exploring exciting opportunities, collaborating on innovative projects, and building impactful technology.
            </p>
            <ul className="mt-10 space-y-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-line bg-bg/40 p-4 transition-colors hover:border-accent/50">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent"><l.icon size={18} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted">{l.label}</span>
                      <span className="block truncate text-sm font-medium">{l.value}</span>
                    </span>
                    <ArrowUpRight size={18} className="text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button href={profile.resume} download>Download Resume <Download size={16} /></Button>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} className="space-y-4" aria-label="Contact form">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block"><span className="sr-only">Name</span><input name="name" required autoComplete="name" placeholder="Your name" className={field} /></label>
                <label className="block"><span className="sr-only">Email</span><input name="email" type="email" required autoComplete="email" placeholder="Your email" className={field} /></label>
              </div>
              <label className="block"><span className="sr-only">Message</span><textarea name="message" required rows={7} placeholder="Tell me about the role or project…" className={`${field} resize-none`} /></label>
              <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-sm font-semibold text-[#080808] transition-all hover:bg-accent-soft hover:shadow-[0_10px_30px_-10px_rgba(255,107,53,0.6)]">
                Send Message <Send size={16} />
              </button>
              <p role="status" className="text-center text-xs text-muted">{sent ? 'Your email app should open with the message ready to send.' : 'Opens your email app with the message pre-filled.'}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
