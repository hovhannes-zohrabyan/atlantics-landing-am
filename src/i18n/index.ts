import { en, type Dict } from './en';
import { hy } from './hy';
import { ru } from './ru';

export const locales = ['hy', 'en', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'hy';

const dicts: Record<Locale, Dict> = { hy, en, ru };

/** BCP-47 tags for <html lang>, hreflang and number formatting. */
export const localeTags: Record<Locale, string> = { hy: 'hy-AM', en: 'en', ru: 'ru' };

export function t(locale: Locale): Dict {
  return dicts[locale];
}

/** URL path of the home page in a given language. */
export function homePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`;
}

/** Prices use comma grouping (250,000) except in Russian (250 000). */
export function formatAmount(value: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'ru' ? 'ru' : 'en-US').format(value);
}
