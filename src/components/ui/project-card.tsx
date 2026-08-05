import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { getIcon } from '@/lib/icons'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: Project
  index: number
  total: number
  active?: boolean
}

export function ProjectCard({ project, index, total, active = true }: ProjectCardProps) {
  const Icon = getIcon(project.icon)
  const [from, to] = project.accent

  return (
    <Link
      to={`/projects/${project.slug}`}
      className={cn(
        'group glass-card relative flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-500',
        active ? 'opacity-100' : 'opacity-45',
      )}
    >
      {/* Visual header */}
      <div className="project-image relative m-2 h-40 shrink-0 overflow-hidden rounded-2xl sm:h-44">
        <div
          className="absolute inset-0 opacity-70 transition-opacity duration-500 group-hover:opacity-95"
          style={{
            background: `radial-gradient(120% 130% at 12% 8%, ${from}38 0%, transparent 58%), radial-gradient(100% 120% at 88% 92%, ${to}45 0%, transparent 62%)`,
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.5) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full blur-2xl" style={{ background: `${from}30` }} />
            <Icon
              className="relative h-11 w-11 transition-transform duration-500 group-hover:scale-110"
              strokeWidth={1.25}
              style={{ color: from }}
            />
          </div>
        </div>

        <div className="absolute top-3 left-3">
          <Badge variant="mono">{project.kind}</Badge>
        </div>
        <div className="mono-font absolute top-3 right-3.5 text-[10px] tracking-[0.2em] text-white/35">
          {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col px-5 pb-5 sm:px-6 sm:pb-6">
        <div className="mono-font mb-3 flex items-center gap-2 text-[10px] tracking-[0.18em] text-subtle uppercase">
          <span>{project.category}</span>
        </div>

        <h3 className="geist-font text-[1.32rem] leading-snug font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-white">
          {project.title}
        </h3>
        <p className="mt-1.5 text-[13px] leading-snug text-accent-soft/80">{project.subtitle}</p>

        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-muted-foreground">{project.cardSummary}</p>

        {/* Headline metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          {project.scale.slice(0, 2).map((metric) => (
            <div key={metric.label} className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-3 py-2.5">
              <div className="geist-font text-lg leading-none font-light tracking-tight" style={{ color: from }}>
                {metric.value}
              </div>
              <div className="mt-1.5 line-clamp-2 text-[10.5px] leading-tight text-subtle">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 5).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="geist-font text-[13px] font-medium text-foreground/80 transition-colors group-hover:text-accent-soft">
            Read case study
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] transition-all duration-300 group-hover:border-accent/40 group-hover:bg-accent/10">
            <ArrowUpRight className="h-4 w-4 text-foreground/70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft" />
          </span>
        </div>
      </div>
    </Link>
  )
}
