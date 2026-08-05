import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, Menu, X } from 'lucide-react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  const goToSection = (href: string) => {
    setOpen(false)
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: href } })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 transition-all duration-500',
        scrolled ? 'border-b border-white/[0.07] bg-background/88 backdrop-blur-xl' : 'border-b border-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Home">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] backdrop-blur-md">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-accent/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="geist-font relative text-[13px] font-semibold tracking-tight text-foreground">
              {profile.initials}
            </span>
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="geist-font text-[15px] font-medium tracking-tight text-foreground">{profile.name}</span>
            <span className="mono-font mt-1 text-[9.5px] tracking-[0.2em] text-subtle uppercase">{profile.role}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => goToSection(link.href)}
              className="rounded-lg px-3.5 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:bg-white/[0.04] hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="glass-button hidden items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-foreground sm:flex"
          >
            <Mail className="h-3.5 w-3.5" />
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="glass-button flex h-10 w-10 items-center justify-center rounded-xl md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/[0.07] bg-background/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => goToSection(link.href)}
                  className="border-b border-white/[0.05] py-3.5 text-left text-sm text-muted-foreground last:border-0 hover:text-foreground"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={`mailto:${profile.email}`}
                className="primary-button mt-4 mb-2 flex items-center justify-center gap-2 rounded-xl py-3 text-sm"
              >
                <Mail className="h-3.5 w-3.5" />
                Get in touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
