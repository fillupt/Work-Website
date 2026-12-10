import type { Publication } from '../data/publications';

function isGroupAuthor(authorName: string): boolean {
  return /study group|consortium|et al\./i.test(authorName.trim());
}

/**
 * Splits a personal author name into surname and given/initial tokens,
 * supporting both "First Middle Last" and PubMed "Last INITIALS" (e.g. "Fan JL").
 */
function parseAuthorParts(authorName: string): { last: string; givenParts: string[] } {
  const parts = authorName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { last: parts[0] ?? '', givenParts: [] };
  }

  const lastToken = parts[parts.length - 1];
  const firstToken = parts[0];
  if (/^[A-Z]{2,4}$/.test(lastToken) && !/^[A-Z]+$/.test(firstToken)) {
    return {
      last: parts.slice(0, -1).join(' '),
      givenParts: [lastToken],
    };
  }

  return {
    last: lastToken,
    givenParts: parts.slice(0, -1),
  };
}

/**
 * Formats a single author name to APA style (Last, F. M.)
 */
export function formatAuthor(authorName: string): string {
  const trimmed = authorName.trim();
  if (isGroupAuthor(trimmed)) {
    return trimmed;
  }

  const { last, givenParts } = parseAuthorParts(trimmed);
  if (givenParts.length === 0) return last;

  const initials = givenParts
    .map((p) => {
      // Handle hyphenated initials like T-H
      if (p.includes('-')) {
        return p.split('-').map((part) => part[0] + '.').join('-');
      }
      // Handle multiple initials clumped together like RK
      if (p === p.toUpperCase() && p.length > 1 && !p.includes('.')) {
        return p.split('').map((char) => char + '.').join(' ');
      }
      return p[0] + '.';
    })
    .join(' ');

  return `${last}, ${initials}`;
}

/**
 * Generates an APA formatted citation string from a Publication object
 */
export function generateAPACitation(pub: Publication): string {
  let authorStr = '';
  
  if (pub.authors && pub.authors.length > 0) {
    const formatted = pub.authors.map(formatAuthor);
    if (formatted.length === 1) {
      authorStr = formatted[0];
    } else if (formatted.length === 2) {
      authorStr = `${formatted[0]}, & ${formatted[1]}`;
    } else if (formatted.length >= 20) {
      authorStr = formatted.slice(0, 19).join(', ') + ', ... ' + formatted[formatted.length - 1];
    } else {
      authorStr = formatted.slice(0, -1).join(', ') + ', & ' + formatted[formatted.length - 1];
    }
  }

  let apa = `${authorStr} (${pub.year}). ${pub.title}.`;
  
  if (pub.journal) {
    apa += ` ${pub.journal}`;
    if (pub.volume) apa += `, ${pub.volume}`;
    if (pub.pages) apa += `, ${pub.pages}.`;
    else apa += `.`;
  } else if (pub.conference) {
    apa += ` In ${pub.conference}`;
    if (pub.pages) apa += ` (pp. ${pub.pages}).`;
    else apa += `.`;
  } else if (pub.type === 'report') {
    apa += ` [Report].`;
  } else if (pub.type === 'guideline') {
    apa += ` [Clinical guideline].`;
  } else if (pub.type === 'media') {
    apa += ` [Media].`;
  }
  
  if (pub.doi) {
    apa += ` https://doi.org/${pub.doi}`;
  } else if (pub.url && !pub.url.includes('scholar.google')) {
    apa += ` ${pub.url}`;
  }

  return apa.trim();
}

const CITATION_STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'of',
  'in',
  'on',
  'for',
  'to',
  'and',
  'or',
  'with',
  'from',
  'by',
  'as',
  'at',
  'is',
  'are',
  'its',
]);

/**
 * Formats an author name as "Last, First Middle" for BibTeX and RIS exports.
 */
function formatStructuredAuthor(authorName: string): string {
  const trimmed = authorName.trim();
  if (isGroupAuthor(trimmed)) {
    return trimmed;
  }

  const { last, givenParts } = parseAuthorParts(trimmed);
  if (givenParts.length === 0) return last;

  const given = givenParts
    .map((part) => {
      if (part === part.toUpperCase() && /^[A-Z]{2,}$/.test(part)) {
        return part
          .split('')
          .map((char) => `${char}.`)
          .join(' ');
      }
      if (/^[A-Za-z]$/.test(part)) {
        return `${part}.`;
      }
      return part;
    })
    .join(' ');

  return `${last}, ${given}`;
}

