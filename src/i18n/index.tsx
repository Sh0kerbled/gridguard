import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { kz } from './kz';
import { ru } from './ru';
import { en } from './en';
import type { Language, TranslationSchema } from './types';

export type { Language, TranslationSchema };

const STORAGE_KEY = 'gridguard_lang';

const dictionaries: Record<Language, TranslationSchema> = {
  kz,
  ru,
  en,
};

function isValidLang(value: string | null): value is Language {
  return value === 'kz' || value === 'ru' || value === 'en';
}

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'kz';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isValidLang(queryLang)) {
    return queryLang;
  }

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLang(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }

  return 'kz';
}

interface I18nContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationSchema;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  const setLang = (next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API errors
    }
  };

  const t = dictionaries[lang];

  useEffect(() => {
    document.documentElement.lang = t.meta.langAttr;
    document.title = t.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', t.meta.description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', t.meta.ogTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', t.meta.ogDescription);
    }
  }, [t]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
