import React, { useState } from 'react';
import { rosterData, type RosterEntry } from '../data/mockData';
import { useI18n } from '../i18n/I18nContext';

export const Roster: React.FC = () => {
  const { t } = useI18n();
  const [roster, setRoster] = useState<RosterEntry[]>(rosterData);

  const checkedInCount = roster.filter((r) => r.checkedIn).length;
  const total = roster.length;
  const percent = Math.round((checkedInCount / total) * 100);

  const toggleCheckIn = (id: string) => {
    setRoster((prev) =>
      prev.map((r) => (r.id === id ? { ...r, checkedIn: !r.checkedIn } : r))
    );
  };

  const circumference = 2 * Math.PI * 36;
  const dashOffset = circumference - (percent / 100) * circumference;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-barlow font-bold text-3xl text-text-primary tracking-widest uppercase">
          {t.dashboard.roster.title}
        </h1>
        <p className="text-text-muted text-sm mt-1">Saturday Boot Camp · 8:00 AM</p>
      </div>

      {/* Capacity ring */}
      <div className="card-base p-6 mb-6 flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-24 h-24 flex-shrink-0">
          <svg viewBox="0 0 80 80" className="w-24 h-24 -rotate-90">
            <circle
              cx="40" cy="40" r="36"
              fill="none" stroke="#2E3238" strokeWidth="6"
            />
            <circle
              cx="40" cy="40" r="36"
              fill="none" stroke="#FF5A1F" strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-barlow font-bold text-xl text-text-primary leading-none">
              {checkedInCount}
            </span>
            <span className="text-xs text-text-muted">/{total}</span>
          </div>
        </div>

        <div className="text-center sm:text-left">
          <p className="text-text-muted text-sm uppercase tracking-wider font-barlow">
            {t.dashboard.roster.capacity}
          </p>
          <p className="font-barlow font-bold text-2xl text-text-primary">
            {checkedInCount} {t.dashboard.roster.checkedIn}
          </p>
          <p className="text-text-muted text-sm">{percent}% attendance</p>
        </div>

        <div className="ml-auto hidden sm:flex gap-3">
          <span className="badge badge-orange">{checkedInCount} Checked In</span>
          <span className="badge badge-muted">{total - checkedInCount} Pending</span>
        </div>
      </div>

      {/* Roster list */}
      <div className="card-base overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto] text-xs text-text-muted uppercase tracking-widest font-barlow px-4 py-3 border-b border-border-subtle">
          <span>Member</span>
          <span className="text-center px-4">Plan</span>
          <span className="text-right">Status</span>
        </div>

        {roster.map((entry, idx) => (
          <div
            key={entry.id}
            className={`grid grid-cols-[1fr_auto_auto] items-center px-4 py-3 gap-4 transition-colors ${
              idx % 2 === 0 ? 'bg-canvas' : 'bg-bg-card'
            } ${entry.checkedIn ? 'border-l-2 border-accent' : 'border-l-2 border-transparent'}`}
          >
            {/* Name */}
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-barlow font-bold text-sm flex-shrink-0 ${
                  entry.checkedIn ? 'bg-accent text-white' : 'bg-border-subtle text-text-muted'
                }`}
              >
                {entry.name.charAt(0)}
              </div>
              <span className="text-text-primary font-medium text-sm">{entry.name}</span>
            </div>

            {/* Plan badge */}
            <span
              className={`badge text-xs px-2 py-0.5 ${
                entry.plan === 'Elite'
                  ? 'badge-orange'
                  : entry.plan === 'Barbell Club'
                  ? 'badge-green'
                  : 'badge-muted'
              }`}
            >
              {entry.plan}
            </span>

            {/* Check-in toggle */}
            <button
              onClick={() => toggleCheckIn(entry.id)}
              className={`flex items-center gap-2 text-xs font-barlow font-bold uppercase tracking-wider px-3 py-1.5 rounded-full transition-all duration-300 ${
                entry.checkedIn
                  ? 'bg-emerald/20 text-emerald border border-emerald/40 hover:bg-emerald/30'
                  : 'bg-border-subtle text-text-muted border border-border-subtle hover:border-accent hover:text-accent'
              }`}
            >
              {entry.checkedIn ? (
                <>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                  </svg>
                  {t.dashboard.roster.checkedInLabel}
                </>
              ) : (
                <>
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2}>
                    <circle cx="6" cy="6" r="4.5" />
                  </svg>
                  {t.dashboard.roster.checkIn}
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
