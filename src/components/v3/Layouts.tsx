import type { Raw } from '@/lib/view';
import { cdnImage, fileUrl } from '@/lib/cdn';
import { Arrow } from '../Mark';
import SectionHead from '../SectionHead';
import { Ph } from './Ph';
import { Calc, Carousel, Metro, Quiz } from './LayoutsClient';
import { DEPARTMENTS } from '@/content/departments';

/* «12 طريقة عرض بدل مجموعة كروت» (Dec 7, 2026 — approved by Mohamed): the same «بطاقات» items, shown in a way that
   fits what they say, so a page stops looking the same from top to bottom. Picked per section in the admin
   («شكل العرض»); the content is unchanged. The interactive ones (carousel, quiz, metro, calc) are in LayoutsClient. */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = <T = Raw>(v: unknown): T[] => (Array.isArray(v) ? (v.filter(Boolean) as T[]) : []);
const vh = (h: unknown, lang: L) => { const s = str(h).trim(); return s.startsWith('/') ? `/${lang}${s}` : s || '#'; };
const two = (i: number) => String(i + 1).padStart(2, '0');

export const LAYOUTS = ['sticky', 'rows', 'timeline', 'bento', 'carousel', 'statement', 'big', 'zigzag', 'insta', 'quiz', 'metro', 'gantt', 'calc', 'services'] as const;
export const isLayout = (v: string) => (LAYOUTS as readonly string[]).includes(v);

function Cta({ s, lang }: { s: Raw; lang: L }) {
  const c = s.cta as Raw | undefined;
  if (!c || !str(c.label)) return null;
  return <div className="cta-row vl__cta"><a className="btn btn--lg" href={vh(c.href, lang)}>{str(c.label)}<span className="btn__ic"><Arrow /></span></a></div>;
}
const Bullets = ({ it }: { it: Raw }) => (
  <>
    {list<string>(it.bullets).length ? <ul className="vl__ul">{list<string>(it.bullets).map((b, j) => <li key={j}><Ph t={b} /></li>)}</ul> : null}
    {/* an outcome card's «how we get there» chips keep showing when the section moves to a list layout */}
    {list<string>(it.chips).length ? (
      <p className="vl__chips">{str(it.chipsLabel) && <span className="vl__chips-l">{str(it.chipsLabel)}</span>}{list<string>(it.chips).map((c, j) => <span key={j} className="vl__chip">{c}</span>)}</p>
    ) : null}
  </>
);
const Link = ({ it, lang }: { it: Raw; lang: L }) => (str(it.cta) ? <a className="link vl__link" href={vh(it.href, lang)}>{str(it.cta)}<Arrow /></a> : null);

/** The bento grid's cell spans: the first item is the big one (2 rows); the leftovers close each row neatly. */
function bentoSpans(n: number): string[] {
  const out = ['is-big'];
  const rest = n - 1;
  if (rest <= 0) return out;
  if (rest <= 4) {
    for (let i = 0; i < rest; i++) out.push(rest === 1 ? 'is-fill' : rest === 2 ? 'is-w2' : rest === 3 && i === 2 ? 'is-w2' : '');
    return out;
  }
  for (let i = 0; i < 4; i++) out.push('');
  const left = rest - 4;
  const r = left % 3;
  for (let i = 0; i < left; i++) {
    const last = i === left - 1;
    out.push(r === 1 && last ? 'is-w3' : r === 2 && last ? 'is-w2' : '');
  }
  return out;
}

/** «12 أسبوعاً»: "3-5" → [3, 5] (weeks, 1-based, inclusive) */
const weeks = (v: unknown, max: number): [number, number] | null => {
  const m = /^\s*(\d+)\s*(?:[-–—]\s*(\d+))?\s*$/.exec(str(v));
  if (!m) return null;
  const a = Math.max(1, Math.min(max, Number(m[1])));
  const b = Math.max(a, Math.min(max, Number(m[2] ?? m[1])));
  return [a, b];
};

