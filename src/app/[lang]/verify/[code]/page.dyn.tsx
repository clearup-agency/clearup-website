import { VerifyCodePage, verifyMetadata } from '@/components/verify/VerifyPage';
import { LANGS, type Lang } from '@/content';

export const dynamic = 'force-dynamic';

type P = { params: Promise<{ lang: string; code: string }> };
const asLang = (l: string): Lang => ((LANGS as string[]).includes(l) ? (l as Lang) : 'ar');

/* /en/verify/<code> — the English LTR twin of the QR page, same layout and identity. */
export async function generateMetadata({ params }: P) {
  const { lang, code } = await params;
  return verifyMetadata(asLang(lang), code);
}

export default async function VerifyCertificate({ params }: P) {
  const { lang, code } = await params;
  return <VerifyCodePage lang={asLang(lang)} rawCode={code} />;
}
