import { ArrowUpRight, Copy, Check, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import { profile } from '@/data/profile'
import { AuroraBackground } from '@/components/ui/aurora-background'
import { Reveal } from '@/components/ui/reveal'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable — the mailto link is still there */
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/[0.06] py-16 sm:py-20 md:py-28">
      <AuroraBackground className="opacity-30" intensity={1} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />

      <div className="relative mx-auto max-w-5xl px-5 text-center md:px-8">
        <Reveal>
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent/70" />
            <span className="mono-font text-[11px] tracking-[0.28em] text-accent-soft uppercase">Contact</span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-accent/70" />
          </div>

          <h2 className="geist-font text-balance text-3xl leading-[1.1] font-light tracking-tight text-foreground md:text-5xl">
            Let’s build something that
            <span className="gradient-text block">has to work in production</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed font-light text-muted-foreground">
            I’m open to full-stack and mobile engineering roles where the work is real — systems with users, constraints and
            consequences. The fastest way to reach me is email.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-11 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${profile.email}`}
              className="primary-button flex min-w-[200px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm"
            >
              <Mail className="h-4 w-4" />
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="glass-button flex min-w-[150px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-medium text-foreground"
            >
              {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
              { icon: Linkedin, label: 'LinkedIn', value: 'amber-srivastava', href: profile.links.linkedin },
              { icon: MapPin, label: 'Location', value: 'Gurugram, India', href: undefined },
            ].map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <div className="glass-card group flex h-full items-center gap-3.5 rounded-2xl px-4 py-4 text-left">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon className="h-4 w-4 text-accent-soft" strokeWidth={1.5} />
                  </span>
                  <span className="min-w-0">
                    <span className="mono-font block text-[9.5px] tracking-[0.2em] text-subtle uppercase">{label}</span>
                    <span className="mt-1 block truncate text-[13px] text-foreground/90">{value}</span>
                  </span>
                  {href && (
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 shrink-0 text-white/25 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-soft" />
                  )}
                </div>
              )
              return href ? (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={label}>{inner}</div>
              )
            })}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
