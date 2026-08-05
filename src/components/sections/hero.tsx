import { motion } from 'framer-motion'
import { ArrowDown, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { profile, stats } from '@/data/profile'
import { AuroraBackground } from '@/components/ui/aurora-background'
import { SplineScene } from '@/components/ui/splite'
import { Spotlight } from '@/components/ui/spotlight'
import { Counter } from '@/components/ui/counter'
import { useIsSmallScreen } from '@/hooks/use-media-query'

const scrollTo = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.1 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function Hero() {
  const isSmallScreen = useIsSmallScreen()

  return (
    <section id="top" className="relative w-full overflow-hidden pt-24 pb-10 sm:pt-28 md:min-h-[100svh] md:pt-32 md:pb-14">
      <AuroraBackground className="opacity-[0.72]" intensity={1.45} />
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-background via-background/80 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6">
          {/* ---------------- Left: copy ---------------- */}
          <div className="relative z-10">
            <motion.div variants={fade} initial="hidden" animate="show" custom={0}>
              <span className="glass-button inline-flex items-center gap-2.5 rounded-full px-3.5 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="mono-font text-[10.5px] tracking-[0.16em] text-muted-foreground uppercase">
                  {profile.availability}
                </span>
              </span>
            </motion.div>

            <motion.h1
              variants={fade}
              initial="hidden"
              animate="show"
              custom={1}
              className="geist-font mt-6 text-[2.15rem] leading-[1.06] font-light tracking-tight text-foreground sm:mt-7 sm:text-5xl lg:text-[4.1rem]"
            >
              {profile.headline.line1}
              <span className="gradient-text block tracking-tight">{profile.headline.line2}</span>
            </motion.h1>

            <motion.p
              variants={fade}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 max-w-xl text-base leading-relaxed font-light text-muted-foreground md:text-[1.06rem]"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              variants={fade}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center"
            >
              <button
                type="button"
                onClick={() => scrollTo('#work')}
                className="primary-button min-w-[172px] rounded-xl px-6 py-3.5 text-sm"
              >
                View my work
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="glass-button flex min-w-[172px] items-center justify-center rounded-xl px-6 py-3.5 text-sm font-medium text-foreground"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.div
              variants={fade}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-9 sm:gap-x-6"
            >
              {[
                { icon: MapPin, label: profile.location, href: undefined },
                { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
                { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
                { icon: Linkedin, label: 'LinkedIn', href: profile.links.linkedin },
              ].map(({ icon: Icon, label, href }) => {
                const content = (
                  <span className="flex items-center gap-2 text-[13px] text-muted-foreground transition-colors duration-300 hover:text-foreground">
                    <Icon className="h-3.5 w-3.5 text-accent/70" />
                    {label}
                  </span>
                )
                return href ? (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <span key={label}>{content}</span>
                )
              })}
            </motion.div>
          </div>

          {/* ---------------- Right: 3D robot ---------------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="glass-card relative h-[300px] overflow-hidden rounded-3xl bg-black/40 sm:h-[400px] lg:h-[500px]">
              <Spotlight className="-top-24 left-10 md:left-40" size={320} />
              <div className="pointer-events-none absolute inset-0 z-[5] bg-[radial-gradient(70%_60%_at_50%_50%,transparent_0%,rgba(5,5,6,0.55)_100%)]" />

              <div className="absolute inset-0">
                <SplineScene scene={profile.splineScene} className="h-full w-full" />
              </div>

              {!isSmallScreen && (
                <div className="pointer-events-none absolute bottom-4 left-5 z-10 max-w-[70%]">
                  <div className="mono-font text-[10px] leading-relaxed tracking-[0.14em] text-white/30 uppercase">
                    Move your cursor — the robot follows
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* ---------------- Stat strip ---------------- */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-12 lg:mt-16"
        >
          <div className="divider mb-8" />
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="geist-font text-3xl leading-none font-light tracking-tight text-foreground md:text-[2.4rem]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2.5 text-[12.5px] leading-snug text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={() => scrollTo('#about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mono-font mx-auto mt-10 flex md:mt-14 items-center gap-2 text-[10px] tracking-[0.24em] text-subtle uppercase transition-colors hover:text-foreground"
        >
          Scroll
          <ArrowDown className="h-3 w-3 animate-float" />
        </motion.button>
      </div>
    </section>
  )
}
