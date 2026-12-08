import en from './translations/en';
import hi from './translations/hi';
import ta from './translations/ta';
import kn from './translations/kn';
import te from './translations/te';
import ml from './translations/ml';
import mr from './translations/mr';
import gu from './translations/gu';
import bn from './translations/bn';
import ar from './translations/ar';

export const DEFAULT_LANGUAGE = 'en';
export const STORAGE_KEY = 'metalco_language';

export const TRANSLATIONS = {
  en,
  hi,
  ta,
  kn,
  te,
  ml,
  mr,
  gu,
  bn,
  ar,
};

export const LANGUAGES = Object.entries(TRANSLATIONS).map(([key, entry]) => ({
  code: key,
  badge: entry.meta.code || key.toUpperCase(),
  name: entry.meta.name,
  nativeName: entry.meta.nativeName,
  dir: entry.meta.dir || 'ltr',
}));

export function normalizeLanguageCode(code) {
  if (!code || typeof code !== 'string') return '';
  const cleaned = code.trim().toLowerCase();
  if (Object.prototype.hasOwnProperty.call(TRANSLATIONS, cleaned)) {
    return cleaned;
  }
  const base = cleaned.split(/[-_]/)[0];
  return Object.prototype.hasOwnProperty.call(TRANSLATIONS, base) ? base : '';
}

export function isSupportedLanguage(code) {
  return Boolean(normalizeLanguageCode(code));
}

export function getInitialLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const normalized = normalizeLanguageCode(saved);
    if (normalized) return normalized;
  } catch {
    // Ignore storage access restrictions
  }
  return DEFAULT_LANGUAGE;
}

export function getTranslation(code) {
  const normalized = normalizeLanguageCode(code) || DEFAULT_LANGUAGE;
  return TRANSLATIONS[normalized] || TRANSLATIONS[DEFAULT_LANGUAGE];
}
