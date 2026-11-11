import { m } from 'framer-motion'
import RevealText from '../components/RevealText'

export default function AboutSection() {
  return (
    <m.section id="about" className="relative z-10 mx-auto grid w-[min(1100px,calc(100%-32px))] gap-6 py-24 md:grid-cols-[0.9fr_1.1fr] md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
      <div>
        <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">About Me</p>
        <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white"><RevealText text="I LEARN BY BUILDING REAL THINGS" /></h2>
      </div>
      <div className="space-y-4">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
          <p className="text-base leading-8 text-slate-300 md:text-lg">I’m Arka, an Information Systems student at Universitas Jember. Most of what I know came from building things and breaking them: a boarding-house search platform, an attendance app with face recognition, a school management system made with a team. The part I enjoy most is the middle: figuring out how the data should move, then making the screens behave.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-teal-300/20 bg-teal-300/10 p-4">
            <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">What I’m going for</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">Interfaces you can use without instructions, and systems that stay steady once the data gets messy.</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-zinc-950/70 p-4">
            <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">How I work</p>
            <p className="mt-2 text-sm leading-6 text-slate-300">Understand what the user actually needs, build the smallest version that solves it, then improve from there.</p>
          </div>
        </div>
      </div>
    </m.section>
  )
}
