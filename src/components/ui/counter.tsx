import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface CounterProps {
  value: string
  suffix?: string
  duration?: number
}

/**
 * Counts up to a numeric value when scrolled into view. Non-numeric values
 * (e.g. "45s", "−40%") are rendered verbatim.
 */
export function Counter({ value, suffix = '', duration = 1400 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const target = Number(value.replace(/[^0-9.]/g, ''))
  const isNumeric = Number.isFinite(target) && /\d/.test(value)
  const [display, setDisplay] = useState(isNumeric ? '0' : value)

  useEffect(() => {
    if (!inView || !isNumeric) return
    const start = performance.now()
    let frame = 0

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = target * eased
      setDisplay(target % 1 === 0 ? String(Math.round(current)) : current.toFixed(1))
      if (t < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, isNumeric, target, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}
