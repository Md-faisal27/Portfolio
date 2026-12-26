import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

type ActionVariant = 'primary' | 'secondary'
type ActionSize = 'sm' | 'md'

function getActionClasses(variant: ActionVariant, size: ActionSize, className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors',
    variant === 'primary' ? 'btn-primary' : 'btn-secondary border',
    size === 'sm' ? 'min-h-[42px] px-3.5 py-2 text-xs' : 'min-h-[46px] px-5 py-2.5 text-sm',
    className,
  )
}

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ActionVariant
  size?: ActionSize
  children: ReactNode
}

export function ActionLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ActionLinkProps) {
  return (
    <a className={getActionClasses(variant, size, className)} {...props}>
      {children}
    </a>
  )
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ActionVariant
  size?: ActionSize
  children: ReactNode
}

export function ActionButton({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={cn(getActionClasses(variant, size, className), 'hover:cursor-pointer')}
      {...props}
    >
      {children}
    </button>
  )
}
