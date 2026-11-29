import type { Lang } from '@/content';
import type { L } from '@/content/departments';
import type { Dict } from '@/lib/dict';
import { DEPARTMENTS, DEPT_COPY, DEPT_SECTORS, type Dept } from '@/content/departments';
import { deptNo, deptPath, shownQuote, shownStat, tx, withName } from '@/lib/departments';
import { pagePath } from '@/lib/pages';
import Crumbs from '../pages/Crumbs';
import CtaBand from '../pages/CtaBand';
import { FaqList } from '../Faq';
import { Arrow } from '../Mark';
import { Ph } from './Blocks';
import DeptHeroFx from './DeptHeroFx';

/* One «الحلول» department as its own page (Nov 29, 2026 — the GEO brief): everything is in the server HTML (no
   tabs that hide text, the FAQ answers inside <details>), one H1, then H2 → H3 in order. Built from
   src/content/departments.ts; the site's own pieces and styles (breadcrumbs, the before → after box, cards,
   the FAQ, the closing band). A «[…]» is a fact not received yet: shown as a striped «to fill» chip, except the
   figure and the quote, which wait (with their whole «results» block) until they are real. */

export default function DepartmentPage({ d, lang, base, all = DEPARTMENTS }: { d: Dept; lang: Lang; base: Dict; all?: Dept[] }) {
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
  return (
    <>
      <Crumbs items={[
        { label: t('home'), href: pagePath(lang, 'home') },
        { label: t('solutions'), href: programs },
        { label: name },
      ]} />

      {/* the five departments: real links, the current one marked */}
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

      <section className="dpage__hero">
        <DeptHeroFx />
        <div className="wrap dpage__hero-in">
          <p className="kicker"><span className="sq" aria-hidden="true" />{t('badge')} {deptNo(d)} · {name}</p>
          <h1 className="dpage__t">{d.h1[lang]}</h1>
          <p className="dpage__sum">{d.summary[lang]}</p>
          <div className="cta-row dpage__cta">
            <a className="btn btn--lg" href={transform}>{t('transform')}<span className="btn__ic" aria-hidden="true"><Arrow /></span></a>
            <a className="btn btn--lg btn--ghost" href={book}>{t('book')}</a>
          </div>
          <p className="dpage__note">{t('byline')} <time dateTime={d.updatedAt}>{dateText}</time></p>
        </div>
      </section>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hChange')}</h2>
          <div className="vdept__panel dpage__ba">
            <div className="vdept__col vdept__col--before">
              <p className="vdept__lbl"><span aria-hidden="true">×</span>{t('before')}</p>
              <p className="vdept__txt">{d.before[lang]}</p>
            </div>
            <span className="vdept__arrow" aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
            <div className="vdept__col vdept__col--after">
              <p className="vdept__lbl"><span aria-hidden="true">✓</span>{t('after')}</p>
              <p className="vdept__txt">{d.after[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{t('hProblems')}</h2>
          <ul className="vcards__grid dpage__grid" style={{ ['--min' as string]: '240px' }}>
            {d.problems.map((p, i) => (
              <li key={i} className="vcard dpage__problem"><span className="dpage__x" aria-hidden="true">×</span><p>{p[lang]}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hSteps')}</h2>
          <ol className="vcards__grid dpage__grid" style={{ ['--min' as string]: '220px' }}>
            {d.steps.map((s, i) => (
              <li key={i} className="vcard">
                <span className="vcard__n" aria-hidden="true">{i + 1}</span>
                <h3 className="vcard__t">{s.t[lang]}</h3>
                <p className="vcard__d">{s.d[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hPrograms')}</h2>
          <ul className="vcards__grid dpage__grid" style={{ ['--min' as string]: '280px' }}>
            {d.programs.map((p, i) => (
              <li key={i} className="vcard">
                <h3 className="vcard__t">{p.name[lang]}</h3>
                <p className="vcard__d">{p.line[lang]}</p>
                <a className="link vcard__cta" href={programs + '#programs'}>{t('programCta')}<Arrow /></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(stat || quote) && (
        <section className="section dpage__sec">
          <div className="wrap dpage__results">
            <h2 className="h2">{t('hResults')}</h2>
            {stat && (
              <p className="dpage__stat"><b className="num">{stat.value[lang]}</b><span>{stat.label[lang]}</span><small>{t('source')} {stat.source[lang]}</small></p>
            )}
            {quote && (
              <figure className="dpage__quote">
                <blockquote><p>{quote.text[lang]}</p></blockquote>
                <figcaption>{[quote.name[lang], quote.role[lang], quote.org[lang]].join(lang === 'ar' ? '، ' : ', ')}</figcaption>
              </figure>
            )}
          </div>
        </section>
      )}

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{t('hFit')}</h2>
          <p className="dpage__p"><Ph t={t('fit')} /></p>
          <ul className="lhead__chips dpage__sectors">
            {DEPT_SECTORS.map((s) => <li key={s.slug}><a href={`/${lang}/sectors/${s.slug}/`}>{s.name[lang]}</a></li>)}
          </ul>
        </div>
      </section>

      <section className="section dpage__sec">
        <div className="wrap">
          <h2 className="h2">{n('hFaq')}</h2>
          <FaqList items={d.faq.map((x) => ({ q: x.q[lang], a: x.a[lang] }))} reveal={false} />
        </div>
      </section>

      <CtaBand s={{ title: [n('ctaTitle')], lead: t('ctaLead'), cta: t('book'), whatsapp: t('whatsapp') }} d={base} />
    </>
  );
}
