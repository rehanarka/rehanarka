import { FiArrowUp } from 'react-icons/fi'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-10 mx-auto w-[min(1100px,calc(100%-32px))] border-t border-white/10 py-10">
      <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div>
          <p className="[font-family:var(--font-display)] text-3xl leading-none text-teal-300">PORTFOLIO</p>
          <p className="mt-2 text-sm text-slate-300">Fullstack developer based in Jember, Indonesia.</p>
        </div>
        <SocialLinks className="justify-center md:justify-end" />
      </div>
      <div className="mt-8 flex flex-col items-center gap-3 text-xs text-slate-400 md:flex-row md:justify-between">
        <p>© {year} Reihan Arka Permana. Built with React.</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 transition hover:border-teal-300/40 hover:text-teal-300">
          Back to top
          <FiArrowUp className="size-3.5" />
        </button>
      </div>
    </footer>
  )
}
