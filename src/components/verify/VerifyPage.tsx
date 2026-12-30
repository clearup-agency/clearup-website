import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { buildView, fetchRaw } from '@/lib/cms';
import { SITE_URL } from '@/lib/seo';
import { lookupCertificate, verifyRateLimited } from '@/lib/certificates';
import { normalizeCertificateCode } from '@/lib/certificate-code';
import { dicts, type Lang } from '@/content';
import { CertificateError, CertificateIdle, CertificateNotFound, CertificateView } from './VerifyView';

/* Shared by /verify/<code> (Arabic, what the QR opens) and /en/verify/<code> (English LTR):
   one lookup, four states — valid / not found / technical error / idle code entry. */

async function siteDict(lang: Lang, code?: string) {
  const d = buildView(await fetchRaw(), lang).base;
  const other = lang === 'ar' ? 'en' : 'ar';
  // the language switch keeps the same certificate (or the idle entry page)
  const switchHref = code ? `/${other}/verify/${code}/` : `/${other}/verify/`;
  return { ...d, nav: { ...d.nav, switchHref, current: undefined } };
}

export async function verifyMetadata(lang: Lang, rawCode: string): Promise<Metadata> {
  const v = dicts[lang].verify;
  const result = await lookupCertificate(rawCode);
  if (result.status !== 'found') return { title: v.metaTitle, robots: { index: false, follow: false } };
  const { cert } = result;
  const title = v.certTitle.replace('{name}', cert.studentName);
  const description = v.certDesc.replace('{course}', cert.courseName).replace('{code}', cert.code);
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { type: 'website', siteName: 'ClearUp', title, description, locale: lang === 'ar' ? 'ar_AR' : 'en_US', images: [{ url: '/brand/og-ar.jpg', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/brand/og-ar.jpg'] },
  };
}

export async function VerifyCodePage({ lang, rawCode }: { lang: Lang; rawCode: string }) {
  const entered = decodeURIComponent(rawCode ?? '');
  const h = await headers();
  const ip = (h.get('x-forwarded-for')?.split(',')[0] || h.get('x-real-ip') || 'local').trim();
  // rate limited = a technical refusal, shown as such — never as «not found»
  const result = verifyRateLimited(ip) ? { status: 'error' as const } : await lookupCertificate(entered);
  const shown = normalizeCertificateCode(entered) ?? entered.toUpperCase().slice(0, 24);
  const d = await siteDict(lang, normalizeCertificateCode(entered) ?? undefined);
  if (result.status === 'error') return <CertificateError d={d} lang={lang} entered={shown} />;
  if (result.status === 'not-found') return <CertificateNotFound d={d} lang={lang} entered={shown} />;
  let host = 'clearupagency.com';
  try { host = new URL(SITE_URL).host; } catch { /* keep the printed domain */ }
  return <CertificateView d={d} lang={lang} cert={result.cert} siteHost={host} />;
}

export async function VerifyIdlePage({ lang }: { lang: Lang }) {
  const d = await siteDict(lang);
  return <CertificateIdle d={d} lang={lang} />;
}
