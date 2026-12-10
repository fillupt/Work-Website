'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { useTheme } from '@/app/providers/ThemeProvider';
import {
  PANORAMA_PANELS,
  PANORAMA_ACTIVE_EVENT,
  PanoramaPanelId,
  navigateToPanoramaPanel,
} from '@/app/lib/contactIntent';

export default function Header() {
  const pathname = usePathname();
  const { lens, setLens, layoutMode, setLayoutMode } = useTheme();
  const [activePanel, setActivePanel] = useState<PanoramaPanelId>('profile');
  const navRef = useRef<HTMLElement | null>(null);

  const isHome = pathname === '/';

  // Keep active pivot synced with homepage horizontal panorama
  useEffect(() => {
    if (!isHome) return;

    const handleActiveChanged = (event: Event) => {
      const custom = event as CustomEvent<PanoramaPanelId>;
      if (custom.detail) {
        setActivePanel(custom.detail);
      }
    };

    window.addEventListener(PANORAMA_ACTIVE_EVENT, handleActiveChanged);
    return () => window.removeEventListener(PANORAMA_ACTIVE_EVENT, handleActiveChanged);
  }, [isHome]);

  // Keep active pivot gently scrolled into view on narrow phone viewports
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const targetId = !isHome && pathname.startsWith('/publications') ? 'outputs' : activePanel;
    const activeBtn = nav.querySelector(`[data-pivot="${targetId}"]`) as HTMLElement | null;
    if (activeBtn && nav.scrollWidth > nav.clientWidth) {
      activeBtn.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    }
  }, [activePanel, isHome, pathname]);

  // IntersectionObserver fallback for horizontal edge fades when scroll-driven animations are unsupported
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof CSS === 'undefined' || CSS.supports('animation-timeline', 'scroll()')) {
      return;
    }
    const first = nav.firstElementChild;
    const last = nav.lastElementChild;
    if (!first || !last || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const overflowed = entry.intersectionRatio < 1;
          nav.classList.toggle(entry.target === first ? 'more-start' : 'more-end', overflowed);
        }
      },
      { root: nav, threshold: 1, rootMargin: '1px' }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, [isHome]);

  const isPivotActive = (panel: PanoramaPanelId): boolean => {
    if (isHome) return activePanel === panel;
    if (panel === 'outputs' && pathname.startsWith('/publications')) return true;
    return false;
  };

  return (
    <header className="relative z-30 pt-6 pb-2 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Top Micro-Kicker Row + Icon-Only Layout & Theme Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em]">
            <span
              className="w-2 h-2 inline-block shrink-0"
              style={{ background: 'var(--pounamu)' }}
              aria-hidden="true"
            />
            <span style={{ color: 'var(--pounamu)' }}>VIRTUAL EYES LAB</span>
            <span
              className="hidden sm:inline font-normal"
              style={{ color: 'var(--ink-muted)' }}
            >
              · UNIVERSITY OF AUCKLAND
            </span>
          </div>

          {/* Minimal Metro Icon Controls: Editorial / Tiles | Daylight / Darkroom */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-1.5" role="group" aria-label="Switch layout style">
              <button
                type="button"
                onClick={() => setLayoutMode('editorial')}
                className={`metro-icon-btn ${layoutMode === 'editorial' ? 'is-active' : ''}`}
                title="Editorial layout"
                aria-label="Editorial layout"
                aria-pressed={layoutMode === 'editorial'}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <line x1="1" y1="3.5" x2="15" y2="3.5" stroke="currentColor" strokeWidth="1.6" />
                  <line x1="1" y1="8" x2="11" y2="8" stroke="currentColor" strokeWidth="1.6" />
                  <line x1="1" y1="12.5" x2="13.5" y2="12.5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('tiles')}
                className={`metro-icon-btn ${layoutMode === 'tiles' ? 'is-active' : ''}`}
                title="Tiles layout"
                aria-label="Tiles layout"
                aria-pressed={layoutMode === 'tiles'}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="1.5" y="1.5" width="13" height="5.5" fill="currentColor" />
                  <rect x="1.5" y="9" width="5.5" height="5.5" fill="currentColor" />
                  <rect x="9" y="9" width="5.5" height="5.5" fill="currentColor" />
                </svg>
              </button>
            </div>

            <span
              aria-hidden="true"
              className="inline-block w-px h-3.5"
              style={{ background: 'var(--border-strong)' }}
            />

            <div className="inline-flex items-center gap-1.5" role="group" aria-label="Switch colour theme">
              <button
                type="button"
                onClick={() => setLens('1')}
                className={`metro-icon-btn ${lens === '1' ? 'is-active' : ''}`}
                title="Daylight theme"
                aria-label="Daylight theme"
                aria-pressed={lens === '1'}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" />
                  <path
                    d="M8 1.2V3M8 13V14.8M1.2 8H3M13 8H14.8M3.2 3.2L4.5 4.5M11.5 11.5L12.8 12.8M12.8 3.2L11.5 4.5M4.5 11.5L3.2 12.8"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="square"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setLens('2')}
                className={`metro-icon-btn ${lens === '2' ? 'is-active' : ''}`}
                title="Darkroom theme"
                aria-label="Darkroom theme"
                aria-pressed={lens === '2'}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M13.2 10.1A5.6 5.6 0 0 1 5.9 2.8a5.8 5.8 0 1 0 7.3 7.3Z"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="miter"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Anchored, Never-Clipped Panorama Masthead Name */}
        <div className="mt-3">
          {isHome ? (
            <h1 className="m-0">
              <button
                type="button"
                onClick={() => navigateToPanoramaPanel('profile')}
                className="metro-light bg-transparent border-0 p-0 text-left leading-[0.98] tracking-[-0.035em] cursor-pointer"
                style={{
                  fontSize: 'clamp(36px, 5vw, 56px)',
                  color: 'var(--ink-primary)',
                }}
                title="Return to Profile"
              >
                philip turnbull
              </button>
            </h1>
          ) : (
            <Link
              href="/"
              className="metro-light inline-block no-underline leading-[0.98] tracking-[-0.035em]"
              style={{
                fontSize: 'clamp(36px, 5vw, 56px)',
                color: 'var(--ink-primary)',
              }}
            >
              philip turnbull
            </Link>
          )}
        </div>

        {/* Metro Horizontal Pivot Strip (scroll-driven edge fade, 2px Pounamu active hairline) */}
        <nav
          ref={navRef}
          className="no-scrollbar metro-scroll-fade mt-3 flex items-baseline gap-6 sm:gap-9 overflow-x-auto"
          style={{ scrollSnapType: 'x proximity' }}
          aria-label="Primary sections"
        >
          {PANORAMA_PANELS.map((panel) => {
            const active = isPivotActive(panel);
            if (isHome) {
              return (
                <button
                  key={panel}
                  type="button"
                  data-pivot={panel}
                  aria-current={active ? 'location' : undefined}
                  onClick={() => navigateToPanoramaPanel(panel)}
                  className={`pivot-tab metro-light text-2xl sm:text-[32px] tracking-[-0.025em] ${
                    active ? 'is-current' : ''
                  }`}
                >
                  {panel}
                </button>
              );
            }

            const href = panel === 'profile' ? '/' : `/#${panel}`;
            return (
              <Link
                key={panel}
                href={href}
                data-pivot={panel}
                aria-current={active ? 'page' : undefined}
                className={`pivot-tab metro-light text-2xl sm:text-[32px] tracking-[-0.025em] ${
                  active ? 'is-current' : ''
                }`}
              >
                {panel}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
