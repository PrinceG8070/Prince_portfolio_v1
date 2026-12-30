import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AVATAR_POSES, FACE_GREETINGS } from '../data/portfolio';

interface FacePopupProps {
  open: boolean;
  anchorRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
}

const POPUP_POSES = [
  {
    src: '/avatars/avatar-face.jpg',
    alt: 'Close-up smiling 3D avatar of Prince Gupta',
    mood: 'Big smile close-up',
  },
  ...AVATAR_POSES,
];

export function FacePopup({ open, anchorRef, onClose }: FacePopupProps) {
  const [rendered, setRendered] = useState(false);
  const [active, setActive] = useState(false);
  const [greetingIdx, setGreetingIdx] = useState(0);
  const [poseIdx, setPoseIdx] = useState(0);

  const orbRef = useRef<HTMLDivElement>(null);
  const faceBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number>();
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>();

  const setFromAvatar = () => {
    const orb = orbRef.current;
    const anchor = anchorRef.current;
    if (!orb || !anchor) return;
    const a = anchor.getBoundingClientRect();
    const orbWidth = orb.offsetWidth || Math.min(window.innerWidth, window.innerHeight) * 0.76;
    orb.style.setProperty('--x', `${a.left + a.width / 2 - window.innerWidth / 2}px`);
    orb.style.setProperty('--y', `${a.top + a.height / 2 - window.innerHeight / 2}px`);
    orb.style.setProperty('--k', `${a.width / orbWidth}`);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (open) {
      window.clearTimeout(closeTimerRef.current);
      setRendered(true);
      requestAnimationFrame(() => {
        const orb = orbRef.current;
        if (orb) {
          orb.style.transition = 'none';
          setFromAvatar();
          // Force reflow so even the VERY FIRST open travels straight from the avatar
          void orb.offsetWidth;
          orb.style.transition = '';
        }
        requestAnimationFrame(() => {
          setActive(true);
          faceBtnRef.current?.focus();
        });
      });
    } else if (rendered) {
      setFromAvatar();
      setActive(false);
      closeTimerRef.current = window.setTimeout(
        () => {
          setRendered(false);
          anchorRef.current?.focus();
        },
        reduced ? 0 : 650,
      );
    }
    return () => window.clearTimeout(closeTimerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!rendered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [rendered, onClose]);

  // Smooth 3D pointer tilt (0.12 smoothing per frame per MOTION_SPEC A1)
  useEffect(() => {
    if (!rendered) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const tick = () => {
      const c = currentRef.current;
      const t = targetRef.current;
      c.x += (t.x - c.x) * 0.12;
      c.y += (t.y - c.y) * 0.12;
      if (faceBtnRef.current) {
        faceBtnRef.current.style.transform = `perspective(900px) translate(${c.x * 14}px, ${c.y * 8}px) rotateX(${-c.y * 11}deg) rotateY(${c.x * 16}deg) rotate(${c.x * 3}deg)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [rendered]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const orb = orbRef.current;
    if (!orb) return;
    const r = orb.getBoundingClientRect();
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    targetRef.current = {
      x: clamp((e.clientX - r.left - r.width / 2) / r.width),
      y: clamp((e.clientY - r.top - r.height / 2) / r.width),
    };
  };

  const handleBoop = (e: React.MouseEvent<HTMLButtonElement>) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Never repeat the same greeting back-to-back
    setGreetingIdx((prev) => {
      let next = prev;
      while (next === prev && FACE_GREETINGS.length > 1) {
        next = Math.floor(Math.random() * FACE_GREETINGS.length);
      }
      return next;
    });
    setPoseIdx((prev) => (prev + 1) % POPUP_POSES.length);

    if (reduced) return;

    faceBtnRef.current?.animate(
      [
        { scale: '1' },
        { scale: '1.08 0.9', offset: 0.25 },
        { scale: '0.96 1.06', offset: 0.55 },
        { scale: '1' },
      ],
      { duration: 600, easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)' },
    );

    // 9 particles fly 70–160px, every third is white
    const ox = e.clientX || window.innerWidth / 2;
    const oy = e.clientY || window.innerHeight / 2;
    for (let k = 0; k < 9; k++) {
      const dot = document.createElement('i');
      const angle = (k / 9) * Math.PI * 2 + Math.random() * 0.5;
      const dist = 70 + Math.random() * 90;
      dot.className = 'burst-dot';
      dot.style.left = `${ox}px`;
      dot.style.top = `${oy}px`;
      dot.style.background = k % 3 === 0 ? '#f2f0e8' : '#c7ff3e';
      document.body.appendChild(dot);
      dot
        .animate(
          [
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            {
              transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) rotate(160deg) scale(0.2)`,
              opacity: 0,
            },
          ],
          { duration: 800, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)', fill: 'forwards' },
        )
        .finished.then(() => dot.remove());
    }
  };

  if (!rendered) return null;

  const pose = POPUP_POSES[poseIdx];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive character greeting"
      onPointerMove={handlePointerMove}
      className={`face-dialog fixed inset-0 z-[70] grid place-items-center ${active ? 'open' : ''}`}
    >
      <div className="face-backdrop absolute inset-0" onClick={onClose} />

      <button
        type="button"
        onClick={onClose}
        className={`fixed right-6 top-6 z-20 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-fg/25 bg-bg/60 px-5 text-sm font-semibold text-fg backdrop-blur-md transition-opacity duration-400 hover:border-signal hover:text-signal ${
          active ? 'opacity-100 delay-300' : 'opacity-0'
        }`}
      >
        Close
        <X className="h-4 w-4" aria-hidden="true" />
      </button>

      {/* Speech bubble */}
      <p
        key={greetingIdx}
        className="face-bubble pointer-events-none fixed left-1/2 z-20 whitespace-nowrap bg-fg px-5 py-2.5 font-display text-lg font-semibold text-bg shadow-2xl sm:text-2xl"
        style={{ top: 'calc(50% - min(38vmin, 310px) - 8px)' }}
        aria-live="polite"
      >
        {FACE_GREETINGS[greetingIdx]}
      </p>

      {/* Morphing circular orb with crisp lime border */}
      <div
        ref={orbRef}
        className={`face-orb relative z-10 overflow-hidden border-4 border-signal shadow-2xl ${
          poseIdx === 0 ? '!bg-[#000000]' : ''
        }`}
      >
        <button
          ref={faceBtnRef}
          type="button"
          onClick={handleBoop}
          aria-label={`${pose.mood}. Click to change expression and greeting.`}
          className={`relative h-full w-full cursor-pointer overflow-hidden rounded-full border-0 p-0 ${
            poseIdx === 0 ? 'bg-[#000000]' : 'bg-signal'
          }`}
        >
          <img
            src={pose.src}
            alt={pose.alt}
            className={`h-full w-full object-cover object-top transition-opacity duration-200 ${
              poseIdx === 0 ? 'scale-[1.04]' : 'scale-[1.12]'
            }`}
          />
        </button>
      </div>

      <p
        className={`pointer-events-none fixed bottom-7 left-1/2 z-20 -translate-x-1/2 text-center font-mono text-xs text-muted transition-opacity duration-400 ${
          active ? 'opacity-100 delay-500' : 'opacity-0'
        }`}
      >
        Move around, then click my face
      </p>
    </div>
  );
}
