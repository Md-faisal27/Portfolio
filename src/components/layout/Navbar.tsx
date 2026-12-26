import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_ITEMS } from '../../data/portfolio'
import type { ThemeMode } from '../../types/portfolio'
import { cn } from '../../utils/cn'

interface NavbarProps {
  theme: ThemeMode
  onToggleTheme: () => void
  activeSection: string
}

export function Navbar({ theme, onToggleTheme, activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <>
      <a
        href="#main-content"
        className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:shadow-lg"
      >
        Skip to main content
      </a>

      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-all duration-200',
          scrolled ? 'border-default backdrop-blur-md' : 'border-transparent',
        )}
        style={{
          backgroundColor: scrolled ? 'var(--bg-nav)' : 'transparent',
          WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        }}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-end px-4 sm:px-6 lg:justify-between lg:px-8">
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'rounded-md px-3 py-2 text-[13px] font-medium transition-colors hover:text-[var(--text)]',
                    isActive ? 'ink-accent' : 'ink-secondary',
                  )}
                  style={{
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="surface-card ink-primary inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="surface-card ink-primary inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:cursor-pointer lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="border-default border-t px-4 py-3 lg:hidden"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium transition-colors',
                        isActive ? 'ink-accent' : 'ink-secondary',
                      )}
                      style={{
                        backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                      }}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </header>
    </>
  )
}
