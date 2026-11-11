import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { m } from 'framer-motion'

type SpotlightCardProps = {
  children: ReactNode
  className?: string
  delay?: number
  offsetY?: number
  amount?: number
  duration?: number
  hoverLift?: boolean
}

export default function SpotlightCard({ children, className = '', delay = 0, offsetY = 28, amount = 0.35, duration = 0.5, hoverLift = false }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const element = ref.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    element.style.setProperty('--spotlight-x', `${event.clientX - rect.left}px`)
    element.style.setProperty('--spotlight-y', `${event.clientY - rect.top}px`)
  }

  return (
    <m.div ref={ref} onPointerMove={handleMove} className={`group/spotlight relative overflow-hidden ${className}`.trim()} initial={{ opacity: 0, y: offsetY }} whileInView={{ opacity: 1, y: 0 }} whileHover={hoverLift ? { y: -6 } : undefined} viewport={{ once: true, amount }} transition={{ duration, delay, ease: 'easeOut' }}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/spotlight:opacity-100" style={{ background: 'radial-gradient(240px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(94,234,212,0.16), transparent 70%)' }} />
      <div className="relative">{children}</div>
    </m.div>
  )
}
