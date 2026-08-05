import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

/** Fade + rise on scroll into view. Used for every section entrance. */
export function Reveal({ children, className, delay = 0, y = 26, once = true }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

interface SectionHeadingProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({ eyebrow, title, description, align = 'left', className }: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <div className={cn('mb-4 flex items-center gap-3', align === 'center' && 'justify-center')}>
        <span className="h-px w-8 bg-gradient-to-r from-accent/70 to-transparent" />
        <span className="mono-font text-[11px] tracking-[0.28em] text-accent-soft uppercase">{eyebrow}</span>
      </div>
      <h2 className="geist-font text-balance text-3xl leading-[1.12] font-light tracking-tight text-foreground md:text-4xl lg:text-[2.85rem]">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed font-light text-muted-foreground md:text-lg">{description}</p>
      )}
    </Reveal>
  )
}
