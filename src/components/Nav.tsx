import type { Dict } from '@/lib/dict';
import { Arrow } from './Mark';
import Brand from './Brand';
import NavDropdown, { type NavKid } from './NavDropdown';
export default function Nav({ d }: { d: Dict }) {
  const links = d.nav.links.slice(0, 5);
  const cur = d.nav.current;
  const ar = d.lang === 'ar';
  // the dark card in the services panel (Dec 7, 2026 — approved board 6)
  const promo = {
    title: d.nav.promo?.title || (ar ? 'لا تعرف من أين تبدأ؟' : 'Not sure where to start?'),
    text: d.nav.promo?.text || (ar ? 'جلسة تشخيص مجانية تحدد أول قسم يستحق التحول في مؤسستك.' : 'A free diagnosis session finds the first department worth transforming.'),
    href: d.nav.ctaHref || '#book', cta: d.nav.cta,
  };
  return (
    <header className="nav">
      <div className="wrap nav__in">
        <a className="brand" href={d.nav.home ?? '#top'} aria-label={d.lang === 'ar' ? 'Clear Up — الرئيسية' : 'Clear Up — home'} data-f="logo">
          <Brand site={d.site} size={30} />
        </a>
        {d.showConcept !== false && <span className="concept-chip" title={d.concept} data-f="showConcept">Concept</span>}
        <nav className="nav__links" aria-label={d.lang === 'ar' ? 'القائمة الرئيسية' : 'Primary'}>
          {links.map((l, i) => {
            const kids = (l as { children?: NavKid[] }).children ?? [];
            if (!kids.length) return <span key={i} className="nav__item"><a href={l.href} aria-current={l.page && l.page === cur ? 'page' : undefined}>{l.label}</a></span>;
            // a page with sub-pages: the word opens the page, the arrow opens the dropdown
            return <NavDropdown key={i} href={l.href} label={l.label} current={!!l.page && l.page === cur} kids={kids} lang={d.lang} promo={promo} more={d.nav.more} />;
          })}
        </nav>
        <a className="nav__lang" data-f="langSwitch" href={d.nav.switchHref} hrefLang={d.lang === 'ar' ? 'en' : 'ar'}>{d.nav.switchLabel}</a>
        <a className="btn btn--sm" href={d.nav.ctaHref || '#book'}><span className="nav__cta-l">{d.nav.cta}</span><span className="nav__cta-s">{d.nav.ctaShort}</span><span className="btn__ic"><Arrow /></span></a>
        {links.length > 0 && (
          // the phone menu: no JavaScript (a <details>), closes on navigation since every page is its own document
          <details className="nav__menu">
            <summary aria-label={d.lang === 'ar' ? 'القائمة' : 'Menu'}><span className="nav__burger" aria-hidden="true"><i /><i /></span></summary>
            <div className="nav__sheet">
              <nav aria-label={d.lang === 'ar' ? 'قائمة الجوال' : 'Mobile menu'}>
                {d.nav.home && <a href={d.nav.home} aria-current={cur === 'home' ? 'page' : undefined}>{d.nav.homeLabel || (d.lang === 'ar' ? 'الرئيسية' : 'Home')}</a>}
                {links.map((l, i) => (
                  <span key={i} className="nav__sheet-item">
                    <a href={l.href} aria-current={l.page && l.page === cur ? 'page' : undefined}>{l.label}<Arrow /></a>
                    {((l as { children?: NavKid[] }).children ?? []).map((k) => (k.kids?.length ? (
                      // a service with its departments: a fold with an arrow (Dec 7, 2026 — approved board 6)
                      <details key={k.href} className="nav__sheet-fold">
                        <summary><a className="nav__sheet-sub" href={k.href}>{k.label}</a><span className="nav__sheet-chev" aria-label={ar ? 'الأقسام' : 'Departments'}>▾</span></summary>
                        {k.kids.map((x, j) => <a key={x.href} className="nav__sheet-sub nav__sheet-dept" href={x.href}><b className="num">{String(j + 1).padStart(2, '0')}</b>{x.label}</a>)}
                      </details>
                    ) : <a key={k.href} className="nav__sheet-sub" href={k.href}>{k.label}</a>))}
                  </span>
                ))}
              </nav>
              <a className="btn btn--lg nav__sheet-cta" href={d.nav.ctaHref || '#book'}>{d.nav.cta}<span className="btn__ic"><Arrow /></span></a>
            </div>
          </details>
        )}
      </div>
    </header>
  );
}
