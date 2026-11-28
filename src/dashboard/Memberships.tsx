import React, { useState } from 'react';
import { membersData, type Member } from '../data/mockData';
import { useI18n } from '../i18n/I18nContext';

type PlanFilter = 'all' | 'Open Gym Access' | 'Barbell Club' | 'Elite';
type StatusFilter = 'all' | 'active' | 'inactive';

export const Memberships: React.FC = () => {
  const { t } = useI18n();
  const [planFilter, setPlanFilter] = useState<PlanFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  const filtered = membersData.filter((m) => {
    const planOk = planFilter === 'all' || m.plan === planFilter;
    const statusOk = statusFilter === 'all' || m.status === statusFilter;
    return planOk && statusOk;
  });

  const planBadgeClass = (plan: Member['plan']) => {
    switch (plan) {
      case 'Elite': return 'badge-orange';
      case 'Barbell Club': return 'badge-green';
      default: return 'badge-muted';
    }
  };

  const activeCount = membersData.filter((m) => m.status === 'active').length;

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-barlow font-bold text-3xl text-text-primary tracking-widest uppercase">
          {t.dashboard.memberships.title}
        </h1>
        <p className="text-text-muted text-sm mt-1">
          {activeCount} active members · {membersData.length} total
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {(['Open Gym Access', 'Barbell Club', 'Elite'] as const).map((plan) => {
          const count = membersData.filter((m) => m.plan === plan && m.status === 'active').length;
          return (
            <div key={plan} className="card-base p-4">
              <p className="text-text-muted text-xs uppercase tracking-wider font-barlow">{plan}</p>
              <p className="font-barlow font-bold text-2xl text-text-primary mt-1">{count}</p>
              <p className="text-text-muted text-xs">active</p>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        {(['all', 'Open Gym Access', 'Barbell Club', 'Elite'] as const).map((p) => (
          <button
            key={p}
            onClick={() => setPlanFilter(p)}
            className={`px-3 py-1.5 rounded-full text-xs font-barlow font-bold uppercase tracking-wider border transition-colors ${
              planFilter === p
                ? 'bg-accent text-white border-accent'
                : 'border-border-subtle text-text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {p === 'all' ? 'All Plans' : p}
          </button>
        ))}
        <div className="w-px bg-border-subtle mx-1 self-stretch" />
        {(['all', 'active', 'inactive'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-barlow font-bold uppercase tracking-wider border transition-colors ${
              statusFilter === s
                ? 'bg-accent text-white border-accent'
                : 'border-border-subtle text-text-muted hover:border-accent hover:text-accent'
            }`}
          >
            {s === 'all' ? 'All Status' : s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="card-base overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border-subtle">
              <th className="text-left text-text-muted text-xs uppercase tracking-widest font-barlow font-normal px-4 py-3">
                {t.dashboard.memberships.member}
              </th>
              <th className="text-left text-text-muted text-xs uppercase tracking-widest font-barlow font-normal px-4 py-3">
                {t.dashboard.memberships.plan}
              </th>
              <th className="text-left text-text-muted text-xs uppercase tracking-widest font-barlow font-normal px-4 py-3">
                {t.dashboard.memberships.status}
              </th>
              <th className="text-left text-text-muted text-xs uppercase tracking-widest font-barlow font-normal px-4 py-3">
                {t.dashboard.memberships.joined}
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((member, idx) => (
              <tr
                key={member.id}
                className={`border-b border-border-subtle/50 hover:bg-border-subtle/20 transition-colors ${
                  idx % 2 === 0 ? '' : 'bg-white/[0.015]'
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-barlow font-bold text-sm flex-shrink-0">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-text-primary font-medium">{member.name}</p>
                      <p className="text-text-muted text-xs">{member.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`badge text-xs ${planBadgeClass(member.plan)}`}>
                    {member.plan}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase tracking-wider ${
                      member.status === 'active' ? 'text-emerald' : 'text-text-muted'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        member.status === 'active' ? 'bg-emerald' : 'bg-text-muted'
                      }`}
                    />
                    {member.status === 'active'
                      ? t.dashboard.memberships.active
                      : t.dashboard.memberships.inactive}
                  </span>
                </td>
                <td className="px-4 py-3 text-text-muted text-xs">
                  {new Date(member.joinedDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="py-12 text-center text-text-muted font-barlow">
            No members match the selected filters.
          </div>
        )}
      </div>
    </div>
  );
};
