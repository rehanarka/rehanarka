import { useEffect, useRef, useState } from 'react'
import { m, useAnimationControls, useReducedMotion } from 'framer-motion'

type Expression = 'idle' | 'blink' | 'happy' | 'surprised'
type Variant = 'teal' | 'pink'

type PixelPetProps = {
  variant?: Variant
  startRatio?: number
}

const palettes = {
  teal: { outline: '#0f766e', body: '#5eead4', cheek: '#0d9488', bow: '#0f766e' },
  pink: { outline: '#9d174d', body: '#f9a8d4', cheek: '#db2777', bow: '#be123c' },
}

export default function PixelPet({ variant = 'teal', startRatio = 0.3 }: PixelPetProps) {
  const reduce = useReducedMotion()
  const petRef = useRef<HTMLButtonElement | null>(null)
  const controlsX = useAnimationControls()
  const controlsY = useAnimationControls()
  const [expression, setExpression] = useState<Expression>('idle')
  const [startX] = useState(() => (typeof window === 'undefined' ? 0 : Math.round(window.innerWidth * startRatio)))
  const palette = palettes[variant]
  const isPink = variant === 'pink'

  useEffect(() => {
    if (reduce) return
    let timer = 0
    let stopped = false
    const schedule = () => {
      const options: Expression[] = ['idle', 'blink', 'idle', 'happy', 'idle', 'surprised']
      const next = options[Math.floor(Math.random() * options.length)]
      setExpression(next)
      const delay = next === 'blink' ? 180 : 1200 + Math.random() * 2000
      if (!stopped) timer = window.setTimeout(schedule, delay)
    }
    timer = window.setTimeout(schedule, 700 + Math.random() * 1400)
    return () => {
      stopped = true
      window.clearTimeout(timer)
    }
  }, [reduce])

  useEffect(() => {
    if (reduce) return
    let stopped = false
    const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms))

    const wander = async () => {
      await sleep(900 + Math.random() * 1600)
      while (!stopped) {
        const width = petRef.current?.offsetWidth ?? 64
        const margin = 16
        const maxX = Math.max(margin, window.innerWidth - width - margin)
        const targetX = margin + Math.random() * (maxX - margin)
        const currentX = petRef.current?.getBoundingClientRect().left ?? targetX
        const duration = Math.min(10, 2.6 + Math.abs(targetX - currentX) / 150)
        await controlsX.start({ x: targetX, transition: { duration, ease: 'easeInOut' } })
        if (stopped) return
        await sleep(1400 + Math.random() * 2600)
      }
    }

    wander()
    return () => {
      stopped = true
      controlsX.stop()
    }
  }, [reduce, controlsX])

  useEffect(() => {
    if (reduce) return
    let stopped = false
    let timer = 0
    const hop = () => {
      void controlsY.start({ y: [0, -12, 0], transition: { duration: 0.5, ease: 'easeOut' } })
      if (!stopped) timer = window.setTimeout(hop, 900 + Math.random() * 1700)
    }
    timer = window.setTimeout(hop, 600 + Math.random() * 900)
    return () => {
      stopped = true
      window.clearTimeout(timer)
      controlsY.stop()
    }
  }, [reduce, controlsY])

  const handleClick = () => {
    if (reduce) return
    void controlsY.start({ y: [0, -18, 0], transition: { duration: 0.4, ease: 'easeOut' } })
    setExpression('happy')
  }

  const face = (() => {
    if (expression === 'blink') {
      return (
        <>
          <rect x="11" y="17.2" width="4" height="1.4" fill="#0b1220" />
          <rect x="17" y="17.2" width="4" height="1.4" fill="#0b1220" />
        </>
      )
    }
    if (expression === 'happy') {
      return (
        <>
          <rect x="11" y="18" width="1.6" height="1.6" fill="#0b1220" />
          <rect x="12.6" y="16.4" width="1.6" height="1.6" fill="#0b1220" />
          <rect x="14.2" y="18" width="1.6" height="1.6" fill="#0b1220" />
          <rect x="17" y="18" width="1.6" height="1.6" fill="#0b1220" />
          <rect x="18.6" y="16.4" width="1.6" height="1.6" fill="#0b1220" />
          <rect x="20.2" y="18" width="1.6" height="1.6" fill="#0b1220" />
          <rect x="14" y="21.6" width="4" height="2.6" rx="1.1" fill="#0b1220" />
        </>
      )
    }
    if (expression === 'surprised') {
      return (
        <>
          <rect x="10.4" y="14" width="5" height="6" fill="#f8fffe" />
          <rect x="16.6" y="14" width="5" height="6" fill="#f8fffe" />
          <rect x="12" y="15.4" width="2" height="3" fill="#0b1220" />
          <rect x="18.2" y="15.4" width="2" height="3" fill="#0b1220" />
          <rect x="14.6" y="22.4" width="2.8" height="2.8" rx="1.4" fill="#0b1220" />
        </>
      )
    }
    return (
      <>
        <rect x="11" y="15" width="4" height="5" fill="#f8fffe" />
        <rect x="17" y="15" width="4" height="5" fill="#f8fffe" />
        <rect x="12" y="16.4" width="2" height="2.6" fill="#0b1220" />
        <rect x="18" y="16.4" width="2" height="2.6" fill="#0b1220" />
        <rect x="14" y="23" width="4" height="1.6" fill={palette.outline} />
      </>
    )
  })()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 pb-4">
      <m.div className="w-fit" initial={{ x: startX }} animate={controlsX}>
        <button
          ref={petRef}
          type="button"
          aria-label={isPink ? 'Pet the pink mascot' : 'Pet the teal mascot'}
          onClick={handleClick}
          className="pointer-events-auto cursor-pointer border-0 bg-transparent p-0 opacity-90 transition-opacity hover:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
        >
          <m.div animate={controlsY}>
            <div className="h-14 w-14 sm:h-[72px] sm:w-[72px]">
              <svg viewBox="0 0 32 32" width="100%" height="100%" shapeRendering="crispEdges" aria-hidden="true">
                <rect x="7" y="29" width="18" height="2" fill="rgba(0,0,0,0.35)" />
                <path d="M8 12 L8 4 L14 9 Z" fill={palette.outline} />
                <path d="M24 12 L24 4 L18 9 Z" fill={palette.outline} />
                <rect x="5" y="8" width="22" height="21" rx="5" fill={palette.outline} />
                <rect x="7" y="10" width="18" height="17" rx="4" fill={palette.body} />
                {isPink && (
                  <g>
                    <path d="M13.4 5.4 L10 3.2 L10 7.4 Z" fill={palette.bow} />
                    <path d="M18.6 5.4 L22 3.2 L22 7.4 Z" fill={palette.bow} />
                    <rect x="14" y="4" width="4" height="2.6" rx="0.8" fill={palette.bow} />
                  </g>
                )}
                {face}
                <rect x="9" y="20.4" width="2" height="1.4" fill={palette.cheek} opacity="0.5" />
                <rect x="21" y="20.4" width="2" height="1.4" fill={palette.cheek} opacity="0.5" />
              </svg>
            </div>
          </m.div>
        </button>
      </m.div>
    </div>
  )
}
