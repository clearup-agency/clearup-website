'use client';
import { useMemo, useRef, useState } from 'react';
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
      <ul className="vl-car__track" ref={track}>
        {items.map((it, i) => {
          const img = fileUrl(it.image);
          return (
            <li key={i} className={'vl-car__item' + (i === 0 ? ' is-first' : '')}>
              {img ? <img className="vl-car__img" src={cdnImage(img, 900)} alt="" loading="lazy" /> : <span className="vl-car__no num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}
              <div className="vl-car__body">
                {str(it.tag) && <p className="vl-car__tag"><Ph t={it.tag} /></p>}
                <h3><Ph t={it.t} /></h3>
                {str(it.d) && <p><Ph t={it.d} /></p>}
                {str(it.cta) && <a className="link" href={vh(it.href, lang)}>{str(it.cta)}<Arrow /></a>}
              </div>
            </li>
          );
        })}
      </ul>
      {items.length > 1 && (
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
            <span className="vl-quiz__q"><Ph t={it.t} />{str(it.d) && <small><Ph t={it.d} /></small>}</span>
            <span className="vl-quiz__tg" role="group" aria-label={str(it.t)}>
              <button type="button" aria-pressed={a[i] === true} onClick={() => setA((x) => x.map((v, j) => (j === i ? true : v)))}>{yes}</button>
              <button type="button" aria-pressed={a[i] === false} onClick={() => setA((x) => x.map((v, j) => (j === i ? false : v)))}>{no}</button>
            </span>
          </li>
        ))}
      </ol>
      <div className={'vl-quiz__res' + (answered ? ' is-on' : '') + (ok === total ? ' is-all' : '')} aria-live="polite">
        <p>
          <b className="num">{fill(str(q.score) || (lang === 'ar' ? '{ok} من {total}' : '{ok} of {total}'), { ok, total })}</b>
          {answered > 0 && msg && <span>{msg}</span>}
          {!answered && str(q.start) && <span>{str(q.start)}</span>}
        </p>
        {s.cta && str((s.cta as Raw).label) && (
          <a className="btn btn--sm" href={vh((s.cta as Raw).href, lang)}>{str((s.cta as Raw).label)}<span className="btn__ic"><Arrow /></span></a>
        )}
      </div>
      {n > 0 && (
        <div className="vl-quiz__seats" aria-label={str(seats?.label)}>
          <span className="vl-quiz__dots" aria-hidden="true">{Array.from({ length: n + r }, (_, i) => <i key={i} className={i >= n ? 'is-res' : ''} />)}</span>
          {str(seats?.label) && <span>{str(seats?.label)}</span>}
        </div>
      )}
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
  const [focus, setFocus] = useState<number | null>(null);
  const p = (s.plan ?? {}) as Raw;
  const toggle = (i: number) => { setFocus(i); setSel((x) => (x.includes(i) ? x.filter((j) => j !== i) : [...x, i])); };
  const f = focus ?? sel[sel.length - 1] ?? null;
  const cta = s.cta as Raw | undefined;
  const names = sel.map((i) => str(items[i]?.t));
  const href = cta ? vh(cta.href, lang) : '#';
  return (
    <div className="vl-metro" data-reveal>
      {lines.map((ln, k) => (
        <div key={k} className="vl-metro__line" style={{ ['--k' as string]: k }}>
          {ln.name && <p className="vl-metro__name"><i aria-hidden="true" />{ln.name}</p>}
          <ol className="vl-metro__track" style={{ ['--n' as string]: ln.idx.length }}>
            {ln.idx.map((i) => (
              <li key={i}>
                <button type="button" aria-pressed={sel.includes(i)} className={f === i ? 'is-focus' : ''} onClick={() => toggle(i)}
                  onMouseEnter={() => setFocus(i)} onFocus={() => setFocus(i)}>
                  <span className="vl-metro__dot" aria-hidden="true" />
                  <span className="vl-metro__t">{str(items[i].t)}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <p className="vl-metro__d" aria-live="polite">{f !== null && str(items[f]?.d) ? <><b>{str(items[f].t)}:</b> {str(items[f].d)}</> : str(p.hint)}</p>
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
