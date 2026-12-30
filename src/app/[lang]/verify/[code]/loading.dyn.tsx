import { buildView, fetchRaw } from '@/lib/cms';
import { CertificateLoading } from '@/components/verify/VerifyView';

/* Skeleton while the certificate is looked up. The [lang] layout already set lang/dir;
   copy follows the page language through the dictionary (English here is the twin route). */
export default async function Loading() {
  const d = buildView(await fetchRaw(), 'en').base;
  return <CertificateLoading d={d} />;
}
