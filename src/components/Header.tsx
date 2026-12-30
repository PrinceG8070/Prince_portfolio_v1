import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { AVATAR_POSES, MENU_ITEMS, SITE_CONFIG } from '../data/portfolio';
import { Glyph } from './Glyphs';
import { FacePopup } from './FacePopup';

interface HeaderProps {
  onBurstNavigate: (e: React.MouseEvent<HTMLElement>, to: string) => void;
}

export function Header({ onBurstNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faceOpen, setFaceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [indents, setIndents] = useState<number[]>([0, 0, 0, 0, 0]);
  const location = useLocation();
  const avatarRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMenu = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && window.innerWidth >= 960) {
      // Subtle random left indent each open per MOTION_SPEC A4
      setIndents(MENU_ITEMS.map(() => Math.round(Math.random() * 110)));
    } else {
      setIndents(MENU_ITEMS.map(() => 0));
    }
    setMenuOpen(true);
  };

  // Escape, inert toggle & focus trap inside full-screen menu
  useEffect(() => {
    const el = menuOverlayRef.current;
    if (el) {
      if (menuOpen) el.removeAttribute('inert');
      else el.setAttribute('inert', '');
    }
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && menuOverlayRef.current) {
        const focusables = menuOverlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <div
          className={`pointer-events-auto mx-auto flex h-[68px] items-center justify-between gap-3 transition-all duration-[550ms] ease-[cubic-bezier(0.2,0.9,0.2,1)] ${
            scrolled && !menuOpen
              ? 'max-w-[1180px] rounded-full border border-fg/15 bg-bg/75 px-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-[18px] saturate-150 sm:px-5'
              : 'max-w-[1440px] rounded-full border border-transparent bg-transparent px-4 sm:px-8'
          }`}
        >
          {/* Left: 52px avatar + wordmark */}
          <div className="flex items-center gap-3">
            <button
              ref={avatarRef}
              type="button"
              onClick={() => setFaceOpen(true)}
              aria-label="Open interactive character greeting"
              className={`relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-2 border-signal/70 bg-signal transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-rotate-12 hover:scale-105 ${
                scrolled && !menuOpen ? 'scale-[0.86]' : 'scale-100'
              }`}
            >
              <img
                src="/avatars/avatar-face.jpg"
                alt=""
                className="h-full w-full scale-[1.06] object-cover object-top"
              />
            </button>

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[44px] items-center font-display text-xl font-bold tracking-tight text-fg sm:text-[1.4rem]"
              aria-label="prince.dev home"
            >
              <span>{SITE_CONFIG.brand}</span>
              <span className="mx-[1px] text-signal">.</span>
              <span className="font-medium text-fg/65">{SITE_CONFIG.brandTld.slice(1)}</span>
            </Link>
          </div>

          {/* Right: GitHub link + Lime CTA + Two-bar menu button */}
          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Prince Gupta on GitHub"
              className="hidden min-h-[44px] items-center gap-1.5 rounded-full border border-fg/15 bg-tile-a/70 px-4 font-mono text-xs text-fg transition-colors hover:border-signal hover:text-signal md:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={(e) => {
                setMenuOpen(false);
                onBurstNavigate(e, '/inquire');
              }}
              className={`btn btn-signal hidden sm:inline-flex ${
                scrolled || menuOpen ? '' : 'cta-pulse'
              }`}
            >
              Let&apos;s build it
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => (menuOpen ? setMenuOpen(false) : openMenu())}
              aria-expanded={menuOpen}
              aria-controls="fullscreen-menu"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-full text-fg transition-colors hover:text-signal"
            >
              <span
                className={`block h-[3.5px] w-7 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? 'translate-y-[5.25px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[3.5px] w-7 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  menuOpen ? '-translate-y-[5.25px] -rotate-45' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Menu (clip-path reveal matching 03-menu.png & MOTION_SPEC A4) */}
      <div
        id="fullscreen-menu"
        ref={menuOverlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        style={{
          clipPath: menuOpen ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
          transition: 'clip-path 0.7s cubic-bezier(0.16,1,0.3,1), visibility 0s ' + (menuOpen ? '0s' : '0.7s'),
          visibility: menuOpen ? 'visible' : 'hidden',
        }}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-menu-bg pt-24 pb-6"
      >
        <div className="shell relative flex flex-1 items-center overflow-hidden">
          <nav aria-label="Primary" className="relative z-10 w-full space-y-1 lg:w-[62%]">
            {MENU_ITEMS.map((item, idx) => {
              const isActive = location.pathname.startsWith(item.to);
              return (
                <div
                  key={item.to}
                  className="overflow-hidden"
                  style={{
                    transform: `translateX(${indents[idx] ?? 0}px)`,
                    transition: 'transform 0.7s cubic-bezier(0.2,0.9,0.2,1)',
                  }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    aria-label={item.label}
                    className={`group inline-flex items-center gap-4 py-1 font-menu-link ${
                      isActive ? 'text-signal' : 'text-fg'
                    }`}
                    style={{
                      transform: menuOpen ? 'translateY(0)' : 'translateY(105%)',
                      transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${idx * 50}ms`,
                    }}
                  >
                    <span className="roll-link" aria-hidden="true">
                      {[...item.label].map((ch, i) => (
                        <span
                          key={i}
                          className="roll-char"
                          style={{ ['--i' as string]: i }}
                        >
                          {ch}
                        </span>
                      ))}
                    </span>
                    <Glyph
                      name={item.glyph}
                      className="h-7 w-7 shrink-0 text-signal animate-glyph-spin transition-transform duration-300 group-hover:-rotate-24 group-hover:scale-125 sm:h-10 sm:w-10"
                    />
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Giant close-up 3D character on right side (desktop) */}
          <div
            className="pointer-events-none hidden lg:block lg:w-[38%]"
            style={{
              transform: menuOpen ? 'translateY(0)' : 'translateY(30%)',
              opacity: menuOpen ? 1 : 0,
              transition:
                'transform 0.9s cubic-bezier(0.2,0.9,0.2,1) 0.15s, opacity 0.6s ease 0.15s',
            }}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[36px] border border-fg/10 bg-tile-a">
              <img
                src={AVATAR_POSES[1].src}
                alt={AVATAR_POSES[1].alt}
                className="h-full w-full scale-110 object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Bottom strip matching 03-menu.png */}
        <div className="shell flex flex-col gap-4 border-t border-fg/15 pt-5 lg:flex-row lg:items-center lg:justify-between">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="font-display text-2xl font-semibold tracking-tight text-fg transition-colors hover:text-signal sm:text-4xl"
          >
            {SITE_CONFIG.email}
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-fg/20 px-3.5 text-xs font-medium text-fg">
              <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
              {SITE_CONFIG.isAvailable ? 'Available' : 'Booked'}
            </span>
            <span className="inline-flex min-h-[40px] items-center rounded-full border border-fg/20 px-3.5 font-mono text-xs text-menu-muted">
              {SITE_CONFIG.location}
            </span>
            <div className="flex items-center gap-1.5">
              {SITE_CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-fg/20 text-xs font-semibold text-fg transition-all duration-200 hover:-translate-y-0.5 hover:border-signal hover:text-signal"
                >
                  {s.short}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={(e) => {
                setMenuOpen(false);
                onBurstNavigate(e, '/inquire');
              }}
              className="btn btn-signal"
            >
              Let&apos;s build it
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Face Popup */}
      <FacePopup open={faceOpen} anchorRef={avatarRef} onClose={() => setFaceOpen(false)} />
    </>
  );
}
