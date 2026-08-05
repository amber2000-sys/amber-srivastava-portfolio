import { motion } from 'framer-motion'
import { ChevronDown, ChevronRight } from 'lucide-react'
import type { DiagramSpec, Tone } from '@/data/projects'
import { RichText } from '@/components/ui/rich-text'
import { cn } from '@/lib/utils'

const toneStyles: Record<Tone, string> = {
  accent: 'border-accent/35 bg-accent/[0.07] text-accent-soft shadow-[0_0_28px_-14px_rgba(52,211,153,0.55)]',
  alt: 'border-cyan-400/30 bg-cyan-400/[0.06] text-cyan-200/90 shadow-[0_0_28px_-14px_rgba(34,211,238,0.5)]',
  warn: 'border-amber-400/28 bg-amber-400/[0.055] text-amber-200/90 shadow-[0_0_28px_-16px_rgba(251,191,36,0.45)]',
  neutral: 'border-white/10 bg-white/[0.035] text-foreground/85',
}

const dotStyles: Record<Tone, string> = {
  accent: 'bg-accent',
  alt: 'bg-cyan-400',
  warn: 'bg-amber-400',
  neutral: 'bg-white/40',
}

interface SystemDiagramProps {
  spec: DiagramSpec
  className?: string
}

/**
 * Layered architecture diagram: each layer is a column (a row on mobile) of
 * nodes, joined by animated connectors. Purely CSS/SVG — no image assets.
 */
export function SystemDiagram({ spec, className }: SystemDiagramProps) {
  return (
    <figure className={cn('glass-card overflow-hidden rounded-3xl', className)}>
      <figcaption className="border-b border-white/[0.07] px-6 py-5 md:px-8">
        <div className="mono-font mb-2 text-[10px] tracking-[0.28em] text-accent-soft uppercase">System design</div>
        <h3 className="geist-font text-lg font-medium tracking-tight text-foreground md:text-xl">{spec.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{spec.caption}</p>
      </figcaption>

      {/* Layers */}
      <div className="relative px-4 py-7 md:px-6">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
        <div className="relative flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-0">
          {spec.layers.map((layer, li) => (
            <div key={layer.title} className="flex flex-col gap-2 lg:flex-1 lg:flex-row lg:items-stretch">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: li * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="min-w-0 flex-1"
              >
                <div className="mono-font mb-3 px-1 text-[10px] tracking-[0.2em] text-subtle uppercase">
                  {String(li + 1).padStart(2, '0')} · {layer.title}
                </div>
                <div className="flex flex-col gap-2">
                  {layer.nodes.map((node) => {
                    const tone: Tone = node.tone ?? 'neutral'
                    return (
                      <div
                        key={node.label}
                        className={cn('rounded-xl border px-3.5 py-3 transition-colors duration-300', toneStyles[tone])}
                      >
                        <div className="flex items-start gap-2">
                          <span className={cn('mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full', dotStyles[tone])} />
                          <div className="min-w-0">
                            <div className="geist-font text-[13px] leading-snug font-medium">{node.label}</div>
                            {node.sub && (
                              <div className="mono-font mt-1 text-[10.5px] leading-snug text-muted-foreground">{node.sub}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>

              {li < spec.layers.length - 1 && (
                <div className="flex items-center justify-center py-1 lg:w-9 lg:py-0">
                  <div className="relative flex h-full w-full items-center justify-center">
                    <span className="absolute h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent lg:h-[70%] lg:w-px lg:bg-gradient-to-b" />
                    <ChevronRight className="relative hidden h-4 w-4 text-white/25 lg:block" />
                    <ChevronDown className="relative h-4 w-4 text-white/25 lg:hidden" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Flow */}
      <div className="border-t border-white/[0.07] px-6 py-6 md:px-8">
        <div className="mono-font mb-4 text-[10px] tracking-[0.28em] text-subtle uppercase">Request / data flow</div>
        <ol className="space-y-3">
          {spec.flow.map((step, i) => (
            <li key={i} className="flex gap-3.5">
              <span className="mono-font mt-[2px] flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-accent/25 bg-accent/[0.08] text-[10px] text-accent-soft">
                {i + 1}
              </span>
              <span className="text-sm leading-relaxed text-muted-foreground">
                <RichText>{step}</RichText>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </figure>
  )
}
