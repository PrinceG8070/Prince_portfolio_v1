import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CursorBubbleProps {
  target: 'me' | 'dog' | null;
}

/**
 * Silky 120fps cursor-following speech pill matching the reference recording:
 *  - Cream pill (#f2f0e8), -4deg tilt, General Sans 600, dark circular arrow badge
 *  - "About Jab" on character, "Arf arf" on dog (clicking opens Details / Skills)
 *  - Updates DOM transform directly via RAF lerp (0.16) for zero React re-render lag
 */
export function CursorBubble({ target }: CursorBubbleProps) {
  const bubbleRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: -200, y: -200 });
  const currentRef = useRef({ x: -200, y: -200 });
  const visibleOnceRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const onMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      // Snap on very first reveal so the pill doesn't fly in from offscreen
      if (!visibleOnceRef.current) {
        currentRef.current.x = e.clientX;
        currentRef.current.y = e.clientY;
        visibleOnceRef.current = true;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      const p = pointerRef.current;
      const c = currentRef.current;
      const k = reduced ? 1 : 0.16;
      c.x += (p.x - c.x) * k;
      c.y += (p.y - c.y) * k;
      if (bubbleRef.current) {
        bubbleRef.current.style.transform = `translate3d(${(c.x + 14).toFixed(1)}px, ${(c.y - 46).toFixed(1)}px, 0) rotate(-4deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const label = target === 'dog' ? 'Arf arf' : 'About me';

  return (
    <div
      ref={bubbleRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden will-change-transform lg:block"
    >
      <div
        className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-fg py-1.5 pl-4 pr-1.5 font-display text-[1.05rem] font-semibold leading-none text-bg shadow-[0_12px_32px_rgba(0,0,0,0.48)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] ${
          target ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
        }`}
      >
        <span>{label}</span>
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-bg text-fg">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}
