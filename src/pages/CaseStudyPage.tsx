import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ProjectMockup } from '../components/ProjectMockup';

export function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PROJECTS[index] : undefined;
  const nextProject = index >= 0 ? PROJECTS[(index + 1) % PROJECTS.length] : PROJECTS[0];

  useDocumentTitle(
    project ? `${project.title} — Case Study | Prince Gupta` : 'Project not found — Prince Gupta',
    project?.summary ?? 'Case study detail page.',
  );

  if (!project) {
    return (
      <div className="shell pt-40 pb-28 text-center space-y-6">
        <p className="font-mono text-xs text-signal">404</p>
        <h1 className="font-section text-fg">Not found</h1>
        <Link to="/work" className="btn btn-signal btn-lg">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <article className="shell pt-32 pb-24 sm:pt-36">
      <Link
        to="/work"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted transition-colors hover:text-signal"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
      </Link>

      <header className="mt-6 space-y-6">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.sector}</span>
          <span>·</span>
          <span className="rounded-full border border-signal/40 bg-signal/10 px-2.5 py-0.5 text-signal">
            {project.status}
          </span>
          <span>·</span>
          <span>
            {String(index + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
          </span>
        </div>

        <h1 className="font-hero text-fg">{project.title}</h1>
        <p className="max-w-3xl font-lede text-fg/80">{project.summary}</p>

        {/* Facts strip */}
        <div className="grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Role</p>
            <p className="mt-1 font-semibold text-fg">{project.role}</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Type</p>
            <p className="mt-1 font-semibold text-fg">{project.client}</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Stack</p>
            <p className="mt-1 text-sm text-fg/90">{project.stack.join(' · ')}</p>
          </div>
          <div className="flex flex-wrap items-start gap-2 lg:justify-end">
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-signal">
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub Repo
              </a>
            ) : (
              <span className="inline-flex min-h-[44px] items-center rounded-full border border-line bg-tile-a px-4 font-mono text-xs text-muted">
                Repository coming soon
              </span>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                Live demo
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
        {project.repoNote && (
          <p className="font-mono text-xs text-muted">Note: {project.repoNote}</p>
        )}
      </header>

      <div className="mt-10 max-h-[70vh] overflow-hidden rounded-[24px] border border-line">
        <ProjectMockup project={project} />
      </div>

      {/* Problem & constraints */}
      <section className="mt-20 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">01 · Problem</p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight text-fg">
            Problem &amp; context
          </h2>
        </div>
        <div className="space-y-6 lg:col-span-8">
          <p className="font-lede text-fg/90">{project.problem}</p>
          <div className="rounded-[24px] border border-line bg-tile-a p-6">
            <p className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
              Key constraints
            </p>
            <ul className="space-y-2.5">
              {project.constraints.map((c) => (
                <li key={c} className="flex items-start gap-3 text-fg/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Main features & ownership */}
      <section className="mt-20 grid gap-8 border-t border-line pt-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">02 · Features</p>
          <h2 className="mt-2 font-display text-3xl font-semibold uppercase tracking-tight text-fg">
            Key features
          </h2>
        </div>
        <div className="space-y-6 lg:col-span-8">
          <ul className="grid gap-3 sm:grid-cols-2">
            {project.features.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-[20px] border border-line bg-tile-a p-5 text-sm text-fg/90"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-muted">
            <strong className="text-fg">Scope:</strong> {project.teamScope}
          </p>
        </div>
      </section>

      {/* Decisions */}
      <section className="mt-20 border-t border-line pt-16">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">03 · Approach</p>
          <h2 className="font-section text-fg">Design choices</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {project.decisions.map((decision, i) => {
            const isLime = (i + 1) % 4 === 0;
            return (
              <div
                key={decision.title}
                className={`flex flex-col justify-between rounded-[24px] p-7 ${
                  isLime ? 'bg-signal text-on-signal' : 'border border-line bg-tile-a text-fg'
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`font-mono text-xs uppercase tracking-wider ${
                      isLime ? 'text-on-signal/65' : 'text-muted'
                    }`}
                  >
                    Decision 0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {decision.title}
                  </h3>
                  <p className={isLime ? 'text-on-signal/85' : 'text-fg/85'}>{decision.rationale}</p>
                  <p className={`text-sm leading-relaxed ${isLime ? 'text-on-signal/75' : 'text-muted'}`}>
                    {decision.detail}
                  </p>
                </div>
                <div
                  className={`mt-6 rounded-xl px-4 py-2.5 font-mono text-xs ${
                    isLime ? 'bg-on-signal text-signal' : 'border border-line bg-bg text-signal'
                  }`}
                >
                  {decision.diagramLabel}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Summary */}
      <section className="mt-20 rounded-[28px] border border-line bg-menu-bg p-7 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">04 · Summary</p>
        <h2 className="mt-2 font-display text-4xl font-semibold uppercase tracking-tight text-fg sm:text-5xl">
          Current state
        </h2>
        <p className="mt-4 max-w-2xl font-lede text-muted">{project.outcomeSummary}</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {project.outcomes.map((m) => (
            <div key={m.label} className="rounded-[20px] border border-line bg-bg p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">{m.label}</p>
              <span className="mt-2 block font-display text-3xl font-semibold tracking-tight text-signal">
                {m.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Next project & Inquire */}
      <section className="mt-16 grid gap-5 border-t border-line pt-12 sm:grid-cols-2">
        <Link
          to={`/work/${nextProject.slug}`}
          className="group flex flex-col justify-between rounded-[24px] border border-line bg-tile-a p-7 transition-colors hover:border-signal/60"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-muted">Next project</span>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="font-display text-3xl font-semibold uppercase tracking-tight text-fg group-hover:text-signal">
              {nextProject.title}
            </span>
            <ArrowRight className="h-6 w-6 text-signal transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </div>
        </Link>

        <Link
          to="/inquire"
          className="flex flex-col justify-between rounded-[24px] bg-signal p-7 text-on-signal transition-colors hover:bg-[#d6ff6b]"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-on-signal/70">
            Let&apos;s talk
          </span>
          <div className="mt-5 flex items-center justify-between gap-4">
            <span className="font-display text-3xl font-semibold uppercase tracking-tight">
              Start a conversation
            </span>
            <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
          </div>
        </Link>
      </section>
    </article>
  );
}