function parseVolumeIssue(rawVolume?: string): { volume?: string; issue?: string } {
  if (!rawVolume) return {};
  const trimmed = rawVolume.trim();
  const match = trimmed.match(/^([^(]+)\(([^)]+)\)$/);
  if (match) {
    return {
      volume: match[1].trim(),
      issue: match[2].trim(),
    };
  }
  return { volume: trimmed };
}

function parsePageRange(rawPages?: string): {
  start?: string;
  end?: string;
  bibtex?: string;
} {
  if (!rawPages) return {};
  const trimmed = rawPages.trim();
  const rangeMatch = trimmed.match(/^([A-Za-z0-9]+)\s*[-–—]\s*([A-Za-z0-9]+)$/);
  if (rangeMatch) {
    return {
      start: rangeMatch[1],
      end: rangeMatch[2],
      bibtex: `${rangeMatch[1]}--${rangeMatch[2]}`,
    };
  }
  return {
    start: trimmed,
    bibtex: trimmed,
  };
}

function toAsciiSlug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function escapeBibTeX(value: string): string {
  return value
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\u2011/g, '-')
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/([&%$#_])/g, '\\$1')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}');
}

function resolveCanonicalUrl(pub: Publication): string | undefined {
  if (pub.url && !pub.url.includes('scholar.google')) {
    return pub.url;
  }
  if (pub.doi) {
    return `https://doi.org/${pub.doi}`;
  }
  return undefined;
}

/**
 * Generates a deterministic ASCII BibTeX citation key (e.g. turnbull2026including).
 */
export function generateCitationKey(pub: Publication): string {
  const firstAuthor = pub.authors[0]?.trim() ?? 'turnbull';
  let authorSlug = 'turnbull';

  if (isGroupAuthor(firstAuthor)) {
    const firstWord = firstAuthor.split(/\s+/)[0] ?? 'group';
    authorSlug = toAsciiSlug(firstWord) || 'group';
  } else {
    const { last } = parseAuthorParts(firstAuthor);
    authorSlug = toAsciiSlug(last || 'turnbull') || 'turnbull';
  }

  const titleWords = pub.title
    .replace(/[’']/g, '')
    .split(/[^A-Za-z0-9\u00C0-\u024F]+/)
    .map(toAsciiSlug)
    .filter((word) => word.length > 0);

  const keyword =
    titleWords.find((word) => !CITATION_STOP_WORDS.has(word) && word.length > 2) ??
    titleWords[0] ??
    `pub${pub.id}`;

  return `${authorSlug}${pub.year}${keyword}`;
}

/**
 * Generates a BibTeX entry string for a single Publication object.
 */
export function generateBibTeX(pub: Publication, customKey?: string): string {
  const key = customKey ?? generateCitationKey(pub);
  const entryType =
    pub.type === 'journal'
      ? 'article'
      : (pub.type === 'report' || pub.type === 'guideline') && pub.journal
      ? 'techreport'
      : 'misc';

  const authors = pub.authors
    .map((author) => {
      const formatted = formatStructuredAuthor(author);
      return isGroupAuthor(author)
        ? `{${escapeBibTeX(formatted)}}`
        : escapeBibTeX(formatted);
    })
    .join(' and ');

  const { volume, issue } = parseVolumeIssue(pub.volume);
  const pages = parsePageRange(pub.pages);
  const url = resolveCanonicalUrl(pub);

  const fields: Array<[string, string]> = [];
  if (authors) fields.push(['author', authors]);
  fields.push(['title', escapeBibTeX(pub.title)]);
  fields.push(['year', String(pub.year)]);

  if (pub.type === 'journal') {
    if (pub.journal) fields.push(['journal', escapeBibTeX(pub.journal)]);
    if (pub.conference) fields.push(['booktitle', escapeBibTeX(pub.conference)]);
  } else if (pub.type === 'report') {
    if (pub.journal) {
      fields.push(['institution', escapeBibTeX(pub.journal)]);
    } else {
      fields.push(['howpublished', 'Report']);
    }
  } else if (pub.type === 'guideline') {
    if (pub.journal) {
      fields.push(['institution', escapeBibTeX(pub.journal)]);
    } else {
      fields.push(['howpublished', 'Clinical Guideline']);
    }
  } else if (pub.type === 'media') {
    if (pub.journal) {
      fields.push(['howpublished', escapeBibTeX(pub.journal)]);
    }
    fields.push(['note', 'Media']);
  }

  if (volume) fields.push(['volume', escapeBibTeX(volume)]);
  if (issue) fields.push(['number', escapeBibTeX(issue)]);
  if (pages.bibtex) fields.push(['pages', escapeBibTeX(pages.bibtex)]);
  if (pub.doi) fields.push(['doi', pub.doi.trim()]);
  if (url) fields.push(['url', url]);

  const keywords = pub.keywords?.length ? pub.keywords : pub.themes;
  if (keywords.length > 0) {
    fields.push(['keywords', escapeBibTeX(keywords.join(', '))]);
  }

  const body = fields.map(([field, value]) => `  ${field} = {${value}}`).join(',\n');
  return `@${entryType}{${key},\n${body}\n}`;
}

/**
 * Generates a deduplicated BibTeX collection for multiple publications.
 */
export function generateBibTeXCollection(pubs: Publication[]): string {
  const seenCounts = new Map<string, number>();

  return pubs
    .map((pub) => {
      const baseKey = generateCitationKey(pub);
      const count = seenCounts.get(baseKey) ?? 0;
      seenCounts.set(baseKey, count + 1);

      let uniqueKey = baseKey;
      if (count > 0) {
        const suffix =
          count <= 26 ? String.fromCharCode(96 + count) : `_${count}`;
        uniqueKey = `${baseKey}${suffix}`;
      }

      return generateBibTeX(pub, uniqueKey);
    })
    .join('\n\n');
}

/**
 * Generates an RIS reference string for a single Publication object.
 */
export function generateRIS(pub: Publication): string {
  const typeCode =
    pub.type === 'journal'
      ? 'JOUR'
      : pub.type === 'report' || pub.type === 'guideline'
      ? 'RPRT'
      : 'NEWS';

  const { volume, issue } = parseVolumeIssue(pub.volume);
  const pages = parsePageRange(pub.pages);
  const url = resolveCanonicalUrl(pub);

  const lines: string[] = [`TY  - ${typeCode}`, `TI  - ${pub.title}`];

  for (const author of pub.authors) {
    lines.push(`AU  - ${formatStructuredAuthor(author)}`);
  }

  lines.push(`PY  - ${pub.year}`);

  if (pub.journal) {
    lines.push(`${pub.type === 'journal' ? 'JO' : 'T2'}  - ${pub.journal}`);
  } else if (pub.conference) {
    lines.push(`T2  - ${pub.conference}`);
  }

  if (volume) lines.push(`VL  - ${volume}`);
  if (issue) lines.push(`IS  - ${issue}`);
  if (pages.start) lines.push(`SP  - ${pages.start}`);
  if (pages.end) lines.push(`EP  - ${pages.end}`);
  if (pub.doi) lines.push(`DO  - ${pub.doi.trim()}`);
  if (url) lines.push(`UR  - ${url}`);

  const keywords = pub.keywords?.length ? pub.keywords : pub.themes;
  for (const keyword of keywords) {
    lines.push(`KW  - ${keyword}`);
  }

  lines.push('ER  - ');
  return lines.join('\r\n');
}

/**
 * Generates a combined RIS file for multiple publications.
 */
export function generateRISCollection(pubs: Publication[]): string {
  return pubs.map((pub) => generateRIS(pub)).join('\r\n\r\n') + '\r\n';
}

/**
 * Builds a clean filename for downloading an individual publication citation.
 */
export function getExportFilename(pub: Publication, format: 'bib' | 'ris'): string {
  return `${generateCitationKey(pub)}.${format}`;
}

/**
 * Triggers a client-side file download for BibTeX (.bib) or RIS (.ris) content.
 */
export function downloadCitationFile(
  content: string,
  filename: string,
  format: 'bib' | 'ris'
): void {
  const mimeType =
    format === 'bib'
      ? 'application/x-bibtex;charset=utf-8'
      : 'application/x-research-info-systems;charset=utf-8';

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
