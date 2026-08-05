import { skillGroups } from '@/data/profile'
import { Reveal, SectionHeading } from '@/components/ui/reveal'
import { getIcon } from '@/lib/icons'

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-white/[0.06] py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              The stack I actually <span className="gradient-text">ship with</span>
            </>
          }
          description="Grouped by what it does rather than by buzzword — everything listed here is in something running today."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = getIcon(group.icon)
            return (
              <Reveal key={group.title} delay={(i % 3) * 0.08}>
                <div className="glass-card h-full rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-4 w-4 text-accent-soft" strokeWidth={1.5} />
                    </span>
                    <h3 className="geist-font text-[15px] font-medium tracking-tight text-foreground">{group.title}</h3>
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="skill-badge rounded-lg px-2.5 py-1.5 text-[11.5px] leading-none text-muted-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
