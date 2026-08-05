import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Cpu } from 'lucide-react'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { useIsSmallScreen } from '@/hooks/use-media-query'
import { cn } from '@/lib/utils'

const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  /** Milliseconds to wait for the scene before showing the offline placeholder. */
  timeout?: number
}

function ScenePlaceholder({ state }: { state: 'loading' | 'offline' }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-48 w-48 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute inset-8 rounded-full border border-accent/25" />
        <div className="absolute inset-8 animate-pulse-ring rounded-full border border-accent/30" />
        {state === 'loading' ? (
          <span className="loader" />
        ) : (
          <span className="mono-font relative px-4 text-center text-[10px] leading-relaxed tracking-[0.22em] text-muted-foreground uppercase">
            3D scene
            <br />
            unavailable
          </span>
        )}
      </div>
    </div>
  )
}

/**
 * Lightweight stand-in shown on phones. Pure CSS — no WebGL context, no 2MB
 * runtime download, no battery drain, and it still looks intentional.
 */
function MobileScenePlaceholder() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-44 w-44 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-accent/12 blur-3xl" />
        <div className="absolute inset-4 rounded-full border border-accent/20" />
        <div className="absolute inset-10 rounded-full border border-cyan-400/20" />
        <div className="absolute inset-4 animate-pulse-ring rounded-full border border-accent/25" />
        <div className="animate-float relative flex flex-col items-center gap-3">
          <Cpu className="h-9 w-9 text-accent-soft" strokeWidth={1.2} />
          <span className="mono-font text-center text-[9px] leading-relaxed tracking-[0.22em] text-muted-foreground uppercase">
            Full 3D scene
            <br />
            on desktop
          </span>
        </div>
      </div>
    </div>
  )
}

/**
 * Lazily-loaded Spline 3D scene.
 *
 * Wrapped in an ErrorBoundary because the Spline runtime throws on scene fetch
 * failure — without isolation that would unmount the entire page. Also shows a
 * loader while the runtime downloads and gives up after `timeout`.
 */
export function SplineScene({ scene, className, timeout = 15000 }: SplineSceneProps) {
  const isSmallScreen = useIsSmallScreen()
  const [loaded, setLoaded] = useState(false)
  const [timedOut, setTimedOut] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (isSmallScreen) return
    timer.current = window.setTimeout(() => setTimedOut(true), timeout)
    return () => window.clearTimeout(timer.current)
  }, [timeout, isSmallScreen])

  useEffect(() => {
    if (loaded) window.clearTimeout(timer.current)
  }, [loaded])

  // Never mount the Spline runtime on phones — the lazy chunk is never even
  // fetched, which is most of the mobile performance win.
  if (isSmallScreen) return <MobileScenePlaceholder />

  if (timedOut && !loaded) return <ScenePlaceholder state="offline" />

  return (
    <ErrorBoundary fallback={<ScenePlaceholder state="offline" />}>
      <div className="relative h-full w-full">
        {!loaded && (
          <div className="absolute inset-0 z-10">
            <ScenePlaceholder state="loading" />
          </div>
        )}
        <Suspense fallback={null}>
          <Spline
            scene={scene}
            onLoad={() => setLoaded(true)}
            className={cn('transition-opacity duration-700', loaded ? 'opacity-100' : 'opacity-0', className)}
          />
        </Suspense>
      </div>
    </ErrorBoundary>
  )
}
