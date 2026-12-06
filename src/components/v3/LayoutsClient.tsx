'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Raw } from '@/lib/view';
import { fileUrl, cdnImage } from '@/lib/cdn';
import { Arrow } from '../Mark';
import { Ph } from './Ph';

/* The interactive layouts of «بطاقات» (Dec 7, 2026 — the approved «12 طريقة عرض بدل الكروت»): a strip that is swiped
   sideways, the yes/no self-check, the training map (stations on lines → «خطة تعلمك») and the support calculator.
   Everything they show comes from the admin; the static layouts are in Layouts.tsx. */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = <T = Raw>(v: unknown): T[] => (Array.isArray(v) ? (v.filter((x) => x != null) as T[]) : []);
const vh = (h: unknown, lang: L) => { const s = str(h).trim(); return s.startsWith('/') ? `/${lang}${s}` : s || '#'; };
const fill = (t: string, vars: Record<string, string | number>) => t.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ''));
const num = (n: number, lang: L) => n.toLocaleString(lang === 'ar' ? 'en-US' : 'en-US');

/** «معرض يُسحب أفقياً»: one card per item (its image on top when it has one); arrows and swipe. */
export function Carousel({ items, lang }: { items: Raw[]; lang: L }) {
  const track = useRef<HTMLUListElement>(null);
  // the arrows only when some cards are out of view (Dec 7, 2026: three products that fit need no buttons)
  const [over, setOver] = useState(items.length > 3);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const check = () => setOver(el.scrollWidth > el.clientWidth + 4);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const step = (el.querySelector('li')?.getBoundingClientRect().width ?? 320) + 20;
    // RTL: «next» moves towards the left
    const rtl = getComputedStyle(el).direction === 'rtl';
    el.scrollBy({ left: dir * step * (rtl ? -1 : 1), behavior: 'smooth' });
  };
  const prev = lang === 'ar' ? 'السابق' : 'Previous';
  const next = lang === 'ar' ? 'التالي' : 'Next';
  return (
    <div className="vl-car">
      {/* every card has the same five rows (picture, tag, title, text, link) on a shared grid, so the titles, the
          texts and the links line up across the cards (Dec 7, 2026) */}
      <ul className="vl-car__track" ref={track}>
        {items.map((it, i) => {
          const img = fileUrl(it.image);
          return (
            <li key={i} className={'vl-car__item' + (i === 0 ? ' is-first' : '')}>
              {img ? <img className="vl-car__img" src={cdnImage(img, 900)} alt="" loading="lazy" /> : <span className="vl-car__no num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
              <p className="vl-car__tag">{str(it.tag) && <Ph t={it.tag} />}</p>
              <h3><Ph t={it.t} /></h3>
              <p className="vl-car__d">{str(it.d) && <Ph t={it.d} />}</p>
              <div className="vl-car__end">{str(it.cta) && <a className="link" href={vh(it.href, lang)}>{str(it.cta)}<Arrow /></a>}</div>
            </li>
          );
        })}
      </ul>
      {over && (
        <div className="vl-car__nav">
          <button type="button" onClick={() => go(-1)} aria-label={prev}><span aria-hidden="true">→</span></button>
          <button type="button" onClick={() => go(1)} aria-label={next}><span aria-hidden="true">←</span></button>
        </div>
      )}
    </div>
  );
}

