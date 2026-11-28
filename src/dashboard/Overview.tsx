import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';

const metrics = [
  { key: 'activeMembers', value: '—', color: 'text-accent', icon: '👥' },
  { key: 'monthClasses', value: '—', color: 'text-emerald', icon: '📅' },
  { key: 'bootCampSpots', value: '—', color: 'text-amber', icon: '⚡' },
  { key: 'newInquiries', value: '3', color: 'text-accent', icon: '📬' },
];

const activity = [
  { type: 'inquiry', text: 'New inquiry from Kevin Ortiz', time: '2 min ago', badge: 'orange' as const },
  { type: 'inquiry', text: 'Inquiry from Sofia Martinez marked Open', time: '25 min ago', badge: 'green' as const },
  { type: 'member', text: 'Daniela Cruz joined — Open Gym Access', time: '1 hr ago', badge: 'green' as const },
  { type: 'announcement', text: 'Banner updated: Holiday hours notice', time: '3 hr ago', badge: 'muted' as const },
  { type: 'inquiry', text: 'Inquiry from Marcus Johnson closed', time: '5 hr ago', badge: 'muted' as const },
];

export const Overview: React.FC = () => {
  const { t } = useI18n();

  return (
    <div className="p-8">
      <div className="mb-10">
        <h1 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-1">
          {t.dashboard.overview.title}
        </h1>
        <p className="text-text-muted font-inter text-body-sm">Iramis Gym · Miami, FL</p>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {metrics.map(m => (
          <Card key={m.key} className="p-6">
            <div className="text-2xl mb-3">{m.icon}</div>
            <div className={`font-barlow font-bold text-metric-numeral leading-none ${m.color} mb-2`}>
              {m.value}
            </div>
            <p className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest text-xs">
              {t.dashboard.overview[m.key as keyof typeof t.dashboard.overview]}
            </p>
          </Card>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {[
          { href: '/dashboard/inbox', label: 'Manage Inquiries', icon: '📬', count: '3 new' },
          { href: '/dashboard/roster', label: 'Boot Camp Roster', icon: '⚡', count: 'SAT 8AM' },
          { href: '/dashboard/announcements', label: 'Edit Banner', icon: '📢', count: 'Live' },
        ].map(item => (
          <Link key={item.href} to={item.href}>
            <Card hover className="p-6 flex items-center gap-4">
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <p className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest">{item.label}</p>
                <p className="text-text-muted text-body-sm font-inter mt-1">{item.count}</p>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8ACB3" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent activity */}
      <Card className="p-8">
        <h2 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-6">
          {t.dashboard.overview.recentActivity}
        </h2>
        <div className="space-y-4">
          {activity.map((item, i) => (
            <div key={i} className="flex items-start gap-4 py-3 border-b border-border-subtle last:border-0">
              <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
              <div className="flex-1">
                <p className="text-text-primary font-inter text-body-default">{item.text}</p>
                <p className="text-text-muted text-body-sm font-inter mt-1">{item.time}</p>
              </div>
              <Badge variant={item.badge}>{item.type.toUpperCase()}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
