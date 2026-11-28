import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useI18n } from '../i18n/I18nContext';
import { LanguageToggle } from './LanguageToggle';
import { useAnnouncement } from '../context/AnnouncementContext';
import { ease, dur, prefersReducedMotion } from '../motion/tokens';

export const Header: React.FC = () => {
  const { t } = useI18n();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { banner, isVisible } = useAnnouncement();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    gsap.fromTo(
      el,
      { opacity: 0, y: reduced ? 0 : -24 },
      { opacity: 1, y: 0, duration: reduced ? dur.fast : dur.base, ease: ease.out }
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/classes', label: t.nav.classes },
    { href: '/training', label: t.nav.training },
    { href: '/membership', label: t.nav.membership },
    { href: '/gym', label: t.nav.gym },
    { href: '/visit', label: t.nav.visit },
    { href: '/faq', label: t.nav.faq },
  ];

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <>
      {/* Announcement Banner */}
      {isVisible && banner && (
        <div className="bg-accent text-text-primary text-center py-2 px-4 text-body-sm font-inter font-medium">
          {banner}
        </div>
      )}

      <header
        ref={headerRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-canvas/95 backdrop-blur-md border-b border-border-subtle'
            : 'bg-transparent'
        } ${isVisible && banner ? 'top-9' : 'top-0'}`}
      >
        <div className="container-max">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="8.5" width="3" height="5" rx="1" fill="white"/>
                  <rect x="18" y="8.5" width="3" height="5" rx="1" fill="white"/>
                  <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                  <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="white"/>
                  <rect x="6.5" y="10" width="9" height="2" rx="1" fill="white"/>
                </svg>
              </div>
              <div>
                <span className="font-barlow font-bold uppercase text-headline-sm text-text-primary tracking-wider leading-none block">Iramis</span>
                <span className="font-barlow text-body-sm text-accent uppercase tracking-widest leading-none block">GYM</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`font-inter text-body-sm font-medium transition-colors duration-150 hover:text-accent ${
                    isActive(link.href) ? 'text-accent' : 'text-text-muted'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="hidden lg:flex items-center gap-4">
              <LanguageToggle />
              <Link
                to="/membership"
                className="btn-primary text-body-sm"
              >
                {t.nav.joinNow}
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 text-text-muted hover:text-text-primary"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileOpen && (
          <div className="lg:hidden bg-canvas/98 backdrop-blur-md border-t border-border-subtle">
            <div className="container-max py-4 flex flex-col gap-2">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`py-3 px-4 rounded-lg font-inter text-body-default font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-accent/10 text-accent'
                      : 'text-text-muted hover:bg-surface-high hover:text-text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-border-subtle mt-2">
                <LanguageToggle />
                <Link to="/membership" className="btn-primary text-body-sm">
                  {t.nav.joinNow}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
