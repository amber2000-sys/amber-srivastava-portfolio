import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Experience } from '@/components/sections/experience'
import { Work } from '@/components/sections/work'
import { Skills } from '@/components/sections/skills'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!target) return
    // Wait a frame so the section is mounted before scrolling.
    const id = window.setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
    return () => window.clearTimeout(id)
  }, [location.state])

  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Work />
      <Skills />
      <Contact />
    </>
  )
}
