import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

interface SurfaceCardProps {
  id?: string
  as?: 'article' | 'div'
  hoverLift?: boolean
  className?: string
  children: ReactNode
}

export function SurfaceCard({
  id,
  as = 'div',
  hoverLift = false,
  className,
  children,
}: SurfaceCardProps) {
  const Component = as
  return (
    <Component
      id={id}
      className={cn(
        'surface-card rounded-2xl border transition-all duration-300',
        hoverLift && 'hover:-translate-y-0.5',
        className,
      )}
    >
      {children}
    </Component>
  )
}
