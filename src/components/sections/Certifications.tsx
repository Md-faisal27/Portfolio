import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { CERTIFICATIONS } from '../../data/portfolio'
import { SectionShell, SurfaceCard } from '../ui'

export function Certifications() {
  return (
    <SectionShell id="certifications" index="06" title="Certifications">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <SurfaceCard
            key={cert.id}
            as="article"
            id={cert.id}
            hoverLift
            className="flex flex-col justify-between p-6"
          >
            <div>
              <div className="mb-4">
                <span
                  className="badge-accent flex h-10 w-10 items-center justify-center rounded-xl border"
                  aria-hidden="true"
                >
                  <BadgeCheck className="h-5 w-5" />
                </span>
              </div>

              <p className="ink-muted font-mono text-xs uppercase tracking-wider">
                {cert.issuer}
              </p>
              <h3 className="ink-primary mt-2 font-display text-lg font-semibold leading-snug">
                {cert.title}
              </h3>
            </div>

            {cert.credentialUrl && (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ink-accent mt-5 inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium transition-colors"
              >
                Verify credential
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </SurfaceCard>
        ))}
      </div>
    </SectionShell>
  )
}
