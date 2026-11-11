import { useEffect, useState } from 'react'

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number
  cancelIdleCallback?: (id: number) => void
}

export function useIdleReady(timeout = 2000) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const idleWindow = window as IdleWindow

    if (idleWindow.requestIdleCallback) {
      const id = idleWindow.requestIdleCallback(() => setReady(true), { timeout })
      return () => idleWindow.cancelIdleCallback?.(id)
    }

    const id = window.setTimeout(() => setReady(true), 1200)
    return () => window.clearTimeout(id)
  }, [timeout])

  return ready
}
