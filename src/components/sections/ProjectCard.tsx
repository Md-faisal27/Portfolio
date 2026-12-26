import { CheckCircle2, ChevronDown, ExternalLink, Layers } from 'lucide-react'
import type { ProjectItem } from '../../types/portfolio'
import { cn } from '../../utils/cn'
import { ActionLink, Badge, SurfaceCard } from '../ui'

interface ProjectCardProps {
  project: ProjectItem
  isExpanded: boolean
  onToggle: (id: string) => void
}

export function ProjectCard({ project, isExpanded, onToggle }: ProjectCardProps) {
  return (
    <SurfaceCard
      as="article"
      id={project.id}
      hoverLift
      className="group flex flex-col p-5 sm:p-7"
    >
      <div className="mb-4">
        <span className="ink-accent font-mono text-xs font-medium">
          PROJECT {project.index}
        </span>
        <h3 className="ink-primary mt-1.5 font-display text-2xl font-bold tracking-tight">
          {project.name}
        </h3>
        <p className="ink-muted text-sm font-medium">{project.subtitle}</p>
      </div>

      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name} live website`}
        className="border-default block overflow-hidden rounded-xl border transition-colors"
      >
        <img
          src={project.thumbnailUrl}
          alt={`${project.name} website preview thumbnail`}
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </a>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.contextBadges.map((badge) => (
          <Badge key={badge} variant="neutral">
            {badge}
          </Badge>
        ))}
      </div>

      <p className="ink-secondary mt-4 text-[15px] leading-relaxed">
        {project.summary}
      </p>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => onToggle(project.id)}
          aria-expanded={isExpanded}
          aria-controls={`${project.id}-details`}
          className={cn(
            'inline-flex min-h-[42px] w-full items-center justify-between rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:cursor-pointer',
            isExpanded ? 'badge-accent' : 'surface-sub ink-primary',
          )}
        >
          <span className="inline-flex items-center gap-2">
            <Layers className="h-4 w-4" aria-hidden="true" />
            {isExpanded ? 'Hide project details' : 'Expand project details'}
          </span>
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform duration-300',
              isExpanded && 'rotate-180',
            )}
            aria-hidden="true"
          />
        </button>
      </div>

      <div
        id={`${project.id}-details`}
        data-open={isExpanded}
        className="accordion-content"
      >
        <div className="accordion-inner">
          <div className="border-default mt-5 space-y-5 border-t pt-5">
            <div>
              <h4 className="ink-muted mb-3 font-mono text-xs font-medium uppercase tracking-wider">
                Key Features
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((feature) => (
                  <li
                    key={feature}
                    className="ink-secondary flex items-start gap-2.5 text-sm leading-relaxed"
                  >
                    <CheckCircle2
                      className="ink-accent mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="ink-muted mb-3 font-mono text-xs font-medium uppercase tracking-wider">
                Project Links
              </h4>
              <ActionLink
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
                className="w-full"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                Live Demo
              </ActionLink>
            </div>
          </div>
        </div>
      </div>
    </SurfaceCard>
  )
}
