import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEPARTMENTS, deptBySlug } from '@/content/departments';
import { asLang, siteView } from '@/components/SitePage';
import { deptJsonLd, deptMetadata } from '@/lib/departments';
import { allDepartments, withOverride } from '@/lib/dept-override';
import { fetchRaw } from '@/lib/cms';
import { localize } from '@/lib/view';
import { ldJson } from '@/lib/geo';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import MobileBar from '@/components/MobileBar';
import ChatLauncher from '@/components/chat/ChatLauncher';
import DepartmentPage from '@/components/v3/DepartmentPage';

/* /<lang>/programs/<department>/ — the five «الحلول» departments, each its own page (Nov 29, 2026). The text is
   in src/content/departments.ts; the header, footer and chat come from the site's content like every page.
   Pre-rendered; refreshed hourly (and on «نشر») for the header/footer. Any other address here is a 404. */
export const revalidate = 3600;
export const dynamicParams = false;
export function generateStaticParams() {
  return DEPARTMENTS.map((d) => ({ dept: d.slug }));
}

type P = { params: Promise<{ lang: string; dept: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang: l, dept } = await params;
  const base = deptBySlug(dept);
  if (!base) return { title: 'ClearUp' };
  const d = withOverride(base, (await fetchRaw()).page?.sections);
  const lang = asLang(l);
  const view = await siteView(lang, 'services');
  return deptMetadata(d, lang, view.settings);
}

const aiReady = () => process.env.STATIC_EXPORT !== '1' && !!(process.env.GEMINI_API_KEY || process.env.GROQ_API_KEY);

export default async function Page({ params }: P) {
  const { lang: l, dept } = await params;
  const base = deptBySlug(dept);
  if (!base) notFound();
  // the text is the admin's («صفحة قسم» section) and falls back to the bundled text, field by field
  const rows = (await fetchRaw()).page?.sections;
  const d = withOverride(base, rows);
  const lang = asLang(l);
  // the Programs page's view: the header marks «الحلول», and the footer, links and chat are the site's own
  const view = await siteView(lang, 'services');
  // «أين يقف قسمك؟» (Dec 7, 2026): the AI page's removal test, opened on this department
  const lv = (rows as { _type?: string; hidden?: boolean }[] | undefined)?.find((x) => x?._type === 'aiLevelsSection' && !x.hidden);
  return (
    <>
      <script
        type="application/ld+json"
        // Service + FAQPage + BreadcrumbList for this department, tied to the site's Organization (src/lib/departments.ts)
        dangerouslySetInnerHTML={{ __html: ldJson(deptJsonLd(d, lang)) }}
      />
      <Nav d={view.base} />
      <main id="top" className="pg pg--dept">
        <DepartmentPage d={d} lang={lang} base={view.base} all={allDepartments(DEPARTMENTS, rows)} levels={lv ? localize(lv, lang) : null} />
      </main>
      <Footer d={view.base} />
      <Reveal />
      <MobileBar lang={lang} book={view.base.nav.ctaHref || view.ctx.links.contact} whatsapp={view.base.site.whatsapp} words={{ ...(view.base.footer as { book?: string; wa?: string }), book: view.base.nav.ctaShort || (view.base.footer as { book?: string }).book }} chatSide={view.chatbot.enabled ? view.chatbot.side : null} />
      <ChatLauncher bot={{ ...view.chatbot, ai: view.chatbot.ai && aiReady() }} />
    </>
  );
}
