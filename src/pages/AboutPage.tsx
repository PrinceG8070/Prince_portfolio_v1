import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, Github, GraduationCap, MapPin } from 'lucide-react';
import {
  ABOUT_TIMELINE,
  AVATAR_POSES,
  SITE_CONFIG,
  SKILL_PROFICIENCY_GROUPS,
} from '../data/portfolio';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function AboutPage() {
  useDocumentTitle(
    'About — Prince Gupta',
    'Education at APSIT, technical journey, leadership role, and areas of interest for Prince Gupta.',
  );

  return (
    <div className="shell pt-32 pb-24 sm:pt-40">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">About me</p>
          <h1 className="font-hero text-fg">{SITE_CONFIG.fullName}</h1>
          <p className="font-lede text-muted">{SITE_CONFIG.intro}</p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-signal btn-lg"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Profile
            </a>
            <Link to="/inquire" className="btn btn-line btn-lg">
              Get in touch
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="inline-flex items-center gap-2 font-mono text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
            {SITE_CONFIG.city} · {SITE_CONFIG.availabilityText}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <div className="overflow-hidden rounded-[24px] border border-line bg-signal">
            <img
              src={AVATAR_POSES[2].src}
              alt={AVATAR_POSES[2].alt}
              className="aspect-square w-full object-cover"
            />
          </div>
          <div className="overflow-hidden rounded-[24px] border border-line bg-tile-a">
            <img
              src={AVATAR_POSES[1].src}
              alt={AVATAR_POSES[1].alt}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Education */}
      <section className="mt-20 border-t border-line pt-16">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">Education</p>
          <h2 className="font-section text-fg">Academic journey</h2>
        </div>

        <div className="grid gap-4 rounded-[24px] border border-line bg-tile-a p-7 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { label: 'Institution', value: SITE_CONFIG.education.institution },
            { label: 'Degree', value: SITE_CONFIG.education.degree },
            { label: 'Branch', value: SITE_CONFIG.education.branch },
            { label: 'Batch', value: SITE_CONFIG.education.batch },
            { label: 'Division', value: SITE_CONFIG.education.division },
            { label: 'Academic CGPA', value: `${SITE_CONFIG.education.cgpa} (${SITE_CONFIG.education.cgpaNote})` },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted">
                <GraduationCap className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                {row.label}
              </p>
              <p className="font-display text-lg font-semibold text-fg">{row.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership & Experience */}
      <section className="mt-20 border-t border-line pt-16">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">Leadership</p>
          <h2 className="font-display text-3xl font-semibold uppercase tracking-tight text-fg sm:text-4xl">
            {SITE_CONFIG.leadership.role}
          </h2>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {SITE_CONFIG.leadership.points.map((pt) => (
            <li
              key={pt}
              className="flex items-start gap-3 rounded-[20px] border border-line bg-tile-a p-5 text-fg/90"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Timeline */}
      <section className="mt-20 border-t border-line pt-16">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">Journey</p>
          <h2 className="font-section text-fg">Timeline</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {ABOUT_TIMELINE.map((step) => (
            <div key={step.period} className="rounded-[24px] border border-line bg-tile-a p-7">
              <p className="font-mono text-xs text-signal">{step.period}</p>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-fg">
                {step.title}
              </h3>
              <p className="mt-3 text-muted leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills grouped by proficiency */}
      <section className="mt-20 border-t border-line pt-16">
        <div className="mb-8 space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-signal">Skills</p>
          <h2 className="font-section text-fg">Proficiency</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {SKILL_PROFICIENCY_GROUPS.map((group) => (
            <div key={group.level} className="rounded-[24px] border border-line bg-tile-a p-6 space-y-4">
              <div>
                <h3 className="font-display text-xl font-semibold uppercase tracking-tight text-signal">
                  {group.level}
                </h3>
                <p className="mt-1 text-xs text-muted">{group.note}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-bg px-3 py-1 font-mono text-xs text-fg"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Areas of Interest */}
      <section className="mt-20 border-t border-line pt-16">
        <p className="font-mono text-xs uppercase tracking-widest text-signal">Areas of interest</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {SITE_CONFIG.interests.map((interest) => (
            <span
              key={interest}
              className="rounded-full border border-line bg-tile-a px-4 py-2 font-mono text-xs text-fg"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      {/* Certifications & Achievements (honest placeholder) */}
      <section className="mt-20 rounded-[24px] border border-line bg-tile-a p-7">
        <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
          <Award className="h-4 w-4" aria-hidden="true" />
          Certifications &amp; achievements
        </p>
        <p className="mt-3 text-sm text-muted">
          No unverified certificates or awards are listed here. Verified certification names and
          competition achievements will be added directly once provided.
        </p>
      </section>
    </div>
  );
}
