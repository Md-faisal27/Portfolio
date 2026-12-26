import { PROJECTS } from '../../data/portfolio'
import { SectionShell } from '../ui'
import { ProjectCard } from './ProjectCard'

interface ProjectsProps {
  expandedIds: Set<string>
  onToggleProject: (id: string) => void
}

export function Projects({ expandedIds, onToggleProject }: ProjectsProps) {
  return (
    <SectionShell id="projects" index="02" title="Projects">
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            isExpanded={expandedIds.has(project.id)}
            onToggle={onToggleProject}
          />
        ))}
      </div>
    </SectionShell>
  )
}
