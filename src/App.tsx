import { useCallback, useState } from 'react'
import { Footer, Navbar } from './components/layout'
import {
  About,
  Certifications,
  Contact,
  Hero,
  Projects,
  Skills,
  TimelineSection,
} from './components/sections'
import { NAV_ITEMS } from './data/portfolio'
import { useActiveSection, useTheme } from './hooks'

const SECTION_IDS = NAV_ITEMS.map((item) => item.id)

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const activeSection = useActiveSection(SECTION_IDS)
  const [expandedProjectIds, setExpandedProjectIds] = useState<Set<string>>(
    () => new Set(['sahayak-ai']),
  )

  const handleToggleProject = useCallback((id: string) => {
    setExpandedProjectIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />

      <main id="main-content">
        <Hero theme={theme} />
        <About />
        <Projects
          expandedIds={expandedProjectIds}
          onToggleProject={handleToggleProject}
        />
        <Skills />
        <TimelineSection
          kind="experience"
          id="experience"
          index="04"
          title="Experience"
        />
        <TimelineSection
          kind="education"
          id="education"
          index="05"
          title="Education"
        />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
