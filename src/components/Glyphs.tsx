export type GlyphName =
  | 'burst'
  | 'spark'
  | 'ast'
  | 'rays'
  | 'clover'
  | 'flower'
  | 'pinwheel'
  | 'sqcirc'
  | 'circsq'
  | 'dots'
  | 'arcs'
  | 'ddd'
  | 'tri'
  | 'orbit'
  | 'globe'
  | 'cross';

interface GlyphProps {
  name: GlyphName;
  className?: string;
}

export function Glyph({ name, className = 'w-6 h-6 text-signal' }: GlyphProps) {
  switch (name) {
    case 'burst':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 1l2.8 7.5 7-4-2.1 7.7 7.8 1.5-6.6 4.4 5.1 6-7.7-.8 1 7.9-6.3-5-3.2 7.3-2.6-7.6-7.2 3.8 2.4-7.6-7.8-1.7 6.7-4.3-4.9-6.1 7.7 1L10.3 2l6 5.2L16 1z" />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 2c1.2 7.5 6.5 12.8 14 14-7.5 1.2-12.8 6.5-14 14-1.2-7.5-6.5-12.8-14-14 7.5-1.2 12.8-6.5 14-14z" />
        </svg>
      );
    case 'ast':
      return (
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" className={className} aria-hidden="true">
          <line x1="16" y1="3" x2="16" y2="29" />
          <line x1="4.7" y1="9.5" x2="27.3" y2="22.5" />
          <line x1="27.3" y1="9.5" x2="4.7" y2="22.5" />
        </svg>
      );
    case 'rays':
      return (
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
          <line x1="16" y1="2" x2="16" y2="30" />
          <line x1="2" y1="16" x2="30" y2="16" />
          <line x1="6" y1="6" x2="26" y2="26" />
          <line x1="26" y1="6" x2="6" y2="26" />
          <circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'clover':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="16" cy="9" r="6" />
          <circle cx="16" cy="23" r="6" />
          <circle cx="9" cy="16" r="6" />
          <circle cx="23" cy="16" r="6" />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="16" cy="7.5" r="4.5" />
          <circle cx="23.5" cy="12" r="4.5" />
          <circle cx="23.5" cy="20" r="4.5" />
          <circle cx="16" cy="24.5" r="4.5" />
          <circle cx="8.5" cy="20" r="4.5" />
          <circle cx="8.5" cy="12" r="4.5" />
          <circle cx="16" cy="16" r="4" fill="#10110f" />
        </svg>
      );
    case 'pinwheel':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 16V3a10 10 0 0 1 10 10H16z" />
          <path d="M16 16h13a10 10 0 0 1-10 10V16z" opacity="0.7" />
          <path d="M16 16v13A10 10 0 0 1 6 19h10z" />
          <path d="M16 16H3A10 10 0 0 1 13 6v10z" opacity="0.7" />
        </svg>
      );
    case 'sqcirc':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="currentColor" />
          <circle cx="16" cy="16" r="8" fill="#10110f" />
        </svg>
      );
    case 'circsq':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="currentColor" />
          <rect x="10" y="10" width="12" height="12" rx="2" fill="#10110f" />
        </svg>
      );
    case 'dots':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          {[7, 16, 25].map((y) =>
            [7, 16, 25].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.4" />),
          )}
        </svg>
      );
    case 'arcs':
      return (
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M5 24A11 11 0 0 1 27 24" />
          <path d="M10 24A6 6 0 0 1 22 24" />
          <circle cx="16" cy="24" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'ddd':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M4 6h9a10 10 0 0 1 0 20H4V6z" />
          <circle cx="24" cy="16" r="5" opacity="0.6" />
        </svg>
      );
    case 'tri':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <polygon points="16,4 29,27 3,27" />
        </svg>
      );
    case 'orbit':
      return (
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.1" className={className} aria-hidden="true">
          <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(0 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(-60 16 16)" />
          <circle cx="16" cy="16" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12" />
          <ellipse cx="16" cy="16" rx="5.5" ry="12" />
          <line x1="4" y1="16" x2="28" y2="16" />
        </svg>
      );
    case 'cross':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <rect x="11" y="2" width="10" height="28" rx="3" transform="rotate(45 16 16)" />
          <rect x="2" y="11" width="28" height="10" rx="3" transform="rotate(45 16 16)" />
        </svg>
      );
  }
}
