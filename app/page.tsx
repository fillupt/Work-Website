'use client';

import { useState, ReactNode } from 'react';
import Image from 'next/image';
import { Mail, ExternalLink } from 'lucide-react';
import PublicationsList from './components/PublicationsList';
import ContactSection from './components/ContactSection';
import SupervisionRoster, { TOTAL_POSTGRADS_COUNT } from './components/SupervisionRoster';
import { publications, ResearchTheme } from './data/publications';
import { buildAssetUrl } from '@/app/lib/site';
import {
  navigateToContactWithSubject,
  navigateToPublicationsWithTopics,
} from '@/app/lib/contactIntent';

type ResearchPillar = 'all' | 'Tech' | 'Diagnostics' | 'Policy';

interface ResearchArea {
  title: string;
  pillar: 'Tech' | 'Diagnostics' | 'Policy';
  topics: ResearchTheme[];
  wide?: boolean;
  description: string;
  diagram: ReactNode;
}

const RESEARCH_AREAS: ResearchArea[] = [
  {
    title: 'Virtual Reality in Healthcare',
    pillar: 'Tech',
    topics: ['Vision Technology, VR & AI'],
    wide: true,
    description:
      'Developing and evaluating virtual reality applications for optometry education and clinical training to enhance real-world learning outcomes.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <rect x="6" y="10" width="44" height="24" rx="7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="20" cy="22" r="5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="36" cy="22" r="5" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M56 22 H112"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeDasharray="4 4"
          className="svg-dash-flow"
          opacity="0.65"
        />
        <circle cx="88" cy="22" r="11" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
        <circle cx="88" cy="22" r="3.2" fill="currentColor" className="svg-pulse" />
      </svg>
    ),
  },
  {
    title: 'Eye Tracking & Gaze Analysis',
    pillar: 'Tech',
    topics: ['Eye Movements & Oculomotor', 'Vision Technology, VR & AI'],
    description:
      'Exploring eye tracking technology to understand visual behaviour, support clinical diagnosis, and build accessible assistive tools.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <path
          d="M10 30 Q34 8 58 24 T108 14"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          className="svg-dash-flow"
        />
        <circle cx="10" cy="30" r="3" fill="currentColor" />
        <circle cx="58" cy="24" r="5" stroke="currentColor" strokeWidth="1.5" className="svg-pulse" />
        <circle cx="108" cy="14" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'AI in Optometry',
    pillar: 'Tech',
    topics: ['Vision Technology, VR & AI', 'Optometry Practice & Workforce'],
    description:
      'Applying machine learning to retinal imaging, disease prediction, clinical decision support, and national practice guidelines.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <circle cx="20" cy="22" r="13" stroke="currentColor" strokeWidth="1.3" opacity="0.45" />
        <circle cx="20" cy="22" r="6" stroke="currentColor" strokeWidth="1.5" className="svg-pulse" />
        <path
          d="M33 22 L62 12 M33 22 L62 22 M33 22 L62 32"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="3 3"
          className="svg-dash-flow"
          opacity="0.75"
        />
        <circle cx="66" cy="12" r="3" fill="currentColor" />
        <circle cx="66" cy="22" r="3" fill="currentColor" />
        <circle cx="66" cy="32" r="3" fill="currentColor" />
        <path d="M70 12 L98 22 L70 32" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        <circle cx="102" cy="22" r="4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    title: 'TBI & Concussion',
    pillar: 'Diagnostics',
    topics: ['Brain Injury & Neurology'],
    description:
      'Investigating eye tracking and oculomotor function to objectively classify and manage mild traumatic brain injuries.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <path
          d="M8 22 H28 L36 10 L46 34 L56 16 L64 22 H112"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="svg-ecg"
        />
      </svg>
    ),
  },
  {
    title: 'Myopia Control Research',
    pillar: 'Diagnostics',
    topics: ['Myopia & Refractive Error', 'Contact Lenses & Myopia Control'],
    description:
      'Researching optical management strategies, choroidal physiology, and clinical interventions to address the global myopia epidemic.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <path
          d="M10 12 L48 12 L86 22 L48 32 L10 32"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeDasharray="5 3"
          className="svg-dash-flow"
          opacity="0.85"
        />
        <ellipse cx="48" cy="22" rx="6" ry="15" stroke="currentColor" strokeWidth="1.6" />
        <path d="M96 8 A16 16 0 0 1 96 36" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="86" cy="22" r="3" fill="currentColor" className="svg-pulse" />
      </svg>
    ),
  },
  {
    title: 'Ocular Surface & Dry Eye',
    pillar: 'Diagnostics',
    topics: ['Ocular Surface & Dry Eye'],
    description:
      'Researching modern lifestyle impacts—including contact lens wear, blink mechanics, and screen time—on tear film stability.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <path
          d="M12 27 C28 15, 48 15, 64 23 C80 31, 96 27, 110 17"
          stroke="currentColor"
          strokeWidth="1.6"
          className="svg-wave"
        />
        <path
          d="M12 34 C30 24, 48 24, 64 30 C80 36, 96 34, 110 26"
          stroke="currentColor"
          strokeWidth="1.1"
          opacity="0.5"
          className="svg-wave"
          style={{ animationDelay: '-1.2s' }}
        />
      </svg>
    ),
  },
  {
    title: 'Scope of Practice',
    pillar: 'Policy',
    topics: ['Optometry Practice & Workforce'],
    description:
      'Investigating optometry practice evolution, workforce dynamics, prescribing trends, and clinical standards within Aotearoa.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <rect x="12" y="24" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
        <rect x="36" y="17" width="16" height="19" rx="2" stroke="currentColor" strokeWidth="1.4" opacity="0.78" />
        <rect x="60" y="9" width="16" height="27" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M86 22 H108 M102 16 L108 22 L102 28"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="svg-wave"
        />
      </svg>
    ),
  },
  {
    title: 'Public Health & Equity',
    pillar: 'Policy',
    topics: ['Public Health & Equity'],
    wide: true,
    description:
      'Conducting eye health surveys and clinic audits to identify underserved populations and address systemic care access inequities.',
    diagram: (
      <svg viewBox="0 0 120 44" fill="none" className="w-full h-11" aria-hidden="true">
        <circle cx="34" cy="22" r="14" stroke="currentColor" strokeWidth="1.4" opacity="0.65" />
        <circle cx="54" cy="22" r="14" stroke="currentColor" strokeWidth="1.4" />
        <line
          x1="74"
          y1="22"
          x2="112"
          y2="22"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeDasharray="4 4"
          className="svg-dash-flow"
        />
        <circle cx="94" cy="22" r="3.5" fill="currentColor" className="svg-pulse" />
      </svg>
    ),
  },
];

