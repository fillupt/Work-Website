'use client';

import { useState, useEffect, useRef, useCallback, ReactNode } from 'react';
import Image from 'next/image';
import PublicationsList from './components/PublicationsList';
import ContactSection from './components/ContactSection';
import SupervisionRoster from './components/SupervisionRoster';
import { ResearchTheme } from './data/publications';
import { buildAssetUrl } from '@/app/lib/site';
import { useTheme } from '@/app/providers/ThemeProvider';
import {
  PANORAMA_PANELS,
  PANORAMA_NAV_EVENT,
  PANORAMA_ACTIVE_EVENT,
  PANORAMA_PROGRESS_EVENT,
  PanoramaPanelId,
  resolveHashToPanel,
  navigateToContactWithSubject,
  navigateToPublicationsWithTopics,
} from '@/app/lib/contactIntent';

type ResearchPillar = 'All' | 'Tech' | 'Diagnostics' | 'Policy';

interface ResearchArea {
  idx: string;
  title: string;
  pillar: 'Tech' | 'Diagnostics' | 'Policy';
  topics: ResearchTheme[];
  description: string;
  diagram: ReactNode;
}

const TAGLINE =
  'Studying how vision works—and building the tech, training, and policy to care for it.';

const BIO_PARAGRAPH_1 =
  'At the University of Auckland, I teach and examine undergraduate and postgraduate optometry students and build clinical simulation tools such as Virtual Patient and Focal Practice. My research in the Virtual Eyes Lab spans virtual reality, eye tracking, and AI in healthcare alongside refractive development, mental wellbeing, evidence-based practice, and equitable access to eye care.';

const BIO_PARAGRAPH_2 =
  'I supervise Masters and PhD students across these areas, advise on clinical standards and health policy in Aotearoa New Zealand, and take on forensic optometry and expert witness engagements.';

