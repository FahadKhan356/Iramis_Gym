import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { inquiriesData, type Inquiry } from '../data/mockData';

const statusColor = (s: string) => {
  if (s === 'new') return 'orange';
  if (s === 'open') return 'green';
  return 'muted';
};

export const Inbox: React.FC = () => {
  const { t } = useI18n();
  const [inquiries, setInquiries] = useState<Inquiry[]>(inquiriesData);
  const [selected, setSelected] = useState<Inquiry | null>(null);
  const [filter, setFilter] = useState<'all' | 'new' | 'open' | 'closed'>('all');

  const filtered = inquiries.filter(i => filter === 'all' || i.status === filter);

  const changeStatus = (id: string, status: Inquiry['status']) => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  const formatDate = (ts: string) => new Date(ts).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  const counts = {
    all: inquiries.length,
    new: inquiries.filter(i => i.status === 'new').length,
    open: inquiries.filter(i => i.status === 'open').length,
    closed: inquiries.filter(i => i.status === 'closed').length,
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-2">
          {t.dashboard.inbox.title}
        </h1>
        <div className="flex gap-3 flex-wrap mt-4">
          {(['all', 'new', 'open', 'closed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-body-sm font-inter font-medium transition-all ${
                filter === f
                  ? 'bg-accent text-text-primary'
                  : 'bg-surface-low border border-border-subtle text-text-muted hover:border-accent'
              }`}
            >
              {t.dashboard.inbox[f === 'all' ? 'all' : f]}
              <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                filter === f ? 'bg-white/20 text-white' : 'bg-surface-high text-text-muted'
              }`}>
                {counts[f]}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6 h-[calc(100vh-220px)]">
        {/* List */}
        <div className="lg:col-span-2 overflow-y-auto space-y-3 pr-2">
          {filtered.map(inq => (
            <Card
              key={inq.id}
              hover
              accent={selected?.id === inq.id}
              onClick={() => setSelected(inq)}
              className={`p-4 cursor-pointer transition-all ${selected?.id === inq.id ? 'border-accent/60' : ''}`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="font-inter font-semibold text-text-primary text-body-default truncate">{inq.name}</span>
                <Badge variant={statusColor(inq.status) as 'orange' | 'green' | 'muted'} className="shrink-0 text-xs">
                  {inq.status.toUpperCase()}
                </Badge>
              </div>
              <p className="text-text-muted text-body-sm font-inter mb-1 font-medium">{inq.subject}</p>
              <p className="text-text-muted text-body-sm font-inter truncate">{inq.message}</p>
              <p className="text-text-muted text-xs font-inter mt-2">{formatDate(inq.timestamp)}</p>
            </Card>
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-text-muted font-inter text-body-sm">
              No inquiries in this filter.
            </div>
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <Card className="p-8 h-full overflow-y-auto">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-1">
                    {selected.subject}
                  </h2>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-text-muted font-inter text-body-sm">{selected.name}</span>
                    <span className="text-border-subtle">·</span>
                    <a href={`mailto:${selected.email}`} className="text-accent text-body-sm font-inter hover:underline">
                      {selected.email}
                    </a>
                    <span className="text-border-subtle">·</span>
                    <a href={`tel:${selected.phone}`} className="text-text-muted text-body-sm font-inter hover:underline">
                      {selected.phone}
                    </a>
                  </div>
                </div>
                <Badge variant={statusColor(selected.status) as 'orange' | 'green' | 'muted'}>
                  {selected.status.toUpperCase()}
                </Badge>
              </div>

              <div className="bg-surface-high rounded-lg p-6 mb-6">
                <p className="text-text-muted font-inter text-body-default leading-relaxed">{selected.message}</p>
              </div>

              <p className="text-text-muted text-body-sm font-inter mb-6">{formatDate(selected.timestamp)}</p>

              <div className="flex flex-wrap gap-3 pt-6 border-t border-border-subtle">
                {selected.status !== 'open' && (
                  <Button variant="primary" size="sm" onClick={() => changeStatus(selected.id, 'open')}>
                    {t.dashboard.inbox.markOpen}
                  </Button>
                )}
                {selected.status !== 'closed' && (
                  <Button variant="secondary" size="sm" onClick={() => changeStatus(selected.id, 'closed')}>
                    {t.dashboard.inbox.markClosed}
                  </Button>
                )}
                <a href={`mailto:${selected.email}`}>
                  <Button variant="ghost" size="sm">{t.dashboard.inbox.reply}</Button>
                </a>
              </div>
            </Card>
          ) : (
            <div className="h-full flex items-center justify-center text-text-muted font-inter text-body-default border border-border-subtle rounded-lg">
              {t.dashboard.inbox.noSelected}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
