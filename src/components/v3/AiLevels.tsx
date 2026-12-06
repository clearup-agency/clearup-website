'use client';
import { useId, useState } from 'react';
import type { Raw } from '@/lib/view';
import SectionHead from '../SectionHead';
import { Arrow } from '../Mark';

/* «اختبار الإزالة» (Dec 6, 2026, the AI transformation page): the visitor picks a department and moves a slider
   across three levels (manual → AI added → AI native). For each, a bar «who does the work» (staff vs AI), how the work
   runs in that department at that level, the answer to «if you removed AI», the department's output and a
   «transform this department» button. Everything comes from the admin; the shares are illustrative. */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = (v: unknown): Raw[] => (Array.isArray(v) ? v.filter(Boolean) : []);
const vh = (h: unknown, lang: L) => { const s = str(h).trim(); return s.startsWith('/') ? `/${lang}${s}` : s || '#'; };

export default function AiLevels({ s, lang }: { s: Raw; lang: L }) {
  const levels = list(s.levels);
  const depts = list(s.depts);
  const [d, setD] = useState(0);
  const [lv, setLv] = useState(Math.max(0, levels.length - 1));
  const id = useId();
  if (!levels.length || !depts.length) return null;
  const lb = (s.labels ?? {}) as Raw;
  const level = levels[Math.min(lv, levels.length - 1)];
  const dept = depts[Math.min(d, depts.length - 1)];
  const staff = Math.max(0, Math.min(100, Number(level.share) || 0));
  const how = list(dept.steps)[lv];
  return (
    <section className="vlevels section" id={str(s.anchor) || undefined}>
      <div className="wrap">
        <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />
        <div className="vlevels__card" data-reveal>
          <div className="vlevels__tabs" role="tablist" aria-label={str(lb.depts) || undefined}>
            {depts.map((x, i) => (
              <button key={i} type="button" role="tab" aria-selected={i === d} className={'vlevels__tab' + (i === d ? ' is-on' : '')} onClick={() => setD(i)}>{str(x.name)}</button>
            ))}
          </div>
          <div className="vlevels__slider">
            <label htmlFor={id} className="sr-only">{str(lb.level)}</label>
            <input id={id} type="range" min={0} max={levels.length - 1} step={1} value={lv} onChange={(e) => setLv(Number(e.target.value))}
              aria-valuetext={str(level.name)} style={{ ['--p' as string]: `${(lv / Math.max(1, levels.length - 1)) * 100}%` }} />
            <ol className="vlevels__marks">
              {levels.map((x, i) => <li key={i}><button type="button" className={i === lv ? 'is-on' : ''} onClick={() => setLv(i)}>{str(x.name)}</button></li>)}
            </ol>
          </div>
          <div className="vlevels__body" aria-live="polite">
            <div className="vlevels__who">
              <p className="vlevels__k">{str(lb.who)}</p>
              <div className="vlevels__bar" role="img" aria-label={`${str(lb.staff)} ${staff}% · ${str(lb.ai)} ${100 - staff}%`}>
                <span className="vlevels__staff" style={{ width: `${staff}%` }}>{staff > 12 && <>{str(lb.staff)} {staff}%</>}</span>
                <span className="vlevels__ai" style={{ width: `${100 - staff}%` }}>{100 - staff > 12 && <>{str(lb.ai)} {100 - staff}%</>}</span>
              </div>
              <p className="vlevels__role">{str(level.role)}</p>
            </div>
            <dl className="vlevels__rows">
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