const RESEARCH_AREAS: ResearchArea[] = [
  {
    idx: '01',
    title: 'Virtual Reality in Healthcare',
    pillar: 'Tech',
    topics: ['Vision Technology, VR & AI'],
    description:
      'Developing and evaluating virtual reality applications for optometry education and clinical training to enhance real-world learning outcomes.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
        <rect x="6" y="10" width="44" height="24" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="20" cy="22" r="5" stroke="currentColor" strokeWidth="1.3" />
        <circle cx="36" cy="22" r="5" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M56 22 H112"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          className="svg-dash-flow"
          opacity="0.65"
        />
        <circle cx="88" cy="22" r="11" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
        <circle cx="88" cy="22" r="3.2" fill="currentColor" className="svg-pulse" />
      </svg>
    ),
  },
  {
    idx: '02',
    title: 'Eye Tracking & Gaze Analysis',
    pillar: 'Tech',
    topics: ['Eye Movements & Oculomotor', 'Vision Technology, VR & AI'],
    description:
      'Exploring eye tracking technology to understand visual behaviour, support clinical diagnosis, and build accessible assistive tools.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
        <path
          d="M10 30 Q34 8 58 24 T108 14"
          stroke="currentColor"
          strokeWidth="1.5"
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
    idx: '03',
    title: 'AI in Optometry',
    pillar: 'Tech',
    topics: ['Vision Technology, VR & AI', 'Optometry Practice & Workforce'],
    description:
      'Applying machine learning to retinal imaging, disease prediction, clinical decision support, and national practice guidelines.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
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
    idx: '04',
    title: 'TBI & Concussion',
    pillar: 'Diagnostics',
    topics: ['Brain Injury & Neurology'],
    description:
      'Investigating eye tracking and oculomotor function to objectively classify and manage mild traumatic brain injuries.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
        <path
          d="M8 22 H28 L36 10 L46 34 L56 16 L64 22 H112"
          stroke="currentColor"
          strokeWidth="1.7"
          className="svg-ecg"
        />
      </svg>
    ),
  },
  {
    idx: '05',
    title: 'Myopia Control Research',
    pillar: 'Diagnostics',
    topics: ['Myopia & Refractive Error', 'Contact Lenses & Myopia Control'],
    description:
      'Researching optical management strategies, choroidal physiology, and clinical interventions to address the global myopia epidemic.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
        <path
          d="M10 12 L48 12 L86 22 L48 32 L10 32"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeDasharray="5 3"
          className="svg-dash-flow"
        />
        <ellipse cx="48" cy="22" rx="6" ry="15" stroke="currentColor" strokeWidth="1.6" />
        <path d="M96 8 A16 16 0 0 1 96 36" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="86" cy="22" r="3" fill="currentColor" className="svg-pulse" />
      </svg>
    ),
  },
  {
    idx: '06',
    title: 'Ocular Surface & Dry Eye',
    pillar: 'Diagnostics',
    topics: ['Ocular Surface & Dry Eye'],
    description:
      'Researching modern lifestyle impacts—including contact lens wear, blink mechanics, and screen time—on tear film stability.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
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
    idx: '07',
    title: 'Scope of Practice',
    pillar: 'Policy',
    topics: ['Optometry Practice & Workforce'],
    description:
      'Investigating optometry practice evolution, workforce dynamics, prescribing trends, and clinical standards within Aotearoa.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
        <rect x="12" y="24" width="16" height="12" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
        <rect x="36" y="17" width="16" height="19" stroke="currentColor" strokeWidth="1.4" opacity="0.78" />
        <rect x="60" y="9" width="16" height="27" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M86 22 H108 M102 16 L108 22 L102 28"
          stroke="currentColor"
          strokeWidth="1.6"
          className="svg-wave"
        />
      </svg>
    ),
  },
  {
    idx: '08',
    title: 'Public Health & Equity',
    pillar: 'Policy',
    topics: ['Public Health & Equity'],
    description:
      'Conducting eye health surveys and clinic audits to identify underserved populations and address systemic care access inequities.',
    diagram: (
      <svg width="104" height="38" viewBox="0 0 120 44" fill="none" aria-hidden="true">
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

const TEACHING_TOOLS = [
  {
    tag: 'CLINICAL SIMULATION',
    name: 'Virtual Patient',
    domain: 'virtualpatient.co.nz',
    href: 'https://virtualpatient.co.nz',
    description:
      'Immersive, scalable clinical simulation combining digital cases and evidence-based reasoning to bridge theory and real-world optometric practice.',
  },
  {
    tag: 'PRACTICE & DISPENSING SIMULATOR',
    name: 'Focal Practice',
    domain: 'focalpractice.netlify.app',
    href: 'https://focalpractice.netlify.app/',
    description:
      'An optometry practice simulator built for final-year optometry students to explore the clinical, dispensing, and operational decisions involved in setting up and running an independent optometry practice.',
  },
];

const TEACHING_ROLES = [
  {
    code: 'OPTOM216 · PART II',
    title: 'Curriculum Design',
    description:
      'Coordinating the Bachelor of Optometry Part II programme and directing OPTOM216 – Introduction to Optometry, building a strong foundational curriculum for early-stage students.',
  },
  {
    code: 'PART V EXAMINER',
    title: 'Clinical Assessment',
    description:
      'Acting as a clinical and oral examiner for Part V optometry students during final-year assessments, maintaining rigorous standards for clinical competency.',
  },
  {
    code: 'OPTOM783',
    title: 'Postgraduate Teaching',
    description:
      'Teaching advanced statistics and research methodologies within OPTOM783 – Research Project in Vision Science, equipping emerging researchers with critical analytical skills.',
  },
  {
    code: 'INTERNATIONAL',
    title: 'External Review & Audit',
    description:
      'Providing external review and auditing services for international optometry programmes to support academic rigour, clinical teaching standards, and programmatic excellence.',
  },
  {
    code: 'PHD & MASTERS',
    title: 'Postgraduate Examination',
    description:
      'Serving as an external examiner for international PhD and Masters theses across optometry and vision science, supporting high-quality research training and graduate outcomes.',
  },
];

const ADVISORY_ROLES = [
  {
    tag: 'FORENSIC & LEGAL',
    title: 'Expert Witness and Forensic Optometry',
    description:
      'Providing objective expert opinions and scientific testimony on optometry-related matters in complex legal cases and professional disciplinary disputes.',
  },
  {
    tag: 'REGULATORY',
    title: 'ODOB Advisor & Researcher',
    linkLabel: 'Optometrists and Dispensing Opticians Board',
    linkHref: 'https://odob.health.nz',
    descriptionPrefix: 'Advising the ',
    descriptionSuffix:
      ' on regulatory standards, continuing education requirements, and professional development frameworks.',
  },
  {
    tag: 'STANDARDS',
    title: 'Vision Standards',
    description:
      'Contributing to the development of vision standards for government and non-government agencies, ensuring rigorous and evidence-based visual standards and assessments.',
  },
  {
    tag: 'HEALTH POLICY',
    title: 'Policy Development',
    description:
      'Developing robust policies and evidence-based best practice guidelines for optometry education and clinical practice, both in New Zealand and internationally.',
  },
  {
    tag: 'EDITORIAL',
    title: 'Associate Editor',
    linkLabel: 'Clinical and Experimental Optometry',
    linkHref: 'https://www.tandfonline.com/journals/tceo20',
    descriptionPrefix: 'Serving as Associate Editor for ',
    descriptionSuffix:
      ', managing peer review and contributing to the dissemination of impactful vision science research.',
  },
];

export default function Home() {
  const { layoutMode } = useTheme();
  const isTiles = layoutMode === 'tiles';

  const [activeIndex, setActiveIndex] = useState(0);
  const [lastDirection, setLastDirection] = useState<1 | -1>(1);
  const [activePillar, setActivePillar] = useState<ResearchPillar>('All');

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const activeIndexRef = useRef(0);
  const glideAnimRef = useRef<number | null>(null);
  const scrollDetectTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScroll: 0 });

  const profilePhotoUrl = buildAssetUrl('/images/profile-photo.jpg');

  const emitProgress = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
    const progress = Math.max(0, Math.min(1, viewport.scrollLeft / maxScroll));
    window.dispatchEvent(new CustomEvent<number>(PANORAMA_PROGRESS_EVENT, { detail: progress }));
  }, []);

  const syncViewportHeight = useCallback(() => {
    const viewport = viewportRef.current;
    const activePanel = panelRefs.current[activeIndexRef.current];
    if (!viewport || !activePanel) return;
    const measured = Math.max(520, activePanel.scrollHeight);
    viewport.style.height = `${measured}px`;
  }, []);

  const scrollToTopIfNeeded = useCallback(() => {
    if (typeof window !== 'undefined' && window.scrollY > 16) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const updateHashSilently = useCallback((panelId: PanoramaPanelId) => {
    if (typeof window === 'undefined') return;
    const nextUrl =
      panelId === 'profile'
        ? `${window.location.pathname}${window.location.search}`
        : `${window.location.pathname}${window.location.search}#${panelId}`;
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, []);

  const glideToIndex = useCallback(
    (targetIdx: number, options?: { instant?: boolean; skipScrollTop?: boolean }) => {
      const idx = Math.max(0, Math.min(PANORAMA_PANELS.length - 1, targetIdx));
      const viewport = viewportRef.current;
      const changed = idx !== activeIndexRef.current;

      if (changed) {
        setLastDirection(idx > activeIndexRef.current ? 1 : -1);
      }

      activeIndexRef.current = idx;
      setActiveIndex(idx);

      const panelId = PANORAMA_PANELS[idx];
      window.dispatchEvent(new CustomEvent<PanoramaPanelId>(PANORAMA_ACTIVE_EVENT, { detail: panelId }));
      updateHashSilently(panelId);

      window.requestAnimationFrame(syncViewportHeight);

      if (!options?.instant && !options?.skipScrollTop && changed) {
        scrollToTopIfNeeded();
      }

      if (!viewport) return;

      const targetX = idx * viewport.clientWidth;

      if (glideAnimRef.current) {
        window.cancelAnimationFrame(glideAnimRef.current);
        glideAnimRef.current = null;
      }

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (options?.instant || prefersReducedMotion) {
        viewport.scrollLeft = targetX;
        emitProgress();
        return;
      }

      const startX = viewport.scrollLeft;
      const distance = targetX - startX;
      if (Math.abs(distance) < 1) {
        emitProgress();
        return;
      }

      viewport.style.scrollSnapType = 'none';
      const duration = Math.min(620, Math.max(360, Math.abs(distance) * 0.42));
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Authentic Metro quintic ease-out (fast launch, feather-soft settle)
        const eased = 1 - Math.pow(1 - t, 4.2);
        viewport.scrollLeft = startX + distance * eased;
        emitProgress();

        if (t < 1) {
          glideAnimRef.current = window.requestAnimationFrame(step);
        } else {
          viewport.scrollLeft = targetX;
          viewport.style.scrollSnapType = 'x mandatory';
          glideAnimRef.current = null;
          emitProgress();
        }
      };

      glideAnimRef.current = window.requestAnimationFrame(step);
    },
    [emitProgress, scrollToTopIfNeeded, syncViewportHeight, updateHashSilently]
  );

  // Sync initial URL hash or ?subject= param on load
  useEffect(() => {
    const resolveInitial = () => {
      const hashPanel = resolveHashToPanel(window.location.hash);
      if (hashPanel && hashPanel !== 'profile') {
        glideToIndex(PANORAMA_PANELS.indexOf(hashPanel), { instant: true, skipScrollTop: true });
        return;
      }
      const params = new URLSearchParams(window.location.search);
      if (params.get('subject')) {
        glideToIndex(PANORAMA_PANELS.indexOf('contact'), { instant: true, skipScrollTop: true });
        return;
      }
      syncViewportHeight();
      emitProgress();
    };

    const rafId = window.requestAnimationFrame(resolveInitial);
    return () => window.cancelAnimationFrame(rafId);
  }, [emitProgress, glideToIndex, syncViewportHeight]);

  // Listen for Header / Footer / CTA panorama navigation events and browser hash changes
  useEffect(() => {
    const handleNavEvent = (event: Event) => {
      const custom = event as CustomEvent<PanoramaPanelId>;
      const idx = PANORAMA_PANELS.indexOf(custom.detail);
      if (idx !== -1) {
        glideToIndex(idx);
      }
    };

    const handleHashChange = () => {
      const panel = resolveHashToPanel(window.location.hash);
      if (panel) {
        glideToIndex(PANORAMA_PANELS.indexOf(panel));
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        glideToIndex(activeIndexRef.current + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        glideToIndex(activeIndexRef.current - 1);
      }
    };

    const handleResize = () => {
      glideToIndex(activeIndexRef.current, { instant: true, skipScrollTop: true });
    };

    window.addEventListener(PANORAMA_NAV_EVENT, handleNavEvent);
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener(PANORAMA_NAV_EVENT, handleNavEvent);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [glideToIndex]);

  // Observe active panel height changes dynamically (e.g. filters, citation drawers, layout switches)
  useEffect(() => {
    syncViewportHeight();
    const activeEl = panelRefs.current[activeIndex];
    if (!activeEl || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      syncViewportHeight();
    });
    observer.observe(activeEl);
    return () => observer.disconnect();
  }, [activeIndex, layoutMode, activePillar, syncViewportHeight]);

  // Native horizontal swipe/scroll sync + smooth mouse-drag scrubbing
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleScroll = () => {
      emitProgress();
      if (glideAnimRef.current) return;
      if (scrollDetectTimerRef.current) {
        window.clearTimeout(scrollDetectTimerRef.current);
      }
      scrollDetectTimerRef.current = window.setTimeout(() => {
        const nearest = Math.round(viewport.scrollLeft / Math.max(1, viewport.clientWidth));
        if (nearest !== activeIndexRef.current && nearest >= 0 && nearest < PANORAMA_PANELS.length) {
          setLastDirection(nearest > activeIndexRef.current ? 1 : -1);
          activeIndexRef.current = nearest;
          setActiveIndex(nearest);
          const panelId = PANORAMA_PANELS[nearest];
          window.dispatchEvent(
            new CustomEvent<PanoramaPanelId>(PANORAMA_ACTIVE_EVENT, { detail: panelId })
          );
          updateHashSilently(panelId);
          window.requestAnimationFrame(syncViewportHeight);
          scrollToTopIfNeeded();
        }
      }, 65);
    };

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, textarea, iframe, label')) return;
      dragStateRef.current = {
        active: true,
        startX: e.pageX,
        startScroll: viewport.scrollLeft,
      };
      viewport.classList.add('is-dragging');
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!dragStateRef.current.active) return;
      viewport.scrollLeft = dragStateRef.current.startScroll - (e.pageX - dragStateRef.current.startX);
      emitProgress();
    };

    const handleMouseUp = () => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      viewport.classList.remove('is-dragging');
      const nearest = Math.round(viewport.scrollLeft / Math.max(1, viewport.clientWidth));
      glideToIndex(nearest);
    };

    viewport.addEventListener('scroll', handleScroll, { passive: true });
    viewport.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      viewport.removeEventListener('scroll', handleScroll);
      viewport.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      if (scrollDetectTimerRef.current) window.clearTimeout(scrollDetectTimerRef.current);
      if (glideAnimRef.current) window.cancelAnimationFrame(glideAnimRef.current);
    };
  }, [emitProgress, glideToIndex, scrollToTopIfNeeded, syncViewportHeight, updateHashSilently]);

  const visibleResearch =
    activePillar === 'All'
      ? RESEARCH_AREAS
      : RESEARCH_AREAS.filter((area) => area.pillar === activePillar);

  const panelClass = (idx: number) =>
    `panorama-panel ${activeIndex === idx ? 'is-active' : ''} ${
      lastDirection < 0 ? 'enter-from-left' : ''
    }`;

  return (
    <div id="top" className="relative">
      <div className="max-w-6xl mx-auto">
        {/* =================================================================
            HORIZONTAL PANORAMA TRACK (6 SNAP PANELS)
           ================================================================= */}
        <div ref={viewportRef} className="panorama-viewport">
          {/* ---------------------------------------------------------------
              PANEL 0 · PROFILE
             --------------------------------------------------------------- */}
          <section
            ref={(el) => {
              panelRefs.current[0] = el;
            }}
            id="profile"
            aria-label="Profile"
            inert={activeIndex !== 0}
            className={panelClass(0)}
          >
            <div className="px-5 sm:px-8 lg:px-10 pt-4 pb-10">
              {isTiles ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left Column: Crisp Native Portrait + Pounamu Title Tile + Virtual Patient */}
                  <div className="lg:col-span-5 space-y-3">
                    <div
                      className="metro-stagger flex items-stretch gap-3"
                      style={{ '--stagger': 0 } as React.CSSProperties}
                    >
                      <div
                        className="shrink-0 overflow-hidden w-[138px] h-[138px] sm:w-[188px] sm:h-[188px]"
                        style={{ background: 'var(--bg-surface)' }}
                      >
                        <Image
                          src={profilePhotoUrl}
                          alt="Associate Professor Philip Turnbull looking through an optical lens"
                          width={188}
                          height={188}
                          className="w-full h-full object-cover block"
                          priority
                        />
                      </div>
                      <div
                        className="flex-1 p-4 flex flex-col justify-between"
                        style={{ background: 'var(--pounamu-block)', color: '#ffffff' }}
                      >
                        <div className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-80">
                          OPTOMETRY
                        </div>
                        <div>
                          <div className="metro-semilight text-lg leading-tight">
                            Associate Professor
                          </div>
                          <div className="font-mono-tech text-[11px] opacity-85 mt-1">
                            PhD, B Optom (Hons)
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Featured Platform Tile */}
                    <a
                      href="https://virtualpatient.co.nz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="metro-stagger metro-press block p-5 no-underline"
                      style={
                        {
                          '--stagger': 1,
                          background: 'var(--bg-surface)',
                          borderLeft: '4px solid var(--pounamu)',
                          color: 'var(--ink-primary)',
                        } as React.CSSProperties
                      }
                    >
                      <div
                        className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em]"
                        style={{ color: 'var(--pounamu)' }}
                      >
                        <span>VIRTUAL PATIENT</span>
                        <span aria-hidden="true">↗</span>
                      </div>
                      <div className="metro-semilight text-2xl mt-1 tracking-tight">
                        Clinical Simulation Platform
                      </div>
                      <p
                        className="text-xs leading-relaxed mt-1.5 m-0"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        Immersive, scalable digital cases bridging optometry theory and clinical reasoning at virtualpatient.co.nz.
                      </p>
                    </a>

                    {/* Quick Two-Tile Action Pair */}
                    <div
                      className="metro-stagger grid grid-cols-2 gap-3"
                      style={{ '--stagger': 2 } as React.CSSProperties}
                    >
                      <button
                        type="button"
                        onClick={() => navigateToContactWithSubject('General Enquiry')}
                        className="metro-press text-left p-4 h-24 flex flex-col justify-between border-0"
                        style={{ background: 'var(--pounamu-block)', color: '#ffffff' }}
                      >
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] opacity-80">
                          CONTACT
                        </span>
                        <span className="text-sm font-semibold">Get in touch →</span>
                      </button>
                      <a
                        href="https://orcid.org/0000-0002-9892-2964"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="metro-press text-left p-4 h-24 flex flex-col justify-between no-underline"
                        style={{ background: 'var(--bg-surface-2)', color: 'var(--ink-primary)' }}
                      >
                        <span
                          className="text-[11px] font-bold uppercase tracking-[0.16em]"
                          style={{ color: 'var(--pounamu)' }}
                        >
                          RECORD
                        </span>
                        <span className="text-sm font-semibold">ORCiD ↗</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Column: Narrative + Hub Directory Tiles */}
                  <div className="lg:col-span-7 space-y-6">
                    <div
                      className="metro-stagger space-y-3"
                      style={{ '--stagger': 1 } as React.CSSProperties}
                    >
                      <p
                        className="metro-semilight text-xl sm:text-2xl leading-snug m-0"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {TAGLINE}
                      </p>
                      <p
                        className="text-sm leading-relaxed m-0"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {BIO_PARAGRAPH_1}
                      </p>
                      <p
                        className="text-sm leading-relaxed m-0"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {BIO_PARAGRAPH_2}
                      </p>
                    </div>

                    <div
                      className="metro-stagger grid grid-cols-1 sm:grid-cols-2 gap-3"
                      style={{ '--stagger': 2 } as React.CSSProperties}
                    >
                      {(
                        [
                          { num: '01', label: 'research', sub: 'VR, eye tracking, AI, TBI & equity', idx: 1 },
                          { num: '02', label: 'teaching', sub: 'OPTOM216, OPTOM783, simulators & supervision', idx: 2 },
                          { num: '03', label: 'outputs', sub: 'Year timeline, themes & citations', idx: 3 },
                          { num: '04', label: 'advisory', sub: 'Forensic optometry, ODOB & policy', idx: 4 },
                        ] as const
                      ).map((item) => (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => glideToIndex(item.idx)}
                          className="metro-press text-left p-4 border-0 flex flex-col justify-between gap-2 group"
                          style={{ background: 'var(--bg-surface)', color: 'var(--ink-primary)' }}
                        >
                          <div
                            className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em]"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            <span className="font-mono-tech">{item.num}</span>
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                          </div>
                          <div>
                            <div className="metro-light text-2xl leading-none tracking-tight">
                              {item.label}
                            </div>
                            <div className="text-xs mt-1.5" style={{ color: 'var(--ink-muted)' }}>
                              {item.sub}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* EDITORIAL MODE: Pure open canvas, hairline rules, zero boxes */
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  <div className="lg:col-span-8 space-y-6">
                    <div
                      className="metro-stagger space-y-2"
                      style={{ '--stagger': 0 } as React.CSSProperties}
                    >
                      <div
                        className="text-xs font-bold uppercase tracking-[0.2em]"
                        style={{ color: 'var(--pounamu)' }}
                      >
                        ASSOCIATE PROFESSOR IN OPTOMETRY · PhD, B Optom (Hons)
                      </div>
                      <p
                        className="metro-light text-2xl sm:text-[28px] leading-[1.24] tracking-[-0.015em] m-0"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {TAGLINE}
                      </p>
                    </div>

                    <div
                      className="metro-stagger space-y-4 text-sm leading-[1.75] max-w-2xl"
                      style={{ '--stagger': 1, color: 'var(--ink-secondary)' } as React.CSSProperties}
                    >
                      <p className="m-0">{BIO_PARAGRAPH_1}</p>
                      <p className="m-0">{BIO_PARAGRAPH_2}</p>
                    </div>

                    <div
                      className="metro-stagger flex flex-wrap items-baseline gap-7 pt-2 text-xs font-bold uppercase tracking-[0.18em]"
                      style={{ '--stagger': 2 } as React.CSSProperties}
                    >
                      <button
                        type="button"
                        onClick={() => navigateToContactWithSubject('General Enquiry')}
                        className="metro-action-link"
                        style={{ color: 'var(--pounamu)' }}
                      >
                        get in touch →
                      </button>
                      <a
                        href="https://orcid.org/0000-0002-9892-2964"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="metro-action-link"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        ORCiD ↗
                      </a>
                      <a
                        href="https://profiles.auckland.ac.nz/p-turnbull/about"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="metro-action-link"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        UoA Profile ↗
                      </a>
                    </div>
                  </div>

                  {/* Right Editorial Rail: Native-Resolution Portrait + Hairline Virtual Patient */}
                  <div className="lg:col-span-4 space-y-7">
                    <div
                      className="metro-stagger flex flex-row sm:flex-col items-center sm:items-start gap-4 sm:gap-0"
                      style={{ '--stagger': 1 } as React.CSSProperties}
                    >
                      <div
                        className="shrink-0 overflow-hidden w-[136px] h-[136px] sm:w-[200px] sm:h-[200px]"
                        style={{ background: 'var(--bg-surface)' }}
                      >
                        <Image
                          src={profilePhotoUrl}
                          alt="Associate Professor Philip Turnbull looking through an optical lens"
                          width={200}
                          height={200}
                          className="w-full h-full object-cover block"
                          priority
                        />
                      </div>
                      <div
                        className="space-y-0.5 sm:pt-3 sm:mt-3 sm:w-[200px]"
                        style={{ borderTop: '1px solid var(--pounamu)' }}
                      >
                        <div
                          className="text-xs font-bold uppercase tracking-[0.18em]"
                          style={{ color: 'var(--pounamu)' }}
                        >
                          VIRTUAL EYES LAB
                        </div>
                        <div className="text-xs" style={{ color: 'var(--ink-muted)' }}>
                          University of Auckland
                        </div>
                        <div className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                          Aotearoa New Zealand
                        </div>
                      </div>
                    </div>

                    <a
                      href="https://virtualpatient.co.nz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="metro-stagger block pt-4 no-underline group max-w-[260px]"
                      style={
                        {
                          '--stagger': 2,
                          borderTop: '1px solid var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        } as React.CSSProperties
                      }
                    >
                      <div
                        className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em]"
                        style={{ color: 'var(--pounamu)' }}
                      >
                        <span>FEATURED PLATFORM</span>
                        <span aria-hidden="true">↗</span>
                      </div>
                      <div className="metro-light text-2xl mt-1 tracking-tight group-hover:opacity-75 transition-opacity">
                        Virtual Patient
                      </div>
                      <p
                        className="text-xs leading-relaxed mt-1.5 m-0"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        Immersive, case-based clinical simulation for optometry education at virtualpatient.co.nz.
                      </p>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* ---------------------------------------------------------------
              PANEL 1 · RESEARCH
             --------------------------------------------------------------- */}
          <section
            ref={(el) => {
              panelRefs.current[1] = el;
            }}
            id="research"
            aria-label="Research"
            inert={activeIndex !== 1}
            className={panelClass(1)}
          >
            <div className="px-5 sm:px-8 lg:px-10 pt-4 pb-10 space-y-6">
              <div
                className="metro-stagger flex flex-wrap items-end justify-between gap-4"
                style={{ '--stagger': 0 } as React.CSSProperties}
              >
                <div>
                  <div
                    className="text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--pounamu)' }}
                  >
                    01 · VIRTUAL EYES LAB
                  </div>
                  <p className="text-sm m-0 mt-1 max-w-xl" style={{ color: 'var(--ink-secondary)' }}>
                    Select any area to glide directly to its matching research outputs.
                  </p>
                </div>

                {/* Pure Text-Only Metro Filter Strip */}
                <div className="flex items-baseline gap-6" role="tablist" aria-label="Filter research pillars">
                  {(['All', 'Tech', 'Diagnostics', 'Policy'] as ResearchPillar[]).map((pillar) => (
                    <button
                      key={pillar}
                      type="button"
                      role="tab"
                      aria-selected={activePillar === pillar}
                      onClick={() => setActivePillar(pillar)}
                      className={`metro-text-filter ${activePillar === pillar ? 'is-active' : ''}`}
                    >
                      {pillar.toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              {isTiles ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {visibleResearch.map((area, idx) => {
                    const isHero = idx === 0 || (activePillar === 'All' && idx === 7);
                    const isWide = activePillar === 'All' && (idx === 0 || idx === 7);
                    return (
                      <button
                        key={area.title}
                        type="button"
                        onClick={() => navigateToPublicationsWithTopics(area.topics)}
                        className={`metro-stagger filter-enter metro-press text-left p-5 min-h-[195px] flex flex-col justify-between gap-4 border-0 group ${
                          isWide ? 'lg:col-span-2' : ''
                        }`}
                        style={
                          {
                            '--stagger': Math.min(idx + 1, 6),
                            background: isHero ? 'var(--pounamu-block)' : 'var(--bg-surface)',
                            color: isHero ? '#ffffff' : 'var(--ink-primary)',
                          } as React.CSSProperties
                        }
                      >
                        <div className="w-full flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em]">
                          <span
                            style={{
                              color: isHero ? 'rgba(255,255,255,0.84)' : 'var(--pounamu)',
                            }}
                          >
                            {area.idx} · {area.pillar}
                          </span>
                          <span
                            className="transition-transform group-hover:translate-x-1"
                            style={{ opacity: 0.78 }}
                          >
                            →
                          </span>
                        </div>
                        <div style={{ color: isHero ? '#ffffff' : 'var(--pounamu)' }}>
                          {area.diagram}
                        </div>
                        <div>
                          <h2 className="text-base font-semibold leading-snug tracking-tight m-0">
                            {area.title}
                          </h2>
                          <p
                            className="text-xs leading-relaxed mt-1.5 m-0"
                            style={{
                              color: isHero ? 'rgba(255,255,255,0.88)' : 'var(--ink-secondary)',
                            }}
                          >
                            {area.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                  {visibleResearch.map((area, idx) => (
                    <button
                      key={area.title}
                      type="button"
                      onClick={() => navigateToPublicationsWithTopics(area.topics)}
                      className="metro-stagger filter-enter text-left py-5 bg-transparent border-0 flex items-start gap-5 group"
                      style={
                        {
                          '--stagger': Math.min(idx + 1, 6),
                          borderBottom: '1px solid var(--border-subtle)',
                          color: 'var(--ink-primary)',
                        } as React.CSSProperties
                      }
                    >
                      <div
                        className="metro-light text-3xl leading-none shrink-0 w-10 pt-0.5"
                        style={{ color: 'var(--pounamu)' }}
                      >
                        {area.idx}
                      </div>
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className="text-[11px] font-bold uppercase tracking-[0.18em]"
                            style={{ color: 'var(--ink-muted)' }}
                          >
                            {area.pillar}
                          </span>
                          <span
                            className="text-xs font-bold uppercase tracking-[0.14em] opacity-40 group-hover:opacity-100 transition-opacity"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            outputs →
                          </span>
                        </div>
                        <h2 className="text-lg font-semibold leading-snug tracking-tight m-0">
                          {area.title}
                        </h2>
                        <div className="py-1" style={{ color: 'var(--pounamu)' }}>
                          {area.diagram}
                        </div>
                        <p
                          className="text-xs leading-relaxed m-0"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {area.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ---------------------------------------------------------------
              PANEL 2 · TEACHING, SIMULATORS & SUPERVISION
             --------------------------------------------------------------- */}
          <section
            ref={(el) => {
              panelRefs.current[2] = el;
            }}
            id="teaching"
            aria-label="Teaching and supervision"
            inert={activeIndex !== 2}
            className={panelClass(2)}
          >
            <div className="px-5 sm:px-8 lg:px-10 pt-4 pb-10 space-y-10">
              {/* Interactive Teaching Tools (Virtual Patient + Focal Practice) */}
              <div className="space-y-4">
                <div
                  className="metro-stagger"
                  style={{ '--stagger': 0 } as React.CSSProperties}
                >
                  <div
                    className="text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--pounamu)' }}
                  >
                    02 · INTERACTIVE TEACHING TOOLS
                  </div>
                  <p className="text-sm m-0 mt-1 max-w-2xl" style={{ color: 'var(--ink-secondary)' }}>
                    Digital simulation platforms developed to bridge classroom theory, clinical reasoning, and real-world independent optometry practice.
                  </p>
                </div>

                {isTiles ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {TEACHING_TOOLS.map((tool, idx) => {
                      const isPrimary = idx === 0;
                      return (
                        <a
                          key={tool.name}
                          href={tool.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="metro-stagger metro-press block p-6 no-underline flex flex-col justify-between gap-4"
                          style={
                            {
                              '--stagger': idx + 1,
                              background: isPrimary ? 'var(--pounamu-block)' : 'var(--bg-surface)',
                              borderLeft: isPrimary ? 'none' : '4px solid var(--pounamu)',
                              color: isPrimary ? '#ffffff' : 'var(--ink-primary)',
                            } as React.CSSProperties
                          }
                        >
                          <div className="space-y-2">
                            <div
                              className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.18em]"
                              style={{
                                color: isPrimary ? 'rgba(255,255,255,0.82)' : 'var(--pounamu)',
                              }}
                            >
                              <span>{tool.tag}</span>
                              <span aria-hidden="true">↗</span>
                            </div>
                            <h2 className="metro-light text-3xl leading-tight tracking-tight m-0">
                              {tool.name}
                            </h2>
                            <p
                              className="text-xs sm:text-sm leading-relaxed m-0"
                              style={{
                                color: isPrimary ? 'rgba(255,255,255,0.9)' : 'var(--ink-secondary)',
                              }}
                            >
                              {tool.description}
                            </p>
                          </div>
                          <div
                            className="font-mono-tech text-xs pt-3"
                            style={{
                              borderTop: isPrimary
                                ? '1px solid rgba(255,255,255,0.24)'
                                : '1px solid var(--border-subtle)',
                              opacity: isPrimary ? 0.9 : 0.78,
                            }}
                          >
                            {tool.domain} ↗
                          </div>
                        </a>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0"
                    style={{ borderTop: '1px solid var(--border-subtle)' }}
                  >
                    {TEACHING_TOOLS.map((tool, idx) => (
                      <a
                        key={tool.name}
                        href={tool.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="metro-stagger block py-5 no-underline group"
                        style={
                          {
                            '--stagger': idx + 1,
                            borderBottom: '1px solid var(--border-subtle)',
                            color: 'var(--ink-primary)',
                          } as React.CSSProperties
                        }
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span
                            className="text-[11px] font-bold uppercase tracking-[0.18em]"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            {tool.tag}
                          </span>
                          <span
                            className="font-mono-tech text-xs opacity-60 group-hover:opacity-100 transition-opacity"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            {tool.domain} ↗
                          </span>
                        </div>
                        <h2 className="metro-light text-3xl mt-1.5 mb-2 tracking-tight group-hover:opacity-75 transition-opacity">
                          {tool.name}
                        </h2>
                        <p
                          className="text-xs sm:text-sm leading-relaxed m-0"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {tool.description}
                        </p>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Teaching & Assessment Roles + Postgraduate Supervision Roster */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="metro-stagger" style={{ '--stagger': 1 } as React.CSSProperties}>
                    <div
                      className="text-xs font-bold uppercase tracking-[0.18em]"
                      style={{ color: 'var(--pounamu)' }}
                    >
                      COURSES &amp; EXAMINATION
                    </div>
                    <p className="text-xs mt-0.5 m-0" style={{ color: 'var(--ink-muted)' }}>
                      Undergraduate coordination, clinical assessment, and thesis examination
                    </p>
                  </div>

                  <div
                    className={`metro-stagger ${isTiles ? 'space-y-2.5' : ''}`}
                    style={
                      {
                        '--stagger': 2,
                        ...(isTiles ? {} : { borderTop: '1px solid var(--border-subtle)' }),
                      } as React.CSSProperties
                    }
                  >
                    {TEACHING_ROLES.map((role) =>
                      isTiles ? (
                        <div
                          key={role.title}
                          className="p-4"
                          style={{
                            background: 'var(--bg-surface)',
                            borderLeft: '3px solid var(--pounamu)',
                          }}
                        >
                          <div
                            className="font-mono-tech text-xs font-bold tracking-[0.12em]"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            {role.code}
                          </div>
                          <h3
                            className="text-base font-semibold mt-0.5 m-0"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            {role.title}
                          </h3>
                          <p
                            className="text-xs leading-relaxed mt-1 m-0"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {role.description}
                          </p>
                        </div>
                      ) : (
                        <div
                          key={role.title}
                          className="py-3.5"
                          style={{ borderBottom: '1px solid var(--border-subtle)' }}
                        >
                          <div
                            className="font-mono-tech text-xs font-bold tracking-[0.12em]"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            {role.code}
                          </div>
                          <h3
                            className="text-base font-semibold mt-0.5 m-0"
                            style={{ color: 'var(--ink-primary)' }}
                          >
                            {role.title}
                          </h3>
                          <p
                            className="text-xs leading-relaxed mt-1 m-0"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {role.description}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div id="supervision" className="lg:col-span-7">
                  <SupervisionRoster onContentChange={syncViewportHeight} />
                </div>
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------
              PANEL 3 · OUTPUTS (ALL 65 WORKS)
             --------------------------------------------------------------- */}
          <section
            ref={(el) => {
              panelRefs.current[3] = el;
            }}
            id="outputs"
            aria-label="Research outputs"
            inert={activeIndex !== 3}
            className={panelClass(3)}
          >
            <div id="publications" className="px-5 sm:px-8 lg:px-10 pt-4 pb-10">
              <PublicationsList showTitle={false} onContentChange={syncViewportHeight} />
            </div>
          </section>

          {/* ---------------------------------------------------------------
              PANEL 4 · ADVISORY & FORENSIC OPTOMETRY
             --------------------------------------------------------------- */}
          <section
            ref={(el) => {
              panelRefs.current[4] = el;
            }}
            id="advisory"
            aria-label="Advisory and professional service"
            inert={activeIndex !== 4}
            className={panelClass(4)}
          >
            <div className="px-5 sm:px-8 lg:px-10 pt-4 pb-10 space-y-6">
              <div
                className="metro-stagger flex flex-wrap items-end justify-between gap-4"
                style={{ '--stagger': 0 } as React.CSSProperties}
              >
                <div>
                  <div
                    className="text-xs font-bold uppercase tracking-[0.18em]"
                    style={{ color: 'var(--pounamu)' }}
                  >
                    04 · SERVICE &amp; FORENSIC OPTOMETRY
                  </div>
                  <p className="text-sm m-0 mt-1 max-w-xl" style={{ color: 'var(--ink-secondary)' }}>
                    Independent, evidence-based advisory services for professional organisations, regulatory bodies, healthcare providers, and legal counsel.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    navigateToContactWithSubject('Advisory / Expert Witness Enquiry')
                  }
                  className={
                    isTiles
                      ? 'metro-press px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] border-0'
                      : 'metro-action-link text-xs font-bold uppercase tracking-[0.16em]'
                  }
                  style={
                    isTiles
                      ? { background: 'var(--pounamu-block)', color: '#ffffff' }
                      : { color: 'var(--pounamu)' }
                  }
                >
                  enquire for advisory / legal →
                </button>
              </div>

              {isTiles ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {ADVISORY_ROLES.map((role, idx) => {
                    const isLead = idx === 0;
                    return (
                      <div
                        key={role.title}
                        className={`metro-stagger p-5 ${isLead ? 'md:col-span-2' : ''}`}
                        style={
                          {
                            '--stagger': idx + 1,
                            background: isLead ? 'var(--pounamu-block)' : 'var(--bg-surface)',
                            color: isLead ? '#ffffff' : 'var(--ink-primary)',
                          } as React.CSSProperties
                        }
                      >
                        <div
                          className="text-xs font-bold uppercase tracking-[0.18em]"
                          style={{
                            color: isLead ? 'rgba(255,255,255,0.84)' : 'var(--pounamu)',
                          }}
                        >
                          {role.tag}
                        </div>
                        <h2 className="metro-semilight text-xl mt-1 tracking-tight m-0">
                          {role.title}
                        </h2>
                        <p
                          className="text-xs leading-relaxed mt-1.5 m-0"
                          style={{
                            color: isLead ? 'rgba(255,255,255,0.9)' : 'var(--ink-secondary)',
                          }}
                        >
                          {'linkHref' in role && role.linkHref ? (
                            <>
                              {role.descriptionPrefix}
                              <a
                                href={role.linkHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold underline underline-offset-4"
                                style={{ color: isLead ? '#ffffff' : 'var(--pounamu)' }}
                              >
                                {role.linkLabel}
                              </a>
                              {role.descriptionSuffix}
                            </>
                          ) : (
                            role.description
                          )}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div
                  className="metro-stagger"
                  style={{ '--stagger': 1, borderTop: '1px solid var(--border-subtle)' } as React.CSSProperties}
                >
                  {ADVISORY_ROLES.map((role) => (
                    <div
                      key={role.title}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-6 items-baseline"
                      style={{ borderBottom: '1px solid var(--border-subtle)' }}
                    >
                      <div
                        className="sm:col-span-3 text-xs font-bold uppercase tracking-[0.18em]"
                        style={{ color: 'var(--pounamu)' }}
                      >
                        {role.tag}
                      </div>
                      <div className="sm:col-span-9">
                        <h2
                          className="text-lg font-semibold tracking-tight m-0"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {role.title}
                        </h2>
                        <p
                          className="text-xs leading-relaxed mt-1 m-0"
                          style={{ color: 'var(--ink-secondary)' }}
                        >
                          {'linkHref' in role && role.linkHref ? (
                            <>
                              {role.descriptionPrefix}
                              <a
                                href={role.linkHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold underline underline-offset-4"
                                style={{ color: 'var(--pounamu)' }}
                              >
                                {role.linkLabel}
                              </a>
                              {role.descriptionSuffix}
                            </>
                          ) : (
                            role.description
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ---------------------------------------------------------------
              PANEL 5 · CONTACT
             --------------------------------------------------------------- */}
          <section
            ref={(el) => {
              panelRefs.current[5] = el;
            }}
            aria-label="Contact"
            inert={activeIndex !== 5}
            className={panelClass(5)}
          >
            <div className="px-5 sm:px-8 lg:px-10 pt-4 pb-10">
              <ContactSection />
            </div>
          </section>
        </div>

        {/* =================================================================
            SUBTLE METRO PANORAMA PREV / NEXT BAR
           ================================================================= */}
        <div
          className="px-5 sm:px-8 lg:px-10 py-4 flex items-center justify-between gap-4 text-xs"
          style={{ borderTop: '1px solid var(--border-subtle)' }}
        >
          <button
            type="button"
            disabled={activeIndex === 0}
            onClick={() => glideToIndex(activeIndex - 1)}
            className="metro-press inline-flex items-center gap-2 font-bold uppercase tracking-[0.16em] bg-transparent border-0 disabled:opacity-25"
            style={{ color: 'var(--ink-primary)' }}
          >
            <span aria-hidden="true">←</span>
            <span>{activeIndex > 0 ? PANORAMA_PANELS[activeIndex - 1] : PANORAMA_PANELS[0]}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2" aria-hidden="true">
            {PANORAMA_PANELS.map((panel, i) => (
              <button
                key={panel}
                type="button"
                tabIndex={-1}
                onClick={() => glideToIndex(i)}
                className="border-0 p-0 bg-transparent"
                style={{
                  height: '3px',
                  width: i === activeIndex ? '24px' : '8px',
                  background: i === activeIndex ? 'var(--pounamu)' : 'var(--border-strong)',
                  transition: 'width 0.35s cubic-bezier(0.1, 0.9, 0.2, 1), background-color 0.25s ease',
                }}
                aria-label={`Jump to ${panel}`}
              />
            ))}
          </div>

          <button
            type="button"
            disabled={activeIndex === PANORAMA_PANELS.length - 1}
            onClick={() => glideToIndex(activeIndex + 1)}
            className="metro-press inline-flex items-center gap-2 font-bold uppercase tracking-[0.16em] bg-transparent border-0 disabled:opacity-25"
            style={{ color: 'var(--pounamu)' }}
          >
            <span>
              {activeIndex < PANORAMA_PANELS.length - 1
                ? PANORAMA_PANELS[activeIndex + 1]
                : PANORAMA_PANELS[PANORAMA_PANELS.length - 1]}
            </span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}