import en from './en.json';
import ur from './ur.json';
import type { SupportedLocale } from '../types/tenant.js';

export type TranslationDict = typeof en;

export const dictionaries: Record<SupportedLocale, TranslationDict> = {
  en,
  ur,
};

/**
 * Returns text direction ('ltr' | 'rtl') for a supported locale.
 */
export function getDirection(locale: SupportedLocale): 'ltr' | 'rtl' {
  return locale === 'ur' ? 'rtl' : 'ltr';
}
