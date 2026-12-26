import type { ReactNode } from 'react'
import { cn } from '../../utils/cn'

type BadgeVariant = 'neutral' | 'accent' | 'muted'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  size?: 'xs' | 'sm'
  rounded?: 'md' | 'full'
  className?: string
}

export function Badge({
  children,
  variant = 'neutral',
  size = 'sm',
  rounded = 'md',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border font-mono font-medium',
        rounded === 'full' ? 'rounded-full' : 'rounded-md',
        size === 'xs' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]',
        variant === 'accent' && 'badge-accent',
        variant === 'neutral' && 'badge-neutral',
        variant === 'muted' && 'surface-sub ink-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}
