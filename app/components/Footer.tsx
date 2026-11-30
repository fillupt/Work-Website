'use client';

import { Mail } from 'lucide-react';
import { useMemo } from 'react';

const LAST_COMMIT_ISO = process.env.NEXT_PUBLIC_LAST_COMMIT_ISO;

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <div className="font-display font-semibold text-sm" style={{ color: 'var(--ink-primary)' }}>
              Associate Professor Philip Turnbull
            </div>
            <div className="font-mono-tech text-xs mt-1" style={{ color: 'var(--ink-muted)' }}>
              School of Optometry &amp; Vision Science · University of Auckland
            </div>
          </div>

          <div className="flex flex-col sm:items-end items-center gap-1.5 text-xs">
            <a
              href="mailto:p.turnbull@auckland.ac.nz"
              className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
              style={{ color: 'var(--accent)' }}
            >
              <Mail className="w-3.5 h-3.5" />
              p.turnbull@auckland.ac.nz
            </a>
            <div className="font-mono-tech" style={{ color: 'var(--ink-muted)' }}>
              Last updated: {lastUpdated}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
