import { VerifyIdlePage } from '@/components/verify/VerifyPage';

export const dynamic = 'force-dynamic';

/* /verify — «التحقق من شهادة أخرى»: a neutral code-entry page, no error before anything is tried. */
export default function VerifyIndex() {
  return <VerifyIdlePage lang="ar" />;
}
