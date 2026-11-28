import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

export const Footer: React.FC = () => {
  const { t } = useI18n();

  const links = [
    { href: '/', label: t.nav.home },
    { href: '/classes', label: t.nav.classes },
    { href: '/training', label: t.nav.training },
    { href: '/membership', label: t.nav.membership },
    { href: '/gym', label: t.nav.gym },
    { href: '/visit', label: t.nav.visit },
    { href: '/faq', label: t.nav.faq },
  ];

  return (
    <footer className="bg-surface-lowest border-t border-border-subtle pt-16 pb-24 lg:pb-16">
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="8.5" width="3" height="5" rx="1" fill="white"/>
                  <rect x="18" y="8.5" width="3" height="5" rx="1" fill="white"/>
                  <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                  <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                  <rect x="6.5" y="10" width="9" height="2" rx="1" fill="white"/>
                </svg>
              </div>
              <div>
                <span className="font-barlow font-bold uppercase text-headline-sm text-text-primary tracking-wider leading-none block">Iramis Gym</span>
                <span className="font-barlow text-body-sm text-accent uppercase tracking-widest leading-none block">Miami, FL</span>
              </div>
            </div>
            <p className="font-barlow font-bold uppercase text-label-caps text-accent tracking-widest mb-4">{t.footer.tagline}</p>
            <p className="text-text-muted text-body-sm font-inter mb-1">{t.footer.address}</p>
            <a href="tel:+17862912118" className="text-text-muted text-body-sm font-inter hover:text-accent transition-colors">{t.footer.phone}</a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest mb-4">{t.footer.links}</h4>
            <ul className="space-y-2">
              {links.map(link => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-text-muted text-body-sm font-inter hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8ACB3" strokeWidth="2" className="mt-0.5 shrink-0">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <p className="text-text-muted text-body-sm font-inter">2711 NW 17th Ave<br/>Miami, FL 33142</p>
              </div>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8ACB3" strokeWidth="2" className="shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.38 2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:+17862912118" className="text-text-muted text-body-sm font-inter hover:text-accent transition-colors">+1 786-291-2118</a>
              </div>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#A8ACB3" strokeWidth="2" className="shrink-0">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <p className="text-text-muted text-body-sm font-inter">Closes 10:30 PM daily</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-subtle pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-text-muted text-body-sm font-inter">{t.footer.legal}</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-text-muted text-body-sm font-inter hover:text-accent transition-colors">{t.footer.privacy}</a>
            <a href="#" className="text-text-muted text-body-sm font-inter hover:text-accent transition-colors">{t.footer.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
