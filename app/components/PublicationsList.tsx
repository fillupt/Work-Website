'use client';

import { useState, useMemo, useEffect, useId, useRef } from 'react';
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
type TypeFilter = 'all' | Publication['type'];

const TYPE_FILTERS: Array<{ value: TypeFilter; label: string }> = [
  { value: 'all', label: 'all' },
  { value: 'journal', label: 'journal' },
  { value: 'report', label: 'report' },
  { value: 'guideline', label: 'guideline' },
  { value: 'media', label: 'media' },
];

const TYPE_PLURALS: Record<TypeFilter, string> = {
  all: 'outputs',
  journal: 'journal articles',
  report: 'reports',
  guideline: 'guidelines',
  media: 'media items',
};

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
  const chartGradientId = useId();
  const typeStripRef = useRef<HTMLDivElement | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<TypeFilter>('all');
  const [selectedTopics, setSelectedTopics] = useState<Set<string>>(new Set());
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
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
        setSelectedType('all');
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

  const typeCounts = useMemo<Record<TypeFilter, number>>(() => {
    const counts: Record<TypeFilter, number> = {
      all: publications.length,
      journal: 0,
      report: 0,
      guideline: 0,
      media: 0,
    };
    publications.forEach((pub) => {
      counts[pub.type] += 1;
    });
    return counts;
  }, []);

  const filteredPublications = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase().trim();

    return publications.filter((pub) => {
      const typeMatch = selectedType === 'all' || pub.type === selectedType;
      const topicMatch =
        selectedTopics.size === 0 ||
        pub.themes.some((theme) => selectedTopics.has(theme));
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

      return typeMatch && topicMatch && searchMatch;
    });
  }, [selectedType, selectedTopics, searchQuery]);

  const cumulativeChart = useMemo(() => {
    const allYears = publications.map((pub) => pub.year);
    const firstYear = allYears.length > 0 ? Math.min(...allYears) : 2007;
    const lastYear = allYears.length > 0 ? Math.max(...allYears) : 2026;
    const span = Math.max(1, lastYear - firstYear);

    const countsByYear = new Map<number, number>();
    filteredPublications.forEach((pub) => {
      countsByYear.set(pub.year, (countsByYear.get(pub.year) ?? 0) + 1);
    });

    const points: Array<{
      year: number;
      added: number;
      cumulative: number;
      x: number;
      y: number;
      xPct: number;
      yPct: number;
    }> = [];

    let running = 0;
    const raw: Array<{ year: number; added: number; cumulative: number }> = [];
    for (let y = firstYear; y <= lastYear; y += 1) {
      const added = countsByYear.get(y) ?? 0;
      running += added;
      raw.push({ year: y, added, cumulative: running });
    }

    const maxCumulative = Math.max(1, running);
    const topPad = 10;
    const bottomY = 94;
    const plotHeight = bottomY - topPad;

    raw.forEach((entry) => {
      const ratio = (entry.year - firstYear) / span;
      const x = ratio * 1000;
      const y =
        running === 0
          ? bottomY
          : bottomY - (entry.cumulative / maxCumulative) * plotHeight;
      points.push({
        ...entry,
        x,
        y,
        xPct: ratio * 100,
        yPct: y,
      });
    });

    const linePath = points
      .map((pt, index) => `${index === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(' ');
    const areaPath =
      points.length > 0
        ? `${linePath} L ${points[points.length - 1].x.toFixed(1)},${bottomY} L ${points[0].x.toFixed(1)},${bottomY} Z`
        : '';

    return {
      firstYear,
      midYear: Math.round((firstYear + lastYear) / 2),
      lastYear,
      total: running,
      points,
      linePath,
      areaPath,
    };
  }, [filteredPublications]);

  // Notify panorama container whenever visible list height changes
  useEffect(() => {
    if (!onContentChange) return;
    const id = window.requestAnimationFrame(onContentChange);
    return () => window.cancelAnimationFrame(id);
  }, [
    onContentChange,
    filteredPublications.length,
    selectedType,
    currentPage,
    themePickerOpen,
    expandedCitations.size,
    layoutMode,
  ]);

  // IntersectionObserver fallback for horizontal edge fades on the type filter strip
  useEffect(() => {
    const strip = typeStripRef.current;
    if (!strip || typeof CSS === 'undefined' || CSS.supports('animation-timeline', 'scroll()')) {
      return;
    }
    const first = strip.firstElementChild;
    const last = strip.lastElementChild;
    if (!first || !last || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const overflowed = entry.intersectionRatio < 1;
          strip.classList.toggle(entry.target === first ? 'more-start' : 'more-end', overflowed);
        }
      },
      { root: strip, threshold: 1, rootMargin: '1px' }
    );

    observer.observe(first);
    observer.observe(last);
    return () => observer.disconnect();
  }, []);

  const totalPages = Math.ceil(filteredPublications.length / ITEMS_PER_PAGE);
  const visibleCount = currentPage * ITEMS_PER_PAGE;
  const currentPublications = filteredPublications.slice(0, visibleCount);
  const remaining = Math.max(0, filteredPublications.length - currentPublications.length);
  const hasActiveFilters = Boolean(
    searchQuery.trim() || selectedTopics.size > 0 || selectedType !== 'all'
  );

  const handleTopicToggle = (topic: string) => {
    const next = new Set(selectedTopics);
    if (next.has(topic)) next.delete(topic);
    else next.add(topic);
    setSelectedTopics(next);
    setCurrentPage(1);
  };

  const handleTypeSelect = (
    type: TypeFilter,
    buttonEl?: HTMLButtonElement | null
  ) => {
    setSelectedType(type);
    setCurrentPage(1);
    buttonEl?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedTopics(new Set());
    setSelectedType('all');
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

  const { firstYear, midYear, lastYear, points, linePath, areaPath, total } = cumulativeChart;
  const inspectedPoint =
    hoveredYear !== null
      ? points.find((pt) => pt.year === hoveredYear) ?? null
      : null;
  const activeDotPoint = inspectedPoint ?? (points.length > 0 ? points[points.length - 1] : null);

  const handleChartPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (points.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (points.length - 1));
    setHoveredYear(points[idx]?.year ?? null);
  };

  return (
    <div className="w-full space-y-6">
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
            Journal articles, clinical guidelines, workforce reports, and media across optometry, vision science, and digital health.
          </p>
        </div>
      )}

      {/* 1. Type Filter Strip + Auto-Scaling Cumulative Outputs Line Plot */}
      <div className="metro-stagger space-y-3" style={{ '--stagger': 0 } as React.CSSProperties}>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2.5">
          <div
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--pounamu)' }}
          >
            03 · OUTPUTS ({firstYear}–{lastYear})
          </div>

          <div
            ref={typeStripRef}
            className="no-scrollbar metro-scroll-fade flex items-baseline gap-4 sm:gap-5 overflow-x-auto max-w-full"
            style={{ scrollSnapType: 'x proximity' }}
            role="group"
            aria-label="Filter outputs by type"
          >
            {TYPE_FILTERS.map(({ value, label }) => {
              const isSelected = selectedType === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={(e) => handleTypeSelect(value, e.currentTarget)}
                  className="metro-type-filter"
                >
                  <span>{label}</span>
                  <span className="font-mono-tech text-[11px] opacity-65 ml-1">
                    {typeCounts[value]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Responsive Cumulative Line Plot */}
        <div
          className="space-y-1.5"
          style={
            isTiles
              ? { background: 'var(--bg-surface)', padding: '12px 14px 10px' }
              : { borderBottom: '1px solid var(--border-subtle)', paddingBottom: '10px' }
          }
        >
          <div className="flex items-baseline justify-between gap-2 font-mono-tech text-[11px]">
            <span style={{ color: 'var(--ink-muted)' }}>
              {inspectedPoint ? (
                <>
                  <strong style={{ color: 'var(--pounamu)' }}>{inspectedPoint.year}</strong>
                  {' · '}
                  {inspectedPoint.cumulative} cumulative
                  {inspectedPoint.added > 0 ? ` (+${inspectedPoint.added})` : ''}
                </>
              ) : (
                <>
                  cumulative {TYPE_PLURALS[selectedType]} over time
                </>
              )}
            </span>
            <span style={{ color: 'var(--ink-muted)' }}>
              {hasActiveFilters
                ? `${filteredPublications.length} of ${publications.length} shown`
                : `${publications.length} total`}
            </span>
          </div>

          <div
            className="relative h-14 sm:h-16 w-full select-none touch-pan-y cursor-crosshair"
            onMouseDown={(e) => e.stopPropagation()}
            onPointerMove={handleChartPointer}
            onPointerDown={handleChartPointer}
            onPointerLeave={() => setHoveredYear(null)}
          >
            <svg
              viewBox="0 0 1000 100"
              preserveAspectRatio="none"
              className="w-full h-full block overflow-visible"
              role="img"
              aria-label={`Cumulative ${TYPE_PLURALS[selectedType]} from ${firstYear} to ${lastYear}, reaching ${total} total`}
            >
              <defs>
                <linearGradient id={chartGradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--pounamu)" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="var(--pounamu)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line
                x1="0"
                y1="94"
                x2="1000"
                y2="94"
                stroke="var(--border-subtle)"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
                aria-hidden="true"
              />
              {areaPath && (
                <path d={areaPath} fill={`url(#${chartGradientId})`} aria-hidden="true" />
              )}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--pounamu)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  aria-hidden="true"
                />
              )}
            </svg>

            {inspectedPoint && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0"
                style={{
                  left: `${inspectedPoint.xPct}%`,
                  width: '1px',
                  background: 'var(--border-strong)',
                }}
              />
            )}

            {activeDotPoint && total > 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  left: `${activeDotPoint.xPct}%`,
                  top: `${activeDotPoint.yPct}%`,
                  width: inspectedPoint ? '7px' : '5px',
                  height: inspectedPoint ? '7px' : '5px',
                  background: 'var(--pounamu)',
                  transform: 'translate(-50%, -50%)',
                }}
              />
            )}
          </div>

          <div
            className="flex items-center justify-between font-mono-tech text-[10px]"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span>{firstYear}</span>
            <span className="hidden sm:inline opacity-65">{midYear}</span>
            <span>{lastYear}</span>
          </div>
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
        {(selectedTopics.size > 0 || selectedType !== 'all') && (
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span className="font-mono-tech uppercase tracking-wider">Active:</span>
            {selectedType !== 'all' && (
              <button
                type="button"
                onClick={() => handleTypeSelect('all')}
                className="metro-action-link font-semibold uppercase tracking-wider font-mono-tech"
                style={{ color: 'var(--pounamu)' }}
              >
                {selectedType} ×
              </button>
            )}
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
