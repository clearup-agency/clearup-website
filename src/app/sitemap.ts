import type { MetadataRoute } from 'next';
import { LANGS } from '@/content';
import { fetchRaw, fetchSitemapData } from '@/lib/cms';
import { allDepartments } from '@/lib/dept-override';
import { abs, langPath } from '@/lib/seo';
import { DEPARTMENTS } from '@/content/departments';
import { deptSlug } from '@/lib/departments';

// /sitemap.xml — every page in Arabic and English, each with its hreflang twins (ar, en, x-default).
// Refreshed with the content (the admin's «حفظ ونشر» clears the "content" cache tag) and at most hourly.
export const revalidate = 3600;
export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { settingsUpdated, pages } = await fetchSitemapData();
  // the five «الحلول» department pages (Nov 29, 2026): their text is the admin's «صفحة قسم» section (else the bundled text), so lastmod = their own updatedAt
  const depts = allDepartments(DEPARTMENTS, (await fetchRaw()).page?.sections).map((d) => ({ slug: deptSlug(d), updated: undefined as string | undefined, own: d.updatedAt + 'T00:00:00Z' }));
  const ordered = [...pages.map((p) => ({ ...p, own: undefined as string | undefined })), ...depts]
    .sort((a, b) => (a.slug === 'home' ? -1 : b.slug === 'home' ? 1 : a.slug.localeCompare(b.slug)));
  return ordered.flatMap((p) => {
    const times = (p.own ? [p.own] : [p.updated, settingsUpdated]).filter(Boolean).map((t) => new Date(t as string).getTime());
    const lastModified = times.length ? new Date(Math.max(...times)) : new Date();
    const languages = {
      ...Object.fromEntries(LANGS.map((l) => [l, abs(langPath(l, p.slug))])),
      'x-default': abs(langPath('ar', p.slug)),
    };
    return LANGS.map((lang) => ({
      url: abs(langPath(lang, p.slug)),
      lastModified,
      changeFrequency: 'weekly' as const,
      priority: p.slug === 'home' ? 1 : 0.7,
      alternates: { languages },
    }));
  });
}
