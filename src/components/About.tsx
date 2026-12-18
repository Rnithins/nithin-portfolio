import { GraduationCap, Lightbulb, Layers, MapPin } from 'lucide-react'
import { Reveal, Section } from './ui'

const facts = [
  { icon: GraduationCap, title: 'B.Tech CSE — AI & ML', text: 'Parul University, Class of 2027' },
  { icon: MapPin, title: 'Vadodara, Gujarat', text: 'From Visakhapatnam, Andhra Pradesh' },
  { icon: Layers, title: 'AI + Full Stack', text: 'Models, APIs and interfaces, end to end' },
  { icon: Lightbulb, title: 'Product mindset', text: 'Scalable, user-focused systems' },
]

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title="Engineering intelligence into real products.">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal className="space-y-6 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I'm a final-year <span className="text-fg">B.Tech Computer Science Engineering</span> student specializing in{' '}
            <span className="text-fg">Artificial Intelligence and Machine Learning</span> at Parul University, Vadodara.
          </p>
          <p>
            I'm passionate about AI engineering, software development and problem-solving. My work spans the full lifecycle — data
            preprocessing, feature engineering and model training through to backend services and the interfaces people actually use.
          </p>
          <p>
            Through internships at Infosys Springboard and Cluco.ai, and projects like VisaPredict, MetroFlowNet and JobGrid AI, I've built
            real-world AI and full-stack systems. I'm most interested in developing scalable, user-focused products where intelligence is
            part of the experience, not an afterthought.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {facts.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-line bg-surface p-6 transition-colors hover:border-accent/40">
                <f.icon className="text-accent" size={22} />
                <h3 className="mt-5 font-display font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
