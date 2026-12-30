import { buildView, fetchRaw } from '@/lib/cms';
import { CertificateLoading } from '@/components/verify/VerifyView';

/* Shown while the certificate is being looked up: the same band and card, as a skeleton. */
export default async function Loading() {
  const d = buildView(await fetchRaw(), 'ar').base;
  return <CertificateLoading d={d} />;
}
