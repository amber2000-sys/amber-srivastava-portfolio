import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle2, Lightbulb, TriangleAlert } from 'lucide-react'
import { getAdjacentProjects, getProject } from '@/data/projects'
import { getIcon } from '@/lib/icons'
import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/ui/reveal'
import { RichText } from '@/components/ui/rich-text'
import { AuroraBackground } from '@/components/ui/aurora-background'

function SubHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-8">
      <div className="mono-font mb-3 text-[10px] tracking-[0.28em] text-accent-soft uppercase">{eyebrow}</div>
      <h2 className="geist-font text-2xl leading-tight font-light tracking-tight text-foreground md:text-[2rem]">{title}</h2>
    </div>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) return <Navigate to="/" replace />

  const { prev, next } = getAdjacentProjects(project.slug)
  const Icon = getIcon(project.icon)
  const [from] = project.accent

  return (
    <article className="relative">
      {/* ---------------- Header ---------------- */}
      <header className="relative overflow-hidden border-b border-white/[0.06] pt-32 pb-16 md:pt-40 md:pb-20">
        <AuroraBackground className="opacity-25" intensity={1} />
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[46rem] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: `${from}22` }}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

        <div className="relative mx-auto max-w-5xl px-5 md:px-8">
          <Link
            to="/"
            state={{ scrollTo: '#work' }}
            className="group mono-font inline-flex items-center gap-2 text-[10.5px] tracking-[0.2em] text-subtle uppercase transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <div className="flex items-center gap-3">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                style={{ borderColor: `${from}40`, background: `${from}12` }}
              >
                <Icon className="h-5 w-5" strokeWidth={1.4} style={{ color: from }} />
              </span>
              <div>
                <Badge variant="mono">{project.kind}</Badge>
                <div className="mono-font mt-1.5 text-[10px] tracking-[0.18em] text-subtle uppercase">
                  {project.category}
                </div>
              </div>
            </div>

            <h1 className="geist-font mt-7 text-balance text-[2.2rem] leading-[1.06] font-light tracking-tight text-foreground md:text-[3.4rem]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed font-light text-muted-foreground md:text-xl">
              {project.subtitle}
            </p>

            <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                { label: 'Role', value: project.role },
                { label: 'Category', value: project.category },
              ].map((item) => (
                <div key={item.label}>
                  <dt className="mono-font text-[9.5px] tracking-[0.22em] text-subtle uppercase">{item.label}</dt>
                  <dd className="mt-2 text-[13.5px] leading-snug text-foreground/85">{item.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 md:px-8">
        {/* ---------------- Scale metrics ----------------
             Sits clear of the header rather than tucked under it: the header's
             bottom fade was painting over the top of these numbers. */}
        <Reveal className="relative z-20 mt-10 md:mt-12">
          {/* Column count follows the metric count so a short list never leaves an
              empty cell showing the container's lighter background. */}
          <div
            className={`glass-card grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/[0.06] ${
              project.scale.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            }`}
          >
            {project.scale.map((metric, i) => (
              <div
                key={metric.label}
                className={`bg-card px-5 py-7 ${
                  project.scale.length % 2 === 1 && i === project.scale.length - 1 ? 'col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div
                  className="geist-font text-[1.6rem] leading-[1.15] font-light tracking-tight md:text-[1.8rem]"
                  style={{ color: from }}
                >
                  {metric.value}
                </div>
                <div className="mt-3 text-[11.5px] leading-snug text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        {/* ---------------- Overview ---------------- */}
        <section className="py-14 sm:py-16 md:py-24">
          <SubHeading eyebrow="Context" title="What the system is and why it exists" />
          <div className="space-y-6">
            {project.overview.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <p className="text-[15.5px] leading-[1.85] font-light text-muted-foreground md:text-base">
                  <RichText>{paragraph}</RichText>
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- Ownership ---------------- */}
        <section className="border-t border-white/[0.06] py-14 sm:py-16 md:py-24">
          <SubHeading eyebrow="Ownership" title="What I built" />
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <ul className="space-y-3.5">
                {project.responsibilities.map((item) => (
                  <li key={item} className="flex gap-3.5">
                    <CheckCircle2 className="mt-[3px] h-4 w-4 shrink-0 text-accent/80" strokeWidth={1.6} />
                    <span className="text-[14px] leading-relaxed text-muted-foreground">
                      <RichText>{item}</RichText>
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div key={feature.title} className="glass-card rounded-2xl p-4.5">
                    <h3 className="geist-font text-[13.5px] leading-snug font-medium text-foreground">{feature.title}</h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">{feature.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------- Problems ---------------- */}
        <section className="border-t border-white/[0.06] py-14 sm:py-16 md:py-24">
          <SubHeading eyebrow="Engineering" title="The hard problems, and how I solved them" />
          <div className="space-y-4">
            {project.problems.map((item, i) => (
              <Reveal key={item.title} delay={Math.min(i, 4) * 0.05}>
                <div className="glass-card overflow-hidden rounded-3xl">
                  <div className="flex items-start gap-4 border-b border-white/[0.06] px-6 py-5 md:px-7">
                    <span className="mono-font mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[11px] text-foreground/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="geist-font text-[17px] leading-snug font-medium tracking-tight text-foreground md:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <div className="grid gap-px bg-white/[0.05] md:grid-cols-2">
                    <div className="bg-background/60 px-6 py-6 md:px-7">
                      <div className="mono-font mb-3 flex items-center gap-2 text-[9.5px] tracking-[0.22em] text-amber-200/70 uppercase">
                        <TriangleAlert className="h-3.5 w-3.5" strokeWidth={1.6} />
                        Problem
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                        <RichText>{item.problem}</RichText>
                      </p>
                    </div>

                    <div className="bg-background/60 px-6 py-6 md:px-7">
                      <div className="mono-font mb-3 flex items-center gap-2 text-[9.5px] tracking-[0.22em] text-accent-soft/80 uppercase">
                        <Lightbulb className="h-3.5 w-3.5" strokeWidth={1.6} />
                        What I did
                      </div>
                      <ul className="space-y-2.5">
                        {item.solution.map((step) => (
                          <li key={step} className="flex gap-3">
                            <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                            <span className="text-[13.5px] leading-relaxed text-muted-foreground">
                              <RichText>{step}</RichText>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-white/[0.06] px-6 py-5 md:px-7">
                    <CheckCircle2 className="mt-[2px] h-4 w-4 shrink-0" strokeWidth={1.6} style={{ color: from }} />
                    <p className="text-[13.5px] leading-relaxed text-foreground/85">
                      <span className="mono-font mr-2 text-[9.5px] tracking-[0.22em] text-subtle uppercase">Result</span>
                      <RichText>{item.result}</RichText>
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------------- Impact + stack ---------------- */}
        <section className="border-t border-white/[0.06] py-14 sm:py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <div>
              <SubHeading eyebrow="Outcome" title="What changed" />
              <Reveal>
                <ul className="space-y-4">
                  {project.impact.map((item) => (
                    <li key={item} className="flex gap-3.5">
                      <span
                        className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: from }}
                      />
                      <span className="text-[14.5px] leading-relaxed text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div>
              <SubHeading eyebrow="Stack" title="Technologies used" />
              <Reveal delay={0.08}>
                <div className="space-y-5">
                  {project.stack.map((group) => (
                    <div key={group.group}>
                      <div className="mono-font mb-2.5 text-[9.5px] tracking-[0.22em] text-subtle uppercase">
                        {group.group}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <Badge key={item}>{item}</Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>

      {/* ---------------- Prev / next ---------------- */}
      <nav className="border-t border-white/[0.06] py-14">
        <div className="mx-auto grid max-w-5xl gap-3 px-5 sm:grid-cols-2 md:px-8">
          {prev && (
            <Link to={`/projects/${prev.slug}`} className="glass-card group rounded-2xl p-5">
              <div className="mono-font mb-2 flex items-center gap-2 text-[9.5px] tracking-[0.22em] text-subtle uppercase">
                <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                Previous
              </div>
              <div className="geist-font text-[15px] leading-snug font-medium text-foreground">{prev.title}</div>
            </Link>
          )}
          {next && (
            <Link to={`/projects/${next.slug}`} className="glass-card group rounded-2xl p-5 sm:text-right">
              <div className="mono-font mb-2 flex items-center gap-2 text-[9.5px] tracking-[0.22em] text-subtle uppercase sm:justify-end">
                Next
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </div>
              <div className="geist-font text-[15px] leading-snug font-medium text-foreground">{next.title}</div>
            </Link>
          )}
        </div>
      </nav>
    </article>
  )
}
