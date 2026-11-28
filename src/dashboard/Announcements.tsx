import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useAnnouncement } from '../context/AnnouncementContext';

export const Announcements: React.FC = () => {
  const { t } = useI18n();
  const { banner, setBanner, setIsVisible } = useAnnouncement();
  const [draft, setDraft] = useState(banner);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setBanner(draft);
    setIsVisible(!!draft.trim());
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleClear = () => {
    setDraft('');
    setBanner('');
    setIsVisible(false);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-2">
          {t.dashboard.announcements.title}
        </h1>
        <p className="text-text-muted font-inter text-body-default">
          Edit the site-wide announcement banner that appears at the top of every page.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Editor */}
        <Card className="p-8">
          <h3 className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest mb-4">
            {t.dashboard.announcements.editorLabel}
          </h3>
          <textarea
            rows={4}
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder={t.dashboard.announcements.placeholder}
            className="input-base resize-none mb-6"
            maxLength={120}
          />
          <div className="flex items-center justify-between mb-6">
            <span className="text-text-muted text-body-sm font-inter">{draft.length}/120 characters</span>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${draft.trim() ? 'bg-emerald animate-pulse' : 'bg-surface-bright'}`} />
              <span className="text-text-muted text-body-sm font-inter">
                {draft.trim() ? 'Will be visible' : 'Banner hidden'}
              </span>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              variant="pill"
              size="md"
              onClick={handleSave}
              className={saved ? 'bg-emerald hover:bg-emerald' : ''}
            >
              {saved ? `✓ ${t.dashboard.announcements.saved}` : t.dashboard.announcements.saveCta}
            </Button>
            <Button variant="ghost" size="md" onClick={handleClear}>
              Clear Banner
            </Button>
          </div>
        </Card>

        {/* Preview */}
        <div>
          <h3 className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest mb-4">
            {t.dashboard.announcements.previewLabel}
          </h3>

          {/* Fake header preview */}
          <div className="rounded-xl border border-border-subtle overflow-hidden">
            {draft.trim() && (
              <div className="bg-accent text-text-primary text-center py-2 px-4 text-body-sm font-inter font-medium">
                {draft}
              </div>
            )}
            <div className="bg-surface-lowest p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-accent rounded flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 22 22" fill="none">
                    <rect x="1" y="8.5" width="3" height="5" rx="1" fill="white"/>
                    <rect x="18" y="8.5" width="3" height="5" rx="1" fill="white"/>
                    <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                    <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                    <rect x="6.5" y="10" width="9" height="2" rx="1" fill="white"/>
                  </svg>
                </div>
                <span className="font-barlow font-bold uppercase text-body-sm text-text-primary">Iramis Gym</span>
              </div>
              <div className="flex gap-3">
                {['Home', 'Classes', 'Membership'].map(l => (
                  <span key={l} className="text-text-muted text-body-sm font-inter">{l}</span>
                ))}
              </div>
            </div>
            <div className="bg-canvas p-8 text-center min-h-[120px] flex items-center justify-center">
              <p className="text-text-muted text-body-sm font-inter italic">
                {draft.trim()
                  ? '← Banner is live above the header'
                  : 'No announcement banner active'}
              </p>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-6 bg-surface-low border border-border-subtle rounded-lg p-4">
            <p className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest mb-3 text-xs">Tips</p>
            <ul className="space-y-2 text-text-muted text-body-sm font-inter">
              <li>• Keep announcements under 80 characters for best mobile display</li>
              <li>• Use for holiday hours, special events, or Boot Camp reminders</li>
              <li>• Clear the field to hide the banner</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
