'use client';

import React, { useState } from 'react';
import { Search, Users, Mail } from 'lucide-react';
import { navigateToContactWithSubject } from '@/app/lib/contactIntent';

type DegreeFilter = 'All' | 'PhD' | 'Masters';

interface Student {
  name: string;
  topic: string;
  degree: 'PhD' | 'Masters';
  status: 'Current' | 'Alumni';
}

const students: Student[] = [
  { name: 'Jasmine Zoest', topic: 'Measurement of eye movements in three-dimensional space', degree: 'PhD', status: 'Current' },
  { name: 'Balaje Vivekanandan', topic: "Oculomotor Function, Attentional Function, Trans-Saccadic Processing and Visual Perception in Mild Cognitive Impairment and Alzheimer's Disease", degree: 'PhD', status: 'Current' },
  { name: 'Tony Han', topic: 'Home-Based Monitoring of Visual Function in Age-Related Macular Degeneration', degree: 'PhD', status: 'Current' },
  { name: 'Jordan Cooper', topic: 'Exploring the influence of eyelid and blink characteristics on dry eye development', degree: 'PhD', status: 'Current' },
  { name: 'Dr Samuel Chiang', topic: 'The effect of optical defocus on choroidal thickness', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Soheil Doustkouhi', topic: 'Development of objective techniques of the optometric examination', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Alice Cade', topic: 'Eye movements and postural stability following traumatic brain injury', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Aryaman Taore', topic: 'Developing Eye Tracking Technology using a mobile device for the use of optokinetic assessment', degree: 'PhD', status: 'Alumni' },
  { name: 'Dr Maggie Xu', topic: 'The Effect of Blue Light on Myopia Progression in Young Smartphone Users', degree: 'PhD', status: 'Alumni' },
  { name: 'Bhavna Patel', topic: 'Dry eye in younger populations', degree: 'Masters', status: 'Alumni' },
  { name: 'Richard Johnson', topic: 'Maritime visual standards', degree: 'Masters', status: 'Alumni' },
  { name: 'Sabrina Ju', topic: 'Treatments for AMD', degree: 'Masters', status: 'Alumni' },
];

export const TOTAL_POSTGRADS_COUNT = students.length;

export default function SupervisionRoster() {
  const [activeDegree, setActiveDegree] = useState<DegreeFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const phdCount = students.filter((s) => s.degree === 'PhD').length;
  const mastersCount = students.filter((s) => s.degree === 'Masters').length;

  const filteredStudents = students.filter((s) => {
    const matchesDegree = activeDegree === 'All' || s.degree === activeDegree;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.topic.toLowerCase().includes(q) ||
      s.status.toLowerCase().includes(q);
    return matchesDegree && matchesSearch;
  });

  const tabs: Array<{ value: DegreeFilter; label: string }> = [
    { value: 'All', label: `All (${students.length})` },
    { value: 'PhD', label: `PhD (${phdCount})` },
    { value: 'Masters', label: `Masters (${mastersCount})` },
  ];

  return (
    <div className="space-y-6">
      {/* Controls: Simplified Degree Tabs + Search */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div
          className="flex flex-nowrap items-center gap-1.5 shrink-0"
          role="tablist"
          aria-label="Filter supervised students by degree"
        >
          {tabs.map((tab) => {
            const isActive = activeDegree === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDegree(tab.value)}
                className="whitespace-nowrap px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all"
                style={{
                  background: isActive ? 'var(--accent)' : 'var(--bg-surface-alt)',
                  color: isActive ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                  border: isActive ? '1px solid var(--accent)' : '1px solid var(--border-subtle)',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="h-4 w-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--ink-muted)' }}
          />
          <input
            type="text"
            placeholder="Search students or topics…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm outline-none transition-colors"
            style={{
              background: 'var(--bg-page)',
              border: '1px solid var(--border-strong)',
              color: 'var(--ink-primary)',
              borderRadius: 'var(--radius-card)',
            }}
          />
        </div>
      </div>

      {/* Students Grid */}
      {filteredStudents.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.map((student) => {
            const isCurrent = student.status === 'Current';
            return (
              <div
                key={student.name}
                className="p-4 rounded-xl flex flex-col justify-between gap-2.5"
                style={{
                  background: 'var(--bg-page)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4
                      className="font-semibold text-sm leading-snug m-0"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {student.name}
                    </h4>
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className="font-mono-tech text-xs px-2 py-0.5 rounded-full font-medium"
                        style={{
                          background: 'var(--bg-surface-alt)',
                          color: 'var(--ink-secondary)',
                        }}
                      >
                        {student.degree}
                      </span>
                      <span
                        className="font-mono-tech text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          background: isCurrent ? 'var(--accent-soft)' : 'var(--accent-2-soft)',
                          color: isCurrent ? 'var(--accent)' : 'var(--accent-2)',
                        }}
                      >
                        {student.status}
                      </span>
                    </div>
                  </div>
                  <p
                    className="text-xs leading-relaxed m-0"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {student.topic}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center py-12 px-4 text-center rounded-xl"
          style={{
            background: 'var(--bg-page)',
            border: '1px dashed var(--border-strong)',
          }}
        >
          <Users className="w-7 h-7 mb-3" style={{ color: 'var(--ink-muted)' }} />
          <p className="text-sm m-0 mb-3" style={{ color: 'var(--ink-secondary)' }}>
            No students matching &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveDegree('All');
            }}
            className="px-4 py-1.5 text-xs font-semibold rounded-full"
            style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            Clear search
          </button>
        </div>
      )}

      {/* Supervision Recruitment CTA — Pre-fills Contact Form Subject */}
      <div
        className="p-5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        style={{
          background: 'var(--bg-page)',
          border: '1px solid var(--border-subtle)',
        }}
      >
        <div className="flex items-start sm:items-center gap-3.5">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <Mail className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-base m-0" style={{ color: 'var(--ink-primary)' }}>
              Interested in joining the team?
            </h4>
            <p className="text-xs sm:text-sm m-0 mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
              Available to supervise new Masters and PhD projects across digital health, eye tracking, clinical diagnostics, and equity.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigateToContactWithSubject('Postgraduate Supervision Enquiry')}
          className="glint-surface shrink-0 inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-full transition-all hover:-translate-y-0.5"
          style={{
            background: 'var(--accent)',
            color: 'var(--accent-ink)',
          }}
        >
          Enquire about Supervision →
        </button>
      </div>
    </div>
  );
}
