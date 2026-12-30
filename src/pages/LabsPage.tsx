import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Github } from 'lucide-react';
import { LAB_TEMPLATES } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Glyph } from '../components/Glyphs';

export function LabsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const single = slug ? LAB_TEMPLATES.find((l) => l.slug === slug) : undefined;

  useDocumentTitle(
    single ? `${single.title} — Ideas | Prince Gupta` : 'Planned Ideas — Prince Gupta',
    single?.tagline ?? 'Planned product concepts and future experiments (not yet completed).',
  );

  if (slug && single) {
    return (
      <div className="shell pt-32 pb-24 sm:pt-40">
        <Link
          to="/labs"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-signal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Ideas
        </Link>

        <div className="mt-8 space-y-6">
          <div className="flex items-center gap-3">
            <Glyph name={single.glyph} className="h-9 w-9 text-signal" />
            <span className="rounded-full border border-accent-violet/40 bg-accent-violet/10 px-3 py-1 font-mono text-xs text-accent-violet">
              {single.status}
            </span>
          </div>
          <h1 className="font-hero text-fg">{single.title}</h1>
          <p className="max-w-2xl font-lede text-muted">{single.tagline}</p>
        </div>

        <div className="mt-12 grid gap-8 rounded-[28px] border border-line bg-tile-a p-7 sm:p-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-wider text-signal">Who it&apos;s for</p>
            <p className="text-lg text-fg/90">{single.whoItIsFor}</p>

            <p className="pt-4 font-mono text-xs uppercase tracking-wider text-signal">
              Planned scope
            </p>
            <ul className="space-y-2.5">
              {single.whatsIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-fg/85">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-6 border-t border-line pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted">Planned stack</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {single.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-bg px-3.5 py-1.5 font-mono text-xs text-fg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {single.demoUrl && (
                <a href={single.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-signal btn-lg">
                  Live demo
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {single.repoUrl ? (
                <a href={single.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line btn-lg">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>
              ) : (
                <span className="inline-flex min-h-[48px] items-center rounded-full border border-line bg-bg px-5 font-mono text-xs text-muted">
                  Repository coming soon
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shell pt-32 pb-24 sm:pt-40">
      <div className="space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">
          Product ideas · Planned, not yet implemented
        </p>
        <h1 className="font-page-title text-fg">Ideas</h1>
        <p className="max-w-2xl font-lede text-muted">
          Concepts and future experiments kept clearly separate from completed builds.
        </p>
      </div>

      <div className="mt-14 space-y-6">
        {LAB_TEMPLATES.map((lab) => (
          <article
            key={lab.slug}
            className="grid gap-8 rounded-[24px] border border-line bg-tile-a p-7 sm:p-9 lg:grid-cols-12"
          >
            <div className="space-y-4 lg:col-span-8">
              <div className="flex items-center gap-3">
                <Glyph name={lab.glyph} className="h-7 w-7 text-signal" />
                <span className="rounded-full border border-accent-violet/40 bg-accent-violet/10 px-3 py-1 font-mono text-xs text-accent-violet">
                  {lab.status}
                </span>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                {lab.title}
              </h2>
              <p className="text-muted">{lab.tagline}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-fg/80">
                {lab.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-end gap-3 lg:col-span-4 lg:justify-end">
              <Link to={`/labs/${lab.slug}`} className="btn btn-signal">
                Inspect
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 font-mono text-xs text-muted">
                Planned
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
