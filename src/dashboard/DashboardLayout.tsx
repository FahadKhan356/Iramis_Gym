import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

const navItems = [
  { href: '/dashboard', label: 'overview', end: true, icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
    </svg>
  )},
  { href: '/dashboard/inbox', label: 'inbox', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/>
      <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>
    </svg>
  )},
  { href: '/dashboard/roster', label: 'classes', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )},
  { href: '/dashboard/announcements', label: 'announcements', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
      <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
    </svg>
  )},
  { href: '/dashboard/memberships', label: 'memberships', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>
    </svg>
  )},
  { href: '/dashboard/content', label: 'content', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  )},
];

export const DashboardLayout: React.FC = () => {
  const { t } = useI18n();
  const navigate = useNavigate();

  const handleLogout = () => navigate('/dashboard/login');

  return (
    <div className="min-h-screen bg-canvas flex">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-surface-lowest border-r border-border-subtle flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="1" y="8.5" width="3" height="5" rx="1" fill="white"/>
                <rect x="18" y="8.5" width="3" height="5" rx="1" fill="white"/>
                <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                <rect x="6.5" y="10" width="9" height="2" rx="1" fill="white"/>
              </svg>
            </div>
            <div>
              <span className="font-barlow font-bold uppercase text-headline-sm text-text-primary tracking-wider leading-none block">Iramis</span>
              <span className="font-barlow text-body-sm text-accent uppercase tracking-widest leading-none block">ADMIN</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.href}
              to={item.href}
              end={'end' in item ? item.end : false}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg font-inter text-body-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-accent/15 text-accent'
                    : 'text-text-muted hover:bg-surface-high hover:text-text-primary'
                }`
              }
            >
              {item.icon}
              {t.dashboard.nav[item.label as keyof typeof t.dashboard.nav]}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border-subtle">
          <div className="flex items-center gap-3 mb-4 px-4">
            <div className="w-8 h-8 rounded-full bg-surface-high flex items-center justify-center">
              <span className="font-barlow font-bold text-body-sm text-text-muted">A</span>
            </div>
            <div>
              <p className="text-text-primary text-body-sm font-inter font-semibold leading-none">Admin</p>
              <p className="text-text-muted text-body-sm font-inter leading-none mt-1">Iramis Gym</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2 rounded-lg text-text-muted hover:bg-surface-high hover:text-text-primary text-body-sm font-inter transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            {t.dashboard.nav.logout}
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};
