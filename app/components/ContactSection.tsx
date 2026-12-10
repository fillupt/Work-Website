'use client';

import { useState, useEffect } from 'react';
import { CONTACT_SUBJECT_EVENT } from '@/app/lib/contactIntent';

type FieldName = 'name' | 'email' | 'subject' | 'message';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(name: FieldName, value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    switch (name) {
      case 'name':
        return 'Please enter your name.';
      case 'email':
        return 'Please enter your email address.';
      case 'subject':
        return 'Please enter a subject.';
      case 'message':
        return 'Please enter a message.';
    }
  }
  if (name === 'email' && !EMAIL_PATTERN.test(trimmed)) {
    return 'Enter an email address in the format you@example.com.';
  }
  return '';
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [prefilledNote, setPrefilledNote] = useState(false);

  // Support pre-filling the subject line from section CTAs or ?subject= URL parameter
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlSubject = params.get('subject');
      if (urlSubject) {
        setFormData((prev) => ({ ...prev, subject: urlSubject }));
        setPrefilledNote(true);
      }
    } catch {
      // Ignore URLSearchParams errors
    }

    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (typeof customEvent.detail === 'string') {
        setFormData((prev) => ({ ...prev, subject: customEvent.detail }));
        setPrefilledNote(true);
        setSubmitSuccess(false);
        setSubmitError(null);
      }
    };

    window.addEventListener(CONTACT_SUBJECT_EVENT, handlePrefill);
    return () => window.removeEventListener(CONTACT_SUBJECT_EVENT, handlePrefill);
  }, []);

  const fieldErrors: Record<FieldName, string> = {
    name: touched.name ? validateField('name', formData.name) : '',
    email: touched.email ? validateField('email', formData.email) : '',
    subject: touched.subject ? validateField('subject', formData.subject) : '',
    message: touched.message ? validateField('message', formData.message) : '',
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const allTouched: Record<FieldName, boolean> = {
      name: true,
      email: true,
      subject: true,
      message: true,
    };
    setTouched(allTouched);

    const firstInvalidField = (['name', 'email', 'subject', 'message'] as FieldName[]).find(
      (field) => validateField(field, formData[field]) !== ''
    );
    if (firstInvalidField) {
      const invalidEl = e.currentTarget.elements.namedItem(firstInvalidField) as HTMLElement | null;
      invalidEl?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'YOUR_ACCESS_KEY_HERE',
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitSuccess(true);
        setSubmitError(null);
        setPrefilledNote(false);
        setTouched({ name: false, email: false, subject: false, message: false });
        window.setTimeout(() => {
          setFormData({ name: '', email: '', subject: '', message: '' });
          setSubmitSuccess(false);
        }, 5000);
      } else {
        console.error('Error from Web3Forms:', result);
        setSubmitError(
          'Unable to send your message right now. Please try again or email p.turnbull@auckland.ac.nz directly.'
        );
      }
    } catch (error) {
      console.error(error);
      setSubmitError(
        'Network error while sending your message. Please try again or email p.turnbull@auckland.ac.nz directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as FieldName;
    if (field === 'subject') {
      setPrefilledNote(false);
    }
    if (submitError) {
      setSubmitError(null);
    }
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as FieldName;
    if (formData[field].length > 0 || touched[field]) {
      setTouched((prev) => ({ ...prev, [field]: true }));
    }
  };

  return (
    <div id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left Column: Direct Details & Sharp Campus Map */}
      <div className="lg:col-span-5 space-y-6">
        <div className="metro-stagger space-y-1.5" style={{ '--stagger': 0 } as React.CSSProperties}>
          <div
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--pounamu)' }}
          >
            05 · CORRESPONDENCE
          </div>
          <p className="text-sm leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
            For research collaborations, postgraduate supervision, clinical standards advisory, or forensic optometry engagements.
          </p>
        </div>

        <div
          className="metro-stagger space-y-4 text-sm pt-4"
          style={{ '--stagger': 1, borderTop: '1px solid var(--border-subtle)' } as React.CSSProperties}
        >
          <div>
            <div
              className="text-xs font-bold uppercase tracking-[0.16em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              EMAIL
            </div>
            <a
              href="mailto:p.turnbull@auckland.ac.nz"
              className="font-semibold no-underline hover:underline underline-offset-4"
              style={{ color: 'var(--pounamu)' }}
            >
              p.turnbull@auckland.ac.nz
            </a>
          </div>

          <div>
            <div
              className="text-xs font-bold uppercase tracking-[0.16em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              TELEPHONE
            </div>
            <a
              href="tel:+6493737599"
              className="no-underline hover:underline underline-offset-4"
              style={{ color: 'var(--ink-primary)' }}
            >
              +64 9 373 7599 Ext. 82352
            </a>
          </div>

          <div>
            <div
              className="text-xs font-bold uppercase tracking-[0.16em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              OFFICE
            </div>
            <p className="text-xs leading-relaxed mt-0.5 m-0" style={{ color: 'var(--ink-secondary)' }}>
              School of Optometry and Vision Science
              <br />
              University of Auckland
              <br />
              85 Park Road, Grafton, Auckland 1023
            </p>
          </div>

          <div className="pt-1 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[0.16em]">
            <a
              href="https://orcid.org/0000-0002-9892-2964"
              target="_blank"
              rel="noopener noreferrer"
              className="metro-action-link"
              style={{ color: 'var(--ink-primary)' }}
            >
              ORCiD <span style={{ color: 'var(--pounamu)' }}>↗</span>
            </a>
            <a
              href="https://virtualpatient.co.nz"
              target="_blank"
              rel="noopener noreferrer"
              className="metro-action-link"
              style={{ color: 'var(--ink-primary)' }}
            >
              Virtual Patient <span style={{ color: 'var(--pounamu)' }}>↗</span>
            </a>
            <a
              href="https://focalpractice.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="metro-action-link"
              style={{ color: 'var(--ink-primary)' }}
            >
              Focal Practice <span style={{ color: 'var(--pounamu)' }}>↗</span>
            </a>
          </div>
        </div>

        {/* Sharp 0px Embedded Campus Map */}
        <div
          className="metro-stagger relative w-full h-[200px] overflow-hidden"
          style={{ '--stagger': 2, border: '1px solid var(--border-subtle)' } as React.CSSProperties}
        >
          <iframe
            title="University of Auckland School of Optometry and Vision Science location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.4340587886594!2d174.76532831531485!3d-36.857631579934676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d0d47fb5a9ce6fb%3A0x4b1f6c1c6d0e8b8e!2s85%20Park%20Road%2C%20Grafton%2C%20Auckland%201023!5e0!3m2!1sen!2snz!4v1709280000000"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Right Column: Flat Metro Contact Form */}
      <div className="lg:col-span-7">
        {submitSuccess ? (
          <div
            role="status"
            aria-live="polite"
            className="drawer-enter p-8 space-y-2"
            style={{
              background: 'var(--bg-surface)',
              borderLeft: '3px solid var(--pounamu)',
            }}
          >
            <div
              className="text-xs font-bold uppercase tracking-[0.18em]"
              style={{ color: 'var(--pounamu)' }}
            >
              MESSAGE SENT
            </div>
            <h3 className="metro-semilight text-2xl m-0" style={{ color: 'var(--ink-primary)' }}>
              Thank you for getting in touch
            </h3>
            <p className="text-sm m-0" style={{ color: 'var(--ink-secondary)' }}>
              Your message has been sent and I will respond as soon as possible.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="metro-stagger space-y-5"
            style={{ '--stagger': 2 } as React.CSSProperties}
          >
            {submitError && (
              <div
                role="alert"
                aria-live="polite"
                className="drawer-enter p-4 text-xs leading-relaxed"
                style={{
                  background: 'var(--bg-error-soft)',
                  borderLeft: '3px solid var(--ink-error)',
                  color: 'var(--ink-primary)',
                }}
              >
                <div
                  className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] mb-1"
                  style={{ color: 'var(--ink-error)' }}
                >
                  ERROR SENDING MESSAGE
                </div>
                <p className="m-0" style={{ color: 'var(--ink-secondary)' }}>
                  {submitError}
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-bold uppercase tracking-[0.16em] mb-1"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  NAME
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={fieldErrors.name ? 'true' : 'false'}
                  aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="metro-line-input w-full text-sm"
                />
                {fieldErrors.name && (
                  <p
                    id="contact-name-error"
                    className="font-mono-tech text-[11px] mt-1.5 m-0"
                    style={{ color: 'var(--ink-error)' }}
                  >
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-[0.16em] mb-1"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  EMAIL
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={fieldErrors.email ? 'true' : 'false'}
                  aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                  placeholder="you@example.com"
                  className="metro-line-input w-full text-sm"
                />
                {fieldErrors.email && (
                  <p
                    id="contact-email-error"
                    className="font-mono-tech text-[11px] mt-1.5 m-0"
                    style={{ color: 'var(--ink-error)' }}
                  >
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-2 mb-1">
                <label
                  htmlFor="subject"
                  className="block text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-muted)' }}
                >
                  SUBJECT
                </label>
                {prefilledNote && (
                  <span
                    className="font-mono-tech text-[11px] uppercase"
                    style={{ color: 'var(--pounamu)' }}
                  >
                    pre-filled
                  </span>
                )}
              </div>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={fieldErrors.subject ? 'true' : 'false'}
                aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                placeholder="Research, supervision, or advisory enquiry"
                className="metro-line-input w-full text-sm"
              />
              {fieldErrors.subject && (
                <p
                  id="contact-subject-error"
                  className="font-mono-tech text-[11px] mt-1.5 m-0"
                  style={{ color: 'var(--ink-error)' }}
                >
                  {fieldErrors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs font-bold uppercase tracking-[0.16em] mb-1"
                style={{ color: 'var(--ink-muted)' }}
              >
                MESSAGE
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={fieldErrors.message ? 'true' : 'false'}
                aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                placeholder="How can we work together?"
                className="metro-line-input metro-textarea text-sm"
              />
              {fieldErrors.message && (
                <p
                  id="contact-message-error"
                  className="font-mono-tech text-[11px] mt-1.5 m-0"
                  style={{ color: 'var(--ink-error)' }}
                >
                  {fieldErrors.message}
                </p>
              )}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="metro-press px-6 py-2.5 text-xs font-bold uppercase tracking-[0.16em] border-0"
                style={{
                  background: 'var(--pounamu-block)',
                  color: '#ffffff',
                }}
              >
                {isSubmitting ? 'Sending…' : 'Send message →'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
