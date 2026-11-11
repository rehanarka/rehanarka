import { m } from 'framer-motion'
import RevealText from '../components/RevealText'
import SpotlightCard from '../components/SpotlightCard'
import { services } from '../data/portfolio'

export default function ServicesSection() {
  return (
    <section className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-20">
      <m.div className="mb-8 max-w-2xl" initial={{ opacity: 0, y: 60, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">What I Do</p>
        <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white"><RevealText text="WHAT I CAN BUILD FOR YOU" /></h2>
      </m.div>
      <div className="grid gap-4 md:grid-cols-3">
        {services.map((service, index) => (
          <SpotlightCard key={service.title} className="rounded-lg border border-white/10 bg-zinc-950/75 p-5 shadow-2xl shadow-black/20 transition-colors hover:border-teal-300/50 hover:bg-zinc-900/80" delay={index * 0.08} offsetY={40} amount={0.25} hoverLift>
            <span className="[font-family:var(--font-display)] text-4xl leading-none text-teal-300">0{index + 1}</span>
            <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{service.desc}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}
