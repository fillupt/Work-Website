'use client';

import { useState, useEffect } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle } from 'lucide-react';
import { CONTACT_SUBJECT_EVENT } from '@/app/lib/contactIntent';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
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
      }
    };

    window.addEventListener(CONTACT_SUBJECT_EVENT, handlePrefill);
    return () => window.removeEventListener(CONTACT_SUBJECT_EVENT, handlePrefill);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
        setPrefilledNote(false);
        window.setTimeout(() => {
          setFormData({ name: '', email: '', subject: '', message: '' });
          setSubmitSuccess(false);
        }, 5000);
      } else {
        console.error('Error from Web3Forms:', result);
        alert('Something went wrong. Please try again or use the email link directly.');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.target.name === 'subject') {
      setPrefilledNote(false);
    }
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <div className="surface-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
      {/* Left Column: Direct Details & Map */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-2.5">
          <div className="font-mono-tech text-xs font-semibold tracking-wider" style={{ color: 'var(--accent)' }}>
            <span className="only-lens-1">05 · CORRESPONDENCE</span>
            <span className="only-lens-2">05 // DIRECT CONTACT</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight m-0" style={{ color: 'var(--ink-primary)' }}>
            Get in Touch
          </h2>
          <p className="text-sm sm:text-base leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
            For collaboration opportunities, supervision enquiries, or advisory and forensic optometry engagements, send a message or reach out directly.
          </p>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex items-start gap-3.5">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                Email
              </div>
              <a
                href="mailto:p.turnbull@auckland.ac.nz"
                className="font-medium underline underline-offset-4 transition-opacity hover:opacity-80"
                style={{ color: 'var(--accent)' }}
              >
                p.turnbull@auckland.ac.nz
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                Phone
              </div>
              <a
                href="tel:+6493737599"
                className="font-medium no-underline hover:underline underline-offset-4"
                style={{ color: 'var(--ink-primary)' }}
              >
                +64 9 373 7599 Ext. 82352
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono-tech text-xs" style={{ color: 'var(--ink-muted)' }}>
                Office Address
              </div>
              <p className="m-0 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                School of Optometry and Vision Science<br />
                University of Auckland<br />
                85 Park Road, Grafton, Auckland 1023
              </p>
            </div>
          </div>
        </div>

        {/* Embedded Campus Map */}
        <div
          className="relative w-full h-[210px] rounded-xl overflow-hidden"
          style={{ border: '1px solid var(--border-subtle)' }}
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

      {/* Right Column: Contact Form */}
      <div className="lg:col-span-7 flex flex-col justify-center">
        <h3 className="font-display text-xl sm:text-2xl font-semibold m-0 mb-5" style={{ color: 'var(--ink-primary)' }}>
          Send a Message
        </h3>

        {submitSuccess ? (
          <div
            className="flex flex-col items-center justify-center py-12 px-6 text-center rounded-xl space-y-3"
            style={{
              background: 'var(--bg-page)',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center"
              style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="font-display text-2xl font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
              Message Sent
            </h4>
            <p className="text-sm m-0 max-w-sm" style={{ color: 'var(--ink-secondary)' }}>
              Thank you for getting in touch. I will respond as soon as possible.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block font-mono-tech text-xs mb-1.5" style={{ color: 'var(--ink-muted)' }}>
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm outline-none transition-colors"
                  style={{
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--ink-primary)',
                    borderRadius: 'var(--radius-card)',
                  }}
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-mono-tech text-xs mb-1.5" style={{ color: 'var(--ink-muted)' }}>
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-3.5 py-2.5 text-sm outline-none transition-colors"
                  style={{
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-strong)',
                    color: 'var(--ink-primary)',
                    borderRadius: 'var(--radius-card)',
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="subject" className="block font-mono-tech text-xs m-0" style={{ color: 'var(--ink-muted)' }}>
                  Subject *
                </label>
                {prefilledNote && (
                  <span
                    className="font-mono-tech text-[11px] px-2 py-0.5 rounded-full"
                    style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    Pre-filled · editable
                  </span>
                )}
              </div>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="What's this about?"
                className="w-full px-3.5 py-2.5 text-sm outline-none transition-colors"
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--ink-primary)',
                  borderRadius: 'var(--radius-card)',
                }}
              />
            </div>

            <div>
              <label htmlFor="message" className="block font-mono-tech text-xs mb-1.5" style={{ color: 'var(--ink-muted)' }}>
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message…"
                className="w-full px-3.5 py-2.5 text-sm outline-none resize-none transition-colors"
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-strong)',
                  color: 'var(--ink-primary)',
                  borderRadius: 'var(--radius-card)',
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="glint-surface w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold rounded-full transition-all hover:-translate-y-0.5 mt-1"
              style={{
                background: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
