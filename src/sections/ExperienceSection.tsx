import { m } from 'framer-motion'
import RevealText from '../components/RevealText'
import SpotlightCard from '../components/SpotlightCard'
import { experiences } from '../data/portfolio'

export default function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-24">
      <m.div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Where I&rsquo;ve worked</p>
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white"><RevealText text="EXPERIENCE" /></h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-slate-300 md:text-base">Internships, client work, and the projects I keep shipping on my own time.</p>
      </m.div>

      <div className="space-y-4">
        {experiences.map((item, index) => (
          <SpotlightCard key={item.org} className="rounded-lg border border-white/10 bg-zinc-950/75 p-5 shadow-2xl shadow-black/20 transition-colors hover:border-teal-300/50 hover:bg-zinc-900/80" delay={index * 0.08} offsetY={40} amount={0.2}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="[font-family:var(--font-display)] text-3xl font-normal leading-none text-white">{item.role}</h3>
                <p className="mt-2 text-base text-slate-300">{item.org}</p>
              </div>
              <div className="flex flex-col items-end gap-1 text-right">
                <span className="rounded-md border border-teal-300/25 bg-teal-300/10 px-3 py-1 [font-family:var(--font-display)] text-lg leading-none text-teal-300">{item.period}</span>
                <span className="text-xs uppercase tracking-[0.18em] text-slate-500">
                  {item.current ? 'Current' : item.place}
                </span>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-300">{item.summary}</p>

            <ul className="mt-4 space-y-2">
              {item.highlights.map((point) => (
                <li key={point} className="flex gap-3 text-sm leading-6 text-slate-400">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-300/70" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {item.stack.split(' / ').map((tech) => (
                <span className="rounded-md border border-teal-300/20 bg-teal-300/10 px-2 py-1 [font-family:var(--font-display)] text-lg leading-none text-teal-300" key={tech}>{tech}</span>
              ))}
            </div>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}
