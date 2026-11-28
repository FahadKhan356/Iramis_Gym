import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { Button } from '../components/Button';

export const NotFound: React.FC = () => {
  const { t } = useI18n();
  return (
    <div className="bg-canvas min-h-screen flex items-center justify-center pt-16">
      <div className="text-center px-6">
        {/* Giant 404 */}
        <div className="relative mb-8">
          <span className="font-barlow font-bold text-[180px] md:text-[240px] text-surface-low leading-none select-none">
            {t.notFound.code}
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
              <svg width="32" height="32" viewBox="0 0 22 22" fill="none">
                <rect x="1" y="8.5" width="3" height="5" rx="1" fill="#FF5A1F"/>
                <rect x="18" y="8.5" width="3" height="5" rx="1" fill="#FF5A1F"/>
                <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="#FF5A1F"/>
                <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="#FF5A1F"/>
                <rect x="6.5" y="10" width="9" height="2" rx="1" fill="#FF5A1F"/>
              </svg>
            </div>
          </div>
        </div>

        <h1 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-4">
          {t.notFound.headline}
        </h1>
        <p className="text-text-muted text-body-lg font-inter max-w-md mx-auto mb-10">
          {t.notFound.sub}
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/">
            <Button variant="pill" size="lg">{t.notFound.cta}</Button>
          </Link>
          <Link to="/classes">
            <Button variant="secondary" size="lg">{t.nav.classes}</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
