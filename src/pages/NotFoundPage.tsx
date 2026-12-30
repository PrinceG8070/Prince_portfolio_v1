import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PHRASES = ['Page not found.', 'Wrong turn.', 'Nothing here yet.'];

export function NotFoundPage() {
  useDocumentTitle('404 — Prince Gupta', 'That page does not exist.');
  const [idx, setIdx] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % PHRASES.length), 2400);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="shell flex min-h-[70vh] flex-col items-start justify-center space-y-6 pt-32 pb-20">
      <p className="font-mono text-xs uppercase tracking-widest text-signal">Error 404</p>
      <h1 className="font-hero text-fg">
        <AnimatePresence mode="wait">
          <motion.span
            key={PHRASES[idx]}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="inline-block"
          >
            {PHRASES[idx]}
          </motion.span>
        </AnimatePresence>
      </h1>
      <Link to="/" className="btn btn-signal btn-lg">
        Back to home
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
