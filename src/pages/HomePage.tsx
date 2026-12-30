import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ExternalLink, Github, Pause, Play } from 'lucide-react';
import {
  AVATAR_POSES,
  LAB_TEMPLATES,
  PROJECTS,
  SITE_CONFIG,
} from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Glyph } from '../components/Glyphs';
import { WaveMarquee } from '../components/WaveMarquee';
import { PinnedStatement } from '../components/PinnedStatement';
import { MorphHeading } from '../components/MorphHeading';
import { ScrollReveal, ScrollRule } from '../components/ScrollReveal';
import { CapabilitiesBlock } from '../components/CapabilitiesBlock';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectMockup } from '../components/ProjectMockup';
import {
  HeroCharacterModal,
  type CharacterModalMode,
} from '../components/HeroCharacterModal';
import { CursorBubble } from '../components/CursorBubble';
import { GitHubRepos } from '../components/GitHubRepos';

export function HomePage() {
  useDocumentTitle(
    'Prince Gupta — Computer Science & AI/ML Developer',
    'CS & AI/ML student at APSIT, Thane building practical software, AI-powered apps, and interactive web experiences.',
  );

  const reduced = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: rawHeroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroProgress = useSpring(rawHeroProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
    restDelta: 0.0005,
  });

  // Smooth hero exit into dark ground as wave reaches mid-screen (00:56)
  const heroContentOpacity = useTransform(heroProgress, [0, 0.72], [1, 0]);
  const heroContentY = useTransform(heroProgress, [0, 0.72], [0, -42]);
  const heroCharY = useTransform(heroProgress, [0, 0.9], [0, -76]);
  const heroCharOpacity = useTransform(heroProgress, [0, 0.78], [1, 0.14]);

  const [roleIdx, setRoleIdx] = useState(0);
  const [skillsPaused, setSkillsPaused] = useState(false);
  const [hoveredProject, setHoveredProject] = useState<(typeof PROJECTS)[0] | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [teamTick, setTeamTick] = useState(0);
  const [modalMode, setModalMode] = useState<CharacterModalMode>(null);
  const [hoverTarget, setHoverTarget] = useState<'me' | 'dog' | null>(null);
  const charParallaxRef = useRef<HTMLDivElement>(null);

  // Subtle GPU pointer parallax on the hero character (matches reference video lean)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -26;
      ty = (e.clientY / window.innerHeight - 0.5) * -16;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      if (charParallaxRef.current) {
        charParallaxRef.current.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Rotate last hero headline word every 1.8s (MOTION_SPEC B)
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % SITE_CONFIG.rotatingRoles.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [reduced]);

  // Rotate team name strip every 3.2s (MOTION_SPEC C)
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setTeamTick((t) => t + 1);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduced]);

  const featured = PROJECTS.filter((p) => p.featured);
  const rowA = [...featured.slice(0, 3), ...featured.slice(0, 3)];
  const rowB = [...featured.slice(3, 6), ...featured.slice(3, 6)];
  const listProjects = PROJECTS.slice(0, 8);

  const visibleTeams = Array.from({ length: 5 }, (_, i) => {
    const idx = (teamTick + i) % SITE_CONFIG.focusAreas.length;
    return SITE_CONFIG.focusAreas[idx];
  });

  return (
    <div>
      {/* 1. HERO — Matches 00-home.png + scroll fade exit + ME/DOG interactive hotspots */}
      <section
        ref={heroRef}
        className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-16 sm:pt-32"
      >
        {/* Desktop interactive character + dog stage (locked aspect-square so hitboxes never drift) */}
        <motion.div
          style={reduced ? undefined : { y: heroCharY, opacity: heroCharOpacity }}
          className="absolute inset-y-0 right-0 z-10 hidden items-end justify-end lg:flex lg:w-[58%] xl:w-[54%]"
          onMouseLeave={() => setHoverTarget(null)}
        >
          <div ref={charParallaxRef} className="relative aspect-square w-full max-w-[780px] shrink-0 will-change-transform">
            <div className="animate-bob relative h-full w-full">
              <img
                src={AVATAR_POSES[1].src}
                alt={AVATAR_POSES[1].alt}
                loading="eager"
                decoding="async"
                className="pointer-events-none h-full w-full select-none object-cover opacity-95"
                style={{
                  maskImage: 'linear-gradient(to right, transparent 0%, #000 22%, #000 100%)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 22%, #000 100%)',
                }}
              />

              {/* Hotspot: ME (character body/face/arms -> opens My Details) */}
              <button
                type="button"
                onClick={() => setModalMode('details')}
                onMouseEnter={() => setHoverTarget('me')}
                onMouseLeave={() => setHoverTarget(null)}
                onFocus={() => setHoverTarget('me')}
                onBlur={() => setHoverTarget(null)}
                aria-label="Click on me to view my details"
                style={{
                  clipPath:
                    'polygon(20% 21%, 30% 20%, 40% 34%, 49% 21%, 70% 21%, 80% 36%, 91% 20%, 98% 26%, 90% 42%, 81% 50%, 68% 72%, 60% 100%, 42% 100%, 42% 81%, 19% 100%, 2% 91%, 16% 74%, 34% 64%, 39% 46%, 21% 31%)',
                }}
                className="absolute inset-0 z-10 cursor-pointer border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
              />

              {/* Hotspot: DOG (rendered ON TOP of character hitbox -> opens My Skills) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalMode('skills');
                }}
                onMouseEnter={(e) => {
                  e.stopPropagation();
                  setHoverTarget('dog');
                }}
                onMouseLeave={() => setHoverTarget('me')}
                onFocus={() => setHoverTarget('dog')}
                onBlur={() => setHoverTarget(null)}
                aria-label="Click on the dog to view my skills"
                style={{
                  left: '29%',
                  top: '46%',
                  width: '35%',
                  height: '27%',
                }}
                className="absolute z-20 cursor-pointer rounded-[42%] border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Silky RAF-lerped cream pill cursor bubble matching reference recording */}
        <CursorBubble target={hoverTarget} />

        <motion.div
          style={reduced ? undefined : { opacity: heroContentOpacity, y: heroContentY }}
          className="shell pointer-events-none relative z-20 w-full"
        >
          {/* Mobile interactive character + dog */}
          <div className="pointer-events-auto mb-6 space-y-2.5 lg:hidden">
            <div className="relative mx-auto aspect-square w-full max-w-[300px] overflow-hidden rounded-[24px] border border-fg/15 bg-tile-a">
              <img
                src={AVATAR_POSES[1].src}
                alt={AVATAR_POSES[1].alt}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setModalMode('details')}
                aria-label="Tap me to view my details"
                className="absolute inset-0 z-10 cursor-pointer border-0 bg-transparent p-0"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setModalMode('skills');
                }}
                aria-label="Tap the dog to view my skills"
                style={{ left: '29%', top: '46%', width: '35%', height: '27%' }}
                className="absolute z-20 cursor-pointer rounded-[42%] border-2 border-dashed border-signal/70 bg-transparent p-0"
              />
            </div>
            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() => setModalMode('details')}
                className="min-h-[38px] rounded-full border border-line bg-tile-a px-3.5 font-mono text-xs text-fg hover:border-signal"
              >
                Tap me: Details
              </button>
              <button
                type="button"
                onClick={() => setModalMode('skills')}
                className="min-h-[38px] rounded-full border border-signal/40 bg-signal/10 px-3.5 font-mono text-xs text-signal"
              >
                Tap dog: Skills
              </button>
            </div>
          </div>

          <div className="pointer-events-auto max-w-2xl space-y-7 xl:max-w-3xl">
            <p className="hidden text-lg sm:text-xl lg:block">
              <strong className="font-semibold text-fg">{SITE_CONFIG.fullName}</strong>{' '}
              <span className="text-muted">{SITE_CONFIG.role}</span>
            </p>

            <h1 className="font-hero text-fg">
              <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>Practical code.</span>
                <Glyph name="sqcirc" className="h-[0.68em] w-[0.68em] text-signal" />
              </span>
              <br />
              <span className="inline-flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>AI systems.</span>
                <Glyph name="burst" className="h-[0.68em] w-[0.68em] text-signal animate-glyph-spin" />
              </span>
              <br />
              <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Student</span>
                <span className="inline-block text-signal">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={SITE_CONFIG.rotatingRoles[roleIdx]}
                      initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12, filter: 'blur(6px)' }}
                      transition={{ duration: 0.28 }}
                      className="inline-block"
                    >
                      {SITE_CONFIG.rotatingRoles[roleIdx]}.
                    </motion.span>
                  </AnimatePresence>
                </span>
                <Glyph name="clover" className="h-[0.62em] w-[0.62em] text-signal" />
              </span>
            </h1>

            <p className="max-w-xl font-lede text-fg/85">
              Building practical software{' '}
              <Glyph name="cross" className="inline h-4 w-4 align-middle text-signal" />, AI-powered
              applications <Glyph name="orbit" className="inline h-5 w-5 align-middle text-signal" />,
              and interactive web experiences{' '}
              <Glyph name="spark" className="inline h-4 w-4 align-middle text-signal" /> at APSIT,
              Thane.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link to="/work" className="btn btn-solid btn-lg btn-arrow-spin">
                View projects
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line btn-lg"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub Profile
              </a>
            </div>
          </div>

          {/* Rotating text ring CTA in bottom right matching 00-home.png */}
          <Link
            to="/inquire"
            aria-label="Available for the right team — go to inquire"
            className="ring-wrap pointer-events-auto fixed bottom-8 right-8 z-20 hidden h-28 w-28 items-center justify-center rounded-full bg-bg/50 backdrop-blur-sm xl:flex 2xl:right-14"
          >
            <svg viewBox="0 0 120 120" className="animate-ring-spin absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <path
                  id="ringPath"
                  d="M 60, 60 m -46, 0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                />
              </defs>
              <text fill="#f2f0e8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace" letterSpacing="2">
                <textPath href="#ringPath">
                  • OPEN TO LEARNING • THANE, INDIA • IST{' '}
                </textPath>
              </text>
            </svg>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-fg text-bg transition-colors hover:bg-signal">
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        </motion.div>
      </section>

      {/* 2. REAL SVG SINE-WAVE MARQUEE (00:54–00:56) */}
      <WaveMarquee />

      {/* 3. PINNED SCROLL-SCRUBBED STATEMENT (00:58–01:05) */}
      <PinnedStatement />

      {/* 4. DESIGN FIRST, THEN CODE — Editorial About section (01:06–01:07) */}
      <section className="rail-border bg-bg">
        <div className="shell section-pad space-y-8">
          <ScrollReveal>
            <h2 className="font-hero text-fg">
              Learn, build, then
              <br />
              improve
            </h2>
          </ScrollReveal>

          <ScrollRule />

          <div className="grid gap-10 pt-4 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <ScrollReveal>
                <p className="font-mono text-xs uppercase tracking-widest text-signal">
                  About · {SITE_CONFIG.city}
                </p>
                <div className="mt-6 overflow-hidden rounded-[24px] border border-line bg-signal max-w-[260px]">
                  <img
                    src={AVATAR_POSES[2].src}
                    alt={AVATAR_POSES[2].alt}
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>

            <div className="space-y-6 font-lede text-fg/85 lg:col-span-8">
              <ScrollReveal delay={0.05}>
                <p>
                  <Glyph name="spark" className="mr-2 inline h-5 w-5 align-middle text-signal" />
                  I&apos;m {SITE_CONFIG.fullName}, a Computer Science and Engineering student
                  specializing in Artificial Intelligence and Machine Learning at{' '}
                  <strong className="text-fg">{SITE_CONFIG.education.institution}</strong>.{' '}
                  <Glyph name="globe" className="ml-1 inline h-5 w-5 align-middle text-signal" />
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.12}>
                <p>
                  <Glyph name="clover" className="mr-2 inline h-4 w-4 align-middle text-signal" />
                  I enjoy building practical software solutions, exploring AI-powered applications,
                  experimenting with microservices observability, and developing interactive web
                  experiences.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.18}>
                <p>
                  <Glyph name="burst" className="mr-2 inline h-5 w-5 align-middle text-signal" />
                  I also serve as <strong className="text-fg">{SITE_CONFIG.leadership.role}</strong>,
                  coordinating communication between faculty and classmates while organizing
                  deadlines and academic activities.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.24}>
                <Link
                  to="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-signal underline decoration-signal/40 underline-offset-4 hover:decoration-signal"
                >
                  Education, leadership &amp; full profile
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BIG STACKED STATS (01:08–01:09) */}
      <section className="rail-border bg-menu-bg">
        <div className="shell section-pad">
          <ScrollReveal>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-8">
                <p className="font-hero flex flex-wrap items-center gap-x-5 text-fg">
                  <span>9.32 CGPA.</span>
                  <Glyph name="ddd" className="h-[0.65em] w-[0.65em] text-signal" />
                </p>
                <p className="font-hero flex flex-wrap items-center gap-x-5 text-fg">
                  <span>{PROJECTS.length} documented</span>
                  <Glyph name="dots" className="h-[0.62em] w-[0.62em] text-signal" />
                </p>
                <p className="font-hero flex flex-wrap items-center gap-x-5 text-fg">
                  <span>projects.</span>
                  <Glyph name="spark" className="h-[0.62em] w-[0.62em] text-signal animate-glyph-spin" />
                </p>
                <p className="pt-4 font-mono text-xs uppercase tracking-widest text-muted">
                  APSIT · {SITE_CONFIG.education.branch} · Batch {SITE_CONFIG.education.batch} · Div{' '}
                  {SITE_CONFIG.education.division} (CGPA previously reported)
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:col-span-4">
                {[
                  { value: '2024–28', label: 'B.E. Batch' },
                  { value: 'TE-A', label: 'Division' },
                  { value: String(PROJECTS.length), label: 'Case studies' },
                  { value: '21', label: 'Public GitHub' },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[20px] border border-line bg-tile-a p-5"
                  >
                    <p className="font-display text-3xl font-semibold text-signal">{stat.value}</p>
                    <p className="mt-1 font-mono text-xs text-muted">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 6. TEAMS BUILT WITH (01:10–01:14) */}
      <section className="rail-border bg-bg py-16">
        <div className="shell text-center space-y-8">
          <div className="space-y-3">
            <p className="text-sm font-medium text-muted">Areas of interest &amp; focus</p>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-tile-a px-4 py-1.5 font-mono text-xs text-fg/80">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              APSIT · Computer Science &amp; AI/ML
            </span>
          </div>

          <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {visibleTeams.map((team, idx) => (
              <AnimatePresence key={`slot-${idx}`} mode="wait">
                <motion.span
                  key={team}
                  initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="transform-gpu font-display text-xl font-semibold uppercase tracking-tight text-fg/85 sm:text-2xl"
                >
                  {team}
                </motion.span>
              </AnimatePresence>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CAPABILITIES BLOCK with MORPH HEADING (01:12–01:14 + 05-capabilities.png) */}
      <section className="rail-border bg-bg">
        <div className="shell section-pad">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-signal">Capabilities</p>
              <MorphHeading text="What I build" />
            </div>
            <Link to="/capabilities" className="btn btn-line self-start md:self-auto">
              Full breakdown
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ScrollReveal>
            <CapabilitiesBlock />
          </ScrollReveal>
        </div>
      </section>

      {/* 8. SKILLS MARQUEE */}
      <section className="rail-border bg-menu-bg py-8">
        <div className="relative flex items-center">
          <div className="rail-viewport rail-fade w-full overflow-hidden">
            <div className={`rail-track skills-speed items-center gap-6 pr-6 ${skillsPaused ? 'paused' : ''}`}>
              {[...SITE_CONFIG.skillsMarquee, ...SITE_CONFIG.skillsMarquee].map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  aria-hidden={idx >= SITE_CONFIG.skillsMarquee.length}
                  className="inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-line bg-tile-a px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-fg/85"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSkillsPaused((p) => !p)}
            aria-pressed={skillsPaused}
            aria-label={skillsPaused ? 'Play skills strip' : 'Pause skills strip'}
            className="absolute right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-bg/90 text-muted backdrop-blur-md transition-colors hover:border-signal hover:text-signal sm:right-12"
          >
            {skillsPaused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </section>

      {/* 9. PROJECT RAILS + LIST WITH HOVER PREVIEW */}
      <section className="rail-border bg-bg">
        <div className="shell pt-20 pb-10 sm:pt-28">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-signal">Selected work</p>
              <MorphHeading text="Shipped work" />
            </div>
            <Link to="/work" className="btn btn-solid self-start md:self-auto">
              All {PROJECTS.length} projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Two scrolling horizontal rails */}
        <div className="space-y-5 overflow-hidden pb-16">
          <div className="rail-viewport rail-fade overflow-hidden">
            <div className="rail-track gap-5 px-5">
              {rowA.map((project, idx) => (
                <div key={`a-${project.slug}-${idx}`} className="w-[300px] shrink-0 sm:w-[400px] lg:w-[460px]">
                  <ProjectCard project={project} aspect="4/3" />
                </div>
              ))}
            </div>
          </div>

          <div className="rail-viewport rail-fade overflow-hidden">
            <div className="rail-track reverse gap-5 px-5">
              {rowB.map((project, idx) => (
                <div key={`b-${project.slug}-${idx}`} className="w-[300px] shrink-0 sm:w-[400px] lg:w-[460px]">
                  <ProjectCard project={project} aspect="4/3" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive index list with floating hover preview */}
        <div
          className="shell pb-20 sm:pb-28"
          onMouseMove={(e) => setCursorPos({ x: e.clientX, y: e.clientY })}
          onMouseLeave={() => setHoveredProject(null)}
        >
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
            Quick index — hover to preview
          </p>
          <div className="divide-y divide-line border-y border-line">
            {listProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                onMouseEnter={() => setHoveredProject(project)}
                className="group flex min-h-[68px] flex-col justify-between gap-2 py-4 transition-colors hover:bg-tile-a/60 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-muted">{project.year}</span>
                  <span className="font-display text-2xl font-semibold uppercase tracking-tight text-fg transition-colors group-hover:text-signal">
                    {project.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted">
                  <span>{project.role}</span>
                  <ArrowUpRight className="h-4 w-4 text-signal opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>

          {hoveredProject && (
            <div
              className="pointer-events-none fixed z-30 hidden w-[300px] overflow-hidden rounded-[14px] border border-signal/50 bg-tile-a shadow-2xl lg:block"
              style={{
                left: cursorPos.x + 28,
                top: cursorPos.y - 110,
              }}
              aria-hidden="true"
            >
              <ProjectMockup project={hoveredProject} compact />
            </div>
          )}
        </div>
      </section>

      {/* 10. LIVE GITHUB REPOSITORIES (GitHub REST API) */}
      <section className="rail-border bg-bg">
        <div className="shell section-pad">
          <div className="mb-10">
            <MorphHeading text="GitHub repos" />
          </div>
          <GitHubRepos />
        </div>
      </section>

      {/* 11. OTHER PRODUCT IDEAS (Planned — clearly separated from completed projects) */}
      <section className="rail-border bg-menu-bg">
        <div className="shell section-pad">
          <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-widest text-signal">
                Other experiments &amp; ideas
              </p>
              <MorphHeading text="Planned ideas" />
            </div>
            <Link to="/labs" className="btn btn-line self-start md:self-auto">
              All planned ideas
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {LAB_TEMPLATES.map((lab, i) => (
              <ScrollReveal key={lab.slug} delay={i * 0.08}>
                <article className="flex h-full flex-col justify-between rounded-[24px] border border-line bg-tile-a p-7 transition-colors hover:border-signal/60">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Glyph name={lab.glyph} className="h-8 w-8 text-signal" />
                      <span className="rounded-full border border-accent-violet/40 bg-accent-violet/10 px-3 py-1 font-mono text-[11px] text-accent-violet">
                        {lab.status}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl font-semibold tracking-tight text-fg">
                      {lab.title}
                    </h3>
                    <p className="text-muted">{lab.tagline}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-fg/75">
                      {lab.stack.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-5">
                    <Link to={`/labs/${lab.slug}`} className="btn btn-signal">
                      View concept
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {lab.demoUrl && (
                      <a href={lab.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                        Demo
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {lab.repoUrl ? (
                      <a href={lab.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                        <Github className="h-4 w-4" aria-hidden="true" />
                        GitHub
                      </a>
                    ) : (
                      <span className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 font-mono text-xs text-muted">
                        Repository coming soon
                      </span>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive modal for clicking ME (details) or DOG (skills) */}
      <HeroCharacterModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
