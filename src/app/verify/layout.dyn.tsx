import type { Metadata, Viewport } from 'next';
import RootLayout from '../[lang]/layout.shared';
import { SITE_URL } from '@/lib/seo';
import { dicts } from '@/content';

/* /verify's own root layout: the site's shared root layout pinned to Arabic RTL (like the
   certificate it verifies) — same font, theme tokens and shell as the rest of ClearUp. */

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: dicts.ar.verify.metaTitle,
  description: dicts.ar.verify.metaDesc,
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }, { url: '/brand/mark.svg', type: 'image/svg+xml' }] },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#4B1086', width: 'device-width', initialScale: 1 };

export default function VerifyRoot({ children }: { children: React.ReactNode }) {
  return <RootLayout params={Promise.resolve({ lang: 'ar' })}>{children}</RootLayout>;
}
