import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { type FilterOption, getFilterCounts, PROJECTS } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ProjectCard } from '../components/ProjectCard';
import { GitHubRepos } from '../components/GitHubRepos';

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Featured',
  'AI',
  'Web',
  'Systems',
  'Hardware',
  'Concept',
];

export function WorkPage() {
  useDocumentTitle(
    'Projects — Prince Gupta',
    'Browse Prince Gupta’s implemented projects, hackathon builds, hardware prototypes, concepts, and public GitHub repositories.',
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const rawFilter = searchParams.get('filter') as FilterOption | null;
  const activeFilter: FilterOption =
    rawFilter && FILTER_OPTIONS.includes(rawFilter) ? rawFilter : 'All';

  const counts = useMemo(() => getFilterCounts(), []);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(activeFilter));
  }, [activeFilter]);

  const handleSelect = (option: FilterOption) => {
    if (option === 'All') setSearchParams({});
    else setSearchParams({ filter: option });
  };

  return (
    <div className="shell pt-32 pb-24 sm:pt-40">
      <div className="space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">
          Projects · Implemented, prototypes &amp; concepts clearly labeled
        </p>
        <h1 className="font-page-title text-fg">Work</h1>
      </div>

      {/* Filter pills with derived counts */}
      <div
        className="mt-12 flex flex-wrap gap-2.5 border-y border-line py-6"
        role="group"
        aria-label="Filter projects by category"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => handleSelect(option)}
              aria-pressed={isSelected}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-all duration-200 ${
                isSelected
                  ? 'border-signal bg-signal text-on-signal ring-2 ring-signal/25'
                  : 'border-line bg-tile-a text-fg hover:border-signal/60 hover:text-signal'
              }`}
            >
              {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
              <span>{option}</span>
              <span
                className={`font-mono text-xs ${
                  isSelected ? 'text-on-signal/70' : 'text-muted'
                }`}
              >
                {counts[option]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 font-mono text-xs text-muted" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} compact={!project.featured} aspect="4/3" />
        ))}
      </div>

      {/* Dynamic GitHub API repositories section */}
      <section className="mt-24 border-t border-line pt-16">
        <h2 className="font-section mb-10 text-fg">GitHub repos</h2>
        <GitHubRepos />
      </section>
    </div>
  );
}
