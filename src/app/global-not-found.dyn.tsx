import './globals.css';
import type { Metadata } from 'next';
import ThmanyahHead from '@/components/ThmanyahHead';
import NotFoundView from '@/components/NotFoundView';
import { loadNotFoundTexts } from '@/lib/notfound';

// Any address outside /ar/ and /en/ (e.g. /something): the same 404 as inside the site (next.config.mjs →
// experimental.globalNotFound; the server build only)
export const metadata: Metadata = { title: '404 — ClearUp', robots: { index: false, follow: false } };

export default async function GlobalNotFound() {
  const t = await loadNotFoundTexts();
  return (
    <html lang="ar" dir="rtl">
      <head><ThmanyahHead /></head>
      <body><NotFoundView first="ar" t={t} /></body>
    </html>
  );
}
