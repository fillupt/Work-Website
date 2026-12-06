'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMemo } from 'react';
import { navigateToPanoramaPanel, PanoramaPanelId } from '@/app/lib/contactIntent';

const LAST_COMMIT_ISO = process.env.NEXT_PUBLIC_LAST_COMMIT_ISO;

const SITE_LINKS: Array<{ panel: PanoramaPanelId; href: string; label: string }> = [
  { panel: 'profile', href: '/', label: 'Profile' },
  { panel: 'research', href: '/#research', label: 'Research' },
  { panel: 'teaching', href: '/#teaching', label: 'Teaching' },
  { panel: 'outputs', href: '/publications', label: 'Outputs' },
  { panel: 'advisory', href: '/#advisory', label: 'Advisory' },
  { panel: 'contact', href: '/#contact', label: 'Contact' },
];

const EXTERNAL_LINKS = [
  {
    href: 'https://orcid.org/0000-0002-9892-2964',
    label: 'ORCiD',
  },
  {
    href: 'https://profiles.auckland.ac.nz/p-turnbull/about',
    label: 'UoA Academic Profile',
  },
  {
    href: 'https://virtualpatient.co.nz',
    label: 'Virtual Patient',
  },
  {
    href: 'https://focalpractice.netlify.app/',
    label: 'Focal Practice',
  },
  {
    href: 'https://github.com/fillupt',
    label: 'GitHub',
  },
];

function formatLastUpdated(iso?: string): string {
  if (!iso) return 'Unknown';
  const commitDate = new Date(iso);
  if (Number.isNaN(commitDate.getTime())) return 'Unknown';

  return new Intl.DateTimeFormat('en-NZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Pacific/Auckland',
  }).format(commitDate);
}

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const lastUpdated = useMemo(() => formatLastUpdated(LAST_COMMIT_ISO), []);

  return (
    <footer
      className="relative z-10 mt-auto transition-colors"
      style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-page)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-10 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity & Direct Email */}
          <div className="md:col-span-5 space-y-2">
            <div className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
              Associate Professor Philip Turnbull
            </div>
            <div className="font-mono-tech text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              School of Optometry &amp; Vision Science · University of Auckland
              <br />
              Aotearoa New Zealand
            </div>
            <div className="pt-1">
              <a
                href="mailto:p.turnbull@auckland.ac.nz"
                className="text-xs font-semibold no-underline hover:underline underline-offset-4"
                style={{ color: 'var(--pounamu)' }}
              >
                p.turnbull@auckland.ac.nz
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <div
              className="text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Sections
            </div>
            <ul className="list-none p-0 m-0 space-y-1.5 text-xs">
              {SITE_LINKS.map((item) => (
                <li key={item.panel}>
                  {isHome ? (
                    <button
                      type="button"
                      onClick={() => navigateToPanoramaPanel(item.panel)}
                      className="metro-action-link text-xs"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.label}
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="no-underline hover:underline underline-offset-4 transition-colors"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles & Teaching Tools */}
          <div className="md:col-span-4 space-y-2.5">
            <div
              className="text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Profiles &amp; Tools
            </div>
            <ul className="list-none p-0 m-0 space-y-1.5 text-xs">
              {EXTERNAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="metro-action-link inline-flex items-center gap-1.5"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    <span className="font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {item.label}
                    </span>
                    <span aria-hidden="true" style={{ color: 'var(--pounamu)' }}>
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Metadata & Legal Row */}
        <div
          className="pt-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono-tech"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            color: 'var(--ink-muted)',
          }}
        >
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-1">
            <Link
              href="/privacy-policy"
              className="no-underline hover:underline underline-offset-4 transition-colors"
              style={{ color: 'var(--ink-muted)' }}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="no-underline hover:underline underline-offset-4 transition-colors"
              style={{ color: 'var(--ink-muted)' }}
            >
              Terms of Service
            </Link>
          </div>
          <div>Last updated: {lastUpdated}</div>
        </div>
      </div>
    </footer>
  );
}
