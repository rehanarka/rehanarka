import { m } from 'framer-motion'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Work', href: '#work', id: 'work' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

const sectionIds = links.map((link) => link.id)

export default function NavBar() {
  const active = useActiveSection(sectionIds)

  return (
    <m.nav className="fixed left-1/2 top-5 z-20 flex min-h-14 w-[min(920px,calc(100%-32px))] -translate-x-1/2 items-center justify-between rounded-lg border border-white/15 bg-zinc-950/45 px-3 shadow-2xl shadow-black/35 backdrop-blur-xl sm:px-4" initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
      <a className="[font-family:var(--font-display)] text-xl text-teal-300 no-underline drop-shadow-[0_0_18px_rgba(94,234,212,0.52)] sm:text-3xl" href="/">
        PORTFOLIO
      </a>
      <div className="flex gap-3 sm:gap-5">
        {links.map((link) => (
          <a key={link.href} href={link.href} aria-current={active === link.id ? 'true' : undefined} className={`[font-family:var(--font-display)] text-lg no-underline transition-colors sm:text-2xl ${active === link.id ? 'text-teal-300' : 'text-slate-100 hover:text-teal-300'}`}>{link.label}</a>
        ))}
      </div>
    </m.nav>
  )
}
