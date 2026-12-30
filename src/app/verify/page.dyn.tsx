import { buildView, fetchRaw } from '@/lib/cms';
import { CertificateNotFound } from '@/components/verify/VerifyView';

export const dynamic = 'force-dynamic';

/* /verify — «التحقق من شهادة أخرى»: type the code printed next to the QR. */
export default async function VerifyIndex() {
  const d = buildView(await fetchRaw(), 'ar').base;
  return <CertificateNotFound d={d} entered="" />;
}
