import { Link } from 'react-router-dom'
import { ArrowUpRight, GraduationCap } from 'lucide-react'
import { education, experience } from '@/data/experience'
import { projects } from '@/data/projects'
import { Reveal, SectionHeading } from '@/components/ui/reveal'
import { Badge } from '@/components/ui/badge'

export function Experience() {
  return (
    <section id="experience" className="relative border-t border-white/[0.06] py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Enterprise scale, <span className="gradient-text">from day one</span>
            </>
          }
          description="Enterprise logistics and real-time platforms — not side projects. Every bullet below has a running deployment behind it."
        />

        <div className="mt-14 space-y-5">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <article className="glass-card relative overflow-hidden rounded-3xl p-6 md:p-8">
                {/* Left accent rail */}
                <span className="absolute top-8 bottom-8 left-0 w-px bg-gradient-to-b from-accent/60 via-accent/15 to-transparent" />

                <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="geist-font text-xl font-medium tracking-tight text-foreground md:text-2xl">
                        {job.company}
                      </h3>
                      {job.current && (
                        <Badge variant="accent">
                          <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="mt-2 text-[15px] text-accent-soft">{job.role}</p>
                  </div>
                  <div className="shrink-0 md:text-right">
                    <div className="mono-font text-[11px] tracking-[0.16em] text-foreground/70 uppercase">{job.period}</div>
                    <div className="mono-font mt-1.5 text-[10.5px] tracking-[0.14em] text-subtle uppercase">
                      {job.location}
                    </div>
                  </div>
                </header>

                <p className="mt-5 max-w-3xl text-[14.5px] leading-relaxed font-light text-muted-foreground">{job.blurb}</p>

                <ul className="mt-6 space-y-3">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3.5">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                      <span className="text-[13.5px] leading-relaxed text-muted-foreground">{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-1.5">
                  {job.stack.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>

                {job.relatedProjects && (
                  <div className="mt-7 border-t border-white/[0.06] pt-6">
                    <div className="mono-font mb-3 text-[10px] tracking-[0.22em] text-subtle uppercase">
                      Systems delivered here
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {job.relatedProjects.map((slug) => {
                        const project = projects.find((p) => p.slug === slug)
                        if (!project) return null
                        return (
                          <Link
                            key={slug}
                            to={`/projects/${slug}`}
                            className="group glass-button flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs text-muted-foreground hover:text-foreground"
                          >
                            {project.title}
                            <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        {/* Education */}
        <Reveal delay={0.1} className="mt-6">
          <div className="glass-card rounded-3xl p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                <GraduationCap className="h-4 w-4 text-accent-soft" strokeWidth={1.5} />
              </span>
              <h3 className="geist-font text-lg font-medium tracking-tight text-foreground">Education</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {education.map((item) => (
                <div key={item.institution} className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
                  <div className="geist-font text-[15px] leading-snug font-medium text-foreground">{item.institution}</div>
                  <div className="mt-1.5 text-[13px] text-muted-foreground">{item.degree}</div>
                  <div className="mono-font mt-3 flex items-center gap-2 text-[10px] tracking-[0.16em] text-subtle uppercase">
                    <span>{item.period}</span>
                    <span className="h-1 w-1 rounded-full bg-white/20" />
                    <span>{item.location}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
