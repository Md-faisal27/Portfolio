import { ArrowDown, ArrowUpRight, FileDown } from 'lucide-react'
import { PROFILE } from '../../data/portfolio'
import type { ThemeMode } from '../../types/portfolio'
import { NodeNetworkCanvas } from '../canvas/NodeNetworkCanvas'
import { ActionLink, GitHubIcon, LinkedInIcon } from '../ui'

interface HeroProps {
  theme: ThemeMode
}

const SOCIAL_LINKS = [
  { label: 'GitHub', href: PROFILE.githubUrl, Icon: GitHubIcon },
  { label: 'LinkedIn', href: PROFILE.linkedinUrl, Icon: LinkedInIcon },
] as const

export function Hero({ theme }: HeroProps) {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-[76vh] items-center overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-14"
    >
      <div
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <NodeNetworkCanvas theme={theme} />

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(ellipse 70% 65% at 22% 48%, rgba(7,11,18,0.88) 0%, rgba(7,11,18,0.45) 55%, rgba(7,11,18,0.12) 100%)'
              : 'radial-gradient(ellipse 70% 65% at 22% 48%, rgba(247,249,252,0.92) 0%, rgba(247,249,252,0.52) 55%, rgba(247,249,252,0.14) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="ink-primary font-display text-4xl font-bold tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
            {PROFILE.name}
          </h1>

          <p className="ink-accent mt-4 font-display text-xl font-medium tracking-tight sm:text-2xl">
            {PROFILE.headline}
          </p>

          <p className="ink-secondary mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
            {PROFILE.oneLineIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <ActionLink href="#projects" variant="primary">
              View Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </ActionLink>

            <ActionLink
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              variant="secondary"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </ActionLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-secondary inline-flex min-h-[40px] items-center gap-2 text-sm font-medium transition-colors hover:text-[var(--text)]"
              >
                <Icon className="h-[18px] w-[18px]" />
                <span>{label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />
    </section>
  )
}
