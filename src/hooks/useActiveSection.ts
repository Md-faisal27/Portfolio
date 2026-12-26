import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      if (scrollY < 160) {
        setActiveId('')
        return
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40
      if (nearBottom) {
        setActiveId(sectionIds[sectionIds.length - 1] ?? '')
        return
      }

      const probe = scrollY + window.innerHeight * 0.3
      let current = ''
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= probe) {
          current = id
        }
      }
      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [sectionIds])

  return activeId
}
