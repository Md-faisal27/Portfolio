interface SectionHeaderProps {
  index: string
  title: string
  id?: string
}

export function SectionHeader({ index, title, id }: SectionHeaderProps) {
  return (
    <div className="mb-7 max-w-2xl sm:mb-8">
      <div className="mb-3 flex items-center gap-3">
        <span className="ink-accent font-mono text-xs font-medium tracking-wider">
          {index}
        </span>
        <span className="h-px w-8" style={{ backgroundColor: 'var(--border-strong)' }} aria-hidden="true" />
      </div>
      <h2
        id={id}
        className="ink-primary font-display text-3xl font-bold tracking-tight sm:text-4xl"
      >
        {title}
      </h2>
    </div>
  )
}
