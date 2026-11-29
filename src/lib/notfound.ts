/* The 404 page's texts: the bundled wording, with whatever the admin changed (site settings → notFound).
   Pure helper plus one reader; an empty or missing field keeps the bundled text. */
import type { Raw } from './view';

export type NfKey = 'title' | 'body' | 'home' | 'work' | 'book';
export type NfL = { ar: string; en: string };
export type NfTexts = Record<NfKey, NfL>;

export const NF_DEFAULT: NfTexts = {
  title: { ar: 'هذه الصفحة غير موجودة.', en: 'This page doesn’t exist.' },
  body: { ar: 'ربما تغيّر الرابط أو حُذفت الصفحة. ابدأ من هنا:', en: 'The link may have changed or the page was removed. Start here:' },
  home: { ar: 'الرئيسية', en: 'Home' },
  work: { ar: 'أعمالنا', en: 'Our work' },
  book: { ar: 'احجز مكالمة مجانية', en: 'Book a free call' },
};

export function notFoundTexts(settings: Raw | null | undefined): NfTexts {
  const raw = (settings?.notFound ?? {}) as Raw;
  const out = {} as NfTexts;
  for (const k of Object.keys(NF_DEFAULT) as NfKey[]) {
    const v = (raw?.[k] ?? {}) as Raw;
    const pick = (l: 'ar' | 'en') => (typeof v[l] === 'string' && v[l].trim() ? (v[l] as string) : NF_DEFAULT[k][l]);
    out[k] = { ar: pick('ar'), en: pick('en') };
  }
  return out;
}

export async function loadNotFoundTexts(): Promise<NfTexts> {
  try {
    const { fetchRaw } = await import('./cms');
    return notFoundTexts((await fetchRaw()).settings);
  } catch {
    return NF_DEFAULT;
  }
}
