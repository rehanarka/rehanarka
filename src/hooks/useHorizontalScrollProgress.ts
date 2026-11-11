import { useCallback, useRef, useState } from 'react'

export function useHorizontalScrollProgress() {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)

  const onScroll = useCallback(() => {
    const scroller = scrollerRef.current
    if (!scroller) return
    const maxScroll = scroller.scrollWidth - scroller.clientWidth
    setProgress(maxScroll > 0 ? scroller.scrollLeft / maxScroll : 0)
  }, [])

  return { scrollerRef, progress, onScroll }
}
