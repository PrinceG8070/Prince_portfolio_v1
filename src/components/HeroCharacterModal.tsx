import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, GraduationCap, MapPin, X } from 'lucide-react';
import {
  AVATAR_POSES,
  SITE_CONFIG,
  SKILL_PROFICIENCY_GROUPS,
} from '../data/portfolio';
import { Glyph } from './Glyphs';

export type CharacterModalMode = 'details' | 'skills' | null;

interface HeroCharacterModalProps {
  mode: CharacterModalMode;
  onClose: () => void;
}

export function HeroCharacterModal({ mode, onClose }: HeroCharacterModalProps) {
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!mode) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'details' ? 'Prince Gupta — profile details' : 'Technical skills by proficiency'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0.05 : 0.2 }}
          className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-[#080907]/80 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reduced ? 0.05 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-fg/15 bg-bg p-6 text-fg shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-line pb-5">
              <div className="flex items-center gap-3.5">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-signal bg-signal">
                  <img
                    src={mode === 'details' ? AVATAR_POSES[2].src : AVATAR_POSES[0].src}
                    alt={mode === 'details' ? AVATAR_POSES[2].alt : AVATAR_POSES[0].alt}
                    className={`h-full w-full object-cover ${
                      mode === 'skills' ? 'scale-[2.2] object-[74%_90%]' : 'scale-125 object-top'
                    }`}
                  />
                </div>
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-signal">
                    <Glyph name={mode === 'details' ? 'spark' : 'burst'} className="h-3.5 w-3.5 text-signal" />
                    {mode === 'details' ? 'Profile details' : 'Arf arf — my skills'}
                  </p>
                  <h2 className="font-display text-2xl font-semibold uppercase tracking-tight text-fg sm:text-3xl">
                    {mode === 'details' ? SITE_CONFIG.fullName : 'Technical skills'}
                  </h2>
                </div>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close popup"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-tile-a text-fg transition-colors hover:border-signal hover:text-signal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {mode === 'details' ? (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-signal/35 bg-signal/10 px-3.5 py-1.5 font-mono text-xs text-fg">
                    <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
                    {SITE_CONFIG.availabilityText}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-tile-a px-3.5 py-1.5 font-mono text-xs text-muted">
                    <MapPin className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                    {SITE_CONFIG.city}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-fg/85">
                  {SITE_CONFIG.intro}
                </p>

                <div className="rounded-[18px] border border-line bg-tile-a p-4 space-y-1.5">
                  <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-signal">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    Education
                  </p>
                  <p className="font-display font-semibold text-fg">
                    {SITE_CONFIG.education.institution}
                  </p>
                  <p className="text-sm text-muted">
                    {SITE_CONFIG.education.degree} · {SITE_CONFIG.education.branch}
                  </p>
                  <p className="font-mono text-xs text-fg/80">
                    Batch {SITE_CONFIG.education.batch} · Div {SITE_CONFIG.education.division} · CGPA{' '}
                    {SITE_CONFIG.education.cgpa} ({SITE_CONFIG.education.cgpaNote})
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] border border-line bg-tile-a px-4 py-3">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="font-mono text-sm text-fg hover:text-signal"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-line bg-bg px-3.5 text-xs font-semibold text-fg transition-colors hover:border-signal hover:text-signal"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-signal"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub Profile
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <Link to="/about" onClick={onClose} className="btn btn-line">
                    Full About page
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <p className="text-sm text-muted">
                  Grouped honestly by experience level — no inflated percentages.
                </p>

                {SKILL_PROFICIENCY_GROUPS.map((group) => (
                  <div
                    key={group.level}
                    className="rounded-[20px] border border-line bg-tile-a p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-lg font-semibold uppercase tracking-tight text-signal">
                        {group.level}
                      </h3>
                      <span className="font-mono text-[11px] text-muted">{group.note}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-fg/90"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link to="/capabilities" onClick={onClose} className="btn btn-signal">
                    All skills by category
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/work" onClick={onClose} className="btn btn-line">
                    Browse projects
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
