import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Glyph, type GlyphName } from './Glyphs';

interface MorphHeadingProps {
  text: string;
  className?: string;
  as?: 'h2' | 'h3';
  glyphs?: GlyphName[];
}

const DEFAULT_GLYPHS: GlyphName[] = ['circsq', 'burst', 'orbit', 'clover', 'spark', 'pinwheel'];

/**
 * Editorial display heading where one visible letter briefly swaps into
 * a lime geometric glyph every ~1.1s (matching click-animations.webm 01:12–01:14).
 * Screen readers read the plain text once via sr-only.
 */
export function MorphHeading({
  text,
  className = 'font-section text-fg',
  as = 'h2',
  glyphs = DEFAULT_GLYPHS,
}: MorphHeadingProps) {
  const reduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [glyphIdx, setGlyphIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const eligible = [...text]
      .map((ch, i) => (/[A-Za-z]/.test(ch) ? i : -1))
      .filter((i) => i >= 0);
    if (eligible.length === 0) return;

    let clearTimer: number;
    const interval = window.setInterval(() => {
      const pick = eligible[Math.floor(Math.random() * eligible.length)];
      setActiveIndex(pick);
      setGlyphIdx((g) => (g + 1) % glyphs.length);
      clearTimer = window.setTimeout(() => setActiveIndex(-1), 560);
    }, 1150);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(clearTimer);
    };
  }, [text, reduced, glyphs.length]);

  const Tag = as;

  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {[...text].map((ch, idx) =>
          idx === activeIndex ? (
            <span
              key={idx}
              className="inline-flex h-[0.76em] w-[0.76em] items-center justify-center align-baseline text-signal"
            >
              <Glyph name={glyphs[glyphIdx]} className="h-full w-full text-signal" />
            </span>
          ) : (
            <span key={idx}>{ch}</span>
          ),
        )}
      </span>
    </Tag>
  );
}
