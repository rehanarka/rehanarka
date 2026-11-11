import { m, useScroll } from 'framer-motion'

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  return (
    <m.div className="fixed left-0 top-0 z-30 h-1 w-full origin-left bg-teal-300 shadow-[0_0_24px_rgba(94,234,212,0.75)]" style={{ scaleX: scrollYProgress }} />
  )
}
