import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * 28px rise + fade reveal matching MOTION_SPEC.md Section C.
 * Triggers 15% above viewport bottom and replays gently on scroll.
 */
export function ScrollReveal({ children, delay = 0, className = '' }: ScrollRevealProps) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Horizontal lime divider rule that draws left-to-right on scroll (01:06) */
export function ScrollRule() {
  const reduced = useReducedMotion();
  if (reduced) return <div className="h-[2px] w-full bg-signal" aria-hidden="true" />;

  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: '0% 50%' }}
      className="h-[2px] w-full bg-signal"
      aria-hidden="true"
    />
  );
}
