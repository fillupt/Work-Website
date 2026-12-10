'use client';

import React, { useState, useEffect } from 'react';
import { navigateToContactWithSubject } from '@/app/lib/contactIntent';
import { useTheme } from '@/app/providers/ThemeProvider';

type StatusFilter = 'All' | 'Current' | 'Alumni';

interface Student {
  name: string;
  topic: string;
  degree: 'PhD' | 'Masters';
  status: 'Current' | 'Alumni';
}

const students: Student[] = [
  { name: 'Jasmine Zoest', topic: 'Measurement of eye movements in three-dimensional space', degree: 'PhD', status: 'Current' },
  { name: 'Tony Han', topic: 'Home-Based Monitoring of Visual Function in Age-Related Macular Degeneration', degree: 'PhD', status: 'Current' },
  { name: 'Jordan Cooper', topic: 'Exploring the influence of eyelid and blink characteristics on dry eye development', degree: 'PhD', status: 'Current' },
  { name: 'Renata Watene', topic: 'Karu Ora - An Indigenous Approach to Eye Health to Achieve Equitable Outcomes', degree: 'PhD', status: 'Current' },
  { name: 'Dr Samuel Chiang', topic: 'The effect of optical defocus on choroidal thickness', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Soheil Doustkouhi', topic: 'Development of objective techniques of the optometric examination', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Alice Cade', topic: 'Eye movements and postural stability following traumatic brain injury', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Aryaman Taore', topic: 'Developing Eye Tracking Technology using a mobile device for the use of optokinetic assessment', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Maggie Xu', topic: 'The Effect of Blue Light on Myopia Progression in Young Smartphone Users', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Balaje Vivekanandan', topic: "Oculomotor Function, Attentional Function, Trans-Saccadic Processing and Visual Perception in Mild Cognitive Impairment and Alzheimer's Disease", degree: 'PhD', status: 'Alumni' },
  { name: 'Bhavna Patel', topic: 'Dry eye in younger populations', degree: 'Masters', status: 'Alumni' },
  { name: 'Richard Johnson', topic: 'Maritime visual standards', degree: 'Masters', status: 'Alumni' },
  { name: 'Sabrina Ju', topic: 'Treatments for AMD', degree: 'Masters', status: 'Alumni' },
];

export const TOTAL_POSTGRADS_COUNT = students.length;

interface SupervisionRosterProps {
  onContentChange?: () => void;
}

export default function SupervisionRoster({ onContentChange }: SupervisionRosterProps) {
  const { layoutMode } = useTheme();
  const isTiles = layoutMode === 'tiles';

  const [activeStatus, setActiveStatus] = useState<StatusFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStudents = students.filter((s) => {
    const matchesStatus = activeStatus === 'All' || s.status === activeStatus;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.topic.toLowerCase().includes(q) ||
      s.degree.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  useEffect(() => {
    if (!onContentChange) return;
    const id = window.requestAnimationFrame(onContentChange);
    return () => window.cancelAnimationFrame(id);
  }, [onContentChange, filteredStudents.length, layoutMode]);

  return (
    <div className="space-y-4">
      {/* Header + Pure Text-Only Filter Strip */}
      <div className="metro-stagger flex flex-wrap items-end justify-between gap-3" style={{ '--stagger': 1 } as React.CSSProperties}>
        <div>
          <div
            className="text-xs font-bold uppercase tracking-[0.18em]"
            style={{ color: 'var(--pounamu)' }}
          >
            POSTGRADUATE SUPERVISION
          </div>
          <div className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
            Current and completed PhD &amp; Masters researchers
          </div>
        </div>

        <div className="flex items-baseline gap-5" role="tablist" aria-label="Filter supervised students">
          {(['All', 'Current', 'Alumni'] as StatusFilter[]).map((status) => {
            const isActive = activeStatus === status;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStatus(status)}
                className={`metro-text-filter ${isActive ? 'is-active' : ''}`}
              >
                {status.toLowerCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal Bottom-Hairline Search */}
      <div className="metro-stagger max-w-xs" style={{ '--stagger': 1 } as React.CSSProperties}>
        <input
          type="text"
          placeholder="search students or topics…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search supervised postgraduate students"
          className="metro-line-input w-full text-xs"
        />
      </div>

      {/* Students Stream: Hairline Ledger (Editorial) vs Modular Blocks (Tiles) */}
      {filteredStudents.length > 0 ? (
        isTiles ? (
          <div
            className="metro-stagger grid grid-cols-1 sm:grid-cols-2 gap-3"
            style={{ '--stagger': 2 } as React.CSSProperties}
          >
            {filteredStudents.map((student) => {
              const isCurrent = student.status === 'Current';
              return (
                <div
                  key={student.name}
                  className="filter-enter p-4"
                  style={{
                    background: isCurrent ? 'var(--bg-surface-2)' : 'var(--bg-surface)',
                    borderLeft: `3px solid ${isCurrent ? 'var(--pounamu)' : 'var(--border-strong)'}`,
                  }}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold m-0" style={{ color: 'var(--ink-primary)' }}>
                      {student.name}
                    </h4>
                    <span
                      className="font-mono-tech text-[11px] uppercase font-bold shrink-0"
                      style={{ color: isCurrent ? 'var(--pounamu)' : 'var(--ink-muted)' }}
                    >
                      {student.degree} · {student.status}
                    </span>
                  </div>
                  <p
                    className="text-xs leading-relaxed mt-1 m-0"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {student.topic}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className="metro-stagger"
            style={{ '--stagger': 2, borderTop: '1px solid var(--border-subtle)' } as React.CSSProperties}
          >
            {filteredStudents.map((student) => {
              const isCurrent = student.status === 'Current';
              return (
                <div
                  key={student.name}
                  className="filter-enter py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <div className="sm:col-span-4">
                    <div className="text-sm font-semibold" style={{ color: 'var(--ink-primary)' }}>
                      {student.name}
                    </div>
                    <div
                      className="font-mono-tech text-[11px] uppercase"
                      style={{ color: isCurrent ? 'var(--pounamu)' : 'var(--ink-muted)' }}
                    >
                      {student.degree} · {student.status}
                    </div>
                  </div>
                  <div
                    className="sm:col-span-8 text-xs leading-relaxed"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {student.topic}
                  </div>
                </div>
              );
            })}
          </div>
        )
      ) : (
        <div className="py-8 space-y-2">
          <p className="text-xs m-0" style={{ color: 'var(--ink-secondary)' }}>
            No students matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveStatus('All');
            }}
            className="metro-text-filter is-active"
          >
            clear search
          </button>
        </div>
      )}

      {/* Supervision Recruitment CTA — Glides smoothly to Contact with pre-filled subject */}
      <div
        className="metro-stagger pt-2 flex flex-wrap items-center justify-between gap-3"
        style={{ '--stagger': 3 } as React.CSSProperties}
      >
        <span className="text-xs" style={{ color: 'var(--ink-muted)' }}>
          Available for new Masters &amp; PhD projects across digital health, eye tracking, clinical diagnostics, and equity.
        </span>
        <button
          type="button"
          onClick={() => navigateToContactWithSubject('Postgraduate Supervision Enquiry')}
          className={
            isTiles
              ? 'metro-press px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] border-0'
              : 'metro-action-link text-xs font-bold uppercase tracking-[0.16em]'
          }
          style={
            isTiles
              ? { background: 'var(--pounamu-block)', color: '#ffffff' }
              : { color: 'var(--pounamu)' }
          }
        >
          supervision enquiry →
        </button>
      </div>
    </div>
  );
}