/** «فحص ذاتي تفاعلي»: each item is a yes/no question; the answer line appears as soon as one is answered. */
export function Quiz({ s, items, lang }: { s: Raw; items: Raw[]; lang: L }) {
  const [a, setA] = useState<(boolean | null)[]>(() => items.map(() => null));
  const q = (s.quiz ?? {}) as Raw;
  const yes = str(q.yes) || (lang === 'ar' ? 'نعم' : 'Yes');
  const no = str(q.no) || (lang === 'ar' ? 'لا' : 'No');
  const answered = a.filter((x) => x !== null).length;
  const ok = a.filter((x) => x === true).length;
  const total = items.length;
  const msg = ok === total ? str(q.all) : a.some((x) => x === false) ? str(q.miss) : str(q.some);
  const seats = (s.seats ?? null) as Raw | null;
  const n = Math.max(0, Math.min(20, Number(seats?.n) || 0));
  const r = Math.max(0, Math.min(10, Number(seats?.reserve) || 0));
  return (
    <div className="vl-quiz" data-reveal>
      <ol className="vl-quiz__list">
        {items.map((it, i) => (
          <li key={i} className={a[i] === true ? 'is-yes' : a[i] === false ? 'is-no' : ''}>
            <span className="vl-quiz__n num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <span className="vl-quiz__q"><Ph t={it.t} />{str(it.d) && <small><Ph t={it.d} /></small>}</span>
            <span className="vl-quiz__tg" role="group" aria-label={str(it.t)}>
              <button type="button" aria-pressed={a[i] === true} onClick={() => setA((x) => x.map((v, j) => (j === i ? true : v)))}>{yes}</button>
              <button type="button" aria-pressed={a[i] === false} onClick={() => setA((x) => x.map((v, j) => (j === i ? false : v)))}>{no}</button>
            </span>
          </li>
        ))}
      </ol>
      {/* the answer panel beside the questions (Dec 7, 2026: the whole width, not a list hanging on one side) */}
      <aside className="vl-quiz__side">
        <div className={'vl-quiz__res' + (answered ? ' is-on' : '') + (ok === total ? ' is-all' : '')} aria-live="polite">
          <b className="vl-quiz__score">{fill(str(q.score) || (lang === 'ar' ? '{ok} من {total}' : '{ok} of {total}'), { ok, total })}</b>
          <span className="vl-quiz__bars" aria-hidden="true">{a.map((x, i) => <i key={i} className={x === true ? 'is-yes' : x === false ? 'is-no' : ''} />)}</span>
          {answered > 0 && msg && <p>{msg}</p>}
          {!answered && str(q.start) && <p>{str(q.start)}</p>}
          {s.cta && str((s.cta as Raw).label) && (
            <a className="btn" href={vh((s.cta as Raw).href, lang)}>{str((s.cta as Raw).label)}<span className="btn__ic"><Arrow /></span></a>
          )}
        </div>
        {n > 0 && (
          <div className="vl-quiz__seats" aria-label={str(seats?.label)}>
            <span className="vl-quiz__dots" aria-hidden="true">{Array.from({ length: n + r }, (_, i) => <i key={i} className={i >= n ? 'is-res' : ''} />)}</span>
            {str(seats?.label) && <span>{str(seats?.label)}</span>}
          </div>
        )}
      </aside>
    </div>
  );
}

