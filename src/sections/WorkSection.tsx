import { Suspense, lazy, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { sortedProjects as projects, type Project } from '../data/portfolio'
import { useHorizontalScrollProgress } from '../hooks/useHorizontalScrollProgress'
import { useIdleReady } from '../hooks/useIdleReady'
import RevealText from '../components/RevealText'
import ProjectCard from '../components/ProjectCard'
import ProjectModal from '../components/ProjectModal'

const TechLogoLoop = lazy(() => import('../components/TechLogoLoop'))

export default function WorkSection() {
  const { scrollerRef, progress, onScroll } = useHorizontalScrollProgress()
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const showStack = useIdleReady()

  return (
    <section id="work" className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] py-24">
      <m.div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end" initial={{ opacity: 0, y: 70, filter: 'blur(10px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.75, ease: 'easeOut' }}>
        <div>
          <p className="mb-3 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">Selected Work</p>
          <h2 className="[font-family:var(--font-display)] text-[clamp(3.5rem,8vw,7rem)] font-normal leading-[0.82] text-white"><RevealText text="PROJECTS" /></h2>
        </div>
        <p className="max-w-md text-sm leading-7 text-slate-300 md:text-base">A few things I’ve built and shipped, each one made to solve a real problem.</p>
      </m.div>

      <p className="mb-3 text-center [font-family:var(--font-display)] text-2xl leading-none text-teal-300">Tech I work with</p>
      <m.div className="relative mb-10 flex h-28 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-zinc-950/40 backdrop-blur-md" initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.65 }}>
        {showStack && (
          <Suspense fallback={<div className="[font-family:var(--font-display)] text-3xl text-teal-300">Loading Stack</div>}>
            <TechLogoLoop />
          </Suspense>
        )}
      </m.div>

      <div className="relative">
        <div ref={scrollerRef} className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 py-8 [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" onScroll={onScroll}>
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} onSelect={setSelectedProject} />
        ))}
        </div>
        <div className="mx-auto mt-3 h-2 w-[min(320px,70%)] overflow-hidden rounded-full bg-white/10">
          <m.div className="h-full origin-left rounded-full bg-teal-300 shadow-[0_0_18px_rgba(94,234,212,0.75)]" animate={{ scaleX: progress || 0.08 }} transition={{ duration: 0.18, ease: 'easeOut' }} />
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal key={selectedProject.title} project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
