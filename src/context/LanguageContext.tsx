import React, { createContext, useContext, useState } from 'react';
import { translations, Translations } from '../data/translations';

export type Language = 'en' | 'mr' | 'hi';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof Translations) => string;
  trans: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LANGUAGE_STORAGE_KEY = 'agri_language_preference';

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (saved === 'mr' || saved === 'hi' || saved === 'en') {
        return saved;
      }
    } catch (e) {
      console.warn('Could not read language from localStorage:', e);
    }
    // Default to Marathi for Maharashtra & Indian farmers, easily toggleable to Hindi or English
    return 'mr';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    } catch (e) {
      console.warn('Could not save language to localStorage:', e);
    }
  };

  const trans = translations[language] || translations.mr;

  const t = (key: keyof Translations): string => {
    return trans[key] || translations.en[key] || (key as string);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, trans }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    const fallbackLang: Language = 'mr';
    const trans = translations[fallbackLang] || translations.mr;
    return {
      language: fallbackLang,
      setLanguage: () => {},
      t: (key: keyof Translations) => trans[key] || translations.en[key] || (key as string),
      trans,
    };
  }
  return context;
};

