'use client';

import { useState, useMemo, useEffect } from 'react';
import { publications, Publication, RESEARCH_THEMES, ResearchTheme } from '../data/publications';
import {
  generateAPACitation,
  generateBibTeX,
  generateRIS,
  getExportFilename,
  downloadCitationFile,
} from '../utils/citation';
import { PUBLICATIONS_FILTER_EVENT } from '@/app/lib/contactIntent';
import { useTheme } from '@/app/providers/ThemeProvider';

const ITEMS_PER_PAGE = 10;

type CitationFormat = 'apa' | 'bibtex' | 'ris';

interface PublicationsListProps {
  showTitle?: boolean;
  onContentChange?: () => void;
}

export default function PublicationsList({
  showTitle = true,
  onContentChange,
}: PublicationsListProps) {
  const { layoutMode } = useTheme();
  const isTiles = layoutMode === 'tiles';

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(new Set());
  const [selectedYears, setSelectedYears] = useState<Set<number>>(new Set());
  const [themePickerOpen, setThemePickerOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [expandedCitations, setExpandedCitations] = useState<Set<string>>(new Set());
  const [citationFormats, setCitationFormats] = useState<Record<string, CitationFormat>>({});

  // Listen for Research Area clicks to pre-filter matching topic(s)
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

  // Notify panorama container whenever visible list height changes
  useEffect(() => {
    if (!onContentChange) return;
    const id = window.requestAnimationFrame(onContentChange);
    return () => window.cancelAnimationFrame(id);
  }, [
    onContentChange,
    filteredPublications.length,
    currentPage,
    themePickerOpen,
    expandedCitations.size,
    layoutMode,
  ]);

  const totalPages = Math.ceil(filteredPublications.length / ITEMS_PER_PAGE);
  const visibleCount = currentPage * ITEMS_PER_PAGE;
  const currentPublications = filteredPublications.slice(0, visibleCount);
  const remaining = Math.max(0, filteredPublications.length - currentPublications.length);
  const hasActiveFilters = Boolean(
    searchQuery.trim() || selectedTopics.size > 0 || selectedYears.size > 0
  );

  const handleTopicToggle = (topic: string) => {
    const next = new Set(selectedTopics);
    if (next.has(topic)) next.delete(topic);
    else next.add(topic);
    setSelectedTopics(next);
    setCurrentPage(1);
  };

  const handleYearToggle = (year: number) => {
    const next = new Set(selectedYears);
    if (next.has(year)) next.delete(year);
    else next.add(year);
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
      if (next.has(id)) next.delete(id);
      else next.add(id);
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
    }
  };

  const handleDownloadSingle = (pub: Publication, format: 'bib' | 'ris') => {
    const content = format === 'bib' ? generateBibTeX(pub) : generateRIS(pub);
    downloadCitationFile(content, getExportFilename(pub, format), format);
  };

  const firstYear = yearStats[0]?.year ?? 2007;
  const lastYear = yearStats[yearStats.length - 1]?.year ?? 2026;

  return (
    <div className="w-full space-y-7">
      {showTitle && (
        <div className="space-y-1.5">
          <div
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--pounamu)' }}
          >
            03 · RESEARCH OUTPUTS
          </div>
          <h1
            className="metro-light text-4xl sm:text-5xl tracking-tight m-0"
            style={{ color: 'var(--ink-primary)' }}
          >
            outputs
          </h1>
          <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
            Journal articles, clinical guidelines, and policy briefings across optometry, vision science, and digital health.
          </p>
        </div>
      )}

      {/* 1. Sharp 0px Interactive Year Timeline Chart */}
      <div className="metro-stagger space-y-3" style={{ '--stagger': 0 } as React.CSSProperties}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--pounamu)' }}
          >
            03 · OUTPUTS BY YEAR ({firstYear}–{lastYear})
          </div>
          <div className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
            Click any bar to filter · {filteredPublications.length} of {publications.length} shown
          </div>
        </div>

        <div
          className="no-scrollbar flex items-end gap-1.5 sm:gap-2.5 h-28 pt-5 pb-2 overflow-x-auto"
          style={
            isTiles
              ? { background: 'var(--bg-surface)', padding: '16px 14px 10px' }
              : { borderBottom: '1px solid var(--border-subtle)' }
          }
          role="group"
          aria-label="Filter outputs by publication year"
        >
          {yearStats.map(({ year, count }) => {
            const pct = Math.max(12, Math.round((count / maxYearCount) * 100));
            const isSelected = selectedYears.has(year);
            const hasAnyYear = selectedYears.size > 0;

            return (
              <button
                key={year}
                type="button"
                onClick={() => handleYearToggle(year)}
                className="flex-1 min-w-[26px] h-full flex flex-col items-center justify-end gap-1 bg-transparent border-0 p-0 group"
                title={`${year}: ${count} output${count === 1 ? '' : 's'}`}
                aria-pressed={isSelected}
              >
                <span
                  className="font-mono-tech text-[11px] transition-opacity"
                  style={{
                    color: isSelected ? 'var(--pounamu)' : 'var(--ink-muted)',
                    opacity: isSelected ? 1 : hasAnyYear ? 0.35 : 0.72,
                    fontWeight: isSelected ? 700 : 400,
                  }}
                >
                  {count}
                </span>
                <span
                  className="w-full block transition-all duration-300 group-hover:opacity-100"
                  style={{
                    height: `${pct}%`,
                    background: isSelected ? 'var(--pounamu)' : 'var(--pounamu-bar)',
                    opacity: hasAnyYear && !isSelected ? 0.32 : 1,
                  }}
                />
                <span
                  className="font-mono-tech text-[11px]"
                  style={{
                    color: isSelected ? 'var(--pounamu)' : 'var(--ink-muted)',
                    fontWeight: isSelected ? 700 : 400,
                  }}
                >
                  {String(year).slice(2)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Pure Text-Only Search & Theme Picker Row */}
      <div className="metro-stagger space-y-3" style={{ '--stagger': 1 } as React.CSSProperties}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
          <div className="flex-1 min-w-[200px] max-w-md">
            <input
              type="text"
              placeholder="search title, author, journal, or summary…"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search research outputs"
              className="metro-line-input w-full text-sm"
            />
          </div>

          <button
            type="button"
            onClick={() => setThemePickerOpen((prev) => !prev)}
            aria-expanded={themePickerOpen}
            className={`metro-text-filter leading-none ${
              themePickerOpen || selectedTopics.size > 0 ? 'is-active' : ''
            }`}
            style={{ fontSize: '14px' }}
          >
            themes{selectedTopics.size > 0 ? ` (${selectedTopics.size})` : ''}{' '}
            {themePickerOpen ? '−' : '+'}
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="metro-action-link text-xs uppercase tracking-[0.14em] font-bold leading-none"
              style={{ color: 'var(--pounamu)' }}
            >
              clear ×
            </button>
          )}
        </div>

        {/* Collapsible Borderless 10-Theme Text Picker */}
        {themePickerOpen && (
          <div
            className="drawer-enter py-3.5 px-4"
            style={{
              background: 'var(--bg-surface)',
              borderLeft: '2px solid var(--pounamu)',
            }}
          >
            <div
              className="text-[11px] font-bold uppercase tracking-[0.18em] mb-2.5"
              style={{ color: 'var(--ink-muted)' }}
            >
              SELECT ONE OR MORE RESEARCH THEMES
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2" role="group" aria-label="Filter outputs by theme">
              {allTopics.map((topic) => {
                const isSelected = selectedTopics.has(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicToggle(topic)}
                    aria-pressed={isSelected}
                    className="bg-transparent border-0 p-0 text-xs inline-flex items-center gap-2 transition-opacity"
                    style={{
                      color: isSelected ? 'var(--pounamu)' : 'var(--ink-primary)',
                      opacity: isSelected ? 1 : 0.52,
                      fontWeight: isSelected ? 600 : 400,
                    }}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5"
                      style={{
                        background: isSelected ? 'var(--pounamu)' : 'var(--border-strong)',
                      }}
                      aria-hidden="true"
                    />
                    <span>{topic}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Active Filter Readout (Plain inline text tokens) */}
        {(selectedTopics.size > 0 || selectedYears.size > 0) && (
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span className="font-mono-tech uppercase tracking-wider">Active:</span>
            {Array.from(selectedYears)
              .sort((a, b) => a - b)
              .map((year) => (
                <button
                  key={year}
                  type="button"
                  onClick={() => handleYearToggle(year)}
                  className="metro-action-link font-semibold"
                  style={{ color: 'var(--pounamu)' }}
                >
                  {year} ×
                </button>
              ))}
            {Array.from(selectedTopics).map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => handleTopicToggle(topic)}
                className="metro-action-link font-semibold"
                style={{ color: 'var(--pounamu)' }}
              >
                {topic} ×
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Outputs Stream (Hairline Editorial vs. Modular Tiles) */}
      <div
        id="publications-results"
        className={`metro-stagger ${isTiles ? 'space-y-3' : ''}`}
        style={
          {
            '--stagger': 2,
            ...(isTiles ? {} : { borderTop: '1px solid var(--border-subtle)' }),
          } as React.CSSProperties
        }
      >
        {filteredPublications.length === 0 ? (
          <div className="py-12 space-y-3">
            <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
              No outputs match the active search or filter selection.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="metro-text-filter is-active"
            >
              reset all filters
            </button>
          </div>
        ) : (
          <>
            {currentPublications.map((pub, idx) => {
              const isExpanded = expandedCitations.has(pub.id);
              const venue = pub.journal || pub.conference || '';
              const href = pub.doi ? `https://doi.org/${pub.doi}` : pub.url;
              const activeFormat: CitationFormat = citationFormats[pub.id] ?? 'apa';
              const apaCopied = copiedKey === `${pub.id}:apa`;
              const formatCopied = copiedKey === `${pub.id}:${activeFormat}`;

              return (
                <article
                  key={pub.id}
                  className={`filter-enter ${
                    isTiles ? 'p-5' : 'py-5'
                  } grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-5 items-start`}
                  style={{
                    ...(isTiles
                      ? {
                          background: 'var(--bg-surface)',
                          borderLeft: '3px solid var(--pounamu)',
                        }
                      : {
                          borderBottom: '1px solid var(--border-subtle)',
                        }),
                    animationDelay: `${Math.min(idx, 6) * 24}ms`,
                  }}
                >
                  {/* Left Column: Year & Type */}
                  <div className="flex items-baseline gap-3 md:block md:col-span-2 md:pt-0.5">
                    <div
                      className="metro-light text-2xl sm:text-3xl leading-none"
                      style={{ color: 'var(--pounamu)' }}
                    >
                      {pub.year}
                    </div>
                    <div
                      className="font-mono-tech text-[11px] uppercase tracking-wider md:mt-1"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {pub.type}
                    </div>
                  </div>

                  {/* Right Column: Title, Metadata, Summary & Quiet Text Actions */}
                  <div className="md:col-span-10 space-y-2">
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base sm:text-[17px] font-semibold leading-snug tracking-tight block no-underline hover:underline underline-offset-4"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {pub.title}
                      </a>
                    ) : (
                      <h3
                        className="text-base sm:text-[17px] font-semibold leading-snug tracking-tight m-0"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {pub.title}
                      </h3>
                    )}

                    <div className="text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      <span>{pub.authors.join(', ')}</span>
                      {venue && (
                        <>
                          {' · '}
                          <em style={{ color: 'var(--ink-secondary)' }}>
                            {venue}
                            {pub.volume ? `, ${pub.volume}` : ''}
                            {pub.pages ? `, pp. ${pub.pages}` : ''}
                          </em>
                        </>
                      )}
                    </div>

                    {pub.summary && (
                      <p
                        className="text-xs sm:text-[13px] leading-relaxed m-0 max-w-3xl"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        {pub.summary}
                      </p>
                    )}

                    {/* Inline Pure-Text Actions Row */}
                    <div className="pt-1.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 text-xs">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        <button
                          type="button"
                          onClick={() => toggleCitationBox(pub.id)}
                          className="metro-action-link font-semibold uppercase tracking-[0.12em]"
                          style={{
                            color: isExpanded ? 'var(--pounamu)' : 'var(--ink-muted)',
                          }}
                        >
                          {isExpanded ? 'hide cite −' : 'cite +'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyCitation(pub, 'apa')}
                          className="metro-action-link uppercase tracking-[0.12em]"
                          style={{
                            color: apaCopied ? 'var(--pounamu)' : 'var(--ink-muted)',
                          }}
                        >
                          {apaCopied ? 'copied apa ✓' : 'copy apa'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(pub, 'bib')}
                          title={`Download BibTeX (.bib) for "${pub.title}"`}
                          className="metro-action-link font-mono-tech"
                        >
                          .bib
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDownloadSingle(pub, 'ris')}
                          title={`Download RIS (.ris) for "${pub.title}"`}
                          className="metro-action-link font-mono-tech"
                        >
                          .ris
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                        {pub.doi && (
                          <a
                            href={`https://doi.org/${pub.doi}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="metro-action-link font-bold uppercase tracking-[0.12em]"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            DOI ↗
                          </a>
                        )}
                        {pub.url && (
                          <a
                            href={pub.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="metro-action-link font-bold uppercase tracking-[0.12em]"
                            style={{ color: 'var(--pounamu)' }}
                          >
                            {pub.url.includes('scholar.google') ? 'Google Scholar ↗' : 'Full text ↗'}
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Expandable Sharp Metro Citation Drawer */}
                    {isExpanded && (
                      <div
                        className="drawer-enter mt-2.5 p-4 space-y-2.5"
                        style={{
                          background: isTiles ? 'var(--bg-surface-2)' : 'var(--bg-surface)',
                          borderLeft: '2px solid var(--pounamu)',
                        }}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div
                            className="flex items-baseline gap-5"
                            role="tablist"
                            aria-label={`Citation formats for ${pub.title}`}
                          >
                            {(['apa', 'bibtex', 'ris'] as CitationFormat[]).map((fmt) => (
                              <button
                                key={fmt}
                                type="button"
                                role="tab"
                                aria-selected={activeFormat === fmt}
                                onClick={() =>
                                  setCitationFormats((prev) => ({
                                    ...prev,
                                    [pub.id]: fmt,
                                  }))
                                }
                                className={`metro-text-filter ${
                                  activeFormat === fmt ? 'is-active' : ''
                                }`}
                                style={{ fontSize: '12px' }}
                              >
                                {fmt}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-4 text-xs">
                            <button
                              type="button"
                              onClick={() => handleCopyCitation(pub, activeFormat)}
                              className="metro-action-link font-bold uppercase tracking-[0.14em]"
                              style={{ color: 'var(--pounamu)' }}
                            >
                              {formatCopied ? 'copied ✓' : 'copy'}
                            </button>
                            {activeFormat !== 'apa' && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleDownloadSingle(
                                    pub,
                                    activeFormat === 'bibtex' ? 'bib' : 'ris'
                                  )
                                }
                                className="metro-action-link font-mono-tech"
                                style={{ color: 'var(--ink-secondary)' }}
                              >
                                download .{activeFormat === 'bibtex' ? 'bib' : 'ris'}
                              </button>
                            )}
                          </div>
                        </div>

                        {activeFormat === 'apa' ? (
                          <p
                            className="text-xs leading-relaxed m-0"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {getCitationText(pub, 'apa')}
                          </p>
                        ) : (
                          <pre
                            className="font-mono-tech text-[11px] leading-relaxed m-0 overflow-x-auto no-scrollbar"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            <code>{getCitationText(pub, activeFormat)}</code>
                          </pre>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </>
        )}
      </div>

      {/* 4. Progressive Load More */}
      {currentPage < totalPages && remaining > 0 && (
        <div className="pt-1 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            className={
              isTiles
                ? 'metro-press px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] border-0'
                : 'metro-action-link text-xs font-bold uppercase tracking-[0.16em]'
            }
            style={
              isTiles
                ? { background: 'var(--pounamu-block)', color: '#ffffff' }
                : { color: 'var(--pounamu)' }
            }
          >
            load more outputs ({remaining} remaining) ↓
          </button>
          <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
            {currentPublications.length} / {filteredPublications.length}
          </span>
        </div>
      )}
    </div>
  );
}
