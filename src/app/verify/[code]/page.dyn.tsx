import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { buildView, fetchRaw } from '@/lib/cms';
import { SITE_URL } from '@/lib/seo';
import { findCertificate, verifyRateLimited } from '@/lib/certificates';
import { normalizeCertificateCode } from '@/lib/certificate-code';
import { CertificateNotFound, CertificateView } from '@/components/verify/VerifyView';

export const dynamic = 'force-dynamic';

/* /verify/<code> — what a certificate's QR opens. Public, no sign-in, never indexed:
   a real code shows the certificate; anything else shows «لم نجد شهادة بهذا الرقم»
   with a field to type the code again. No visitor data is shown or stored. */

async function siteDict() {
  return buildView(await fetchRaw(), 'ar').base;
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const cert = await findCertificate((await params).code);
  if (!cert) return { title: 'التحقق من شهادة — ClearUp', robots: { index: false, follow: false } };
  const title = `شهادة ${cert.studentName} — ClearUp`;
  const description = `${cert.courseName} · شهادة صحيحة ومعتمدة من ClearUp (${cert.code})`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { type: 'website', siteName: 'ClearUp', title, description, locale: 'ar_AR', images: [{ url: '/brand/og-ar.jpg', width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: ['/brand/og-ar.jpg'] },
  };
}

export default async function VerifyCertificate({ params }: { params: Promise<{ code: string }> }) {
  const entered = decodeURIComponent((await params).code ?? '');
  const h = await headers();
  const ip = (h.get('x-forwarded-for')?.split(',')[0] || h.get('x-real-ip') || 'local').trim();
  const cert = verifyRateLimited(ip) ? null : await findCertificate(entered);
  const d = await siteDict();
  if (!cert) return <CertificateNotFound d={d} entered={normalizeCertificateCode(entered) ?? entered.toUpperCase().slice(0, 24)} />;
  let host = 'clearupagency.com';
  try { host = new URL(SITE_URL).host; } catch { /* keep the printed domain */ }
  return <CertificateView d={d} cert={cert} siteHost={host} />;
}
