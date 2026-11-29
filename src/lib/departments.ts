import type { Metadata } from 'next';
import type { Lang } from '@/content';
import { DEPARTMENTS, DEPT_COPY, type Dept, type L } from '@/content/departments';
import { abs, langPath, pageMetadata, SITE_URL } from './seo';
import type { Raw } from './view';

/* The department pages' rules in one pure module (the page, /sitemap.xml, /llms.txt and the tests share it):
   addresses, the «[…] = not filled yet» rule, the search title/description, and the JSON-LD graph. */

export const tx = (v: L, lang: Lang) => v[lang];
export const withName = (v: L, lang: Lang, d: Dept) => v[lang].replace('{name}', d.name[lang]);
/** «[…]» anywhere = a fact we haven't received yet */
export const isOpen = (s: string) => /\[[^\]]*\]/.test(s);
const openAny = (...v: L[]) => v.some((x) => isOpen(x.ar) || isOpen(x.en));

export const deptSlug = (d: Dept) => `programs/${d.slug}`;
export const deptPath = (lang: Lang, d: Dept) => langPath(lang, deptSlug(d));
export const deptNo = (d: Dept) => String(DEPARTMENTS.findIndex((x) => x.slug === d.slug) + 1).padStart(2, '0');

/** the figure is shown only when every part of it (value, label, source) is real; same for the quote */
export const shownStat = (d: Dept) => (d.stat && !openAny(d.stat.value, d.stat.label, d.stat.source) ? d.stat : null);
export const shownQuote = (d: Dept) => (d.quote && !openAny(d.quote.text, d.quote.name, d.quote.role, d.quote.org) ? d.quote : null);
/** the FAQ the page shows (all four) and the FAQ the structured data carries (only real answers) */
export const schemaFaq = (d: Dept, lang: Lang) => d.faq.filter((x) => !isOpen(x.q[lang]) && !isOpen(x.a[lang]));

/** ~155 characters from the summary, cut at a word */
export function deptDescription(d: Dept, lang: Lang): string {
  const s = d.summary[lang].replace(/\s+/g, ' ').trim();
  if (s.length <= 160) return s;
  const cut = s.slice(0, 154);
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), 120)).replace(/[،,:;\s]+$/, '') + '…';
}

export function deptTitle(d: Dept, lang: Lang) {
  return `${d.h1[lang]} | ${DEPT_COPY.brand[lang]}`;
}

export function deptMetadata(d: Dept, lang: Lang, settings: Raw): Metadata {
  const md = pageMetadata(lang, settings, { slug: deptSlug(d), description: deptDescription(d, lang) });
  const title = deptTitle(d, lang);
  return {
    ...md,
    title: { absolute: title },
    openGraph: { ...md.openGraph, title },
    twitter: { ...md.twitter, title } as Metadata['twitter'],
  };
}

/** Service + FAQPage + BreadcrumbList + WebPage, tied to the site's Organization (its full record is on every page
 *  of the site already, under SITE_URL/#organization — repeated here as a short node so this graph stands alone). */
export function deptJsonLd(d: Dept, lang: Lang): Raw {
  const url = abs(deptPath(lang, d));
  const org = { '@id': SITE_URL + '/#organization' };
  const description = d.summary[lang];
  const faq = schemaFaq(d, lang);
  const stat = shownStat(d);
  const crumbs = [
    { name: DEPT_COPY.home[lang], item: abs(langPath(lang)) },
    { name: DEPT_COPY.solutions[lang], item: abs(langPath(lang, 'programs')) },
    { name: d.name[lang], item: url },
  ];
  const graph: Raw[] = [
    { '@type': ['Organization', 'ProfessionalService'], ...org, name: 'ClearUp', alternateName: ['Clear Up', 'كلير أب'], url: abs(langPath(lang)) },
    {
      '@type': 'WebPage', '@id': url + '#webpage', url, name: d.h1[lang], description, inLanguage: lang,
      isPartOf: { '@id': SITE_URL + '/#website' }, publisher: org, about: { '@id': url + '#service' },
      breadcrumb: { '@id': url + '#breadcrumb' }, dateModified: d.updatedAt,
    },
    {
      '@type': 'Service', '@id': url + '#service', name: d.h1[lang], serviceType: d.name[lang], description, url,
      provider: org, inLanguage: lang,
      areaServed: [{ '@type': 'Place', name: lang === 'ar' ? 'غزة' : 'Gaza' }, { '@type': 'Country', name: lang === 'ar' ? 'فلسطين' : 'Palestine' }],
      audience: { '@type': 'Audience', audienceType: DEPT_COPY.audience[lang] },
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: withName(DEPT_COPY.hPrograms, lang, d),
        itemListElement: d.programs.map((p) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.name[lang], description: p.line[lang], provider: org } })),
      },
      ...(stat ? { additionalProperty: { '@type': 'PropertyValue', name: stat.label[lang], value: stat.value[lang] } } : {}),
    },
    { '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })) },
  ];
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage', '@id': url + '#faq', url, inLanguage: lang, isPartOf: { '@id': url + '#webpage' },
      mainEntity: faq.map((x) => ({ '@type': 'Question', name: x.q[lang], acceptedAnswer: { '@type': 'Answer', text: x.a[lang] } })),
    });
  }
  return JSON.parse(JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }));
}

/** every «[…]» still open, per department (the to-fill list) */
export function openFields(d: Dept): string[] {
  const out: string[] = [];
  const check = (where: string, v: L | undefined) => { if (v && isOpen(v.ar)) out.push(`${where}: ${v.ar}`); };
  if (d.stat) { check('النتيجة · الرقم', d.stat.value); check('النتيجة · الوصف', d.stat.label); check('النتيجة · المصدر', d.stat.source); }
  if (d.quote) { check('الاقتباس', d.quote.text); check('الاقتباس · الاسم', d.quote.name); check('الاقتباس · المنصب', d.quote.role); check('الاقتباس · المؤسسة', d.quote.org); }
  d.faq.forEach((x, i) => check(`سؤال ${i + 1} (${x.q.ar})`, x.a));
  return out;
}
