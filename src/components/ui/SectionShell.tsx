import type { ReactNode } from 'react'
import { useReveal } from '../../hooks'
import { cn } from '../../utils/cn'
import { SectionHeader } from './SectionHeader'

interface SectionShellProps {
  id: string
  index: string
  title: string
  children: ReactNode
}

export function SectionShell({ id, index, title, children }: SectionShellProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  const headingId = `${id}-heading`

  return (
    <section id={id} aria-labelledby={headingId} className="py-12 sm:py-16">
      <div
        ref={ref}
        className={cn(
          'reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-8',
          visible && 'is-visible',
        )}
      >
        <SectionHeader index={index} id={headingId} title={title} />
        {children}
      </div>
    </section>
  )
}
