import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'

const SEEN_KEY = 'portfolio:intro-seen'

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const seen = window.sessionStorage.getItem(SEEN_KEY) === '1'
    return !prefersReduced && !seen
  })

  useEffect(() => {
    if (!visible) return
    const id = window.setTimeout(() => {
      window.sessionStorage.setItem(SEEN_KEY, '1')
      setVisible(false)
    }, 1000)
    return () => window.clearTimeout(id)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <m.div className="fixed inset-0 z-50 grid place-items-center bg-black" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: 'easeInOut' }}>
          <div className="w-[min(320px,72vw)] text-center">
            <p className="[font-family:var(--font-display)] text-5xl leading-none text-teal-300 drop-shadow-[0_0_18px_rgba(94,234,212,0.52)]">Loading</p>
            <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <m.div className="h-full rounded-full bg-teal-300" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ transformOrigin: 'left' }} transition={{ duration: 0.9, ease: 'easeInOut' }} />
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  )
}
