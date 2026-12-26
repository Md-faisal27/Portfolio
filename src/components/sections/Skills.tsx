import { SKILL_GROUPS } from '../../data/portfolio'
import { SectionShell } from '../ui'

export function Skills() {
  return (
    <SectionShell id="skills" index="03" title="Skills">
      <div className="border-default divide-y border-y">
        {SKILL_GROUPS.map(({ category, items }) => (
          <div key={category} className="border-default py-4 sm:py-5">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-baseline md:gap-8">
              <h3 className="ink-muted font-mono text-xs font-medium uppercase tracking-wider md:col-span-3">
                {category}
              </h3>

              <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-2 md:col-span-9">
                {items.map((skill, idx) => (
                  <li key={skill} className="inline-flex items-center">
                    <span className="ink-primary text-[15px] font-medium sm:text-base">
                      {skill}
                    </span>
                    {idx < items.length - 1 && (
                      <span
                        className="ml-2.5 select-none text-xs"
                        style={{ color: 'var(--border-strong)' }}
                        aria-hidden="true"
                      >
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionShell>
  )
}
