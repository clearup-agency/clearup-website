import type { Lang } from '@/content';
import type { L } from '@/content/departments';
import type { Dict } from '@/lib/dict';
import type { Raw } from '@/lib/view';
import { DEPARTMENTS, DEPT_COPY, DEPT_SECTORS, type Dept } from '@/content/departments';
import { deptNo, deptPath, shownQuote, shownStat, tx, withName } from '@/lib/departments';
import { pagePath } from '@/lib/pages';
import Crumbs from '../pages/Crumbs';
import CtaBand from '../pages/CtaBand';
import { FaqList } from '../Faq';
import { Arrow } from '../Mark';
import { Ph } from './Ph';
import { MOTIFS } from './Blocks';
import AiLevels from './AiLevels';

/* One «الحلول» department as its own page (Nov 29, 2026 — the GEO brief): everything is in the server HTML (no
   tabs that hide text, the FAQ answers inside <details>), one H1, then H2 → H3 in order. Built from
   src/content/departments.ts. A «[…]» is a fact not received yet: shown as a striped «to fill» chip, except the
   figure and the quote, which wait (with their whole «results» block) until they are real.
   Dec 7, 2026 (approved board 8 — one structure for the six pages): the strip of departments 01–06 above the hero;
   before → after across the whole width; the problems as plain rows; NEW «أين يقف قسمك؟» = the AI page's removal
   test opened on this department (when it has that department); the steps as a timeline; the figure and quote on a
   dark band; the linked programmes as rows; who it suits; the questions; NEW «القسم التالي»; the closing band.
   The bands alternate white / light purple / dark, with the site's one section spacing. */

const NETWORK = MOTIFS.network;

