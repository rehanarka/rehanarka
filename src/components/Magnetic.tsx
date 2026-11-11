import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

type MagneticProps = {
  children: ReactNode
  className?: string
  strength?: number
}

export default function Magnetic({ children, className, strength = 0.4 }: MagneticProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement | null>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const pullX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.4 })
  const pullY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.4 })

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce) return
    const element = ref.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength)
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <m.div ref={ref} className={className} style={{ x: pullX, y: pullY }} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      {children}
    </m.div>
  )
}
