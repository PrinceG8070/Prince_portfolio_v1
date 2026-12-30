import { Link } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { AVATAR_POSES } from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function JohnnyPage() {
  useDocumentTitle('Companion — Prince Gupta', 'Meet the puppy sidekick featured across Prince Gupta’s portfolio.');

  return (
    <div className="shell pt-32 pb-24 sm:pt-40">
      <Link
        to="/"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted hover:text-signal"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back home
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-6 lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-signal/40 bg-signal/10 px-4 py-1.5 font-mono text-xs text-signal">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            Chief Morale Officer
          </span>
          <h1 className="font-page-title text-fg">Johnny</h1>
          <p className="font-lede text-muted">
            Always nearby during late-night debugging, design critiques, and launch-day jumps.
            Responsible for zero regressions and 100% enthusiasm.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          <div className="overflow-hidden rounded-[24px] border border-line bg-signal">
            <img src={AVATAR_POSES[0].src} alt={AVATAR_POSES[0].alt} className="aspect-square w-full object-cover" />
          </div>
          <div className="overflow-hidden rounded-[24px] border border-line bg-tile-a">
            <img src={AVATAR_POSES[1].src} alt={AVATAR_POSES[1].alt} className="aspect-square w-full object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
