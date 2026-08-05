import { about, marqueeTech } from '@/data/profile'
import { Reveal, SectionHeading } from '@/components/ui/reveal'
import { RichText } from '@/components/ui/rich-text'
import { Marquee } from '@/components/ui/marquee'
import { getIcon } from '@/lib/icons'

export function About() {
  return (
    <section id="about" className="relative border-t border-white/[0.06] py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Marquee items={marqueeTech} className="mb-12 opacity-80 sm:mb-16" />

        <SectionHeading
          eyebrow={about.eyebrow}
          title={
            <>
              {about.title.split(' ').slice(0, 2).join(' ')}{' '}
              <span className="gradient-text">{about.title.split(' ').slice(2).join(' ')}</span>
            </>
          }
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div className="space-y-6">
            {about.paragraphs.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-[15px] leading-[1.85] font-light text-muted-foreground md:text-base">
                  <RichText>{paragraph}</RichText>
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <dl className="glass-card divide-y divide-white/[0.06] rounded-2xl">
              {about.facts.map((fact) => (
                <div key={fact.label} className="px-5 py-4">
                  <dt className="mono-font text-[10px] tracking-[0.2em] text-subtle uppercase">{fact.label}</dt>
                  <dd className="geist-font mt-1.5 text-sm leading-snug text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {about.pillars.map((pillar, i) => {
            const Icon = getIcon(pillar.icon)
            return (
              <Reveal key={pillar.title} delay={i * 0.07}>
                <div className="glass-card group h-full rounded-2xl p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07]">
                    <Icon className="h-4.5 w-4.5 text-accent-soft" strokeWidth={1.5} />
                  </span>
                  <h3 className="geist-font mt-4 text-[15px] font-medium tracking-tight text-foreground">{pillar.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{pillar.body}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
