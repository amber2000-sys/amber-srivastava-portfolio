import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Project } from '@/data/projects'
import { ProjectCard } from '@/components/ui/project-card'
import { cn } from '@/lib/utils'

interface ProjectCarouselProps {
  projects: Project[]
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    skipSnaps: false,
    dragFree: false,
  })

  const [selected, setSelected] = useState(0)
  const railRef = useRef<HTMLDivElement>(null)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelected(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  // Written straight to the DOM rather than through state: `scroll` fires every
  // frame while dragging, and re-rendering seven cards per frame is what makes
  // a carousel feel heavy.
  const onScroll = useCallback(() => {
    if (!emblaApi || !railRef.current) return
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()))
    railRef.current.style.width = `${Math.max(8, progress * 100)}%`
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    onScroll()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    emblaApi.on('scroll', onScroll)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
      emblaApi.off('scroll', onScroll)
    }
  }, [emblaApi, onSelect, onScroll])

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollPrev()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollNext()
    }
  }

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project case studies"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {/* Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex touch-pan-y md:-ml-6">
          {projects.map((project, i) => (
            <div
              key={project.slug}
              className={cn(
                'min-w-0 shrink-0 grow-0 pl-4 md:pl-6',
                'basis-[88%] sm:basis-[68%] lg:basis-[46%] xl:basis-[40%]',
              )}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${projects.length}`}
            >
              <div
                className={cn(
                  'h-full transition-[transform,opacity] duration-500 ease-out',
                  selected === i ? 'scale-100' : 'scale-[0.97] opacity-55',
                )}
              >
                <ProjectCard project={project} index={i} total={projects.length} active={selected === i} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous project"
            className="glass-button flex h-11 w-11 items-center justify-center rounded-full"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next project"
            className="glass-button flex h-11 w-11 items-center justify-center rounded-full"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="mono-font ml-2 text-xs tracking-[0.18em] text-subtle">
            {String(selected + 1).padStart(2, '0')} <span className="text-white/20">/</span>{' '}
            {String(projects.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`Go to ${project.title}`}
                aria-current={selected === i}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-400',
                  selected === i ? 'w-7 bg-accent' : 'w-1.5 bg-white/18 hover:bg-white/35',
                )}
              />
            ))}
          </div>

          {/* Progress rail */}
          <div className="hidden h-[3px] w-40 overflow-hidden rounded-full bg-white/10 lg:block">
            <div
              ref={railRef}
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent-alt"
              style={{ width: '8%' }}
            />
          </div>
        </div>
      </div>

      <p className="mono-font mt-5 text-[10.5px] tracking-[0.16em] text-subtle/70 uppercase">
        Drag, scroll or use ← → · click a card for the full case study
      </p>
    </div>
  )
}
