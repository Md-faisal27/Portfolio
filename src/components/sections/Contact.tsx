import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { COPY_FEEDBACK_MS } from '../../constants/theme'
import { PROFILE } from '../../data/portfolio'
import { copyTextToClipboard } from '../../utils/clipboard'
import {
  ActionButton,
  ActionLink,
  GitHubIcon,
  LinkedInIcon,
  SectionShell,
  SurfaceCard,
} from '../ui'

const CONTACT_PROFILES = [
  {
    name: 'LinkedIn',
    label: PROFILE.linkedinLabel,
    href: PROFILE.linkedinUrl,
    Icon: LinkedInIcon,
  },
  {
    name: 'GitHub',
    label: PROFILE.githubLabel,
    href: PROFILE.githubUrl,
    Icon: GitHubIcon,
  },
] as const

export function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    const ok = await copyTextToClipboard(PROFILE.email)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), COPY_FEEDBACK_MS)
  }

  return (
    <SectionShell id="contact" index="07" title="Contact">
      <SurfaceCard className="p-6 sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="ink-accent font-mono text-xs uppercase tracking-wider">
              Direct Email
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="ink-primary mt-2 block break-words font-display text-[17px] font-bold leading-snug tracking-tight transition-colors sm:text-2xl lg:text-3xl"
            >
              {PROFILE.email}
            </a>
            <p className="ink-secondary mt-3 text-sm leading-relaxed">
              Feel free to reach out for internship or entry-level opportunities in
              AI/ML and data analysis.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ActionButton onClick={handleCopyEmail} variant="primary">
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied email
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy email
                  </>
                )}
              </ActionButton>

              <ActionLink href={`mailto:${PROFILE.email}`} variant="secondary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send email
              </ActionLink>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? `Copied ${PROFILE.email} to clipboard` : ''}
            </span>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            {CONTACT_PROFILES.map(({ name, label, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-sub ink-primary flex min-h-[64px] items-center justify-between rounded-xl border px-5 py-3.5 transition-colors hover:border-[var(--accent-border)]"
              >
                <span className="flex items-center gap-3">
                  <Icon className="ink-accent h-5 w-5" />
                  <span>
                    <span className="block text-sm font-semibold">{name}</span>
                    <span className="ink-muted block font-mono text-[11px]">
                      {label}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="ink-muted h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </SurfaceCard>
    </SectionShell>
  )
}
