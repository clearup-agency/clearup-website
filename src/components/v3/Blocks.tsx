import type { Raw } from '@/lib/view';
import { Arrow, MarkMono } from '../Mark';
import SectionHead from '../SectionHead';
import { CardsLayout, isLayout } from './Layouts';

/* The value-proposition content (Nov 22, 2026 content document «محتوى موقع Clear Up المطوّر: عرض القيمة»): the
   generic blocks its pages are built from — a table, cards, a limited-offer strip, an inner-page landing head,
   the programmes and a case spotlight. Text written in [square brackets] still needs confirming by the client and
   is shown striped, so nothing is quietly published as fact. */

type L = 'ar' | 'en';
/** "/contact/?focus=x#book" → "/ar/contact/?focus=x#book"; "#faq" and full URLs as written. */
export const vhref = (h: unknown, lang: string, _page?: string): string => {
  const s = typeof h === 'string' ? h.trim() : '';
  return s.startsWith('/') ? `/${lang}${s}` : s || '#';
};
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = <T = Raw>(v: unknown): T[] => (Array.isArray(v) ? (v.filter(Boolean) as T[]) : []);

export { Ph } from './Ph';
import { Ph } from './Ph';
import DeptHeroFx from './DeptHeroFx';
import { DEPARTMENTS } from '@/content/departments';

function Btn({ b, lang, page, ghost, light }: { b: Raw | undefined; lang: L; page: string; ghost?: boolean; light?: boolean }) {
  if (!b || !str(b.label)) return null;
  const cls = 'btn btn--lg' + (ghost || b.ghost ? ' btn--ghost' : '') + (light ? ' btn--light' : '');
  return (
    <a className={cls} href={vhref(b.href, lang, page)}>
      {b.label}
      {!(ghost || b.ghost) && <span className="btn__ic"><Arrow /></span>}
    </a>
  );
}

/** The top of an inner page with buttons (the accelerator, the assessment, the diagnosis session, the sectors). */
/* Each service's own drawing beside its title (Dec 7, 2026 — approved board 9): AI = a network of connected
   points, digital presence = phone screens, training = paths, innovation = sticky notes and an arrow. Line art in
   the brand purple, quiet behind the text; hidden on a phone. */
