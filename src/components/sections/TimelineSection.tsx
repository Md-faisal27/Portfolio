import { useEffect, useRef, useState } from 'react'
import { TIMELINE } from '../../data/portfolio'
import { usePrefersReducedMotion } from '../../hooks'
import type { TimelineKind } from '../../types/portfolio'
import { SectionShell } from '../ui'
import { TimelineEntryCard } from './TimelineEntryCard'

interface TimelineSectionProps {
  kind: TimelineKind
  id: string
  index: string
  title: string
}

export function TimelineSection({
  kind,
  id,
  index,
  title,
}: TimelineSectionProps) {
  const railRef = useRef<HTMLDivElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [progress, setProgress] = useState(0)

  const items = TIMELINE.filter((item) => item.kind === kind)

  useEffect(() => {
    if (reducedMotion) return

    const updateProgress = () => {
      const el = railRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportH = window.innerHeight
      const start = viewportH * 0.82
      const total = Math.max(1, rect.height + viewportH * 0.15)
      const clamped = Math.max(0, Math.min(1, (start - rect.top) / total))
      setProgress(clamped)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [reducedMotion])

  const displayProgress = reducedMotion ? 1 : progress

  return (
    <SectionShell id={id} index={index} title={title}>
      <div ref={railRef} className="relative pl-8 sm:pl-11">
        <div
          className="absolute bottom-2 left-[11px] top-2 w-px sm:left-[15px]"
          style={{ backgroundColor: 'var(--border-strong)' }}
          aria-hidden="true"
        />
        <div
          className="absolute left-[11px] top-2 w-[2px] origin-top rounded-full transition-transform duration-150 sm:left-[15px]"
          style={{
            height: 'calc(100% - 16px)',
            backgroundColor: 'var(--accent)',
            transform: `scaleY(${displayProgress})`,
          }}
          aria-hidden="true"
        />

        <ol className="space-y-6">
          {items.map((item, itemIndex) => (
            <TimelineEntryCard
              key={item.id}
              item={item}
              transitionDelayMs={reducedMotion ? 0 : itemIndex * 60}
            />
          ))}
        </ol>
      </div>
    </SectionShell>
  )
}
