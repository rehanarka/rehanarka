import { useEffect, useState } from 'react'
import { m, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const x = useMotionValue(-600)
  const y = useMotionValue(-600)
  const glowX = useSpring(x, { stiffness: 140, damping: 26, mass: 0.5 })
  const glowY = useSpring(y, { stiffness: 140, damping: 26, mass: 0.5 })
  const [enabled] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (!enabled) return
    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX)
      y.set(event.clientY)
    }
    window.addEventListener('pointermove', handleMove, { passive: true })
    return () => window.removeEventListener('pointermove', handleMove)
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed z-[5] size-[460px] rounded-full"
      style={{ left: glowX, top: glowY, x: '-50%', y: '-50%', background: 'radial-gradient(circle, rgba(94,234,212,0.14) 0%, rgba(94,234,212,0.05) 45%, transparent 72%)' }}
    />
  )
}
