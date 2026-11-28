import React from 'react';
import { useI18n } from '../i18n/I18nContext';

export const LanguageToggle: React.FC = () => {
  const { lang, toggleLang } = useI18n();

  return (
    <button
      onClick={toggleLang}
      className="flex items-center bg-surface-high rounded-full border border-border-subtle overflow-hidden text-body-sm font-inter font-medium"
      aria-label="Toggle language"
    >
      <span
        className={`px-3 py-1 transition-colors duration-200 ${
          lang === 'en' ? 'bg-accent text-text-primary' : 'text-text-muted hover:text-text-primary'
        }`}
      >
        EN
      </span>
      <span
        className={`px-3 py-1 transition-colors duration-200 ${
          lang === 'es' ? 'bg-accent text-text-primary' : 'text-text-muted hover:text-text-primary'
        }`}
      >
        ES
      </span>
    </button>
  );
};
