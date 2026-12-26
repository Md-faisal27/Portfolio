import { Award, Briefcase, GraduationCap, MapPin } from 'lucide-react'
import type { TimelineItem } from '../../types/portfolio'
import { cn } from '../../utils/cn'
import { Badge, SurfaceCard } from '../ui'

interface TimelineEntryCardProps {
  item: TimelineItem
  transitionDelayMs: number
}

export function TimelineEntryCard({
  item,
  transitionDelayMs,
}: TimelineEntryCardProps) {
  const isExperience = item.kind === 'experience'
  const Icon = isExperience ? Briefcase : GraduationCap

  return (
    <li
      id={item.id}
      className="relative"
      style={{ transitionDelay: `${transitionDelayMs}ms` }}
    >
      <span
        className="absolute -left-8 top-6 flex h-6 w-6 items-center justify-center rounded-full border-2 transition-colors sm:-left-11 sm:h-8 sm:w-8"
        style={{
          backgroundColor: 'var(--bg)',
          borderColor: isExperience ? 'var(--accent)' : 'var(--border-strong)',
          color: isExperience ? 'var(--accent)' : 'var(--text-secondary)',
        }}
        aria-hidden="true"
      >
        <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
      </span>

      <SurfaceCard as="article" className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="ink-primary font-display text-xl font-bold tracking-tight">
              {item.roleOrDegree}
            </h3>
            <p className="ink-secondary mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium">
              <span>{item.organization}</span>
              <span className="ink-muted" aria-hidden="true">
                ·
              </span>
              <span className="ink-muted inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {item.location}
              </span>
            </p>
          </div>

          <Badge variant="neutral" size="sm">
            {item.period}
          </Badge>
        </div>

        <ul className="mt-4 space-y-1.5">
          {item.details.map((detail) => {
            const isAward = detail.toLowerCase().includes('best performer')
            return (
              <li
                key={detail}
                className={cn(
                  'flex items-start gap-2 text-sm leading-relaxed',
                  isAward ? 'ink-primary font-medium' : 'ink-secondary',
                )}
              >
                {isAward ? (
                  <Award
                    className="ink-accent mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                    aria-hidden="true"
                  />
                )}
                <span>{detail}</span>
              </li>
            )
          })}
        </ul>

        {item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="muted" size="xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </SurfaceCard>
    </li>
  )
}
