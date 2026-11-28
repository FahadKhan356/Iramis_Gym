import React from 'react';
import { useI18n } from '../i18n/I18nContext';

const contentSections = [
  { id: 'hero', label: 'Hero Section', icon: '🏋️', desc: 'Headline, subline, CTA buttons' },
  { id: 'about', label: 'About / Story', icon: '📖', desc: 'Gym story and mission statement' },
  { id: 'classes', label: 'Classes & Schedule', icon: '📅', desc: 'Class types, times, and descriptions' },
  { id: 'membership', label: 'Membership Plans', icon: '💳', desc: 'Plan names, features, and pricing' },
  { id: 'gallery', label: 'Photo Gallery', icon: '🖼️', desc: 'Gym facility photos' },
  { id: 'faq', label: 'FAQ Entries', icon: '❓', desc: 'Questions and answers' },
];

export const Content: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-barlow font-bold text-3xl text-text-primary tracking-widest uppercase">
          {t.dashboard.content.title}
        </h1>
        <p className="text-text-muted text-sm mt-1">{t.dashboard.content.subtitle}</p>
      </div>

      {/* Coming soon banner */}
      <div className="card-base border border-accent/30 bg-accent/5 p-5 mb-6 flex items-start gap-4 rounded-lg">
        <span className="text-2xl flex-shrink-0">🚧</span>
        <div>
          <p className="font-barlow font-bold text-text-primary uppercase tracking-wider">
            Content Editor — Coming Soon
          </p>
          <p className="text-text-muted text-sm mt-1">
            This module will allow you to edit all website copy, upload photos, and manage FAQ entries
            directly from the dashboard — no code required.
          </p>
        </div>
      </div>

      {/* Content sections grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {contentSections.map((section) => (
          <div
            key={section.id}
            className="card-base p-5 flex items-start gap-4 opacity-60 cursor-not-allowed select-none"
          >
            <span className="text-2xl flex-shrink-0">{section.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="font-barlow font-bold text-text-primary uppercase tracking-wider text-sm">
                  {section.label}
                </p>
                <span className="badge badge-muted text-xs px-2 py-0.5 flex-shrink-0">Soon</span>
              </div>
              <p className="text-text-muted text-xs mt-1">{section.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick access */}
      <div className="mt-8 card-base p-5">
        <p className="font-barlow font-bold text-text-primary uppercase tracking-wider text-sm mb-3">
          Quick Access — Live Controls
        </p>
        <p className="text-text-muted text-xs mb-4">
          While the full content editor is in development, use these live tools:
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="/dashboard/announcements"
            className="btn-secondary text-sm px-4 py-2 no-underline"
          >
            📢 Edit Announcement Banner
          </a>
          <a
            href="/dashboard/roster"
            className="btn-secondary text-sm px-4 py-2 no-underline"
          >
            ✅ Manage Boot Camp Roster
          </a>
        </div>
      </div>
    </div>
  );
};