export const MOTIFS: Record<string, React.ReactNode> = {
  network: (
    <svg viewBox="0 0 420 360" fill="none">
      <g stroke="currentColor" strokeWidth="2" opacity=".55">
        <path d="M60 80 L170 140 L300 70 L380 170 L270 250 L170 140 L120 280 L270 250 M60 80 L120 280 M300 70 L270 250" />
      </g>
      {[[60, 80, 9], [170, 140, 16], [300, 70, 11], [380, 170, 9], [270, 250, 13], [120, 280, 10]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i === 1 ? 'currentColor' : '#fff'} stroke="currentColor" strokeWidth="3" />
      ))}
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 420 360" fill="none" stroke="currentColor" strokeWidth="2.5">
      <rect x="70" y="40" width="150" height="290" rx="26" opacity=".5" />
      <rect x="220" y="20" width="150" height="290" rx="26" fill="#fff" />
      <rect x="240" y="60" width="110" height="110" rx="6" fill="currentColor" stroke="none" opacity=".18" />
      <path d="M240 190 H350 M240 212 H320 M240 234 H335" opacity=".6" />
      <circle cx="295" cy="285" r="9" />
      <rect x="90" y="80" width="50" height="50" rx="4" opacity=".4" /><rect x="150" y="80" width="50" height="50" rx="4" opacity=".4" />
      <rect x="90" y="140" width="50" height="50" rx="4" opacity=".4" /><rect x="150" y="140" width="50" height="50" rx="4" opacity=".4" />
    </svg>
  ),
  // the digital presence page (Dec 7, 2026, replaces the phones): a video frame with a play button, three story
  // rings above it, and a reach line that climbs past it
  stories: (
    <svg viewBox="0 0 420 360" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="96" cy="58" r="30" /><circle cx="96" cy="58" r="21" fill="currentColor" stroke="none" opacity=".18" />
      <circle cx="176" cy="58" r="30" opacity=".6" /><circle cx="176" cy="58" r="21" fill="currentColor" stroke="none" opacity=".12" />
      <circle cx="256" cy="58" r="30" opacity=".35" /><circle cx="256" cy="58" r="21" fill="currentColor" stroke="none" opacity=".08" />
      <path d="M66 120 H330 V300 H96 Q66 300 66 270 Z" fill="#fff" />
      <path d="M66 120 H300 Q330 120 330 150" stroke="none" />
      <path d="M178 176 L178 244 L236 210 Z" fill="currentColor" stroke="none" />
      <path d="M90 320 H300" opacity=".35" />
      <path d="M90 320 H200" strokeWidth="5" />
      <path d="M250 270 L300 236 L332 252 L392 184" strokeWidth="6" />
      <path d="M362 184 H392 V214" strokeWidth="6" />
    </svg>
  ),
  path: (
    <svg viewBox="0 0 420 360" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 90 H150 Q190 90 210 130 L250 210 Q270 250 310 250 H400" stroke="currentColor" />
      <path d="M20 180 H400" stroke="currentColor" opacity=".45" />
      <path d="M20 290 H140 Q180 290 200 250 L230 190 Q250 150 290 150 H400" stroke="currentColor" opacity=".25" />
      {[[60, 90], [210, 130], [330, 250], [100, 180], [260, 180], [80, 290], [330, 150]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="11" fill="#fff" stroke="currentColor" strokeWidth="5" />
      ))}
    </svg>
  ),
  notes: (
    <svg viewBox="0 0 420 360" fill="none" stroke="currentColor" strokeWidth="2.5">
      <rect x="40" y="60" width="110" height="110" rx="4" transform="rotate(-6 95 115)" fill="currentColor" fillOpacity=".12" />
      <rect x="170" y="40" width="110" height="110" rx="4" transform="rotate(4 225 95)" fill="#fff" />
      <rect x="110" y="190" width="110" height="110" rx="4" transform="rotate(3 165 245)" fill="currentColor" fillOpacity=".2" />
      <path d="M200 80 H250 M200 100 H240 M140 225 H190 M140 245 H180" opacity=".6" />
      <path d="M250 260 Q330 250 360 170" strokeWidth="4" strokeLinecap="round" />
      <path d="M335 180 L362 165 L375 195" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

export function LandingHead({ s, lang, page }: { s: Raw; lang: L; page: string }) {
  const buttons = list(s.buttons);
  const chips = list<string>(s.chips);
  const motif = str(s.motif);
  // «fx»: the deep-purple head with the slowly turning 3D panels — the department pages' head, also used by the
  // accelerator's two grant pages (Dec 7, 2026, Mohamed: «رجّع الهيرو المتحرك، وخلّي الثانية شبيهة فيه»)
  if (s.hero === 'fx') {
    return (
      <section className="lhead lhead--fx">
        <DeptHeroFx />
        <div className="wrap lhead__in">
          {str(s.kicker) && <p className="kicker"><span className="sq" aria-hidden="true" /><Ph t={s.kicker} /></p>}
          <h1 className="lhead__t"><Ph t={s.title} /></h1>
          {str(s.lead) && <p className="lhead__lead"><Ph t={s.lead} /></p>}
          {chips.length > 0 && <ul className="lhead__chips">{chips.map((c, i) => <li key={i}><Ph t={c} /></li>)}</ul>}
          {buttons.length > 0 && <div className="cta-row lhead__cta">{buttons.map((b, i) => <Btn key={i} b={b} lang={lang} page={page} ghost={i > 0} />)}</div>}
          {str(s.note) && <p className="lhead__note"><Ph t={s.note} /></p>}
        </div>
      </section>
    );
  }
  return (
    <section className={'lhead' + (MOTIFS[motif] ? ' lhead--motif' : '')}>
      {MOTIFS[motif] && <span className={`lhead__motif lhead__motif--${motif}`} aria-hidden="true">{MOTIFS[motif]}</span>}
      <div className="wrap lhead__in">
        {str(s.kicker) && <p className="kicker"><span className="sq" aria-hidden="true" /><Ph t={s.kicker} /></p>}
        <h1 className="lhead__t"><Ph t={s.title} /></h1>
        {str(s.lead) && <p className="lhead__lead"><Ph t={s.lead} /></p>}
        {chips.length > 0 && <ul className="lhead__chips">{chips.map((c, i) => <li key={i}><Ph t={c} /></li>)}</ul>}
        {s.deptChips === true && (
          // the AI transformation page: its six departments, each a link (Dec 7, 2026 — approved board 3)
          <ul className="lhead__chips lhead__depts">{DEPARTMENTS.map((x, i) => <li key={x.slug}><a href={`/${lang}/programs/${x.slug}/`}><b className="num">{String(i + 1).padStart(2, '0')}</b>{x.name[lang]}</a></li>)}</ul>
        )}
        {buttons.length > 0 && <div className="cta-row lhead__cta">{buttons.map((b, i) => <Btn key={i} b={b} lang={lang} page={page} ghost={i > 0} />)}</div>}
        {str(s.note) && <p className="lhead__note"><Ph t={s.note} /></p>}
      </div>
    </section>
  );
}

/** «كيف نختار» — the selection criteria as weight bars out of 100 (each bar's length is its weight), the total
 *  beside them, and the bonus points and the diversity rule as two short notes. */
export function WeightsSection({ s }: { s: Raw }) {
  const items = list(s.items);
  if (!items.length) return null;
  const total = items.reduce((n, it) => n + (Number(it.w) || 0), 0);
  const max = Math.max(...items.map((it) => Number(it.w) || 0), 1);
  const notes = list(s.notes);
  return (
    <section className="vw section" id={str(s.anchor) || undefined}>
      <div className="wrap">
        <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
        <div className="vw__grid">
          <ol className="vw__list" data-reveal>
            {items.map((it, i) => (
              <li key={i} className="vw__item">
                <span className="vw__name"><Ph t={it.t} /></span>
                <span className="vw__bar" aria-hidden="true"><b style={{ width: `${((Number(it.w) || 0) / max) * 100}%` }} /></span>
                <span className="vw__w num">{it.w}</span>
              </li>
            ))}
          </ol>
          <aside className="vw__side">
            <div className="vw__total" data-reveal><span className="num">{total}</span><em>{s.totalLabel}</em></div>
            {notes.map((n, i) => (
              <div key={i} className="vw__note" data-reveal>
                <h3>{n.t}</h3>
                {str(n.d) && <p><Ph t={n.d} /></p>}
                {list<string>(n.bullets).length > 0 && <ul>{list<string>(n.bullets).map((x, j) => <li key={j}><Ph t={x} /></li>)}</ul>}
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}

/** Cards: plain grid, numbered steps, a check list, or detailed sector cards. */
export function CardsSection({ s, lang, page }: { s: Raw; lang: L; page: string }) {
  const items = list(s.items);
  if (!items.length) return null;
  const v = str(s.variant) || 'grid';
  // Dec 7, 2026: the other ways of showing the same items (timeline, bento, sticky list, …)
  if (isLayout(v)) return <CardsLayout s={s} lang={lang} v={v} />;
  const extra = list<string>(s.extra);
  return (
    <section className={`vcards vcards--${v} section` + (s.compact ? ' section--tight' : '')} id={str(s.anchor) || undefined}>
      <div className="wrap">
        <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
        <ol className="vcards__grid" style={{ ['--min' as string]: (s.min ?? (v === 'sector' ? 290 : 240)) + 'px', ...(v === 'dept' ? { ['--cols' as string]: Math.min(6, Math.max(3, items.filter((it) => !it.feature).length)) } : {}) }}>
          {items.map((it, i) => (
            <li key={i} className={'vcard' + (it.feature ? ' vcard--feature' : '')} id={str(it.id) || undefined} data-reveal style={{ ['--i' as string]: i }}>
              {v === 'numbered' && <span className="vcard__n">{i + 1}</span>}
              {v === 'check' && <span className="vcard__ic" aria-hidden="true">✓</span>}
              {v === 'track' && <span className="vcard__lvl" aria-hidden="true">{items.map((_, j) => <i key={j} className={j <= i ? 'is-on' : ''} />)}</span>}
              {v === 'outcome' && <span className="vcard__big num">{String(i + 1).padStart(2, '0')}</span>}
              {str(it.tag) && <p className="vcard__tag"><Ph t={it.tag} /></p>}
              {str(it.t) && <h3 className="vcard__t"><Ph t={it.t} /></h3>}
              {str(it.quote) && <p className="vcard__quote"><Ph t={it.quote} /></p>}
              {str(it.d) && <p className="vcard__d"><Ph t={it.d} /></p>}
              {list(it.rows).length > 0 && (
                <dl className="vcard__rows">
                  {list(it.rows).map((r, j) => <div key={j}><dt>{r.k}</dt><dd><Ph t={r.v} /></dd></div>)}
                </dl>
              )}
              {list<string>(it.cycle).length > 0 && (
                <ol className="vcard__cycle">{list<string>(it.cycle).map((c, j) => <li key={j}>{c}</li>)}</ol>
              )}
              {list<string>(it.chips).length > 0 && (
                <p className="vcard__chips">{str(it.chipsLabel) && <em>{it.chipsLabel}</em>}{list<string>(it.chips).map((c, j) => <span key={j}>{c}</span>)}</p>
              )}
              {list<string>(it.bullets).length > 0 && <ul className="vcard__ul">{list<string>(it.bullets).map((b, j) => <li key={j}><Ph t={b} /></li>)}</ul>}
              {str(it.cta) && <a className="link vcard__cta" href={vhref(it.href, lang, page)}>{it.cta}<Arrow /></a>}
            </li>
          ))}
        </ol>
        {(str(s.footTitle) || extra.length > 0) && (
          <div className="vcards__extra" data-reveal>
            {str(s.footTitle) && <h3><Ph t={s.footTitle} /></h3>}
            {extra.length > 0 && <ul>{extra.map((x, i) => <li key={i}><Ph t={x} /></li>)}</ul>}
          </div>
        )}
        {str(s.foot) && <p className="vtab__note"><Ph t={s.foot} /></p>}
        {s.cta && str(s.cta.label) && <div className="cta-row vcards__cta"><Btn b={s.cta} lang={lang} page={page} /></div>}
      </div>
    </section>
  );
}

/** «أطلقنا المسرّعة الذكية…» — the limited offer, in a different colour so it stands out. */
export function OfferSection({ s, lang, page }: { s: Raw; lang: L; page: string }) {
  return (
    <section className="voffer section section--tight" id={str(s.anchor) || undefined}>
      <div className="wrap">
        <div className="voffer__card" data-reveal>
          {/* Nov 24, 2026 (Mohamed chose option A): the logo mark, faded, behind the text on the empty side */}
          <MarkMono size={340} className="voffer__wm" id="voffer-mark-cut" />
          {str(s.kicker) && <p className="voffer__k"><Ph t={s.kicker} /></p>}
          <h2 className="voffer__t"><Ph t={s.title} /></h2>
          {str(s.lead) && <p className="voffer__lead"><Ph t={s.lead} /></p>}
          <div className="voffer__row">
            <Btn b={s.cta} lang={lang} page={page} light />
            {str(s.note) && <p className="voffer__note"><Ph t={s.note} /></p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** One client story told by its value (Mashwar): the big number first, then the challenge, what we did, the result. */
export function CaseSpotlight({ s }: { s: Raw }) {
  const lb = (s.labels ?? {}) as Raw;
  const res = list<string>(s.results);
  const did = list<string>(s.did);
  return (
    <section className="vcase section" id={str(s.anchor) || undefined}>
      <div className="wrap">
        <SectionHead eyebrow={str(s.eyebrow)} title={str(s.heading)} />
        <article className="vcase__card" data-reveal>
          <div className="vcase__side">
            {str(s.tag) && <p className="vcase__tag">{s.tag}</p>}
            <p className="vcase__big"><span className="num">{s.big}</span><em>{s.bigLabel}</em></p>
            <p className="vcase__client">{s.client}</p>
          </div>
          <div className="vcase__main">
            <h3 className="vcase__t"><Ph t={s.title} /></h3>
            {str(s.challenge) && <div className="vcase__blk"><h4>{lb.challenge}</h4><p><Ph t={s.challenge} /></p></div>}
            {did.length > 0 && <div className="vcase__blk"><h4>{lb.did}</h4>{did.map((p, i) => <p key={i}><Ph t={p} /></p>)}</div>}
            {res.length > 0 && <div className="vcase__blk"><h4>{lb.result}</h4><ul>{res.map((x, i) => <li key={i}><Ph t={x} /></li>)}</ul></div>}
            {str(s.quote) && (
              <blockquote className="vcase__quote"><p><Ph t={s.quote} /></p>{str(s.by) && <cite>{s.by}</cite>}</blockquote>
            )}
            {str(s.lesson) && <p className="vcase__lesson"><Ph t={s.lesson} /></p>}
          </div>
        </article>
      </div>
    </section>
  );
}
