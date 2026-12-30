import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const PHRASE =
  'AI & ML PROJECTS  ✦  FASTAPI & PYTHON  ✦  REACT & VITE  ✦  OBSERVABILITY  ✦  FULL-STACK WEB  ✦  OPEN TO LEARNING  ✦  ';

function buildWaveTilePath(width: number, height: number, amp: number, cycles: number): string {
  const mid = height / 2;
  const steps = 64;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = t * width;
    const y = mid + Math.sin(t * Math.PI * 2 * cycles) * amp;
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

/**
 * Pure GPU-composited sine-wave marquee:
 * Animates translateX on two identical SVG wave tiles instead of mutating
 * SVG <textPath startOffset> each frame (eliminates text re-shaping jank).
 */
export function WaveMarquee() {
  const [paused, setPaused] = useState(false);
  const d = buildWaveTilePath(2000, 140, 26, 2);

  const renderTile = (idSuffix: string) => (
    <svg
      key={idSuffix}
      viewBox="0 0 2000 140"
      className="h-[104px] w-[2000px] shrink-0 select-none sm:h-[136px]"
      aria-hidden="true"
    >
      <defs>
        <path id={`waveTile-${idSuffix}`} d={d} />
      </defs>
      <text
        fill="#f2f0e8"
        fillOpacity="0.92"
        fontFamily="General Sans, sans-serif"
        fontWeight="600"
        fontSize="40"
        letterSpacing="-0.5"
      >
        <textPath href={`#waveTile-${idSuffix}`}>{PHRASE}</textPath>
      </text>
    </svg>
  );

  return (
    <div
      className="rail-border relative overflow-hidden bg-bg py-3 sm:py-5"
      aria-label="Capabilities wave marquee"
    >
      <div className="rail-viewport rail-fade overflow-hidden">
        <div
          className={`rail-track transform-gpu will-change-transform ${paused ? 'paused' : ''}`}
          style={{ animationDuration: '28s' }}
        >
          {renderTile('a')}
          {renderTile('b')}
        </div>
      </div>

      <span className="sr-only">
        Frontend Systems, AI &amp; Automation, Product Engineering, Shopify &amp; Commerce, Custom
        Platforms, and Design &amp; UX.
      </span>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Play wave marquee' : 'Pause wave marquee'}
        className="absolute right-4 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg/90 text-muted backdrop-blur-md transition-colors hover:border-signal hover:text-signal sm:right-10"
      >
        {paused ? (
          <Play className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Pause className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
