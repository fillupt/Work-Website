'use client';

import Link from 'next/link';
import { ExternalLink, Mail } from 'lucide-react';
import { useMemo } from 'react';

const LAST_COMMIT_ISO = process.env.NEXT_PUBLIC_LAST_COMMIT_ISO;

const SITE_LINKS = [
  { href: '/#research', label: 'Research' },
  { href: '/#teaching', label: 'Teaching' },
  { href: '/#advisory', label: 'Advisory' },
  { href: '/publications', label: 'Publications' },
  { href: '/#contact', label: 'Contact' },
];

const EXTERNAL_LINKS = [
  {
    href: 'https://orcid.org/0000-0002-9892-2964',
    label: 'ORCiD',
    detail: '0000-0002-9892-2964',
    dotColor: '#A6CE39',
  },
  {
    href: 'https://github.com/fillupt',
    label: 'GitHub',
    detail: '@fillupt',
  },
  {
    href: 'https://virtualpatient.co.nz',
    label: 'Virtual Patient',
    detail: 'virtualpatient.co.nz',
  },
  {
    href: 'https://profiles.auckland.ac.nz/p-turnbull/about',
    label: 'UoA Academic Profile',
    detail: 'profiles.auckland.ac.nz',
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
  const lastUpdated = useMemo(() => formatLastUpdated(LAST_COMMIT_ISO), []);

  return (
    <footer
      className="relative z-10 mt-auto transition-colors"
      style={{
        borderTop: '1px solid var(--border-subtle)',
        backgroundColor: 'var(--bg-page)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Identity & Direct Email */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="font-display font-semibold text-base" style={{ color: 'var(--ink-primary)' }}>
              Associate Professor Philip Turnbull
            </div>
            <div className="font-mono-tech text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              School of Optometry &amp; Vision Science · University of Auckland<br />
              Aotearoa New Zealand
            </div>
            <div className="pt-1">
              <a
                href="mailto:p.turnbull@auckland.ac.nz"
                className="inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                <Mail className="w-3.5 h-3.5" />
                p.turnbull@auckland.ac.nz
              </a>
            </div>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3 space-y-2.5">
            <div
              className="font-mono-tech text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--ink-muted)' }}
            >
              Navigate
            </div>
            <ul className="list-none p-0 m-0 space-y-1.5 text-xs">
              {SITE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="no-underline hover:underline underline-offset-4 transition-colors"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles & Platforms */}
          <div className="md:col-span-4 space-y-2.5">
            <div
              className="font-mono-tech text-[11px] uppercase tracking-wider font-semibold"
              style={{ color: 'var(--ink-muted)' }}
            >
              Profiles &amp; Platforms
            </div>
            <ul className="list-none p-0 m-0 space-y-2 text-xs">
              {EXTERNAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 no-underline hover:underline underline-offset-4 transition-colors group"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {item.dotColor && (
                      <span
                        className="w-2 h-2 rounded-full inline-block shrink-0"
                        style={{ background: item.dotColor }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="font-medium" style={{ color: 'var(--ink-primary)' }}>
                      {item.label}
                    </span>
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      · {item.detail}
                    </span>
                    <ExternalLink className="w-3 h-3 opacity-60 group-hover:opacity-100 shrink-0" />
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
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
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
