import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { projectImages, type Project } from '../data/portfolio'

type ProjectModalProps = {
  project: Project
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const images = projectImages(project)
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [onClose])

  const titleId = `project-modal-${project.title.replace(/\s+/g, '-').toLowerCase()}`

  return (
    <m.div className="fixed inset-0 z-40 grid place-items-center bg-black/75 px-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby={titleId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <m.div className="relative max-h-[88svh] w-[min(620px,100%)] overflow-y-auto rounded-lg border border-teal-300/25 bg-zinc-950/95 p-5 shadow-2xl shadow-teal-300/15 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden" data-lenis-prevent initial={{ opacity: 0, y: 36, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.96 }} transition={{ duration: 0.25 }} onClick={(event) => event.stopPropagation()}>
        <button ref={closeButtonRef} className="absolute right-4 top-4 rounded-lg border border-white/10 px-3 py-1 [font-family:var(--font-display)] text-xl text-slate-300 transition hover:border-teal-300/40 hover:text-teal-300 focus-visible:outline-2 focus-visible:outline-teal-300" type="button" onClick={onClose} aria-label="Close project details">Close</button>
        <p className="mb-3 pr-20 [font-family:var(--font-display)] text-3xl leading-none text-teal-300">{project.type}</p>
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-500">{project.period} · {project.team}</p>
        <h3 id={titleId} className="[font-family:var(--font-display)] text-[clamp(3.5rem,9vw,6rem)] font-normal leading-[0.82] text-white">{project.title}</h3>
        {images.length > 0 ? (
          <div className="mt-5">
            <div className="overflow-hidden rounded-lg border border-white/10 bg-white p-2 shadow-2xl shadow-teal-300/10">
              <img className="max-h-[52svh] w-full rounded-md object-contain" src={images[activeImage]} alt={`${project.title} project showcase ${activeImage + 1}`} />
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {images.map((image, index) => (
                  <button key={image} type="button" onClick={() => setActiveImage(index)} aria-label={`Show image ${index + 1} of ${images.length}`} aria-pressed={index === activeImage} className={`overflow-hidden rounded-md border-2 transition ${index === activeImage ? 'border-teal-300' : 'border-white/10 hover:border-teal-300/50'}`}>
                    <img className="h-14 w-20 object-cover" src={image} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-5 grid h-44 place-items-center overflow-hidden rounded-lg border border-white/10 bg-zinc-900 sm:h-52" style={{ background: project.image }}>
            <p className="[font-family:var(--font-display)] text-4xl leading-none text-white/80 sm:text-5xl">{project.title}</p>
          </div>
        )}
        <p className="mt-6 text-base leading-8 text-slate-300">{project.detail}</p>
        <div className="mt-6">
          {project.url ? (
            <m.a className="inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-300/60 bg-teal-300 px-5 [font-family:var(--font-display)] text-2xl leading-none text-black no-underline shadow-xl shadow-teal-300/15" href={project.url} target="_blank" rel="noreferrer" whileHover={{ y: -3, scale: 1.03 }} whileTap={{ scale: 0.98 }}>Visit Website</m.a>
          ) : (
            <button className="inline-flex min-h-11 cursor-not-allowed items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] px-5 [font-family:var(--font-display)] text-2xl leading-none text-slate-500" type="button" disabled>Not Live Yet</button>
          )}
        </div>
        <div className="mt-8 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
          <div>
            <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Role</p>
            <p className="mt-2 text-sm text-slate-300">{project.role}</p>
          </div>
          <div>
            <p className="[font-family:var(--font-display)] text-2xl leading-none text-teal-300">Stack</p>
            <p className="mt-2 text-sm text-slate-300">{project.stack}</p>
          </div>
        </div>
      </m.div>
    </m.div>
  )
}
