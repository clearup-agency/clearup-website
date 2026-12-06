'use client';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { Raw } from '@/lib/view';
import SectionHead from '../SectionHead';
import { Arrow } from '../Mark';

/* «اختبار الإزالة» (Dec 6, 2026, the AI transformation page): the visitor picks a department and moves a slider
   across three levels (manual → AI added → AI native). For each, a bar «who does the work» (staff vs AI), how the work
   runs in that department at that level, the answer to «if you removed AI», the department's output and a
   «transform this department» button. Everything comes from the admin; the shares are illustrative.
   Dec 7, 2026 (approved board 4): the tabs have a sliding marker, the text fades and rises in on every change, the
   bar slides, and the departments advance by themselves every 6 s (a yellow line fills in the active tab) until the
   visitor picks one — paused while the pointer is over the card. On a phone the tabs scroll sideways with the active
   one centred, and the card can be swiped. `only` (a department's slug) = the block on that department's own page:
   opened on it, no tabs, no auto-advance. */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = (v: unknown): Raw[] => (Array.isArray(v) ? v.filter(Boolean) : []);
const vh = (h: unknown, lang: L) => { const s = str(h).trim(); return s.startsWith('/') ? `/${lang}${s}` : s || '#'; };
const AUTO_MS = 6000;
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export default function AiLevels({ s, lang, only, head = true }: { s: Raw; lang: L; only?: string; head?: boolean }) {
  const levels = list(s.levels);
  const all = list(s.depts);
  const pinned = only ? all.findIndex((x) => str(x.slug) === only) : -1;
  const depts = pinned >= 0 ? [all[pinned]] : all;
  const [d, setD] = useState(0);
  const [lv, setLv] = useState(Math.max(0, levels.length - 1));
  const [auto, setAuto] = useState(pinned < 0 && s.auto !== false && depts.length > 1);
  const [paused, setPaused] = useState(false);
  const [mark, setMark] = useState<{ x: number; w: number } | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touch = useRef<number | null>(null);
  const id = useId();

  useEffect(() => {
    // no auto-advance for visitors who asked for less motion
    if (!auto || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => setD((x) => (x + 1) % depts.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [auto, paused, d, depts.length]);

  // the sliding marker under the active tab, and the active tab kept in view on a phone
  const place = useCallback(() => {
    const box = tabs.current;
    const b = box?.querySelectorAll<HTMLButtonElement>('[role=tab]')[d];
    if (!box || !b) return;
    setMark({ x: b.offsetLeft, w: b.offsetWidth });
    if (box.scrollWidth > box.clientWidth + 2) box.scrollTo({ left: b.offsetLeft - (box.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  }, [d]);
  useIso(() => { place(); }, [place]);
  useEffect(() => {
    window.addEventListener('resize', place);
    document.fonts?.ready.then(place).catch(() => {});
    return () => window.removeEventListener('resize', place);
  }, [place]);

  if (!levels.length || !depts.length) return null;
  const pick = (i: number) => { setAuto(false); setD(i); };
  const step = (dir: 1 | -1) => pick((d + dir + depts.length) % depts.length);
  const lb = (s.labels ?? {}) as Raw;
  const level = levels[Math.min(lv, levels.length - 1)];
  const dept = depts[Math.min(d, depts.length - 1)];
  const staff = Math.max(0, Math.min(100, Number(level.share) || 0));
  const how = list(dept.steps)[lv];
  const rtl = lang === 'ar';
  const onKey = (e: React.KeyboardEvent) => {
    const k = e.key;
    if (k !== 'ArrowLeft' && k !== 'ArrowRight') return;
    e.preventDefault();
    const fwd = (k === 'ArrowLeft') === rtl;
    const n = (d + (fwd ? 1 : -1) + depts.length) % depts.length;
    pick(n);
    tabs.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[n]?.focus();
  };
  return (
    <section className={'vlevels section' + (pinned >= 0 ? ' vlevels--one' : '')} id={str(s.anchor) || undefined}>
      <div className="wrap">
        {head && <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />}
        <div className="vlevels__card" data-reveal onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
          {depts.length > 1 && (
            <div className="vlevels__tabs" role="tablist" aria-label={str(lb.depts) || undefined} ref={tabs} onKeyDown={onKey}>
              {mark && <span className="vlevels__mark" aria-hidden="true" style={{ transform: `translateX(${mark.x}px)`, width: mark.w }} />}
              {depts.map((x, i) => (
                <button key={i} type="button" role="tab" aria-selected={i === d} tabIndex={i === d ? 0 : -1} aria-controls={`${id}-p`}
                  className={'vlevels__tab' + (i === d ? ' is-on' : '')} onClick={() => pick(i)}>
                  {str(x.name)}
                  {i === d && auto && <span key={d} className={'vlevels__prog' + (paused ? ' is-paused' : '')} aria-hidden="true" style={{ animationDuration: `${AUTO_MS}ms` }} />}
                </button>
              ))}
            </div>
          )}
          <div className="vlevels__slider">
            <label htmlFor={id} className="sr-only">{str(lb.level)}</label>
            <input id={id} type="range" min={0} max={levels.length - 1} step={1} value={lv} onChange={(e) => { setAuto(false); setLv(Number(e.target.value)); }}
              aria-valuetext={str(level.name)} style={{ ['--p' as string]: `${(lv / Math.max(1, levels.length - 1)) * 100}%` }} />
            <ol className="vlevels__marks">
              {levels.map((x, i) => <li key={i}><button type="button" className={i === lv ? 'is-on' : ''} onClick={() => { setAuto(false); setLv(i); }}>{str(x.name)}</button></li>)}
            </ol>
          </div>
          <div className="vlevels__body" id={`${id}-p`} role={depts.length > 1 ? 'tabpanel' : undefined} aria-live="polite"
            onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const x0 = touch.current; touch.current = null;
              if (x0 === null || depts.length < 2) return;
              const dx = e.changedTouches[0].clientX - x0;
              if (Math.abs(dx) > 50) step(((dx < 0) === rtl ? -1 : 1) as 1 | -1);
            }}>
            <div className="vlevels__who">
              <p className="vlevels__k">{str(lb.who)}</p>
              <div className="vlevels__bar" role="img" aria-label={`${str(lb.staff)} ${staff}% · ${str(lb.ai)} ${100 - staff}%`}>
                <span className="vlevels__staff" style={{ width: `${staff}%` }}>{staff > 12 && <>{str(lb.staff)} <b className="num">{staff}%</b></>}</span>
                <span className="vlevels__ai" style={{ width: `${100 - staff}%` }}>{100 - staff > 12 && <>{str(lb.ai)} <b className="num">{100 - staff}%</b></>}</span>
              </div>
              <p className="vlevels__role vlevels__fade" key={`r${lv}`}>{str(level.role)}</p>
            </div>
            <dl className="vlevels__rows vlevels__fade" key={`${d}-${lv}`}>
              {str(how) && <div><dt>{str(lb.how)}</dt><dd>{how as unknown as string}</dd></div>}
              {str(level.removed) && <div><dt>{str(lb.removed)}</dt><dd>{str(level.removed)}</dd></div>}
              {str(dept.output) && <div className="is-out"><dt>{str(lb.output)}</dt><dd>{str(dept.output)}</dd></div>}
            </dl>
            {s.cta && str(s.cta.label) && (
              <a className="btn btn--lg vlevels__cta" href={vh(s.cta.href, lang)}>{str(s.cta.label)}<span className="btn__ic"><Arrow /></span></a>
            )}
          </div>
          {str(s.note) && <p className="vlevels__note">{str(s.note)}</p>}
        </div>
      </div>
    </section>
  );
}