/** «خريطة المسارات»: items grouped by their «الخط» into lines of stations; picking stations builds «خطة تعلمك». */
export function Metro({ s, items, lang }: { s: Raw; items: Raw[]; lang: L }) {
  const lines = useMemo(() => {
    const m = new Map<string, { name: string; idx: number[] }>();
    items.forEach((it, i) => {
      const g = str(it.group) || '';
      if (!m.has(g)) m.set(g, { name: g, idx: [] });
      m.get(g)!.idx.push(i);
    });
    return Array.from(m.values());
  }, [items]);
  const [sel, setSel] = useState<number[]>([]);
  const p = (s.plan ?? {}) as Raw;
  const toggle = (i: number) => setSel((x) => (x.includes(i) ? x.filter((j) => j !== i) : [...x, i]));
  const cta = s.cta as Raw | undefined;
  const names = sel.map((i) => str(items[i]?.t));
  const href = cta ? vh(cta.href, lang) : '#';
  // Dec 7, 2026 (Mohamed: «كتير سيء … نخليه أبسط»): no metro lines. One card per group, each track a row to tick,
  // its line of text always in view; the plan under them gathers the ticked tracks.
  return (
    <div className="vl-metro" data-reveal>
      <div className="vl-metro__groups" style={{ ['--n' as string]: lines.length }}>
        {lines.map((ln, k) => (
          <div key={k} className="vl-metro__line" style={{ ['--k' as string]: k }}>
            {ln.name && <p className="vl-metro__name"><i aria-hidden="true" />{ln.name}</p>}
            <ul className="vl-metro__list">
              {ln.idx.map((i) => (
                <li key={i}>
                  <button type="button" aria-pressed={sel.includes(i)} onClick={() => toggle(i)}>
                    <span className="vl-metro__box" aria-hidden="true" />
                    <span className="vl-metro__t">{str(items[i].t)}{str(items[i].d) && <small>{str(items[i].d)}</small>}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className={'vl-metro__plan' + (sel.length ? ' is-on' : '')}>
        <p>
          <b>{str(p.label) || (lang === 'ar' ? 'خطة تعلمك' : 'Your learning plan')}</b>
          <span>{sel.length ? fill(str(p.count) || '{n}', { n: sel.length }) + ' · ' + names.join(lang === 'ar' ? '، ' : ', ') : str(p.empty)}</span>
        </p>
        {cta && str(cta.label) && (
          <a className="btn btn--sm btn--light" href={sel.length && href.startsWith('/') ? `${href}${href.includes('?') ? '&' : '?'}tracks=${encodeURIComponent(names.join(' | '))}` : href}>
            {str(cta.label)}<span className="btn__ic"><Arrow /></span>
          </a>
        )}
      </div>
    </div>
  );
}

/** «حاسبة الدعم»: pick an amount → how many of the cohort it covers (total ÷ units per person), as filled dots. */
export function Calc({ s, lang }: { s: Raw; lang: L }) {
  const c = (s.calc ?? {}) as Raw;
  const total = Number(c.total) || 0;
  const units = Math.max(1, Math.min(200, Number(c.units) || 0));
  const per = total / units;
  const amounts = list<number>(c.amounts).map(Number).filter((x) => x > 0);
  const [amt, setAmt] = useState(amounts[Math.min(2, amounts.length - 1)] ?? per);
  if (!total || !per) return null;
  const cur = str(c.currency) || '$';
  const n = Math.min(units, Math.floor(amt / per));
  const vars = { n, units, amount: cur + num(amt, lang), per: cur + num(per, lang), total: cur + num(total, lang), hours: str(c.hours) };
  const cta = s.cta as Raw | undefined;
  return (
    <div className="vl-calc" data-reveal>
      <div className="vl-calc__pick">
        <div className="vl-calc__amts" role="group" aria-label={str(c.pickLabel) || undefined}>
          {amounts.map((x) => <button key={x} type="button" aria-pressed={x === amt} onClick={() => setAmt(x)} className="num">{cur}{num(x, lang)}</button>)}
        </div>
        <p className="vl-calc__eq" aria-live="polite"><b className="num">{n}</b><span>{fill(str(c.line), vars)}</span></p>
        {str(c.math) && <p className="vl-calc__math">{fill(str(c.math), vars)}</p>}
      </div>
      <div className="vl-calc__viz">
        <span className="vl-calc__dots" aria-hidden="true" style={{ ['--u' as string]: units > 60 ? 25 : 20 }}>
          {Array.from({ length: units }, (_, i) => <i key={i} className={i < n ? 'is-on' : ''} style={{ ['--i' as string]: i }} />)}
        </span>
        <p className="vl-calc__key"><span className="is-on">{str(c.funded)}</span><span>{str(c.waiting)}</span></p>
        {cta && str(cta.label) && (
          <a className="btn btn--lg vl-calc__cta" href={vh(cta.href, lang)}>{fill(str(cta.label), vars)}<span className="btn__ic"><Arrow /></span></a>
        )}
      </div>
    </div>
  );
}
