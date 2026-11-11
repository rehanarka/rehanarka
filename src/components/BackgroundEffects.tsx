import { Suspense, lazy } from 'react'
import { useIdleReady } from '../hooks/useIdleReady'

const PixelSnow = lazy(() => import('./ui/PixelSnow'))

export default function BackgroundEffects() {
  const ready = useIdleReady()

  if (!ready) return null

  return (
    <Suspense fallback={null}>
      <PixelSnow className="fixed inset-0 z-0 pointer-events-none opacity-60 " color="#ffffff" flakeSize={0.006} minFlakeSize={1} pixelResolution={120} speed={0.45} depthFade={7} farPlane={18} brightness={0.75} gamma={0.4545} density={0.12} variant="square" direction={125} />
    </Suspense>
  )
}
