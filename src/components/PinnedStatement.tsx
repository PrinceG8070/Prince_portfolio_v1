import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Glyph } from './Glyphs';

/**
 * Ultra-smooth GPU-composited scroll-scrubbed pinned statement.
 * Uses useSpring on scrollYProgress (scrub feel like GSAP scrub: 1) and
 * pure transform/opacity/clip-path layers for locked 60-120fps scrolling.
 */
export function PinnedStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress: rawProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Spring-smooth raw wheel steps so every scroll jump glides like butter
  const progress = useSpring(rawProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.55,
    restDelta: 0.0005,
  });

  // Background flood layers (pure GPU opacity — zero layout/style thrash)
  const lime1Clip = useTransform(
    progress,
    [0.11, 0.24],
    ['circle(0% at 50% 50%)', 'circle(95% at 50% 50%)'],
  );
  const dark2Clip = useTransform(
    progress,
    [0.45, 0.55],
    ['circle(0% at 50% 50%)', 'circle(95% at 50% 50%)'],
  );
  const lime3Clip = useTransform(
    progress,
    [0.68, 0.77],
    ['circle(0% at 50% 50%)', 'circle(95% at 50% 50%)'],
  );
  const finalIrisClip = useTransform(
    progress,
    [0.86, 0.99],
    ['circle(0% at 50% 50%)', 'circle(95% at 50% 50%)'],
  );

  // Subtle spinning starburst accent behind Lime flood 1 (GPU transform only)
  const burstScale = useTransform(progress, [0.09, 0.22], [0.2, 3.2]);
  const burstRotate = useTransform(progress, [0.09, 0.25], [0, 95]);
  const burstOpacity = useTransform(progress, [0.08, 0.13, 0.21, 0.24], [0, 1, 1, 0]);

  // Phrase opacities & GPU transforms
  const r1Opacity = useTransform(progress, [0, 0.05, 0.95], [1, 1, 1]);
  const b1Scale = useTransform(progress, [0, 0.12, 0.26], [1.28, 1.28, 1]);
  const b2Opacity = useTransform(progress, [0.2, 0.28], [0, 1]);
  const b2Y = useTransform(progress, [0.2, 0.29], [28, 0]);

  const b3Opacity = useTransform(progress, [0.3, 0.38], [0, 1]);
  const b3X = useTransform(progress, [0.3, 0.39], [-36, 0]);
  const b4Opacity = useTransform(progress, [0.36, 0.44], [0, 1]);
  const b4X = useTransform(progress, [0.36, 0.45], [36, 0]);

  const b5Opacity = useTransform(progress, [0.51, 0.59], [0, 1]);
  const b5Scale = useTransform(progress, [0.51, 0.6], [1.14, 1]);
  const b6Opacity = useTransform(progress, [0.72, 0.8], [0, 1]);
  const b6Y = useTransform(progress, [0.72, 0.81], [24, 0]);

  // Two stacked text color layers (dark-on-lime vs cream-on-dark) toggled by pure opacity
  // -> completely eliminates expensive CSS color interpolation repaints!
  const creamLayerOpacity = useTransform(
    progress,
    [0, 0.17, 0.21, 0.48, 0.53, 0.71, 0.75],
    [1, 1, 0, 0, 1, 1, 0],
  );
  const darkLayerOpacity = useTransform(
    progress,
    [0, 0.17, 0.21, 0.48, 0.53, 0.71, 0.75],
    [0, 0, 1, 1, 0, 0, 1],
  );

  // Floating decorative stickers (pure GPU translate/rotate)
  const s1Y = useTransform(progress, [0, 0.55], [90, -110]);
  const s1Rot = useTransform(progress, [0, 0.55], [-18, 42]);
  const s2Y = useTransform(progress, [0.15, 0.9], [110, -100]);
  const s2Rot = useTransform(progress, [0.15, 0.9], [20, -32]);
  const sOp = useTransform(progress, [0.06, 0.15, 0.82, 0.9], [0, 1, 1, 0]);

  // Reduced-motion static fallback
  if (reduced) {
    return (
      <section className="bg-signal text-on-signal">
        <div className="shell section-pad">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-on-signal/65">
            Philosophy
          </p>
          <h2 className="font-statement text-on-signal">
            I build{' '}
            <Glyph name="burst" className="inline h-[0.7em] w-[0.7em] align-middle text-on-signal" />{' '}
            what I notice, fix what slows people down,{' '}
            <Glyph name="spark" className="inline h-[0.65em] w-[0.65em] align-middle text-on-signal" />{' '}
            and judge{' '}
            <Glyph name="circsq" className="inline h-[0.68em] w-[0.68em] align-middle text-on-signal" />{' '}
            it by impact.
          </h2>
        </div>
      </section>
    );
  }

  const renderPhrase = (isDarkText: boolean) => (
    <div
      className={`font-statement mx-auto max-w-[1200px] space-y-2 leading-[0.96] ${
        isDarkText ? 'text-on-signal' : 'text-fg'
      }`}
    >
      <motion.div
        style={{ opacity: r1Opacity }}
        className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
      >
        <motion.span
          style={{ scale: b1Scale }}
          className="inline-flex transform-gpu items-center gap-4 will-change-transform"
        >
          <span>I BUILD</span>
          <Glyph name="burst" className="h-[0.68em] w-[0.68em]" />
        </motion.span>
        <motion.span
          style={{ opacity: b2Opacity, y: b2Y }}
          className="transform-gpu will-change-transform"
        >
          WHAT I NOTICE,
        </motion.span>
      </motion.div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <motion.span
          style={{ opacity: b3Opacity, x: b3X }}
          className="transform-gpu will-change-transform"
        >
          FIX WHAT SLOWS
        </motion.span>
        <motion.span
          style={{ opacity: b4Opacity, x: b4X }}
          className="inline-flex transform-gpu items-center gap-4 will-change-transform"
        >
          <span>PEOPLE DOWN,</span>
          <Glyph name="spark" className="h-[0.6em] w-[0.6em]" />
        </motion.span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <motion.span
          style={{ opacity: b5Opacity, scale: b5Scale }}
          className="inline-flex transform-gpu items-center gap-4 will-change-transform"
        >
          <span>AND JUDGE</span>
          <Glyph name="circsq" className="h-[0.62em] w-[0.62em]" />
        </motion.span>
        <motion.span
          style={{ opacity: b6Opacity, y: b6Y }}
          className="transform-gpu will-change-transform"
        >
          IT BY IMPACT.
        </motion.span>
      </div>
    </div>
  );

  return (
    <section ref={containerRef} aria-label="Engineering philosophy statement" className="relative">
      {/* Mobile clean non-pinned layout */}
      <div className="bg-signal text-on-signal md:hidden">
        <div className="shell section-pad space-y-5">
          <p className="font-mono text-xs uppercase tracking-widest text-on-signal/65">
            Philosophy
          </p>
          <h2 className="font-statement text-on-signal">
            I build{' '}
            <Glyph name="burst" className="inline h-[0.72em] w-[0.72em] align-middle text-on-signal" />{' '}
            what I notice, fix what slows people down,{' '}
            <Glyph name="spark" className="inline h-[0.66em] w-[0.66em] align-middle text-on-signal" />{' '}
            and judge{' '}
            <Glyph name="circsq" className="inline h-[0.7em] w-[0.7em] align-middle text-on-signal" />{' '}
            it by impact.
          </h2>
        </div>
      </div>

      {/* Desktop pinned scroll-scrubbed stage (360vh — snappier & butter-smooth) */}
      <div className="relative hidden h-[360vh] md:block">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-bg">
          {/* Flood 1: Lime */}
          <motion.div
            style={{ clipPath: lime1Clip }}
            className="pointer-events-none absolute inset-0 bg-signal will-change-[clip-path]"
            aria-hidden="true"
          />
          {/* Flood 2: Dark */}
          <motion.div
            style={{ clipPath: dark2Clip }}
            className="pointer-events-none absolute inset-0 bg-menu-bg will-change-[clip-path]"
            aria-hidden="true"
          />
          {/* Flood 3: Lime */}
          <motion.div
            style={{ clipPath: lime3Clip }}
            className="pointer-events-none absolute inset-0 bg-signal will-change-[clip-path]"
            aria-hidden="true"
          />

          {/* Compact spinning starburst flourish (low GPU cost) */}
          <motion.div
            style={{ scale: burstScale, rotate: burstRotate, opacity: burstOpacity }}
            className="pointer-events-none absolute z-10 transform-gpu text-signal will-change-transform"
            aria-hidden="true"
          >
            <Glyph name="burst" className="h-40 w-40 text-signal" />
          </motion.div>

          {/* Floating geometric stickers */}
          <motion.div
            style={{ y: s1Y, rotate: s1Rot, opacity: sOp }}
            className="pointer-events-none absolute left-[8%] top-[22%] z-20 transform-gpu rounded-2xl border-2 border-bg/15 bg-bg p-3 text-signal shadow-2xl will-change-transform"
            aria-hidden="true"
          >
            <Glyph name="spark" className="h-9 w-9 text-signal" />
          </motion.div>
          <motion.div
            style={{ y: s2Y, rotate: s2Rot, opacity: sOp }}
            className="pointer-events-none absolute bottom-[22%] right-[9%] z-20 transform-gpu rounded-2xl border-2 border-bg/15 bg-fg p-3 text-bg shadow-2xl will-change-transform"
            aria-hidden="true"
          >
            <Glyph name="orbit" className="h-10 w-10 text-bg" />
          </motion.div>

          {/* Accessible single screen-reader copy */}
          <h2 className="sr-only">
            I build what I notice, fix what slows people down, and judge it by impact.
          </h2>

          {/* GPU opacity-only dual text layers (zero style repaint!) */}
          <div className="shell relative z-30 text-center" aria-hidden="true">
            <motion.div style={{ opacity: creamLayerOpacity }} className="will-change-[opacity]">
              {renderPhrase(false)}
            </motion.div>
            <motion.div
              style={{ opacity: darkLayerOpacity }}
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-[var(--pad)] will-change-[opacity]"
            >
              {renderPhrase(true)}
            </motion.div>
          </div>

          {/* Closing dark circular iris */}
          <motion.div
            style={{ clipPath: finalIrisClip }}
            className="pointer-events-none absolute inset-0 z-40 bg-bg will-change-[clip-path]"
            aria-hidden="true"
          />

          {/* Smooth progress indicator */}
          <div
            className="pointer-events-none absolute bottom-7 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full bg-bg/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-fg backdrop-blur-md"
            aria-hidden="true"
          >
            <span>Scroll</span>
            <span className="h-1 w-14 overflow-hidden rounded-full bg-fg/20">
              <motion.span
                style={{ scaleX: progress, transformOrigin: '0% 50%' }}
                className="block h-full w-full bg-signal will-change-transform"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
