import type { Raw } from '@/lib/view';

/** The small helpers every content block reads its data with (one copy, Dec 7, 2026). */
export type L = 'ar' | 'en';
export const str = (v: unknown): string => (typeof v === 'string' ? v : '');
export const list = <T = Raw>(v: unknown): T[] => (Array.isArray(v) ? (v.filter(Boolean) as T[]) : []);
/** "/contact/?focus=x#book" → "/ar/contact/?focus=x#book"; "#faq" and full URLs as written. */
export const vh = (h: unknown, lang: string): string => {
  const s = str(h).trim();
  return s.startsWith('/') ? `/${lang}${s}` : s || '#';
};
export const fill = (t: string, vars: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
/** The arrow that points «forward» in a language's reading direction: left in Arabic (right-to-left), right in English. */
export const fwdArrow = (lang: string) => (lang === 'ar' ? '←' : '→');
export const backArrow = (lang: string) => (lang === 'ar' ? '→' : '←');
