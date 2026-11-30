'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { useTheme } from '@/app/providers/ThemeProvider';

const NAV_ITEMS = [
  { href: '/#research', id: 'research', label: 'Research' },
  { href: '/#teaching', id: 'teaching', label: 'Teaching' },
  { href: '/#advisory', id: 'advisory', label: 'Advisory' },
  { href: '/#publications', id: 'publications', label: 'Publications' },
  { href: '/#contact', id: 'contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { lens, setLens } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('');
  const pupilRef = useRef<SVGGElement | null>(null);

  // Scroll spy for homepage sections
  useEffect(() => {
    if (pathname !== '/') {
      return;
    }

    const handleScroll = () => {
      if (window.scrollY < 100) {
        setActiveSection('/');
        return;
      }

      let current = '';
      for (const item of NAV_ITEMS) {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            current = item.href;
          }
        }
      }
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    const timer = window.setTimeout(handleScroll, 100);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(timer);
    };
  }, [pathname]);

  // Tasteful gaze-tracking iris in Darkroom (Lens 2)
  useEffect(() => {
    if (lens !== '2') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      const pupil = pupilRef.current;
      if (!pupil) return;
      const dx = Math.max(-2.6, Math.min(2.6, (e.clientX / window.innerWidth - 0.15) * 3.8));
      const dy = Math.max(-2.0, Math.min(2.0, (e.clientY / window.innerHeight - 0.08) * 2.8));
      pupil.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [lens]);

  const isActive = (href: string) => {
    if (pathname !== '/') {
      return pathname === href || (href === '/#publications' && pathname === '/publications/');
    }
    return activeSection === href;
  };

  const handleHomeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname === '/') {
      e.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-md transition-colors duration-300"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Primary">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Brand Mark: Editorial Monogram (Lens 1) / Gaze-Tracking Eye (Lens 2) */}
          <Link
            href="/"
            onClick={handleHomeClick}
            className="flex items-center gap-2.5 min-w-0 group no-underline"
            style={{ color: 'var(--ink-primary)' }}
          >
            <span
              className="only-lens-1 w-9 h-9 rounded-full flex items-center justify-center font-display font-semibold text-sm shrink-0 transition-transform group-hover:scale-105"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              aria-hidden="true"
            >
              PT
            </span>
            <span
              className="only-lens-2 w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: 'var(--accent-soft)', border: '1px solid var(--border-subtle)' }}
              aria-hidden="true"
            >
              <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
                <g className="eye-lid-anim">
                  <path
                    d="M3 14C6 8.5 10.2 6.5 14 6.5C17.8 6.5 22 8.5 25 14C22 19.5 17.8 21.5 14 21.5C10.2 21.5 6 19.5 3 14Z"
                    stroke="#3ec4ae"
                    strokeWidth="1.6"
                  />
                  <g ref={pupilRef} style={{ transition: 'transform 0.08s ease-out' }}>
                    <circle cx="14" cy="14" r="4.2" fill="#3ec4ae" opacity="0.28" />
                    <circle cx="14" cy="14" r="2.5" fill="#3ec4ae" />
                    <circle cx="15.1" cy="12.9" r="0.8" fill="#eef4f2" />
                  </g>
                </g>
              </svg>
            </span>

            <div className="min-w-0">
              <div className="font-display font-semibold text-sm sm:text-base leading-tight truncate">
                Philip Turnbull
              </div>
              <div
                className="font-mono-tech text-xs leading-tight hidden sm:block truncate"
                style={{ color: 'var(--ink-muted)' }}
              >
                A/Prof · Optometry &amp; Vision Science
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 text-sm font-medium shrink-0">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-1.5 rounded-md transition-colors no-underline"
                  style={{
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Controls: "1 Monograph OR 2 Darkroom" Switcher + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="phoropter-toggle"
              role="group"
              aria-label="Switch site design: 1 Monograph or 2 Darkroom"
            >
              <button
                type="button"
                className={`phoropter-btn ${lens === '1' ? 'active' : ''}`}
                onClick={() => setLens('1')}
                aria-pressed={lens === '1'}
                title="Switch to 1 · Monograph (light editorial)"
              >
                <span className="font-mono-tech">1</span>
                <span className="hidden sm:inline font-normal opacity-95">Monograph</span>
              </button>
              <span className="phoropter-or" aria-hidden="true">
                OR
              </span>
              <button
                type="button"
                className={`phoropter-btn ${lens === '2' ? 'active' : ''}`}
                onClick={() => setLens('2')}
                aria-pressed={lens === '2'}
                title="Switch to 2 · Darkroom (dark optical lab)"
              >
                <span className="font-mono-tech">2</span>
                <span className="hidden sm:inline font-normal opacity-95">Darkroom</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg transition-colors"
              style={{
                border: '1px solid var(--border-subtle)',
                color: 'var(--ink-primary)',
                background: 'transparent',
              }}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMenuOpen && (
          <div
            className="md:hidden pb-4 pt-2"
            style={{ borderTop: '1px solid var(--border-subtle)' }}
          >
            <div className="flex flex-col gap-1 text-sm font-medium">
              <Link
                href="/"
                onClick={(e) => {
                  handleHomeClick(e);
                  setIsMenuOpen(false);
                }}
                className="px-3 py-2 rounded-md no-underline"
                style={{
                  color: isActive('/') ? 'var(--accent)' : 'var(--ink-primary)',
                  backgroundColor: isActive('/') ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                Home
              </Link>
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-3 py-2 rounded-md no-underline"
                    style={{
                      color: active ? 'var(--accent)' : 'var(--ink-primary)',
                      backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
