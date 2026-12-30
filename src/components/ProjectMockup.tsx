import type { Project } from '../data/portfolio';

interface ProjectMockupProps {
  project: Project;
  compact?: boolean;
}

export function ProjectMockup({ project, compact = false }: ProjectMockupProps) {
  const accent = project.accentColor;

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${project.cardTone} ${
        compact ? 'aspect-[16/10] p-4' : 'aspect-[16/10] p-5 sm:p-7'
      }`}
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(242,241,234,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,241,234,0.08) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl opacity-25"
        style={{ backgroundColor: accent }}
      />

      {/* Browser frame */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-fg/15 bg-[#121411]/90 shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-fg/10 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-fg/25" />
            <span className="h-2 w-2 rounded-full bg-fg/20" />
            <span className="h-2 w-2 rounded-full bg-fg/15" />
          </div>
          <span className="font-mono text-[10px] text-muted">{project.slug}.app</span>
          <span className="h-2 w-8 rounded-full" style={{ backgroundColor: `${accent}66` }} />
        </div>

        {/* Body preview by type */}
        <div className="flex-1 p-3 sm:p-4">
          {project.previewType === 'dashboard' && (
            <div className="grid h-full grid-cols-12 gap-2.5">
              <div className="col-span-3 flex flex-col gap-2 rounded-lg border border-fg/10 bg-fg/[0.03] p-2">
                <div className="h-2.5 w-3/4 rounded" style={{ backgroundColor: accent }} />
                <div className="h-2 w-full rounded bg-fg/15" />
                <div className="h-2 w-5/6 rounded bg-fg/10" />
                <div className="h-2 w-2/3 rounded bg-fg/10" />
              </div>
              <div className="col-span-9 flex flex-col gap-2.5">
                <div className="grid grid-cols-3 gap-2">
                  {[0.9, 0.55, 0.72].map((w, i) => (
                    <div key={i} className="rounded-lg border border-fg/10 bg-fg/[0.03] p-2">
                      <div className="mb-1.5 h-1.5 w-1/2 rounded bg-fg/20" />
                      <div
                        className="h-3 rounded"
                        style={{
                          width: `${w * 100}%`,
                          backgroundColor: i === 0 ? accent : 'rgba(242,241,234,0.45)',
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex-1 space-y-1.5 rounded-lg border border-fg/10 bg-fg/[0.03] p-2.5">
                  {[1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between rounded bg-fg/[0.04] px-2 py-1.5"
                    >
                      <div className="h-1.5 w-1/3 rounded bg-fg/30" />
                      <div
                        className="h-2 w-10 rounded-full"
                        style={{
                          backgroundColor: row === 1 ? `${accent}cc` : 'rgba(242,241,234,0.2)',
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {project.previewType === 'ai-chat' && (
            <div className="flex h-full flex-col justify-between gap-2.5">
              <div className="space-y-2">
                <div className="ml-auto w-3/5 rounded-xl rounded-tr-sm border border-fg/10 bg-fg/10 px-3 py-2">
                  <div className="h-1.5 w-4/5 rounded bg-fg/40" />
                </div>
                <div className="w-4/5 space-y-2 rounded-xl rounded-tl-sm border border-fg/10 bg-fg/[0.04] p-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: accent }} />
                    <div className="h-1.5 w-20 rounded bg-fg/30" />
                  </div>
                  <div className="h-1.5 w-full rounded bg-fg/20" />
                  <div className="h-1.5 w-5/6 rounded bg-fg/15" />
                  <div
                    className="mt-1.5 inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-mono text-bg font-semibold"
                    style={{ backgroundColor: accent }}
                  >
                    Apply action
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-full border border-fg/15 bg-fg/[0.04] px-3 py-1.5">
                <div className="h-1.5 w-1/2 rounded bg-fg/25" />
                <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: accent }} />
              </div>
            </div>
          )}

          {project.previewType === 'commerce' && (
            <div className="grid h-full grid-cols-12 gap-3">
              <div
                className="col-span-6 flex items-end rounded-lg border border-fg/10 p-2.5"
                style={{
                  background: `linear-gradient(135deg, ${accent}30, rgba(242,241,234,0.04))`,
                }}
              >
                <div className="space-y-1">
                  <div className="h-2 w-16 rounded" style={{ backgroundColor: accent }} />
                  <div className="h-1.5 w-24 rounded bg-fg/35" />
                </div>
              </div>
              <div className="col-span-6 flex flex-col justify-between gap-2">
                <div className="space-y-1.5">
                  <div className="h-2.5 w-4/5 rounded bg-fg/40" />
                  <div className="h-2 w-1/3 rounded" style={{ backgroundColor: accent }} />
                  <div className="h-1.5 w-full rounded bg-fg/15" />
                  <div className="h-1.5 w-3/4 rounded bg-fg/15" />
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="h-5 rounded border border-fg/15"
                      style={{ backgroundColor: i === 1 ? `${accent}44` : 'transparent' }}
                    />
                  ))}
                </div>
                <div
                  className="flex h-7 items-center justify-center rounded-full font-mono text-[10px] font-semibold text-bg"
                  style={{ backgroundColor: accent }}
                >
                  {project.status}
                </div>
              </div>
            </div>
          )}

          {project.previewType === 'fintech' && (
            <div className="flex h-full flex-col gap-2.5">
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex flex-1 items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: s <= 2 ? accent : 'rgba(242,241,234,0.2)' }}
                    />
                    <span className="h-1 flex-1 rounded bg-fg/15" />
                  </div>
                ))}
              </div>
              <div className="grid flex-1 grid-cols-2 gap-2.5">
                <div className="space-y-2 rounded-lg border border-fg/10 bg-fg/[0.03] p-2.5">
                  <div className="h-1.5 w-1/2 rounded bg-fg/25" />
                  <div className="h-5 rounded border border-fg/20 bg-bg/50" />
                  <div className="h-1.5 w-2/3 rounded bg-fg/25" />
                  <div className="h-5 rounded border border-fg/20 bg-bg/50" />
                </div>
                <div className="flex flex-col justify-between rounded-lg border border-fg/10 bg-fg/[0.03] p-2.5">
                  <div>
                    <div className="h-1.5 w-1/2 rounded bg-fg/25" />
                    <div className="mt-2 h-4 w-3/4 rounded" style={{ backgroundColor: accent }} />
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-fg/10">
                    <div
                      className="h-1.5 w-3/4 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {project.previewType === 'analytics' && (
            <div className="flex h-full flex-col gap-2.5">
              <div className="flex items-end gap-1.5 flex-1 rounded-lg border border-fg/10 bg-fg/[0.03] p-3">
                {[38, 52, 45, 70, 62, 85, 78, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i >= 6 ? accent : 'rgba(242,241,234,0.22)',
                    }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-6 rounded border border-fg/10 bg-fg/[0.03] px-2 flex items-center justify-between"
                  >
                    <span className="h-1.5 w-1/2 rounded bg-fg/25" />
                    <span className="h-1.5 w-4 rounded" style={{ backgroundColor: accent }} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {project.previewType === 'platform' && (
            <div className="grid h-full grid-cols-3 gap-2">
              {[0, 1, 2].map((col) => (
                <div
                  key={col}
                  className="flex flex-col justify-between rounded-lg border border-fg/10 bg-fg/[0.03] p-2.5"
                >
                  <div className="space-y-1.5">
                    <div
                      className="h-2 w-10 rounded-full"
                      style={{ backgroundColor: col === 0 ? accent : 'rgba(242,241,234,0.35)' }}
                    />
                    <div className="h-1.5 w-full rounded bg-fg/20" />
                    <div className="h-1.5 w-2/3 rounded bg-fg/15" />
                  </div>
                  <div className="h-8 rounded border border-fg/10 bg-fg/[0.03]" />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
