import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { animate, m, useAnimationControls, useMotionValue, useReducedMotion } from 'framer-motion'

type Expression = 'idle' | 'blink' | 'happy' | 'surprised' | 'scared'
type Variant = 'teal' | 'pink'

type PixelPetProps = {
  variant?: Variant
  startRatio?: number
}

type DragState = {
  grabX: number
  grabY: number
  baseTop: number
  startClientX: number
  startClientY: number
  lastX: number
  lastT: number
  vx: number
  moved: boolean
}

const palettes = {
  teal: { outline: '#0f766e', body: '#5eead4', cheek: '#0d9488', bow: '#0f766e' },
  pink: { outline: '#9d174d', body: '#f9a8d4', cheek: '#db2777', bow: '#be123c' },
}

const petSize = (viewportWidth: number) => (viewportWidth < 640 ? 56 : 72)
const MIN_X = 16
const MAX_LIFT = 720

export default function PixelPet({ variant = 'teal', startRatio = 0.3 }: PixelPetProps) {
  const reduce = useReducedMotion()
  const petRef = useRef<HTMLButtonElement | null>(null)
  const hopControls = useAnimationControls()
  const [expression, setExpression] = useState<Expression>('idle')
  const [viewportWidth, setViewportWidth] = useState(() => (typeof window === 'undefined' ? 0 : document.documentElement.clientWidth))
  const [startX] = useState(() => {
    if (typeof window === 'undefined') return 0
    const width = document.documentElement.clientWidth
    const size = petSize(width)
    return Math.max(MIN_X, Math.min(width * startRatio, width - size - MIN_X))
  })
  const x = useMotionValue(startX)
  const y = useMotionValue(0)
  const dragging = useRef(false)
  const falling = useRef(false)
  const hovering = useRef(false)
  const dragged = useRef(false)
  const dragState = useRef<DragState | null>(null)
  const walkAnim = useRef<ReturnType<typeof animate> | null>(null)

  const palette = palettes[variant]
  const isPink = variant === 'pink'
  const maxX = Math.max(MIN_X, viewportWidth - petSize(viewportWidth) - MIN_X)

  const getBounds = () => {
    const width = document.documentElement.clientWidth
    return { min: MIN_X, max: Math.max(MIN_X, width - petSize(width) - MIN_X) }
  }

  useEffect(() => {
    const handleResize = () => setViewportWidth(document.documentElement.clientWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    walkAnim.current?.stop()
    if (x.get() > maxX) x.set(maxX)
  }, [maxX, x])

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
    const timers = new Set<number>()
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const id = window.setTimeout(() => {
          timers.delete(id)
          resolve()
        }, ms)
        timers.add(id)
      })

    const run = async () => {
      await sleep(900 + Math.random() * 1500)
      while (!stopped) {
        if (!dragging.current && !falling.current && !hovering.current) {
          const { min, max } = getBounds()
          const target = min + Math.random() * (max - min)
          const distance = Math.abs(target - x.get())
          const duration = Math.min(18, Math.max(3, distance / 55))
          walkAnim.current = animate(x, target, { duration, ease: 'easeInOut' })
          await walkAnim.current.finished.catch(() => undefined)
          if (stopped) return
        }
        await sleep(1400 + Math.random() * 2600)
      }
    }

    void run()
    return () => {
      stopped = true
      timers.forEach((id) => window.clearTimeout(id))
      timers.clear()
      walkAnim.current?.stop()
    }
  }, [reduce, x])

  useEffect(() => {
    if (reduce) return
    let stopped = false
    let timer = 0
    const hop = () => {
      if (!dragging.current && !falling.current) {
        void hopControls.start({ y: [0, -12, 0], transition: { duration: 0.5, ease: 'easeOut' } })
      }
      if (!stopped) timer = window.setTimeout(hop, 900 + Math.random() * 1700)
    }
    timer = window.setTimeout(hop, 600 + Math.random() * 900)
    return () => {
      stopped = true
      window.clearTimeout(timer)
      hopControls.stop()
    }
  }, [reduce, hopControls])

  const finishDrag = (state: DragState) => {
    dragState.current = null
    dragging.current = false
    if (!state.moved) return

    falling.current = true
    setExpression('scared')
    const height = Math.max(0, -y.get())
    const duration = Math.min(1.3, 0.28 + height / 900)
    const bounds = getBounds()
    const drift = Math.max(-0.4, Math.min(0.4, state.vx)) * 60
    const targetX = Math.min(bounds.max, Math.max(bounds.min, x.get() + drift))

    animate(x, targetX, { duration, ease: 'easeOut' })
    void animate(y, 0, { duration, ease: [0.5, 0, 0.9, 0.4] })
      .finished.then(() => {
        falling.current = false
        setExpression('idle')
      })
      .catch(() => undefined)
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || falling.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    dragging.current = true
    dragged.current = false
    walkAnim.current?.stop()

    const state: DragState = {
      grabX: event.clientX - rect.left,
      grabY: event.clientY - rect.top,
      baseTop: rect.top - y.get(),
      startClientX: event.clientX,
      startClientY: event.clientY,
      lastX: event.clientX,
      lastT: performance.now(),
      vx: 0,
      moved: false,
    }
    dragState.current = state
    setExpression('surprised')

    const onMove = (moveEvent: PointerEvent) => {
      if (!dragging.current || dragState.current !== state) return
      const bounds = getBounds()
      const nextX = Math.min(bounds.max, Math.max(bounds.min, moveEvent.clientX - state.grabX))
      const nextY = Math.min(0, Math.max(-MAX_LIFT, moveEvent.clientY - state.grabY - state.baseTop))
      x.set(nextX)
      y.set(nextY)
      const now = performance.now()
      const dt = now - state.lastT
      if (dt > 0) {
        state.vx = (moveEvent.clientX - state.lastX) / dt
        state.lastX = moveEvent.clientX
        state.lastT = now
      }
      if (Math.hypot(moveEvent.clientX - state.startClientX, moveEvent.clientY - state.startClientY) > 3) {
        state.moved = true
        dragged.current = true
      }
    }

    const onUp = () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
      finishDrag(state)
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
  }

  const handleClick = () => {
    if (dragged.current) {
      dragged.current = false
      return
    }
    if (reduce || falling.current) return
    void hopControls.start({ y: [0, -18, 0], transition: { duration: 0.4, ease: 'easeOut' } })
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
    if (expression === 'scared') {
      return (
        <>
          <rect x="10.4" y="13.6" width="5" height="6.4" fill="#f8fffe" />
          <rect x="16.6" y="13.6" width="5" height="6.4" fill="#f8fffe" />
          <rect x="12.8" y="15.4" width="1.8" height="3" fill="#0b1220" />
          <rect x="18" y="15.4" width="1.8" height="3" fill="#0b1220" />
          <rect x="14.4" y="22.4" width="3.2" height="2.6" rx="1.3" fill="#0b1220" />
          <rect x="21.8" y="11.6" width="1.6" height="3.4" rx="0.8" fill="#38bdf8" />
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
      <m.div
        className="pointer-events-auto w-fit touch-none select-none"
        style={{ x, y }}
        onPointerEnter={() => {
          hovering.current = true
          walkAnim.current?.stop()
        }}
        onPointerLeave={() => {
          hovering.current = false
        }}
        onPointerDown={handlePointerDown}
      >
        <button
          ref={petRef}
          type="button"
          aria-label={isPink ? 'Pet the pink mascot' : 'Pet the teal mascot'}
          onClick={handleClick}
          className="cursor-grab border-0 bg-transparent p-0 opacity-90 transition-opacity hover:opacity-100 active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
        >
          <m.div animate={hopControls}>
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
