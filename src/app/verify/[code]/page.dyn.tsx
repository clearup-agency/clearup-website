import { VerifyCodePage, verifyMetadata } from '@/components/verify/VerifyPage';

export const dynamic = 'force-dynamic';

/* /verify/<code> — what a certificate's QR opens (Arabic). English twin: /en/verify/<code>. */
export async function generateMetadata({ params }: { params: Promise<{ code: string }> }) {
  return verifyMetadata('ar', (await params).code);
}

export default async function VerifyCertificate({ params }: { params: Promise<{ code: string }> }) {
  return <VerifyCodePage lang="ar" rawCode={(await params).code} />;
}
