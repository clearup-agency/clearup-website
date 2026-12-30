import { VerifyIdlePage } from '@/components/verify/VerifyPage';
import { LANGS, type Lang } from '@/content';

export const dynamic = 'force-dynamic';

/* /en/verify (and /ar/verify) — neutral code entry in that language. The QR itself opens /verify/<code>. */
export default async function VerifyIndex({ params }: { params: Promise<{ lang: string }> }) {
  const given = (await params).lang;
  const lang: Lang = (LANGS as string[]).includes(given) ? (given as Lang) : 'ar';
  return <VerifyIdlePage lang={lang} />;
}
