'use client';
import { useState } from 'react';
import type { Raw } from '@/lib/view';
import SectionHead from '../SectionHead';
import { Arrow } from '../Mark';

/* «اختبار الإزالة» — what a department gains when AI becomes its engine.
   Dec 7, 2026 (Mohamed: «كتير في خربطة … بدنا نخليه أبسط بكتير»): no slider, no auto-advance, no tab marker. The three
   levels sit side by side as three columns, read from the first to the last (manual → AI added → AI native): who does
   the work (the AI share), and how the work runs in the chosen department at that level. The last column is the goal, in purple. Under them: the department's output and the button. On the AI
   transformation page plain buttons pick the department; `only` (a department's slug) = the block on that
   department's own page, without the buttons. Everything comes from the admin; the shares are illustrative. */

type L = 'ar' | 'en';
const str = (v: unknown): string => (typeof v === 'string' ? v : '');
const list = (v: unknown): Raw[] => (Array.isArray(v) ? v.filter(Boolean) : []);
const vh = (h: unknown, lang: L) => { const s = str(h).trim(); return s.startsWith('/') ? `/${lang}${s}` : s || '#'; };

export default function AiLevels({ s, lang, only, head = true }: { s: Raw; lang: L; only?: string; head?: boolean }) {
  const levels = list(s.levels);
  const all = list(s.depts);
  const pinned = only ? all.findIndex((x) => str(x.slug) === only) : -1;
  const depts = pinned >= 0 ? [all[pinned]] : all;
  const [d, setD] = useState(0);
  if (!levels.length || !depts.length) return null;
  const lb = (s.labels ?? {}) as Raw;
  const dept = depts[Math.min(d, depts.length - 1)];
  const steps = list(dept.steps);
  const last = levels.length - 1;
  return (
    <section className={'vlevels section' + (pinned >= 0 ? ' vlevels--one' : '')} id={str(s.anchor) || undefined}>
      <div className="wrap">
        {head && <SectionHead eyebrow={str(s.eyebrow)} title={str(s.title)} lead={str(s.lead)} />}
        {depts.length > 1 && (
          <div className="vlevels__picks" role="group" aria-label={str(lb.depts) || undefined}>
            {depts.map((x, i) => (
              <button key={i} type="button" aria-pressed={i === d} className={'vlevels__pick' + (i === d ? ' is-on' : '')} onClick={() => setD(i)}>{str(x.name)}</button>
            ))}
          </div>
        )}
        <ol className="vlevels__cols" aria-live="polite" style={{ ['--n' as string]: levels.length }}>
          {levels.map((lv, i) => {
            const staff = Math.max(0, Math.min(100, Number(lv.share) || 0));
            const how = steps[i] as unknown;
            return (
              <li key={i} className={'vlevels__col' + (i === last ? ' is-goal' : '')}>
                <p className="vlevels__lv"><span className="num">{String(i + 1).padStart(2, '0')}</span>{str(lv.name)}</p>
                <div className="vlevels__share" role="img" aria-label={`${str(lb.staff)} ${staff}% · ${str(lb.ai)} ${100 - staff}%`}>
                  <span className="vlevels__bar" aria-hidden="true"><b style={{ width: `${100 - staff}%` }} /></span>
                  <span className="vlevels__pct"><b className="num">{100 - staff}%</b> {str(lb.ai)}</span>
                </div>
                {str(how) && <p className="vlevels__how" key={`${d}-${i}`}>{str(how)}</p>}
              </li>
            );
          })}
        </ol>
        <div className="vlevels__foot">
          {str(dept.output) && <p className="vlevels__out"><span>{str(lb.output)}</span>{str(dept.output)}</p>}
          {s.cta && str(s.cta.label) && (
            <a className="btn btn--lg vlevels__cta" href={vh(s.cta.href, lang)}>{str(s.cta.label)}<span className="btn__ic"><Arrow /></span></a>
          )}
        </div>
        {str(s.note) && <p className="vlevels__note">{str(s.note)}</p>}
      </div>
    </section>
  );
}
