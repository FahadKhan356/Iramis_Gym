import React, { createContext, useContext, useState } from 'react';
import { en } from './en';
import { es } from './es';

export type Language = 'en' | 'es';

type I18nContextType = {
  lang: Language;
  t: typeof en;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
};

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  t: en,
  setLang: () => {},
  toggleLang: () => {},
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('en');

  const setLang = (l: Language) => setLangState(l);
  const toggleLang = () => setLangState(prev => prev === 'en' ? 'es' : 'en');

  const t = lang === 'en' ? en : es;

  return (
    <I18nContext.Provider value={{ lang, t, setLang, toggleLang }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
