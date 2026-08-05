import { cn } from '@/lib/utils'

interface MarqueeProps {
  items: readonly string[]
  className?: string
}

/** Infinite horizontal tech marquee with edge fade. */
export function Marquee({ items, className }: MarqueeProps) {
  const row = [...items, ...items]

  return (
    <div
      className={cn('group relative w-full overflow-hidden', className)}
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
      }}
    >
      <div className="flex w-max animate-marquee items-center gap-3 group-hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mono-font skill-badge rounded-full px-4 py-2 text-xs tracking-wide whitespace-nowrap text-muted-foreground"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
