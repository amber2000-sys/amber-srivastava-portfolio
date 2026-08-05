import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'accent' | 'outline' | 'mono'
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] leading-none font-medium tracking-wide whitespace-nowrap',
        variant === 'default' && 'skill-badge text-muted-foreground',
        variant === 'accent' && 'border border-accent/30 bg-accent/10 text-accent-soft',
        variant === 'outline' && 'border border-white/12 text-muted-foreground',
        variant === 'mono' && 'mono-font skill-badge text-[10px] tracking-[0.18em] text-subtle uppercase',
        className,
      )}
    >
      {children}
    </span>
  )
}