const PILLAR_COLORS: Record<ResearchArea['pillar'], { bg: string; fg: string }> = {
  Tech: { bg: 'var(--accent-soft)', fg: 'var(--accent)' },
  Diagnostics: { bg: 'var(--accent-3-soft)', fg: 'var(--accent-3)' },
  Policy: { bg: 'var(--accent-2-soft)', fg: 'var(--accent-2)' },
};

export default function Home() {
  const [activePillar, setActivePillar] = useState<ResearchPillar>('all');
  const profilePhotoUrl = buildAssetUrl('/images/profile-photo.jpg');

  const visibleResearch =
    activePillar === 'all'
      ? RESEARCH_AREAS
      : RESEARCH_AREAS.filter((area) => area.pillar === activePillar);

  const pillarTabs: Array<{ value: ResearchPillar; label: string }> = [
    { value: 'all', label: `All (${RESEARCH_AREAS.length})` },
    { value: 'Tech', label: 'Tech (3)' },
    { value: 'Diagnostics', label: 'Diagnostics (3)' },
    { value: 'Policy', label: 'Policy & Equity (2)' },
  ];

  return (
    <div id="top" className="relative isolate min-h-screen overflow-x-clip">
      {/* =================================================================
          HERO SECTION
         ================================================================= */}
      <section className="pt-10 pb-14 sm:pt-16 sm:pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Identity, Bio, Matching Pill Actions */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div
                className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-xs"
                style={{ color: 'var(--accent)' }}
              >
                <span className="only-lens-1 font-semibold tracking-wider">00 · PROFILE</span>
                <span className="only-lens-2 font-semibold tracking-wider">00 // VIRTUAL EYES LAB</span>
                <span style={{ color: 'var(--border-strong)' }}>|</span>
                <a
                  href="https://www.auckland.ac.nz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:underline underline-offset-4"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  University of Auckland
                </a>
                <span style={{ color: 'var(--ink-muted)' }}>· Aotearoa New Zealand</span>
              </div>

              <div>
                <h1
                  className="hero-title font-display text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] m-0"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Philip Turnbull
                </h1>
                <p
                  className="mt-3 text-base sm:text-lg font-medium flex flex-wrap items-center gap-x-3 gap-y-1.5 m-0"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <span>Associate Professor in Optometry</span>
                  <span
                    className="font-mono-tech text-sm font-semibold px-2.5 py-0.5 rounded-full"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    PhD, B Optom (Hons)
                  </span>
                </p>
              </div>

              <div
                className="space-y-4 text-[15px] sm:text-base leading-relaxed"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <p className="m-0">
                  Optometrist, researcher, and educator passionate about improving eye care for patients and creating better learning experiences for students. I teach and examine undergraduate and postgraduate optometry students—developing interactive clinical tools such as{' '}
                  <a
                    href="https://virtualpatient.co.nz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4 transition-opacity hover:opacity-80"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    Virtual Patient
                  </a>
                  —while leading research across{' '}
                  <strong style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                    virtual reality, eye tracking, and AI in healthcare
                  </strong>
                  , mental wellbeing, refractive development, evidence-based optometry, equity, and access to eye care.
                </p>
                <p className="m-0">
                  I am available to supervise Masters and PhD students across these areas, advise on clinical standards and healthcare policy in Aotearoa New Zealand, and welcome advisory or{' '}
                  <strong style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>
                    forensic optometry &amp; expert witness
                  </strong>{' '}
                  engagements.
                </p>
              </div>

              {/* Unified Pill Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <a
                  href="#contact"
                  className="glint-surface inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-all hover:-translate-y-0.5 no-underline"
                  style={{
                    background: 'var(--accent)',
                    color: 'var(--accent-ink)',
                    boxShadow: '0 4px 14px rgba(19, 93, 75, 0.25)',
                  }}
                >
                  <Mail className="w-4 h-4" />
                  Get in Touch
                </a>
                <a
                  href="https://orcid.org/0000-0002-9892-2964"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glint-surface inline-flex items-center gap-2 font-mono-tech text-xs font-medium px-4 py-2.5 rounded-full transition-all hover:-translate-y-0.5 no-underline"
                  style={{
                    background: 'var(--bg-surface)',
                    color: 'var(--ink-primary)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                    style={{ background: '#A6CE39' }}
                    aria-hidden="true"
                  />
                  ORCiD · 0000-0002-9892-2964
                </a>
                <a
                  href="https://profiles.auckland.ac.nz/p-turnbull/about"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glint-surface inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full transition-all hover:-translate-y-0.5 no-underline"
                  style={{
                    background: 'var(--bg-surface)',
                    color: 'var(--accent)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <span>UoA Academic Profile</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/* Right Column: Compact Portrait + Exact-Width Stats Bar */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center lg:items-end gap-5">
              <div className="relative max-w-[240px] sm:max-w-[260px] w-full">
                {/* Rotating Optical Rings */}
                <svg
                  className="only-lens-1 absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)] pointer-events-none opacity-45"
                  viewBox="0 0 340 340"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="170"
                    cy="170"
                    r="162"
                    stroke="#135d4b"
                    strokeWidth="0.9"
                    strokeDasharray="6 14"
                    className="reticle-spin"
                  />
                  <circle
                    cx="170"
                    cy="170"
                    r="148"
                    stroke="#a86b1e"
                    strokeWidth="0.8"
                    strokeDasharray="2 12"
                    className="reticle-spin-rev"
                  />
                </svg>

                <svg
                  className="only-lens-2 absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)] pointer-events-none opacity-55"
                  viewBox="0 0 340 340"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="170"
                    cy="170"
                    r="160"
                    stroke="#3ec4ae"
                    strokeWidth="1"
                    strokeDasharray="4 10"
                    className="reticle-spin"
                  />
                  <circle
                    cx="170"
                    cy="170"
                    r="146"
                    stroke="#e4ab58"
                    strokeWidth="0.8"
                    strokeDasharray="2 14"
                    className="reticle-spin-rev"
                  />
                  <line x1="170" y1="2" x2="170" y2="16" stroke="#e4ab58" strokeWidth="1.5" />
                  <line x1="170" y1="324" x2="170" y2="338" stroke="#e4ab58" strokeWidth="1.5" />
                  <line x1="2" y1="170" x2="16" y2="170" stroke="#3ec4ae" strokeWidth="1.5" />
                  <line x1="324" y1="170" x2="338" y2="170" stroke="#3ec4ae" strokeWidth="1.5" />
                </svg>

                <div className="portrait-frame relative">
                  <div className="lens-glint-sweep portrait-img">
                    <Image
                      src={profilePhotoUrl}
                      alt="Associate Professor Philip Turnbull looking through an optical lens"
                      width={260}
                      height={260}
                      className="portrait-img w-full aspect-square object-cover block"
                      priority
                    />
                  </div>
                  <div
                    className="only-lens-1 mt-2.5 flex items-center justify-between px-1 font-mono-tech text-xs"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    <span>Virtual Eyes Lab</span>
                    <span className="font-semibold" style={{ color: 'var(--accent-2)' }}>
                      Aotearoa NZ
                    </span>
                  </div>
                </div>
              </div>

              {/* Exact-Width Stats Strip */}
              <div
                className="glint-surface w-full max-w-[240px] sm:max-w-[260px] grid grid-cols-3 text-center overflow-hidden"
                style={{
                  background: 'var(--hero-band-bg)',
                  color: 'var(--hero-band-ink)',
                  borderRadius: 'var(--radius-card)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-elevated)',
                }}
              >
                <a
                  href="#publications"
                  className="py-3 px-1.5 block hover:opacity-85 transition-opacity no-underline"
                  style={{ color: 'inherit', borderRight: '1px solid rgba(255,255,255,0.14)' }}
                >
                  <div className="font-display text-lg sm:text-xl font-bold">{publications.length}</div>
                  <div className="font-mono-tech text-xs mt-0.5" style={{ color: 'var(--hero-band-muted)' }}>
                    Outputs
                  </div>
                </a>
                <a
                  href="#supervision"
                  className="py-3 px-1.5 block hover:opacity-85 transition-opacity no-underline"
                  style={{ color: 'inherit', borderRight: '1px solid rgba(255,255,255,0.14)' }}
                >
                  <div className="font-display text-lg sm:text-xl font-bold">{TOTAL_POSTGRADS_COUNT}+</div>
                  <div className="font-mono-tech text-xs mt-0.5" style={{ color: 'var(--hero-band-muted)' }}>
                    Postgrads
                  </div>
                </a>
                <a
                  href="#research"
                  className="py-3 px-1.5 block hover:opacity-85 transition-opacity no-underline"
                  style={{ color: 'inherit' }}
                >
                  <div className="font-display text-lg sm:text-xl font-bold" style={{ color: 'var(--accent-2)' }}>
                    3
                  </div>
                  <div className="font-mono-tech text-xs mt-0.5" style={{ color: 'var(--hero-band-muted)' }}>
                    Pillars
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          RESEARCH SECTION — Single-Line Filters + Animated Optical SVGs
         ================================================================= */}
      <section
        id="research"
        className="py-12 sm:py-16 reveal"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-xl space-y-2">
              <div
                className="font-mono-tech text-xs font-semibold tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                <span className="only-lens-1">01 · VIRTUAL EYES LAB</span>
                <span className="only-lens-2">01 // RESEARCH ARCHITECTURE</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0"
                style={{ color: 'var(--ink-primary)' }}
              >
                Research Areas
              </h2>
              <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                Leading the <strong style={{ color: 'var(--ink-primary)' }}>Virtual Eyes Lab</strong> across healthcare technologies, clinical diagnostics, and health policy. Select any area to filter matching publications.
              </p>
            </div>

            {/* Single-Line Non-Wrapping Pillar Filter Bar */}
            <div
              className="flex flex-nowrap items-center gap-1.5 overflow-x-auto thin-scroll pb-1 lg:pb-0 shrink-0"
              role="tablist"
              aria-label="Filter research areas by pillar"
            >
              {pillarTabs.map((tab) => {
                const isActive = activePillar === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillar(tab.value)}
                    className="whitespace-nowrap shrink-0 px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all"
                    style={{
                      background: isActive ? 'var(--accent)' : 'var(--bg-surface-alt)',
                      color: isActive ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                      border: isActive ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleResearch.map((area) => {
              const colorToken = PILLAR_COLORS[area.pillar];
              const wideClass = area.wide && activePillar === 'all' ? 'research-bento-wide' : '';

              return (
                <button
                  key={area.title}
                  type="button"
                  onClick={() => navigateToPublicationsWithTopics(area.topics)}
                  className={`surface-card surface-card-interactive glint-surface card-pillar-accent-${area.pillar} ${wideClass} text-left p-5 flex flex-col justify-between gap-4 group`}
                >
                  <div className="space-y-3 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-tech text-xs px-2.5 py-0.5 rounded-full font-semibold"
                        style={{ background: colorToken.bg, color: colorToken.fg }}
                      >
                        {area.pillar}
                      </span>
                      <span
                        className="font-mono-tech text-xs opacity-65 group-hover:opacity-100 transition-opacity"
                        style={{ color: colorToken.fg }}
                      >
                        Papers ↓
                      </span>
                    </div>

                    <div
                      className="py-2.5 px-2 rounded-lg"
                      style={{ color: colorToken.fg, background: colorToken.bg }}
                    >
                      {area.diagram}
                    </div>

                    <h3
                      className="font-display text-lg font-semibold leading-snug m-0"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {area.title}
                    </h3>
                    <p
                      className="text-xs sm:text-sm leading-relaxed m-0"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {area.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          TEACHING & SUPERVISION SECTION
         ================================================================= */}
      <section
        id="teaching"
        className="py-12 sm:py-16 reveal"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface-alt)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Sticky Intro + Virtual Patient Spotlight */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="space-y-2.5">
                <div
                  className="font-mono-tech text-xs font-semibold tracking-wider"
                  style={{ color: 'var(--accent)' }}
                >
                  <span className="only-lens-1">02 · EDUCATION &amp; MENTORSHIP</span>
                  <span className="only-lens-2">02 // TEACHING &amp; MENTORSHIP</span>
                </div>
                <h2
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Teaching &amp; Education
                </h2>
                <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  I teach and examine undergraduate and postgraduate optometry students—coordinating Part II of the Bachelor of Optometry, directing{' '}
                  <span
                    className="font-mono-tech text-xs font-semibold px-1.5 py-0.5 rounded"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    OPTOM216
                  </span>
                  , examining final-year Part V clinical and oral assessments, and teaching statistics and research methodology in{' '}
                  <span
                    className="font-mono-tech text-xs font-semibold px-1.5 py-0.5 rounded"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    OPTOM783
                  </span>
                  .
                </p>
              </div>

              {/* Virtual Patient Feature Card */}
              <div
                className="glint-surface p-6 space-y-3"
                style={{
                  background: 'var(--hero-band-bg)',
                  color: 'var(--hero-band-ink)',
                  borderRadius: 'var(--radius-card)',
                  border: '1px solid var(--border-strong)',
                  boxShadow: 'var(--shadow-elevated)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono-tech text-xs uppercase tracking-wider font-semibold"
                    style={{ color: 'var(--accent-2)' }}
                  >
                    Featured Platform
                  </span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    style={{ color: 'var(--hero-band-muted)' }}
                    aria-hidden="true"
                  >
                    <rect x="2" y="6" width="20" height="12" rx="3" />
                    <circle cx="8.5" cy="12" r="2" />
                    <circle cx="15.5" cy="12" r="2" />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-semibold m-0">Virtual Patient</h3>
                <p className="text-sm leading-relaxed m-0" style={{ color: 'var(--hero-band-muted)' }}>
                  Immersive, scalable clinical simulation combining digital cases and evidence-based reasoning to bridge theory and real-world optometric practice.
                </p>
                <a
                  href="https://virtualpatient.co.nz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold pt-1 underline underline-offset-4 transition-opacity hover:opacity-85"
                  style={{ color: 'var(--hero-band-ink)' }}
                >
                  Explore virtualpatient.co.nz
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Grounded Non-Clickable Teaching Roles */}
            <div className="lg:col-span-7 space-y-3">
              <div className="morph-editorial-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Curriculum Design
                  </h3>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    OPTOM216 · Part II
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  Coordinating the Bachelor of Optometry Part II programme and directing OPTOM216 – Introduction to Optometry, building a strong foundational curriculum for early-stage students.
                </p>
              </div>

              <div className="morph-editorial-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Clinical Assessment
                  </h3>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--accent-3-soft)', color: 'var(--accent-3)' }}
                  >
                    Part V Examiner
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  Acting as a clinical and oral examiner for Part V optometry students during final-year assessments, maintaining rigorous standards for clinical competency.
                </p>
              </div>

              <div className="morph-editorial-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Postgraduate Teaching
                  </h3>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    OPTOM783
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  Teaching advanced statistics and research methodologies within OPTOM783 – Research Project in Vision Science, equipping emerging researchers with critical analytical skills.
                </p>
              </div>

              <div className="morph-editorial-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Interactive Learning
                  </h3>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    Simulation
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  Developing and integrating the{' '}
                  <a
                    href="https://virtualpatient.co.nz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline underline-offset-4"
                    style={{ color: 'var(--accent)' }}
                  >
                    Virtual Patient
                  </a>{' '}
                  platform to provide immersive, case-based clinical reasoning experiences that make learning more engaging and accessible for optometry students.
                </p>
              </div>

              <div className="morph-editorial-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    External Review &amp; Audit
                  </h3>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--accent-2-soft)', color: 'var(--accent-2)' }}
                  >
                    International
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  Providing external review and auditing services for international optometry programmes to support academic rigour, clinical teaching standards, and programmatic excellence.
                </p>
              </div>

              <div className="morph-editorial-item">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Postgraduate Examination
                  </h3>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ background: 'var(--accent-2-soft)', color: 'var(--accent-2)' }}
                  >
                    PhD &amp; Masters
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  Serving as an external examiner for international PhD and Masters theses across optometry and vision science, supporting high-quality research training and graduate outcomes.
                </p>
              </div>
            </div>
          </div>

          {/* Postgraduate Supervision Roster */}
          <div id="supervision" className="surface-card p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="font-display text-2xl font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                Postgraduate Supervision
              </h3>
              <p className="text-sm mt-1 m-0" style={{ color: 'var(--ink-secondary)' }}>
                Current and completed Masters and PhD researchers across vision science, digital health, and clinical optometry.
              </p>
            </div>
            <SupervisionRoster />
          </div>
        </div>
      </section>

      {/* =================================================================
          ADVISORY, REGULATORY & FORENSIC OPTOMETRY
         ================================================================= */}
      <section
        id="advisory"
        className="py-12 sm:py-16 reveal"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div
                className="font-mono-tech text-xs font-semibold tracking-wider"
                style={{ color: 'var(--accent)' }}
              >
                <span className="only-lens-1">03 · SERVICE &amp; FORENSICS</span>
                <span className="only-lens-2">03 // ADVISORY &amp; EXPERT WITNESS</span>
              </div>
              <h2
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0"
                style={{ color: 'var(--ink-primary)' }}
              >
                Advisory &amp; Professional Service
              </h2>
              <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                Independent, evidence-based advisory services for professional organisations, regulatory bodies, healthcare providers, and legal counsel.
              </p>
              <button
                type="button"
                onClick={() =>
                  navigateToContactWithSubject('Advisory / Expert Witness Enquiry')
                }
                className="glint-surface inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-all hover:-translate-y-0.5"
                style={{
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-strong)',
                }}
              >
                Enquire for Advisory / Legal →
              </button>
            </div>

            {/* Fixed 9.5rem Label Column so All Headings & Descriptions Align Vertically */}
            <div className="lg:col-span-8 space-y-3">
              <div className="morph-editorial-item grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-2.5 sm:gap-5 items-start">
                <div>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded inline-block w-fit"
                    style={{ background: 'var(--accent-2-soft)', color: 'var(--accent-2)' }}
                  >
                    Forensic &amp; Legal
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Expert Witness and Forensic Optometry
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                    Providing objective expert opinions and scientific testimony on optometry-related matters in complex legal cases and professional disciplinary disputes.
                  </p>
                </div>
              </div>

              <div className="morph-editorial-item grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-2.5 sm:gap-5 items-start">
                <div>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded inline-block w-fit"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    Regulatory
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    ODOB Advisor &amp; Researcher
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                    Advising the{' '}
                    <a
                      href="https://odob.health.nz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4"
                      style={{ color: 'var(--accent)' }}
                    >
                      Optometrists and Dispensing Opticians Board
                    </a>{' '}
                    on regulatory standards, continuing education requirements, and professional development frameworks.
                  </p>
                </div>
              </div>

              <div className="morph-editorial-item grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-2.5 sm:gap-5 items-start">
                <div>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded inline-block w-fit"
                    style={{ background: 'var(--accent-3-soft)', color: 'var(--accent-3)' }}
                  >
                    Standards
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Vision Standards
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                    Contributing to the development of vision standards for government and non-government agencies, ensuring rigorous and evidence-based visual standards and assessments.
                  </p>
                </div>
              </div>

              <div className="morph-editorial-item grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-2.5 sm:gap-5 items-start">
                <div>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded inline-block w-fit"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    Health Policy
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Policy Development
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                    Developing robust policies and evidence-based best practice guidelines for optometry education and clinical practice, both in New Zealand and internationally.
                  </p>
                </div>
              </div>

              <div className="morph-editorial-item grid grid-cols-1 sm:grid-cols-[9.5rem_1fr] gap-2.5 sm:gap-5 items-start">
                <div>
                  <span
                    className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded inline-block w-fit"
                    style={{ background: 'var(--accent-2-soft)', color: 'var(--accent-2)' }}
                  >
                    Editorial
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                    Associate Editor
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                    Serving as Associate Editor for{' '}
                    <a
                      href="https://www.tandfonline.com/journals/tceo20"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-4"
                      style={{ color: 'var(--accent)' }}
                    >
                      Clinical and Experimental Optometry
                    </a>
                    , managing peer review and contributing to the dissemination of impactful vision science research.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Collaboration Callout */}
          <div className="surface-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                Interested in Collaborating?
              </h3>
              <p className="text-sm sm:text-base m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Always glad to discuss research initiatives, digital health collaborations, or advisory engagements spanning regulatory and clinical practice questions.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigateToContactWithSubject('Research Collaboration Enquiry')}
              className="glint-surface shrink-0 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-full transition-all hover:-translate-y-0.5"
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              <Mail className="w-4 h-4" />
              Contact Philip
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          PUBLICATIONS SECTION
         ================================================================= */}
      <section
        id="publications"
        className="py-12 sm:py-16 reveal"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          background: 'var(--bg-surface-alt)',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <div
              className="font-mono-tech text-xs font-semibold tracking-wider"
              style={{ color: 'var(--accent)' }}
            >
              <span className="only-lens-1">04 · BIBLIOGRAPHY</span>
              <span className="only-lens-2">04 // PUBLICATIONS ARCHIVE ({publications.length} TOTAL)</span>
            </div>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0"
              style={{ color: 'var(--ink-primary)' }}
            >
              Publications
            </h2>
            <p className="text-sm sm:text-base m-0" style={{ color: 'var(--ink-secondary)' }}>
              Explore journal articles, clinical guidelines, and collaborative outputs across vision science, optometry, and digital health.
            </p>
          </div>

          <PublicationsList showTitle={false} />
        </div>
      </section>

      {/* =================================================================
          CONTACT SECTION
         ================================================================= */}
      <section
        id="contact"
        className="py-12 sm:py-16 reveal"
        style={{ borderTop: '1px solid var(--border-subtle)' }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection />
        </div>
      </section>
    </div>
  );
}