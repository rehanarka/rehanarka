import { m } from 'framer-motion'
import type { Project } from '../data/portfolio'

type ProjectCardProps = {
  project: Project
  index: number
  onSelect: (project: Project) => void
}

export default function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <m.button className="group relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-lg border border-white/10 bg-zinc-950/80 text-left text-slate-100 shadow-2xl shadow-black/30 transition-colors duration-200 hover:border-teal-300/70 hover:bg-zinc-900/90 sm:w-[430px]" type="button" onClick={() => onSelect(project)} aria-label={`Open details for ${project.title}`} initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -8 }} whileTap={{ scale: 0.98 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}>
      <m.div className="absolute left-0 top-0 z-20 h-1 w-full origin-left bg-teal-300" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: 0.7 }} transition={{ duration: 0.7, delay: index * 0.12 }} />
      <div className="relative h-56 overflow-hidden bg-slate-100" style={{ background: project.image }}>
        {project.cover && <img className="absolute inset-0 h-full w-full object-cover object-center transition duration-300 group-hover:scale-105" src={project.cover} alt={`${project.title} cover`} loading="lazy" />}
        <div className="absolute right-0 top-0 rounded-bl-lg border-b border-l border-white/10 bg-teal-300 px-4 py-3 [font-family:var(--font-display)] text-2xl leading-none text-black">{project.team}</div>
      </div>

      <div className="relative flex min-h-64 flex-col p-5">
        <div className="flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-md border border-teal-300/30 bg-teal-300/10 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">{project.title.charAt(0)}</div>
          <h3 className="[font-family:var(--font-display)] text-4xl font-normal leading-none text-white">{project.title}</h3>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-slate-500">
          <span>{project.period}</span>
          <span>{project.type}</span>
        </div>
        <p className="mt-4 min-h-24 text-base leading-7 text-slate-300"><strong className="text-slate-100">{project.role}</strong> - {project.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.split(' / ').map((item) => (
            <span className="rounded-md border border-teal-300/20 bg-teal-300/10 px-2 py-1 [font-family:var(--font-display)] text-xl leading-none text-teal-300" key={item}>{item}</span>
          ))}
        </div>
        <span aria-hidden="true" className="absolute -bottom-3 -right-3 grid size-16 place-items-center rounded-full bg-teal-300 text-4xl text-black shadow-xl shadow-teal-300/30 transition group-hover:scale-110">›</span>
      </div>
    </m.button>
  )
}
