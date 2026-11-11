import { m } from 'framer-motion'
import { strengths } from '../data/portfolio'

export default function StrengthsSection() {
  return (
    <m.section className="relative z-10 mx-auto grid w-[min(1100px,calc(100%-32px))] gap-4 pb-16 md:grid-cols-3" initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
      {strengths.map((item, index) => (
        <m.div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md" key={item.label} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.5, delay: index * 0.08 }}>
          <p className="[font-family:var(--font-display)] text-5xl leading-none text-teal-300">{item.value}</p>
          <h3 className="mt-3 text-lg font-semibold text-white">{item.label}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{item.desc}</p>
        </m.div>
      ))}
    </m.section>
  )
}
