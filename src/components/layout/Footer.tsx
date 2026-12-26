import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../../data/portfolio'

export function Footer() {
  return (
    <footer className="border-default border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <p className="ink-muted text-xs">
          {PROFILE.name} · {PROFILE.headline}
        </p>
        <a
          href="#top"
          className="surface-card ink-secondary inline-flex min-h-[36px] items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
