import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, GitFork, Github, Loader2, Star } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

const API_URL = `https://api.github.com/users/${SITE_CONFIG.githubUsername}/repos?sort=updated&per_page=100`;

const HIDDEN_REPOS = new Set([
  'first_git',
  'repo',
  'git_prac',
  'happy-birthday',
  'node_test',
  'dsa_java_coding_nexus',
  'training',
  'learn-javascript',
  'learn-java',
  'javascript_test',
]);

// Verified fallback descriptions (sourced from each repo's actual README/files)
const REPO_DESCRIPTIONS: Record<string, string> = {
  canteen_ordering_2:
    'Digital college canteen ordering & management system built with Core PHP and MySQL (v2 iteration with live order display and admin APIs).',
  canteen_ordering:
    'College canteen ordering & management system built with Core PHP and MySQL for local XAMPP deployments, coordinating menus, orders, and roles.',
  'mumbai-local-ticketing':
    'Mumbai Local ticketing and payment system (5 FastAPI microservices) wired with end-to-end observability via Docker, Grafana, Prometheus, Loki, Tempo, and OpenTelemetry.',
  terraform23:
    'Infrastructure-as-code practice repository using Terraform HCL (main.tf) to explore declarative provisioning and GitHub workflows.',
  'retail-pulse-ai':
    'RetailPulse AI — full-stack smart retail sales forecasting platform turning historical sales into store/SKU demand forecasts, Plotly dashboards, and inventory actions.',
  'rps-game':
    'Multi-client Rock Paper Scissors project combining backend APIs, SQL schema, Docker Compose, Firebase config, React frontend, and Flutter app.',
  neuro_chess:
    'Early-stage repository placeholder for Neuro Chess (README initialized; implementation pending).',
  'event-hosting-management-system':
    'MERN-stack event hosting and admin portal featuring event management, QR-based attendance tracking, and AI analytics guides.',
  'medivault-ai':
    'Next.js and Prisma TypeScript web application exploring MediVault AI with full setup guide and structured engineering workflows.',
};

/**
 * Live GitHub REST API integration styled identically to the existing site
 * (tile-a cards, line borders, signal highlights, IBM Plex Mono metadata).
 */
export function GitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [langFilter, setLangFilter] = useState<string>('All');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(API_URL, { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`GitHub returned ${res.status}`);
        }
        const data: GitHubRepo[] = await res.json();
        const visible = Array.isArray(data)
          ? data.filter(
              (r) =>
                !HIDDEN_REPOS.has(r.name.toLowerCase()) &&
                typeof r.html_url === 'string' &&
                r.html_url.startsWith('https://github.com/'),
            )
          : [];
        setRepos(visible);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError('Unable to load live GitHub repositories right now.');
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const r of repos) {
      if (r.language) set.add(r.language);
    }
    return ['All', ...Array.from(set).sort()];
  }, [repos]);

  const filtered = useMemo(() => {
    if (langFilter === 'All') return repos;
    return repos.filter((r) => r.language === langFilter);
  }, [repos, langFilter]);

  return (
    <div className="space-y-8">
      {/* Header banner matching existing design */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">
            Live GitHub API · @{SITE_CONFIG.githubUsername}
          </p>
          <p className="text-muted">
            Explore source code, public repositories, and development experiments directly from
            GitHub.
          </p>
        </div>

        <a
          href={SITE_CONFIG.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line self-start md:self-auto"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          Visit GitHub profile
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center gap-3 rounded-[24px] border border-line bg-tile-a p-8 font-mono text-xs text-muted">
          <Loader2 className="h-4 w-4 animate-spin text-signal" aria-hidden="true" />
          Fetching public repositories from api.github.com…
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="flex flex-col gap-4 rounded-[24px] border border-line bg-tile-a p-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">{error}</p>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-signal"
          >
            Open GitHub
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}

      {/* Loaded */}
      {!loading && !error && (
        <>
          {/* Language filter pills matching existing WorkPage pills */}
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter GitHub repositories by language"
          >
            {languages.map((lang) => {
              const active = lang === langFilter;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLangFilter(lang)}
                  className={`inline-flex min-h-[38px] items-center rounded-full border px-4 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'border-signal bg-signal text-on-signal'
                      : 'border-line bg-tile-a text-fg/85 hover:border-signal/60 hover:text-signal'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-muted" aria-live="polite">
            Showing {filtered.length} public {filtered.length === 1 ? 'repository' : 'repositories'}
            {langFilter !== 'All' ? ` in ${langFilter}` : ''}
          </p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((repo) => (
              <article
                key={repo.id}
                className="group flex flex-col justify-between rounded-[22px] border border-line bg-tile-a p-6 transition-colors hover:border-signal/60"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="break-words font-display text-lg font-semibold tracking-tight text-fg group-hover:text-signal">
                      {repo.name}
                    </h3>
                    {repo.language && (
                      <span className="shrink-0 rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[11px] text-signal">
                        {repo.language}
                      </span>
                    )}
                  </div>

                  <p className="text-sm leading-relaxed text-muted">
                    {repo.description ||
                      REPO_DESCRIPTIONS[repo.name.toLowerCase()] ||
                      'Public repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-line pt-4">
                  <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                    <span>
                      Updated{' '}
                      {new Date(repo.updated_at).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>

                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-full border border-line bg-bg px-4 text-xs font-semibold text-fg transition-colors hover:border-signal hover:bg-signal hover:text-on-signal"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    GitHub Repository
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
