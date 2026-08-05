import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.07] bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05]">
                <span className="geist-font text-[13px] font-semibold tracking-tight">{profile.initials}</span>
              </span>
              <span className="geist-font text-[15px] font-medium tracking-tight">{profile.name}</span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-muted-foreground">
              Full-stack and mobile engineer in Gurugram, building logistics, fleet-tracking and AI document systems that
              run every day.
            </p>
          </div>

          <div>
            <div className="mono-font mb-4 text-[10px] tracking-[0.22em] text-subtle uppercase">Case studies</div>
            <ul className="space-y-2.5">
              {projects.slice(0, 5).map((project) => (
                <li key={project.slug}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {project.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mono-font mb-4 text-[10px] tracking-[0.22em] text-subtle uppercase">Elsewhere</div>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, '')}`}
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  Phone
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="divider my-10" />

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="glass-button flex items-center gap-2 rounded-full px-4 py-2 text-[11px] tracking-wide text-muted-foreground hover:text-foreground"
          >
            Back to top
            <ArrowUp className="h-3 w-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