export default function DepartmentPage({ d, lang, base, all = DEPARTMENTS, levels }: { d: Dept; lang: Lang; base: Dict; all?: Dept[]; levels?: Raw | null }) {
  const cp = (k: keyof typeof DEPT_COPY) => (d.copy as Record<string, L> | undefined)?.[k] ?? DEPT_COPY[k];
  const t = (k: keyof typeof DEPT_COPY) => tx(cp(k), lang);
  const n = (k: keyof typeof DEPT_COPY) => withName(cp(k), lang, d);
  const name = d.name[lang];
  const programs = pagePath(lang, 'services');
  const book = base.links?.book ?? pagePath(lang, 'contact') + '#book';
  const transform = `${pagePath(lang, 'contact')}?focus=${encodeURIComponent(name)}#book`;
  const stat = shownStat(d);
  const quote = shownQuote(d);
  const date = new Date(d.updatedAt + 'T12:00:00Z');
  const dateText = new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
  const at = all.findIndex((x) => x.slug === d.slug);
  const next = all.length > 1 ? all[(at + 1) % all.length] : null;
  const hasLevels = !!levels && Array.isArray(levels.depts) && (levels.depts as Raw[]).some((x) => x && x.slug === d.slug);
  const ar = lang === 'ar';
  return (
    <>
      <Crumbs items={[
        { label: t('home'), href: pagePath(lang, 'home') },
        { label: t('solutions'), href: programs },
        { label: name },
      ]} />

      {/* the six departments: real links, the current one marked */}
      <nav className="wrap dpage__tabs" aria-label={t('tabsLabel')}>
        <ul className="vdept__tabs">
          {all.map((x, i) => (
            <li key={x.slug}>
              <a className={'vdept__tab' + (x.slug === d.slug ? ' is-on' : '')} href={deptPath(lang, x)} aria-current={x.slug === d.slug ? 'page' : undefined}>
                <span className="vdept__i" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{x.name[lang]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* the same head as every service page (Dec 7, 2026 review: one look across the site) */}
      <section className="lhead lhead--motif dpage__head">
        <span className="lhead__motif lhead__motif--network" aria-hidden="true">{NETWORK}</span>
        <div className="wrap lhead__in">
          <p className="kicker"><span className="sq" aria-hidden="true" />{t('badge')} {deptNo(d)} · {name}</p>
          <h1 className="lhead__t">{d.h1[lang]}</h1>
          <p className="lhead__lead">{d.summary[lang]}</p>
          <div className="cta-row lhead__cta">
            <a className="btn btn--lg" href={transform}>{t('transform')}<span className="btn__ic" aria-hidden="true"><Arrow /></span></a>
            <a className="btn btn--lg btn--ghost" href={book}>{t('book')}</a>
          </div>
          <p className="lhead__note">{t('byline')} <time dateTime={d.updatedAt}>{dateText}</time></p>
        </div>
      </section>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hChange')}</h2>
        </div>
        <div className="dpage-ba">
          <div className="wrap dpage-ba__in">
            <div className="dpage-ba__col dpage-ba__col--before" data-reveal>
              <p className="dpage-ba__lbl"><span aria-hidden="true">×</span>{t('before')}</p>
              <p className="dpage-ba__txt">{d.before[lang]}</p>
            </div>
            <span className="dpage-ba__arrow" aria-hidden="true">{ar ? '←' : '→'}</span>
            <div className="dpage-ba__col dpage-ba__col--after" data-reveal style={{ '--i': 1 } as React.CSSProperties}>
              <p className="dpage-ba__lbl"><span aria-hidden="true">✓</span>{t('after')}</p>
              <p className="dpage-ba__txt">{d.after[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="tone--lav">
        <section className="section dpage__sec">
          <div className="wrap">
            <h2 className="h2">{t('hProblems')}</h2>
            <ol className="dpage-rows">
              {d.problems.map((p, i) => (
                <li key={i} data-reveal style={{ ['--i' as string]: i }}><span className="num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><p>{p[lang]}</p></li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {hasLevels && (
        <AiLevels s={{ ...levels, anchor: 'levels', eyebrow: '', title: n('hLevels'), lead: t('levelsLead') }} lang={lang} only={d.slug} />
      )}

      <div className={hasLevels ? 'tone--lav' : undefined}>
        <section className="section dpage__sec">
          <div className="wrap">
            <h2 className="h2">{n('hSteps')}</h2>
            <ol className="vl-tl" data-reveal style={{ ['--n' as string]: d.steps.length }}>
              {d.steps.map((s, i) => (
                <li key={i} style={{ ['--i' as string]: i }}>
                  <span className="vl-tl__dot num" aria-hidden="true">{i + 1}</span>
                  <h3>{s.t[lang]}</h3>
                  <p>{s.d[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </div>

      {(stat || quote) && (
        <div className="tone--dark">
          <section className="section dpage__sec dpage__results">
            <div className="wrap">
              <h2 className="h2">{t('hResults')}</h2>
              {stat && (
                <p className="dpage__stat"><b className="num">{stat.value[lang]}</b><span>{stat.label[lang]}</span><small>{t('source')} {stat.source[lang]}</small></p>
              )}
              {quote && (
                <figure className="dpage__quote">
                  <blockquote><p>{quote.text[lang]}</p></blockquote>
                  <figcaption>{[quote.name[lang], quote.role[lang], quote.org[lang]].join(ar ? '، ' : ', ')}</figcaption>
                </figure>
              )}
            </div>
          </section>
        </div>
      )}

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hPrograms')}</h2>
          <ul className="dpage-prog">
            {d.programs.map((p, i) => (
              <li key={i} data-reveal>
                <a href={programs + '#programs'}>
                  <span><h3>{p.name[lang]}</h3><p>{p.line[lang]}</p></span>
                  <span className="dpage-prog__go">{t('programCta')}<Arrow /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="tone--lav">
        <section className="section dpage__sec">
          <div className="wrap">
            <h2 className="h2">{t('hFit')}</h2>
            <p className="dpage__p"><Ph t={t('fit')} /></p>
            <ul className="lhead__chips dpage__sectors">
              {DEPT_SECTORS.map((s) => <li key={s.slug}><a href={`/${lang}/sectors/${s.slug}/`}>{s.name[lang]}</a></li>)}
            </ul>
          </div>
        </section>
      </div>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hFaq')}</h2>
          <FaqList items={d.faq.map((x) => ({ q: x.q[lang], a: x.a[lang] }))} reveal={false} />
          {next && next.slug !== d.slug && (
            <a className="dpage-next" href={deptPath(lang, next)}>
              <span className="dpage-next__k">{t('next')} <span aria-hidden="true">{ar ? '←' : '→'}</span></span>
              <span className="dpage-next__n"><b className="num">{String(((at + 1) % all.length) + 1).padStart(2, '0')}</b>{next.name[lang]}</span>
              <span className="dpage-next__l">{next.programs[0]?.line[lang]}</span>
            </a>
          )}
        </div>
      </section>

      <CtaBand s={{ title: [n('ctaTitle')], lead: t('ctaLead'), cta: t('book'), whatsapp: t('whatsapp') }} d={base} />
    </>
  );
}
