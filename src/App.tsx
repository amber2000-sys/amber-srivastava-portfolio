import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { Navbar } from '@/components/sections/navbar'
import { Footer } from '@/components/sections/footer'
import Home from '@/pages/home'
import CaseStudy from '@/pages/case-study'

/** Resets scroll on route change, unless we are deep-linking to a section. */
function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    const hasTarget = Boolean((location.state as { scrollTo?: string } | null)?.scrollTo)
    if (hasTarget) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [location.pathname, location.state])

  return null
}

export default function App() {
  return (
    <div className="noise-overlay relative min-h-screen bg-background text-foreground">
      <ScrollManager />
      <Navbar />
      <main>
        <ErrorBoundary
          fallback={
            <div className="flex min-h-screen flex-col items-center justify-center gap-5 px-6 text-center">
              <p className="geist-font text-xl font-light text-foreground">Something went wrong rendering this view.</p>
              <button
                type="button"
                onClick={() => window.location.assign('/')}
                className="primary-button rounded-xl px-6 py-3 text-sm"
              >
                Back to home
              </button>
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/:slug" element={<CaseStudy />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
  )
}
