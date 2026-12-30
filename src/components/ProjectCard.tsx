import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import type { Project, ProjectStatus } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  aspect?: '4/3' | '16/10';
}

const STATUS_STYLES: Record<ProjectStatus, string> = {
  Implemented: 'border-signal/50 bg-signal/15 text-signal',
  Hackathon: 'border-accent-amber/50 bg-accent-amber/10 text-accent-amber',
  Prototype: 'border-[#ff8a65]/50 bg-[#ff8a65]/10 text-[#ff8a65]',
  'In Progress': 'border-[#7cb8ff]/50 bg-[#7cb8ff]/10 text-[#7cb8ff]',
  Concept: 'border-line bg-bg/70 text-muted',
  Planned: 'border-accent-violet/40 bg-accent-violet/10 text-accent-violet',
};

export function ProjectCard({ project, compact = false, aspect = '4/3' }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-tile-a transition-colors duration-300 hover:border-signal/60">
      <Link to={`/work/${project.slug}`} className="block">
        <div className={`relative overflow-hidden border-b border-line ${aspect === '4/3' ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
          <div className="h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
            <ProjectMockup project={project} compact={compact} />
          </div>

          {/* Honest status indicator pill */}
          <span
            className={`absolute left-4 top-4 inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${STATUS_STYLES[project.status]}`}
          >
            {project.status}
          </span>

          {/* Round lime button pops in on hover */}
          <span
            className="absolute right-4 top-4 inline-flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-signal text-on-signal opacity-0 shadow-lg transition-all duration-[450ms] ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-100 group-hover:opacity-100"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </Link>

      <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6'}`}>
        <div className="mb-2 flex items-center justify-between gap-3 font-mono text-xs text-muted">
          <span>
            {project.year} · {project.sector}
          </span>
        </div>

        <Link to={`/work/${project.slug}`} className="block">
          <h3 className={`font-display font-semibold tracking-tight text-fg transition-colors group-hover:text-signal ${compact ? 'text-xl' : 'text-2xl'}`}>
            {project.title}
          </h3>
        </Link>

        <p className={`mt-2 flex-1 text-muted ${compact ? 'text-sm leading-relaxed' : 'text-base leading-relaxed'}`}>
          {project.summary}
        </p>

        {/* Tech tags */}
        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted/90">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        {/* Exact action links: Case Study + GitHub Repository (or coming soon) + Live Demo if verified */}
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-bg px-3.5 text-xs font-semibold text-fg transition-colors hover:bg-signal hover:text-on-signal"
          >
            Case Study
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 text-xs font-medium text-fg/90 transition-colors hover:border-signal hover:text-signal"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          ) : (
            <span className="inline-flex min-h-[36px] items-center rounded-full border border-line/70 px-3 font-mono text-[11px] text-muted">
              Repository coming soon
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-line px-3 text-xs text-muted hover:border-signal hover:text-signal"
            >
              Live
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
