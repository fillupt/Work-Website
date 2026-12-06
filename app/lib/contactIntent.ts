'use client';

export const CONTACT_SUBJECT_EVENT = 'prefill-contact-subject';
export const PUBLICATIONS_FILTER_EVENT = 'filter-publications-topics';
export const PANORAMA_NAV_EVENT = 'panorama-navigate-panel';
export const PANORAMA_ACTIVE_EVENT = 'panorama-active-changed';
export const PANORAMA_PROGRESS_EVENT = 'panorama-progress-changed';

export type PanoramaPanelId =
  | 'profile'
  | 'research'
  | 'teaching'
  | 'outputs'
  | 'advisory'
  | 'contact';

export const PANORAMA_PANELS: PanoramaPanelId[] = [
  'profile',
  'research',
  'teaching',
  'outputs',
  'advisory',
  'contact',
];

export function resolveHashToPanel(hash: string): PanoramaPanelId | null {
  const clean = hash.replace(/^#/, '').toLowerCase().trim();
  if (!clean || clean === 'top' || clean === 'profile') return 'profile';
  if (clean === 'research') return 'research';
  if (clean === 'teaching' || clean === 'supervision') return 'teaching';
  if (clean === 'outputs' || clean === 'publications') return 'outputs';
  if (clean === 'advisory') return 'advisory';
  if (clean === 'contact') return 'contact';
  return null;
}

/**
 * Glides the homepage horizontal panorama to a given panel.
 */
export function navigateToPanoramaPanel(panel: PanoramaPanelId) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<PanoramaPanelId>(PANORAMA_NAV_EVENT, { detail: panel })
  );
}

/**
 * Glides smoothly to the Contact panel and populates its Subject input
 * based on where the visitor initiated the enquiry.
 */
export function navigateToContactWithSubject(subject: string) {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent<string>(CONTACT_SUBJECT_EVENT, { detail: subject })
  );
  navigateToPanoramaPanel('contact');

  window.setTimeout(() => {
    const subjectInput = document.getElementById('subject') as HTMLInputElement | null;
    if (subjectInput) {
      subjectInput.classList.remove('subject-pulse');
      void subjectInput.offsetWidth;
      subjectInput.classList.add('subject-pulse');
    }
  }, 460);
}

/**
 * Glides smoothly to the Outputs panel and activates the given topic filter(s).
 */
export function navigateToPublicationsWithTopics(topics: string[]) {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent<string[]>(PUBLICATIONS_FILTER_EVENT, { detail: topics })
  );
  navigateToPanoramaPanel('outputs');
}
