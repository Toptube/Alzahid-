import type { AppLocale } from '../i18n/languages';
import type { Localized8 } from '../types/scholars';

export function loc8(
  ar: string,
  en: string,
  fr: string,
  nl: string,
  de: string,
  tr: string,
  id: string,
  it: string,
  es?: string
): Localized8 {
  return { ar, en, es: es || en, fr, nl, de, tr, id, it };
}

export function pickLoc8(map: Localized8, locale: AppLocale): string {
  return map[locale] || map.en || map.ar;
}
