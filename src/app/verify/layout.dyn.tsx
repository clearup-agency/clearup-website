import type { Metadata, Viewport } from 'next';
import '../globals.css';
import { buildView, fetchRaw } from '@/lib/cms';
import { googleFontHref, pageFont, themeCss } from '@/lib/theme';
import { fetchGoogleCss } from '@/lib/fonts-server';
import { SITE_URL } from '@/lib/seo';
import ThmanyahHead from '@/components/ThmanyahHead';

/* /verify's own root layout (Arabic RTL, like the certificate it verifies): the site's font and
   theme tokens, so the page a QR opens looks exactly like the rest of ClearUp. */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'التحقق من شهادة — ClearUp',
  description: 'تحقّق من صحة شهادة تدريب صادرة عن ClearUp برقمها المطبوع بجانب رمز QR.',
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/brand/mark.svg', type: 'image/svg+xml' }] },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#4B1086', width: 'device-width', initialScale: 1 };

export default async function VerifyRoot({ children }: { children: React.ReactNode }) {
  const view = buildView(await fetchRaw(), 'ar');
  const css = themeCss(view);
  const gf = googleFontHref(view);
  const thm = pageFont(view).kind === 'preset' && (pageFont(view) as { id: string }).id === 'thmanyah';
  const gcss = gf && !thm ? await fetchGoogleCss(gf) : null;
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {thm ? <ThmanyahHead /> : gf ? (
          <>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
            {gcss ? <style id="cms-font" dangerouslySetInnerHTML={{ __html: gcss }} /> : <link rel="stylesheet" href={gf} />}
          </>
        ) : null}
        {css && <style id="cms-theme" dangerouslySetInnerHTML={{ __html: css }} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
