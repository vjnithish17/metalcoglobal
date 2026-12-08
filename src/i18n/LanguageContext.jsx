import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from 'react';
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  STORAGE_KEY,
  getInitialLanguage,
  getTranslation,
  normalizeLanguageCode,
} from './index';

const LanguageContext = createContext(null);

function applyDocumentLanguage(code, dir) {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  const normalized = normalizeLanguageCode(code) || DEFAULT_LANGUAGE;
  if (html.getAttribute('lang') !== normalized) {
    html.setAttribute('lang', normalized);
  }
  if (html.getAttribute('dir') !== dir) {
    html.setAttribute('dir', dir);
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    const initial = getInitialLanguage();
    const meta = getTranslation(initial).meta;
    applyDocumentLanguage(initial, meta.dir || 'ltr');
    return initial;
  });

  const t = useMemo(() => getTranslation(language), [language]);
  const dir = t.meta?.dir || 'ltr';
  const isRtl = dir === 'rtl';

  useLayoutEffect(() => {
    applyDocumentLanguage(language, dir);
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage write errors in private contexts
    }
  }, [language, dir]);

  const setLanguage = useCallback((nextCode) => {
    const normalized = normalizeLanguageCode(nextCode);
    if (!normalized) return;
    const nextDir = getTranslation(normalized).meta?.dir || 'ltr';
    applyDocumentLanguage(normalized, nextDir);
    try {
      window.localStorage.setItem(STORAGE_KEY, normalized);
    } catch {
      // Ignore storage write errors in private contexts
    }
    setLanguageState(normalized);
  }, []);

  const getProductCopy = useCallback(
    (product) => {
      if (!product) return null;
      const localized = t.productsData?.[product.id];
      if (!localized) return product;
      return {
        ...product,
        title: localized.title || product.title,
        categoryLabel: localized.categoryLabel || product.categoryLabel,
        form: localized.form || product.form,
        shortDescription: localized.shortDescription || product.shortDescription,
        overview: localized.overview || product.overview,
        highlights: localized.highlights?.length ? localized.highlights : product.highlights,
      };
    },
    [t]
  );

  const getIndustryCopy = useCallback(
    (industry) => {
      if (!industry) return null;
      const localized = t.industriesData?.[industry.id];
      if (!localized) return industry;
      return {
        ...industry,
        name: localized.name || industry.name,
        tagline: localized.tagline || industry.tagline,
        description: localized.description || industry.description,
      };
    },
    [t]
  );

  const value = useMemo(
    () => ({
      language,
      defaultLanguage: DEFAULT_LANGUAGE,
      setLanguage,
      t,
      dir,
      isRtl,
      languages: LANGUAGES,
      currentLanguage: LANGUAGES.find((item) => item.code === language) || LANGUAGES[0],
      getProductCopy,
      getIndustryCopy,
    }),
    [language, setLanguage, t, dir, isRtl, getProductCopy, getIndustryCopy]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
