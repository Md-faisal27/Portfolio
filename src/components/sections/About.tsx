import { GraduationCap, Target } from 'lucide-react'
import { PROFILE } from '../../data/portfolio'
import { SectionShell, SurfaceCard } from '../ui'

const HIGHLIGHTS = [
  {
    label: 'Looking For',
    value: 'AI/ML or Data Analysis internship or entry-level role',
    Icon: Target,
  },
  {
    label: 'Current Program',
    value: 'B.Tech CSE · MMMUT Gorakhpur (2025–2028)',
    Icon: GraduationCap,
  },
] as const

export function About() {
  return (
    <SectionShell id="about" index="01" title="About">
      <SurfaceCard className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <div className="surface-sub border-accent relative mx-auto aspect-square max-w-[280px] overflow-hidden rounded-xl border lg:mx-0 lg:max-w-none">
            <img
              src={PROFILE.photoUrl}
              alt={`Portrait of ${PROFILE.name}`}
              className="h-full w-full object-cover object-top"
              loading="lazy"
            />
            <span
              className="border-accent pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l-2 border-t-2"
              aria-hidden="true"
            />
            <span
              className="border-accent pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b-2 border-r-2"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-8">
          <p className="ink-primary font-display text-xl font-medium leading-snug sm:text-2xl">
            {PROFILE.aboutLead}
          </p>
          <p className="ink-secondary mt-4 text-base leading-relaxed">
            {PROFILE.aboutBody}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {HIGHLIGHTS.map(({ label, value, Icon }) => (
              <div key={label} className="surface-sub rounded-xl border p-4">
                <div className="ink-accent flex items-center gap-2 text-xs font-medium">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono uppercase tracking-wider">{label}</span>
                </div>
                <p className="ink-primary mt-2 text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </SurfaceCard>
    </SectionShell>
  )
}
