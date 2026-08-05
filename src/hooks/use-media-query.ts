import { useEffect, useState } from 'react'

/** SSR-safe media query hook. */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? false : window.matchMedia(query).matches,
  )

  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/**
 * True on phones / small tablets. Used to skip the WebGL shader and the 3D
 * scene, which are the two heaviest things on the page.
 */
export function useIsSmallScreen() {
  return useMediaQuery('(max-width: 767px)')
}

/** True when the device has limited GPU/CPU headroom or the user opted out of motion. */
export function useLowPowerMode() {
  const small = useIsSmallScreen()
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const [weak, setWeak] = useState(false)

  useEffect(() => {
    const cores = navigator.hardwareConcurrency ?? 8
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8
    setWeak(cores <= 4 || memory <= 4)
  }, [])

  return small || reduced || weak
}
