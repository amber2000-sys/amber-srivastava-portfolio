import { projects } from '@/data/projects'
import { ProjectCarousel } from '@/components/ui/project-carousel'
import { SectionHeading } from '@/components/ui/reveal'

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden border-t border-white/[0.06] py-16 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/25 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Selected work"
          title={
            <>
              Seven systems in production, <span className="gradient-text">documented end to end</span>
            </>
          }
          description="Each card opens a full case study — the constraint that made the problem hard, the architecture I chose, and what it changed for the people using it."
        />

        <div className="mt-14">
          <ProjectCarousel projects={projects} />
        </div>
      </div>
    </section>
  )
}
