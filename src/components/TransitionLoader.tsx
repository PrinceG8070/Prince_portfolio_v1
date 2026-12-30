import { useEffect, useRef, useState } from 'react';
import { AVATAR_POSES, SITE_CONFIG } from '../data/portfolio';

interface BurstState {
  active: boolean;
  cx: number;
  cy: number;
  rStart: number;
  rEnd: number;
  onComplete: () => void;
}

interface TransitionLoaderProps {
  burst: BurstState | null;
  onDone: () => void;
}

export function TransitionLoader({ burst, onDone }: TransitionLoaderProps) {
  const [progress, setProgress] = useState(8);
  const [fading, setFading] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!burst?.active) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      burst.onComplete();
      onDone();
      return;
    }

    setProgress(8);
    setFading(false);

    let rafId = 0;
    const animateProgress = () => {
      setProgress((p) => p + (92 - p) * 0.045);
      rafId = requestAnimationFrame(animateProgress);
    };
    rafId = requestAnimationFrame(animateProgress);

    const el = overlayRef.current;
    if (el) {
      el.animate(
        [
          { clipPath: `circle(${burst.rStart}px at ${burst.cx}px ${burst.cy}px)` },
          { clipPath: `circle(${burst.rEnd}px at ${burst.cx}px ${burst.cy}px)` },
        ],
        { duration: 620, easing: 'cubic-bezier(0.7, 0, 0.2, 1)', fill: 'forwards' },
      );
    }

    const navTimer = window.setTimeout(() => {
      burst.onComplete();
      setProgress(100);
    }, 680);

    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1050);

    const doneTimer = window.setTimeout(() => {
      onDone();
    }, 1480);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(navTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [burst]);

  if (!burst?.active) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-signal text-bg transition-opacity duration-400 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div />
      <div className="flex flex-col items-center gap-6 px-6">
        <div className="h-44 w-44 overflow-hidden rounded-full border-4 border-bg/15 bg-signal shadow-xl sm:h-56 sm:w-56">
          <img
            src={AVATAR_POSES[0].src}
            alt=""
            className="h-full w-full scale-110 object-cover object-top"
          />
        </div>
        <p className="font-mono text-xs uppercase tracking-widest text-bg/70">
          Opening inquiry brief…
        </p>
      </div>

      <div className="shell flex items-center gap-5 pb-8">
        <span className="font-display text-2xl font-bold tracking-tight text-bg">
          {SITE_CONFIG.brand}
          <span className="font-normal opacity-60">{SITE_CONFIG.brandTld}</span>
        </span>
        <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-bg/15">
          <div
            className="h-full bg-bg transition-[width] duration-150"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
      </div>
    </div>
  );
}