export function CardsLayout({ s, lang, v }: { s: Raw; lang: L; v: string }) {
  const items = list(s.items);
  const head = <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />;
  let body: React.ReactNode = null;
  let wrapHead = true;
  switch (v) {
    case 'sticky': {
      wrapHead = false;
      const numbered = s.marker === 'number';
      body = (
        <div className="vl-sticky">
          <div className="vl-sticky__head">{head}<Cta s={s} lang={lang} /></div>
          <ol className="vl-sticky__list">
            {items.map((it, i) => (
              <li key={i} data-reveal style={{ ['--i' as string]: i % 4 }}>
                <span className={'vl-sticky__ic' + (numbered ? ' num' : '')} aria-hidden="true">{numbered ? two(i) : '✓'}</span>
                <div><h3><Ph t={it.t} /></h3>{str(it.d) && <p><Ph t={it.d} /></p>}<Bullets it={it} /><Link it={it} lang={lang} /></div>
              </li>
            ))}
          </ol>
        </div>
      );
      break;
    }
    case 'rows':
      body = (
        <div className="vl-rows" data-reveal>
          {items.map((it, i) => {
            const more = str(it.d) || list(it.bullets).length;
            const row = <><span className="vl-rows__n num">{two(i)}</span><h3><Ph t={it.t} /></h3>{more ? <span className="vl-rows__pm" aria-hidden="true" /> : null}</>;
            return more ? (
              <details key={i} className="vl-rows__item" open={i === 0 || undefined}>
                <summary>{row}</summary>
                <div className="vl-rows__body">{str(it.d) && <p><Ph t={it.d} /></p>}<Bullets it={it} /><Link it={it} lang={lang} /></div>
              </details>
            ) : <div key={i} className="vl-rows__item vl-rows__item--flat">{row}</div>;
          })}
        </div>
      );
      break;
    case 'timeline':
      body = (
        <ol className="vl-tl" data-reveal style={{ ['--n' as string]: items.length }}>
          {items.map((it, i) => (
            <li key={i} style={{ ['--i' as string]: i }}>
              <span className="vl-tl__dot num" aria-hidden="true">{i + 1}</span>
              {str(it.tag) && <p className="vl-tl__tag"><Ph t={it.tag} /></p>}
              <h3><Ph t={it.t} /></h3>
              {str(it.d) && <p><Ph t={it.d} /></p>}
              <Bullets it={it} />
            </li>
          ))}
        </ol>
      );
      break;
    case 'bento': {
      const spans = bentoSpans(items.length);
      body = (
        <ul className="vl-bento">
          {items.map((it, i) => (
            <li key={i} className={spans[i] || undefined} data-reveal style={{ ['--i' as string]: i }}>
              {str(it.tag) && <p className="vl-bento__tag"><Ph t={it.tag} /></p>}
              <h3><Ph t={it.t} /></h3>
              {str(it.d) && <p><Ph t={it.d} /></p>}
              <Link it={it} lang={lang} />
            </li>
          ))}
        </ul>
      );
      break;
    }
    case 'carousel':
      body = <div data-reveal><Carousel items={items} lang={lang} /></div>;
      break;
    case 'statement': {
      const [first, ...rest] = items;
      body = (
        <div className="vl-stmt">
          {first && (
            <blockquote className="vl-stmt__big" data-reveal>
              <p><Ph t={first.quote || first.t} /></p>
              {str(first.quote) && str(first.t) && <cite>{str(first.t)}</cite>}
              {str(first.d) && <footer><Ph t={first.d} /></footer>}
            </blockquote>
          )}
          {rest.length > 0 && (
            <ul className="vl-stmt__rest" style={{ ['--n' as string]: rest.length }}>
              {rest.map((it, i) => <li key={i} data-reveal style={{ ['--i' as string]: i }}><h3><Ph t={it.t} /></h3>{str(it.d) && <p><Ph t={it.d} /></p>}</li>)}
            </ul>
          )}
        </div>
      );
      break;
    }
    case 'big':
      body = (
        <ul className="vl-big" style={{ ['--n' as string]: Math.min(items.length, 4) }}>
          {items.map((it, i) => (
            <li key={i} data-reveal style={{ ['--i' as string]: i }}>
              {str(it.tag) && <p className="vl-big__v num"><Ph t={it.tag} /></p>}
              <h3><Ph t={it.t} /></h3>
              {str(it.d) && <p><Ph t={it.d} /></p>}
              <Bullets it={it} />
            </li>
          ))}
        </ul>
      );
      break;
    case 'zigzag':
      body = (
        <ol className="vl-zz">
          {items.map((it, i) => {
            const img = fileUrl(it.image);
            return (
              <li key={i} data-reveal>
                <div className="vl-zz__media">{img ? <img src={cdnImage(img, 1000)} alt="" loading="lazy" /> : <span className="num" aria-hidden="true">{two(i)}</span>}</div>
                <div className="vl-zz__text">{str(it.tag) && <p className="vl-zz__tag"><Ph t={it.tag} /></p>}<h3><Ph t={it.t} /></h3>{str(it.d) && <p><Ph t={it.d} /></p>}<Bullets it={it} /><Link it={it} lang={lang} /></div>
              </li>
            );
          })}
        </ol>
      );
      break;
    case 'insta':
      body = (
        <ul className="vl-insta">
          {items.map((it, i) => {
            const img = fileUrl(it.image);
            // a tile without a picture is a plain card: number, title and text always shown (Dec 7 review: no empty purple squares)
            return (
              <li key={i} data-reveal style={{ ['--i' as string]: i % 3, ['--c' as string]: i % 5 }} className={img ? 'has-img' : 'no-img'} tabIndex={img && str(it.d) ? 0 : undefined}>
                {img ? <img src={cdnImage(img, 640, true)} alt="" loading="lazy" /> : <span className="vl-insta__n num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
                <h3><Ph t={it.t} /></h3>
                {str(it.d) && <p className="vl-insta__d"><Ph t={it.d} /></p>}
              </li>
            );
          })}
        </ul>
      );
      break;
    case 'quiz':
      body = <Quiz s={s} items={items} lang={lang} />;
      break;
    case 'metro':
      body = <Metro s={s} items={items} lang={lang} />;
      break;
    case 'calc':
      body = (
        <>
          {items.length > 0 && (
            <ul className="vl-facts" data-reveal>
              {items.map((it, i) => <li key={i}><b className="num"><Ph t={it.t} /></b><span><Ph t={it.d} /></span></li>)}
            </ul>
          )}
          <Calc s={s} lang={lang} />
        </>
      );
      break;
    case 'gantt': {
      const max = Math.max(4, Math.min(52, Number(s.weeks) || 12));
      const wl = str(s.weekLabel) || (lang === 'ar' ? 'أسبوع' : 'Week');
      body = (
        <div className="vl-gantt" data-reveal style={{ ['--w' as string]: max }}>
          <div className="vl-gantt__weeks" aria-hidden="true"><span />{Array.from({ length: max }, (_, i) => <span key={i} className="num">{i + 1}</span>)}</div>
          <ol>
            {items.map((it, i) => {
              const w = weeks(it.weeks, max);
              return (
                <li key={i} style={{ ['--i' as string]: i }}>
                  <div className="vl-gantt__label"><h3><Ph t={it.t} /></h3>{str(it.d) && <p><Ph t={it.d} /></p>}</div>
                  {w && (
                    <span className="vl-gantt__bar" style={{ gridColumn: `${w[0] + 1} / ${w[1] + 2}`, ['--c' as string]: i % 4 }}>
                      <b>{str(it.tag) || `${wl} ${w[0]}${w[1] > w[0] ? '–' + w[1] : ''}`}</b>
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
          {list<string>(s.extra).length > 0 && <ul className="vl-gantt__out">{list<string>(s.extra).map((x, i) => <li key={i}><Ph t={x} /></li>)}</ul>}
        </div>
      );
      break;
    }
    case 'services':
      // «الخدمات» page (Dec 7, 2026 — approved board 6): one big numbered row per service; the row marked «يعرض
      // الأقسام» folds out the six departments (closed until asked)
      body = (
        <ol className="vl-svc">
          {items.map((it, i) => (
            <li key={i} data-reveal style={{ ['--i' as string]: i }}>
              <a className="vl-svc__row" href={vh(it.href, lang)}>
                <span className="vl-svc__n num" aria-hidden="true">{two(i)}</span>
                <span className="vl-svc__txt"><h3><Ph t={it.t} /></h3>{str(it.d) && <p><Ph t={it.d} /></p>}</span>
                <span className="vl-svc__go" aria-hidden="true"><Arrow /></span>
              </a>
              {it.depts === true && (
                <details className="vl-svc__fold">
                  <summary>{str(s.deptsLabel) || (lang === 'ar' ? `الأقسام ${DEPARTMENTS.length === 6 ? 'الستة' : ''}` : `The ${DEPARTMENTS.length} departments`)}<span aria-hidden="true">▾</span></summary>
                  <ul>
                    {DEPARTMENTS.map((x, j) => (
                      <li key={x.slug}><a href={`/${lang}/programs/${x.slug}/`}><b className="num">{two(j)}</b><span><strong>{x.name[lang]}</strong><small>{x.programs[0]?.line[lang]}</small></span><Arrow /></a></li>
                    ))}
                  </ul>
                </details>
              )}
            </li>
          ))}
        </ol>
      );
      break;
    default:
      return null;
  }
  return (
    <section className={`vl vl--${v} section`} id={str(s.anchor) || undefined}>
      <div className="wrap">
        {wrapHead && head}
        {body}
        {wrapHead && v !== 'quiz' && v !== 'metro' && v !== 'calc' && <Cta s={s} lang={lang} />}
        {str(s.foot) && <p className="vtab__note"><Ph t={s.foot} /></p>}
      </div>
    </section>
  );
}
