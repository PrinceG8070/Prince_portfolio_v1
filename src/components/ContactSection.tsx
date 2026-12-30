import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy, Github, Globe, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolio';

const OPEN_TO = [
  'Full-time roles',
  'Contract projects',
  'Product collaboration',
  'Technical consulting',
];

function SocialIcon({ label }: { label: string }) {
  if (label === 'LinkedIn') return <Linkedin className="h-[18px] w-[18px]" aria-hidden="true" />;
  if (label === 'GitHub') return <Github className="h-[18px] w-[18px]" aria-hidden="true" />;
  if (label === 'Agency') return <Globe className="h-[18px] w-[18px]" aria-hidden="true" />;
  return <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  // Split email cleanly for editorial display: local + @ + domain + .tld
  const [localPart, fullDomain = ''] = SITE_CONFIG.email.split('@');
  const dotIdx = fullDomain.lastIndexOf('.');
  const domainName = dotIdx >= 0 ? fullDomain.slice(0, dotIdx) : fullDomain;
  const tld = dotIdx >= 0 ? fullDomain.slice(dotIdx) : '';

  return (
    <footer className="rail-border relative overflow-hidden bg-contact-bg">
      <div className="shell relative pt-24 pb-8 sm:pt-32">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          {/* Left column matching exact reference footer */}
          <div className="relative z-10 space-y-8 pb-4 lg:col-span-7 lg:pb-12">
            {/* Giant stacked email with lime outlined @ and lime .tld */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              aria-label={`Email ${SITE_CONFIG.email}`}
              className="group block font-display font-bold leading-[0.94] tracking-[-0.045em] text-fg transition-opacity hover:opacity-90"
              style={{ fontSize: 'clamp(2.2rem, 5.2vw, 4.9rem)' }}
            >
              <span className="block break-words">
                {localPart}
                <span
                  className="ml-[1px] inline-block font-semibold"
                  style={{
                    color: 'transparent',
                    WebkitTextStroke: '2px #c7ff3e',
                  }}
                >
                  @
                </span>
              </span>
              <span className="block">
                {domainName}
                <span className="text-signal">{tld}</span>
              </span>
            </a>

            {/* "I'm open to" pill row */}
            <div className="space-y-3 pt-1">
              <p className="text-sm font-medium text-fg/80">I&apos;m open to</p>
              <div className="flex flex-wrap gap-2">
                {OPEN_TO.map((item) => (
                  <Link
                    key={item}
                    to="/inquire"
                    className="inline-flex min-h-[38px] items-center rounded-full border border-line bg-transparent px-4 text-sm text-fg/85 transition-colors hover:border-signal hover:text-signal"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            {/* Primary Copy email (lime) + Secondary Send project details (outlined) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="btn btn-signal btn-lg min-w-[152px]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    Copy email
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>

              <Link to="/inquire" className="btn btn-line btn-lg">
                Send project details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Circular social icon buttons below divider line */}
            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-7">
              {SITE_CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-transparent text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-signal hover:text-signal"
                >
                  <SocialIcon label={s.label} />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Full uncropped waving avatar matching end-page design */}
          <div className="flex items-end justify-center lg:col-span-5 lg:justify-end">
            <Link
              to="/inquire"
              aria-label="Say hi — open inquiry brief"
              className="group relative mt-4 block w-full max-w-[360px] select-none sm:max-w-[420px] lg:mt-0 lg:max-w-[490px]"
            >
              <img
                src="/avatars/avatar-wave.jpg"
                alt="3D avatar waving with a Hi there speech bubble"
                loading="lazy"
                decoding="async"
                className="animate-footer-wave block h-auto w-full object-contain mix-blend-lighten transition-transform duration-300 group-hover:scale-[1.02]"
                style={{
                  maskImage:
                    'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 6%, #000 98%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)',
                  maskComposite: 'intersect',
                }}
              />
            </Link>
          </div>
        </div>

        {/* Bottom minimal bar matching reference screenshot */}
        <div className="relative z-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-contact-muted sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-mono text-xs">© 2026 PRINCE.DEV</span>
            <span className="font-mono text-xs">{SITE_CONFIG.location}</span>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs hover:text-signal"
            >
              @{SITE_CONFIG.githubUsername}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start text-sm text-contact-muted transition-colors hover:text-signal sm:self-auto"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
