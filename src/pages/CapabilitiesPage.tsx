import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  CAPABILITIES,
  PROJECTS,
  SKILL_CATEGORIES,
  SKILL_PROFICIENCY_GROUPS,
} from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Glyph } from '../components/Glyphs';

export function CapabilitiesPage() {
  useDocumentTitle(
    'Skills & Capabilities — Prince Gupta',
    'Technical skills grouped honestly by category and proficiency level: Comfortable, Working Knowledge, and Currently Learning.',
  );

  return (
    <div className="shell pt-32 pb-24 sm:pt-40">
      <div className="space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">
          Skills &amp; learning
        </p>
        <h1 className="font-page-title text-fg">Skills</h1>
        <p className="max-w-2xl font-lede text-muted">
          Separated honestly by proficiency level — technologies implemented in coursework and
          projects vs. technologies currently being explored.
        </p>
      </div>

      {/* Three proficiency groups */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {SKILL_PROFICIENCY_GROUPS.map((group) => (
          <div key={group.level} className="rounded-[24px] border border-line bg-tile-a p-6 space-y-4">
            <div>
              <h2 className="font-display text-2xl font-semibold uppercase tracking-tight text-signal">
                {group.level}
              </h2>
              <p className="mt-1 text-xs text-muted">{group.note}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-fg"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Category breakdown */}
      <div className="mt-16 grid gap-4 border-t border-line pt-14 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((cat) => (
          <div key={cat.title} className="rounded-[20px] border border-line bg-tile-a p-5">
            <h3 className="font-mono text-xs uppercase tracking-wider text-signal">{cat.title}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-fg/85">{cat.items.join(' · ')}</p>
          </div>
        ))}
      </div>

      {/* Six areas */}
      <div className="mt-16 divide-y divide-line border-t border-line">
        {CAPABILITIES.map((cap, idx) => {
          const examples = cap.exampleSlugs
            .map((slug) => PROJECTS.find((p) => p.slug === slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <section key={cap.id} id={cap.id} className="grid gap-8 py-14 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-4">
                <div className="flex items-center gap-3">
                  <Glyph name={cap.glyph} className="h-7 w-7 text-signal" />
                  <span className="font-mono text-xs text-muted">0{idx + 1}</span>
                </div>
                <h2 className="font-display text-3xl font-semibold uppercase tracking-tight text-fg sm:text-4xl">
                  {cap.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted">{cap.problemSolved}</p>
                <Link
                  to={`/work?filter=${encodeURIComponent(cap.filterTarget)}`}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal"
                >
                  Filter {cap.filterTarget} projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="space-y-6 lg:col-span-8">
                <div className="rounded-[24px] border border-line bg-tile-a p-6 sm:p-7">
                  <p className="mb-4 font-mono text-xs uppercase tracking-wider text-muted">
                    Focus areas
                  </p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {cap.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-fg/90">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {examples.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {examples.map((ex) => (
                      <Link
                        key={ex.slug}
                        to={`/work/${ex.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-[20px] border border-line bg-tile-a px-5 py-4 transition-colors hover:border-signal/60"
                      >
                        <div>
                          <p className="font-display font-semibold uppercase tracking-tight text-fg group-hover:text-signal">
                            {ex.title}
                          </p>
                          <p className="font-mono text-xs text-muted">
                            {ex.status} · {ex.sector}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-muted group-hover:text-signal" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
