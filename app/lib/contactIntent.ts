'use client';

export const CONTACT_SUBJECT_EVENT = 'prefill-contact-subject';
export const PUBLICATIONS_FILTER_EVENT = 'filter-publications-topics';

/**
 * Scrolls smoothly to the #contact section and populates its Subject input
 * based on where the visitor initiated the enquiry.
 */
export function navigateToContactWithSubject(subject: string) {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent<string>(CONTACT_SUBJECT_EVENT, { detail: subject })
  );

  const contactEl = document.getElementById('contact');
  if (contactEl) {
    contactEl.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      const subjectInput = document.getElementById('subject') as HTMLInputElement | null;
      if (subjectInput) {
        subjectInput.classList.remove('subject-pulse');
        void subjectInput.offsetWidth;
        subjectInput.classList.add('subject-pulse');
      }
    }, 420);
  }
}

/**
 * Scrolls smoothly to #publications and activates the given topic filter(s).
 */
export function navigateToPublicationsWithTopics(topics: string[]) {
  if (typeof window === 'undefined') return;

  window.dispatchEvent(
    new CustomEvent<string[]>(PUBLICATIONS_FILTER_EVENT, { detail: topics })
  );

  const pubEl = document.getElementById('publications');
  if (pubEl) {
    pubEl.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => {
      const listEl = document.getElementById('publications-results');
      if (listEl) {
        listEl.classList.remove('flash-highlight');
        void listEl.offsetWidth;
        listEl.classList.add('flash-highlight');
      }
    }, 350);
  }
}
