import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Code2, Cpu, Layers, Palette, ShoppingBag, Wrench } from 'lucide-react';
import { AVATAR_POSES, CAPABILITIES } from '../data/portfolio';
import { Glyph } from './Glyphs';

const TOOL_ICONS = [Code2, Layers, Cpu, Wrench, ShoppingBag, Palette];

export function CapabilitiesBlock() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = useReducedMotion();
  const active = CAPABILITIES[activeIndex];
  const pose = AVATAR_POSES[active.avatarIndex % AVATAR_POSES.length];

  return (
    <div className="grid gap-5 lg:grid-cols-12">
      {/* Left: 2×3 tile grid matching 05-capabilities.png */}
      <div
        className="grid grid-cols-1 gap-4 xs:grid-cols-2 lg:col-span-6"
        role="tablist"
        aria-label="Capabilities"
      >
        {CAPABILITIES.map((cap, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={cap.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onMouseEnter={() => {
                if (window.matchMedia('(hover: hover)').matches) setActiveIndex(idx);
              }}
              onClick={() => setActiveIndex(idx)}
              className={`group flex min-h-[168px] flex-col justify-between rounded-[24px] p-6 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:min-h-[188px] ${
                isActive
                  ? 'bg-signal text-on-signal shadow-[0_18px_40px_rgba(199,255,62,0.16)]'
                  : 'border border-line bg-tile-a text-fg hover:border-signal/50 hover:bg-tile-b'
              }`}
            >
              <div className="flex items-start justify-between">
                <Glyph
                  name={cap.glyph}
                  className={`h-8 w-8 transition-transform duration-300 group-hover:rotate-12 ${
                    isActive ? 'text-on-signal' : 'text-signal'
                  }`}
                />
                <span
                  className={`font-mono text-xs ${
                    isActive ? 'text-on-signal/65' : 'text-muted'
                  }`}
                >
                  0{idx + 1}
                </span>
              </div>

              <h3 className="font-display text-xl font-semibold uppercase leading-[1.02] tracking-tight sm:text-2xl">
                {cap.title}
              </h3>
            </button>
          );
        })}
      </div>

      {/* Right: Cream detail card matching 05-capabilities.png */}
      <div className="relative overflow-hidden rounded-[28px] bg-fg p-7 text-bg sm:p-9 lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            role="tabpanel"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduced ? 0.05 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-full gap-6 sm:grid-cols-12"
          >
            <div className="flex flex-col justify-between gap-6 sm:col-span-7">
              <div className="space-y-5">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-signal text-on-signal">
                  <Glyph name={active.glyph} className="h-7 w-7 text-on-signal" />
                </div>

                <h3 className="font-display text-3xl font-semibold uppercase leading-[0.98] tracking-tight text-bg sm:text-4xl">
                  {active.title}
                </h3>

                <p className="text-base leading-relaxed text-bg/75">
                  {active.shortDesc}
                </p>

                {/* Skill icon squares with tooltips */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {active.tools.map((tool, i) => {
                    const Icon = TOOL_ICONS[(i + activeIndex) % TOOL_ICONS.length];
                    return (
                      <div
                        key={tool}
                        title={tool}
                        className="group/tool relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-bg text-fg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-signal hover:text-on-signal"
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-bg px-2 py-1 font-mono text-[10px] text-fg opacity-0 shadow-lg transition-opacity group-hover/tool:opacity-100">
                          {tool}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <Link
                  to={`/work?filter=${encodeURIComponent(active.filterTarget)}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-bg px-5 text-sm font-semibold text-fg transition-colors hover:bg-signal hover:text-on-signal"
                >
                  View {active.filterTarget.toLowerCase()} work
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Character render floating on right side */}
            <div className="flex items-end justify-center sm:col-span-5">
              <div className="animate-cap-float w-full max-w-[240px] overflow-hidden rounded-2xl border-2 border-bg/10 bg-signal shadow-xl">
                <img
                  src={pose.src}
                  alt={pose.alt}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
