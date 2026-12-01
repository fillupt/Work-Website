'use client';

import { useState, useMemo, useEffect } from 'react';
import { publications, Publication, RESEARCH_THEMES, ResearchTheme } from '../data/publications';
import {
  generateAPACitation,
  generateBibTeX,
  generateBibTeXCollection,
  generateRIS,
  generateRISCollection,
  getExportFilename,
  downloadCitationFile,
} from '../utils/citation';
import {
  ExternalLink,
  FileText,
  Users,
  X,
  Search,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Download,
} from 'lucide-react';
import { PUBLICATIONS_FILTER_EVENT } from '@/app/lib/contactIntent';

const ITEMS_PER_PAGE = 10;

type CitationFormat = 'apa' | 'bibtex' | 'ris';

interface PublicationsListProps {
  showTitle?: boolean;
}

export default function PublicationsList({ showTitle = true }: PublicationsListProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(new Set());
  const [selectedYears, setSelectedYears] = useState<Set<number>>(new Set());
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedCitations, setExpandedCitations] = useState<Set<string>>(new Set());
  const [citationFormats, setCitationFormats] = useState<Record<string, CitationFormat>>({});

  // Listen for Research Area card clicks to pre-filter matching topic(s)
  useEffect(() => {
    const handleFilterEvent = (event: Event) => {
      const customEvent = event as CustomEvent<string[]>;
      const topics = customEvent.detail;
      if (Array.isArray(topics) && topics.length > 0) {
        setSelectedTopics(new Set(topics));
        setSelectedYears(new Set());
        setSearchQuery('');
        setCurrentPage(1);
      }
    };

    window.addEventListener(PUBLICATIONS_FILTER_EVENT, handleFilterEvent);
    return () => window.removeEventListener(PUBLICATIONS_FILTER_EVENT, handleFilterEvent);
  }, []);

  const allTopics = useMemo<ResearchTheme[]>(() => {
    const usedThemes = new Set<ResearchTheme>();
    publications.forEach((pub) => {
      pub.themes.forEach((theme) => usedThemes.add(theme));
    });
    return RESEARCH_THEMES.filter((theme) => usedThemes.has(theme));
  }, []);

  const yearStats = useMemo(() => {
    const counts = new Map<number, number>();
    publications.forEach((pub) => {
      counts.set(pub.year, (counts.get(pub.year) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([year, count]) => ({ year, count }));
  }, []);

  const maxYearCount = useMemo(
    () => Math.max(1, ...yearStats.map((item) => item.count)),
    [yearStats]
  );

  const filteredPublications = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase().trim();

    return publications.filter((pub) => {
      const topicMatch =
        selectedTopics.size === 0 ||
        pub.themes.some((theme) => selectedTopics.has(theme));
      const yearMatch = selectedYears.size === 0 || selectedYears.has(pub.year);
      const searchMatch =
        !normalizedQuery ||
        pub.title.toLowerCase().includes(normalizedQuery) ||
        pub.authors.some((a) => a.toLowerCase().includes(normalizedQuery)) ||
        pub.journal?.toLowerCase().includes(normalizedQuery) ||
        pub.conference?.toLowerCase().includes(normalizedQuery) ||
        pub.type.toLowerCase().includes(normalizedQuery) ||
        pub.themes.some((theme) => theme.toLowerCase().includes(normalizedQuery)) ||
        pub.keywords?.some((keyword) => keyword.toLowerCase().includes(normalizedQuery)) ||
        (pub.summary && pub.summary.toLowerCase().includes(normalizedQuery));

      return topicMatch && yearMatch && searchMatch;
    });
  }, [selectedTopics, selectedYears, searchQuery]);

  const totalPages = Math.ceil(filteredPublications.length / ITEMS_PER_PAGE);
  const visibleCount = currentPage * ITEMS_PER_PAGE;
  const currentPublications = filteredPublications.slice(0, visibleCount);
  const hasActiveFilters = Boolean(searchQuery || selectedTopics.size > 0 || selectedYears.size > 0);

  const handleTopicToggle = (topic: string) => {
    const next = new Set(selectedTopics);
    if (next.has(topic)) {
      next.delete(topic);
    } else {
      next.add(topic);
    }
    setSelectedTopics(next);
    setCurrentPage(1);
  };

  const handleYearToggle = (year: number) => {
    const next = new Set(selectedYears);
    if (next.has(year)) {
      next.delete(year);
    } else {
      next.add(year);
    }
    setSelectedYears(next);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedTopics(new Set());
    setSelectedYears(new Set());
    setCurrentPage(1);
  };

  const toggleCitationBox = (id: string) => {
    setExpandedCitations((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const getCitationText = (pub: Publication, format: CitationFormat): string => {
    if (format === 'bibtex') return generateBibTeX(pub);
    if (format === 'ris') return generateRIS(pub);
    return generateAPACitation(pub);
  };

  const handleCopyCitation = async (pub: Publication, format: CitationFormat = 'apa') => {
    const citation = getCitationText(pub, format);
    const key = `${pub.id}:${format}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(citation);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = citation;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        if (!successful) throw new Error('Fallback copy failed');
      }
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((current) => (current === key ? null : current)), 2000);
    } catch (err) {
      console.error('Failed to copy citation:', err);
      alert('Failed to copy citation to clipboard. Please copy it manually.');
    }
  };

  const handleDownloadSingle = (pub: Publication, format: 'bib' | 'ris') => {
    const content = format === 'bib' ? generateBibTeX(pub) : generateRIS(pub);
    downloadCitationFile(content, getExportFilename(pub, format), format);
  };

  const handleDownloadFiltered = (format: 'bib' | 'ris') => {
    if (filteredPublications.length === 0) return;
    const content =
      format === 'bib'
        ? generateBibTeXCollection(filteredPublications)
        : generateRISCollection(filteredPublications);
    const suffix = hasActiveFilters ? '-filtered' : '';
    downloadCitationFile(content, `philip-turnbull-publications${suffix}.${format}`, format);
  };

  const firstYear = yearStats[0]?.year ?? 2007;
  const lastYear = yearStats[yearStats.length - 1]?.year ?? 2026;

  return (
    <div className="w-full space-y-8">
      {showTitle && (
        <div className="space-y-2">
          <div className="font-mono-tech text-xs font-semibold tracking-wider" style={{ color: 'var(--accent)' }}>
            <span className="only-lens-1">04 · BIBLIOGRAPHY</span>
            <span className="only-lens-2">04 // PUBLICATIONS ARCHIVE ({publications.length} TOTAL)</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0" style={{ color: 'var(--ink-primary)' }}>
            Publications
          </h1>
          <p className="text-sm sm:text-base m-0" style={{ color: 'var(--ink-secondary)' }}>
            Explore research outputs across vision science, optometry, digital health, and health policy.
          </p>
        </div>
      )}

      {/* Interactive Year Timeline Bar Chart */}
      <div className="surface-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
            Outputs by Year ({firstYear} – {lastYear}) · Click a bar to filter
          </span>
          <span className="font-mono-tech text-xs font-semibold" style={{ color: 'var(--accent)' }}>
            {publications.length} total works
          </span>
        </div>

        <div className="flex items-end gap-2 sm:gap-3 h-36 pt-6 overflow-x-auto thin-scroll pb-1">
          {yearStats.map(({ year, count }) => {
            const pct = Math.max(14, Math.round((count / maxYearCount) * 100));
            const isSelected = selectedYears.has(year);
            const hasAnyYear = selectedYears.size > 0;
            return (
              <button
                key={year}
                type="button"
                onClick={() => handleYearToggle(year)}
                className="flex-1 min-w-[34px] h-full flex flex-col items-center justify-end gap-1.5 group bg-transparent border-0 p-0"
                title={`${year}: ${count} publication${count === 1 ? '' : 's'}`}
                aria-pressed={isSelected}
              >
                <span
                  className={`font-mono-tech text-xs transition-opacity ${
                    isSelected ? 'opacity-100 font-bold' : 'opacity-65 group-hover:opacity-100'
                  }`}
                  style={{ color: isSelected ? 'var(--accent)' : 'var(--ink-muted)' }}
                >
                  {count}
                </span>
                <div
                  className="w-full rounded-t transition-all duration-300 group-hover:brightness-110"
                  style={{
                    height: `${pct}%`,
                    background: isSelected ? 'var(--chart-bar-active)' : 'var(--chart-bar)',
                    opacity: hasAnyYear && !isSelected ? 0.4 : 1,
                  }}
                />
                <span
                  className={`font-mono-tech text-xs ${isSelected ? 'font-bold' : ''}`}
                  style={{ color: isSelected ? 'var(--accent)' : 'var(--ink-muted)' }}
                >
                  {String(year).slice(2)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search + Topic Filter Controls */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <div className="relative flex-1 max-w-lg">
            <Search
              className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              style={{ color: 'var(--ink-muted)' }}
            />
            <input
              type="text"
              placeholder="Search title, author, journal, or keyword…"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-10 pr-4 py-2.5 text-sm outline-none transition-colors"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                color: 'var(--ink-primary)',
                borderRadius: 'var(--radius-card)',
              }}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono-tech" style={{ color: 'var(--ink-muted)' }}>
            <span>
              Showing <strong style={{ color: 'var(--ink-primary)' }}>{currentPublications.length}</strong> of{' '}
              <strong style={{ color: 'var(--ink-primary)' }}>{filteredPublications.length}</strong>
            </span>
            {filteredPublications.length > 0 && (
              <div className="inline-flex items-center gap-1.5" role="group" aria-label="Export matching publications">
                <button
                  type="button"
                  onClick={() => handleDownloadFiltered('bib')}
                  title={`Download ${filteredPublications.length} matching publication${filteredPublications.length === 1 ? '' : 's'} as BibTeX (.bib)`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold transition-colors hover:opacity-85"
                  style={{
                    background: 'var(--bg-surface)',
                    color: 'var(--ink-secondary)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <Download className="w-3 h-3" />
                  <span>Export .bib</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownloadFiltered('ris')}
                  title={`Download ${filteredPublications.length} matching publication${filteredPublications.length === 1 ? '' : 's'} as RIS (.ris)`}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold transition-colors hover:opacity-85"
                  style={{
                    background: 'var(--bg-surface)',
                    color: 'var(--ink-secondary)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  <Download className="w-3 h-3" />
                  <span>Export .ris</span>
                </button>
              </div>
            )}
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-semibold transition-colors"
                style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                Clear filters
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Topic Filter Pills */}
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter publications by topic">
          {allTopics.map((topic) => {
            const isSelected = selectedTopics.has(topic);
            return (
              <button
                key={topic}
                type="button"
                onClick={() => handleTopicToggle(topic)}
                aria-pressed={isSelected}
                className="px-3 py-1.5 text-xs font-medium rounded-full transition-all"
                style={{
                  background: isSelected ? 'var(--accent)' : 'var(--bg-surface)',
                  color: isSelected ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                  border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                }}
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results List */}
      <div id="publications-results" className="rounded-xl">
        {filteredPublications.length === 0 ? (
          <div className="surface-card p-8 text-center space-y-3">
            <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
              No publications match your current search or filter selection.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="px-4 py-2 text-xs font-semibold rounded-full"
              style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {currentPublications.map((pub) => {
                const isExpanded = expandedCitations.has(pub.id);
                const typeBadgeStyle =
                  pub.type === 'report'
                    ? { background: 'var(--accent-2-soft)', color: 'var(--accent-2)' }
                    : pub.type === 'media'
                    ? { background: 'var(--accent-3-soft)', color: 'var(--accent-3)' }
                    : { background: 'var(--bg-surface-alt)', color: 'var(--ink-secondary)' };

                return (
                  <article key={pub.id} className="surface-card p-5 sm:p-6 space-y-3">
                    {/* Metadata & Multi-Theme Tags Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5 font-mono-tech text-xs">
                        <span
                          className="px-2 py-0.5 rounded font-semibold"
                          style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                        >
                          {pub.year}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded font-semibold uppercase"
                          style={typeBadgeStyle}
                        >
                          {pub.type}
                        </span>
                        {pub.themes.map((topic) => {
                          const isSelected = selectedTopics.has(topic);
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => handleTopicToggle(topic)}
                              className="px-2.5 py-0.5 rounded-full transition-colors"
                              style={{
                                background: isSelected ? 'var(--accent)' : 'var(--bg-surface-alt)',
                                color: isSelected ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                              }}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(pub, 'apa')}
                        className="inline-flex items-center gap-1.5 font-mono-tech text-xs px-2.5 py-1 rounded transition-colors shrink-0"
                        style={{
                          border: '1px solid var(--border-subtle)',
                          color: copiedKey === `${pub.id}:apa` ? 'var(--accent)' : 'var(--ink-secondary)',
                          background: copiedKey === `${pub.id}:apa` ? 'var(--accent-soft)' : 'transparent',
                        }}
                      >
                        {copiedKey === `${pub.id}:apa` ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Copied APA</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy APA</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Title */}
                    {pub.doi || pub.url ? (
                      <a
                        href={pub.doi ? `https://doi.org/${pub.doi}` : pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display text-base sm:text-lg font-semibold leading-snug block no-underline hover:underline underline-offset-4 transition-colors"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {pub.title}
                      </a>
                    ) : (
                      <h3
                        className="font-display text-base sm:text-lg font-semibold leading-snug m-0"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {pub.title}
                      </h3>
                    )}

                    {/* Authors & Venue */}
                    <div className="space-y-1 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      <div className="flex items-start gap-2">
                        <Users className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                        <span>{pub.authors.join(', ')}</span>
                      </div>
                      {(pub.journal || pub.conference) && (
                        <div className="flex items-start gap-2">
                          <FileText className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span className="italic">
                            {pub.journal || pub.conference}
                            {pub.volume && `, ${pub.volume}`}
                            {pub.pages && `, pp. ${pub.pages}`}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Short Summary */}
                    {pub.summary && (
                      <p className="text-xs sm:text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                        {pub.summary}
                      </p>
                    )}

                    {/* Bottom Action Row */}
                    <div
                      className="pt-3 flex flex-wrap items-center justify-between gap-3"
                      style={{ borderTop: '1px solid var(--border-subtle)' }}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleCitationBox(pub.id)}
                          className="inline-flex items-center gap-1 font-mono-tech text-xs transition-colors"
                          style={{ color: 'var(--ink-muted)', background: 'transparent' }}
                        >
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                          <span>{isExpanded ? 'Hide citations' : 'Show citations'}</span>
                        </button>

                        <span style={{ color: 'var(--border-strong)' }} aria-hidden="true">
                          ·
                        </span>

                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(pub, 'bib')}
                          title={`Download BibTeX (.bib) for "${pub.title}"`}
                          className="inline-flex items-center gap-1 font-mono-tech text-xs px-2 py-0.5 rounded transition-colors hover:opacity-85"
                          style={{
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                            background: 'var(--bg-page)',
                          }}
                        >
                          <Download className="w-3 h-3" />
                          <span>.bib</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(pub, 'ris')}
                          title={`Download RIS (.ris) for "${pub.title}"`}
                          className="inline-flex items-center gap-1 font-mono-tech text-xs px-2 py-0.5 rounded transition-colors hover:opacity-85"
                          style={{
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                            background: 'var(--bg-page)',
                          }}
                        >
                          <Download className="w-3 h-3" />
                          <span>.ris</span>
                        </button>
                      </div>

                      {(pub.doi || pub.url) && (
                        <div className="flex items-center gap-4 text-xs font-semibold">
                          {pub.doi && (
                            <a
                              href={`https://doi.org/${pub.doi}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 no-underline hover:underline underline-offset-4"
                              style={{ color: 'var(--accent)' }}
                            >
                              DOI
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                          {pub.url && (
                            <a
                              href={pub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 no-underline hover:underline underline-offset-4"
                              style={{ color: 'var(--accent)' }}
                            >
                              {pub.url.includes('scholar.google') ? 'Google Scholar' : 'Full Text'}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Expandable Multi-Format Citation Drawer (APA / BibTeX / RIS) */}
                    {isExpanded && (() => {
                      const activeFormat: CitationFormat = citationFormats[pub.id] ?? 'apa';
                      const formatCopied = copiedKey === `${pub.id}:${activeFormat}`;
                      const citationText = getCitationText(pub, activeFormat);
                      const formatTabs: Array<{ value: CitationFormat; label: string }> = [
                        { value: 'apa', label: 'APA' },
                        { value: 'bibtex', label: 'BibTeX' },
                        { value: 'ris', label: 'RIS' },
                      ];

                      return (
                        <div
                          className="p-3.5 rounded-lg text-xs sm:text-sm leading-relaxed space-y-2.5"
                          style={{
                            background: 'var(--bg-page)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div
                              className="inline-flex items-center gap-1"
                              role="tablist"
                              aria-label={`Citation formats for ${pub.title}`}
                            >
                              {formatTabs.map((tab) => {
                                const selected = activeFormat === tab.value;
                                return (
                                  <button
                                    key={tab.value}
                                    type="button"
                                    role="tab"
                                    aria-selected={selected}
                                    onClick={() =>
                                      setCitationFormats((prev) => ({
                                        ...prev,
                                        [pub.id]: tab.value,
                                      }))
                                    }
                                    className="font-mono-tech text-[11px] uppercase tracking-wider px-2.5 py-1 rounded transition-colors"
                                    style={{
                                      background: selected ? 'var(--accent-soft)' : 'transparent',
                                      color: selected ? 'var(--accent)' : 'var(--ink-muted)',
                                      fontWeight: selected ? 600 : 500,
                                    }}
                                  >
                                    {tab.label}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleCopyCitation(pub, activeFormat)}
                                className="inline-flex items-center gap-1 font-mono-tech text-[11px] px-2.5 py-1 rounded transition-colors"
                                style={{
                                  border: '1px solid var(--border-subtle)',
                                  color: formatCopied ? 'var(--accent)' : 'var(--ink-secondary)',
                                  background: formatCopied ? 'var(--accent-soft)' : 'var(--bg-surface)',
                                }}
                              >
                                {formatCopied ? (
                                  <>
                                    <Check className="w-3 h-3" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>

                              {activeFormat !== 'apa' && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDownloadSingle(pub, activeFormat === 'bibtex' ? 'bib' : 'ris')
                                  }
                                  className="inline-flex items-center gap-1 font-mono-tech text-[11px] px-2.5 py-1 rounded transition-colors"
                                  style={{
                                    border: '1px solid var(--border-subtle)',
                                    color: 'var(--accent)',
                                    background: 'var(--accent-soft)',
                                  }}
                                >
                                  <Download className="w-3 h-3" />
                                  <span>Download .{activeFormat === 'bibtex' ? 'bib' : 'ris'}</span>
                                </button>
                              )}
                            </div>
                          </div>

                          {activeFormat === 'apa' ? (
                            <p className="m-0">{citationText}</p>
                          ) : (
                            <pre
                              className="m-0 font-mono-tech text-[11px] sm:text-xs leading-relaxed overflow-x-auto thin-scroll p-2.5 rounded"
                              style={{
                                background: 'var(--bg-surface-alt)',
                                color: 'var(--ink-primary)',
                              }}
                            >
                              <code>{citationText}</code>
                            </pre>
                          )}
                        </div>
                      );
                    })()}
                  </article>
                );
              })}
            </div>

            {currentPage < totalPages && (
              <div className="flex justify-center pt-8">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  className="glint-surface px-7 py-3 text-sm font-semibold rounded-full transition-all hover:-translate-y-0.5"
                  style={{
                    background: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  Load More Publications ({filteredPublications.length - currentPublications.length} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
