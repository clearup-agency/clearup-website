'use client';
import { useRef, useState } from 'react';
import SectionHead from '../SectionHead';
import { Arrow } from '../Mark';
import { Ph } from './Blocks';
import { vh, fwdArrow, backArrow } from './shared';
import { DEPT_COPY, deptByName } from '@/content/departments';
import ArrowButton from '@/components/ArrowButton';

/* «نحوّل أقسام مؤسستك بالذكاء الاصطناعي، قسماً بقسم» — the five departments as tabs instead of a table: pick a
   department, see its «before» next to its «after» (the expected output), the programmes that get it there and
   «حوّل هذا القسم» (the booking form with that department pre-selected). Without JavaScript the first one shows. */

type Dept = { name: string; before: string; after: string; programs?: string[] };
type Data = { anchor?: string; eyebrow?: string; title?: string; lead?: string; items?: Dept[]; labels?: { before?: string; after?: string; programs?: string; cta?: string; prev?: string; next?: string }; href?: string };

export default function Departments({ s, lang }: { s: Data; lang: 'ar' | 'en' }) {
  const items = (s.items ?? []).filter((x) => x && x.name);
  const [at, setAt] = useState(0);
  const touch = useRef(0);
  if (!items.length) return null;
  const d = items[at] ?? items[0];
  const lb = s.labels ?? {};
  const href = vh(`${s.href || '/contact/'}?focus=${encodeURIComponent(d.name)}#book`, lang);
  // Nov 29, 2026: the tab's main button («حوّل هذا القسم») opens the department's own page — not the form.
  const page = deptByName(d.name);
  const primary = page ? `/${lang}/programs/${page.slug}/` : href;
  return (
    <section className="vdept section" id={s.anchor || 'dept'}>
      <div className="wrap">
        <SectionHead eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <div className="vdept__tabs" role="tablist" aria-label={s.eyebrow}>
          {items.map((x, i) => (
            <button key={x.name} type="button" role="tab" aria-selected={i === at} className={'vdept__tab' + (i === at ? ' is-on' : '')} onClick={() => setAt(i)}>
              <span className="vdept__i">{String(i + 1).padStart(2, '0')}</span>{x.name}
            </button>
          ))}
        </div>
        <div className="vdept__panel" role="tabpanel" key={d.name}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) < 50) return;
            // a swipe toward the reading direction's start moves on (RTL: swipe right → next)
            const fwd = lang === 'ar' ? dx > 0 : dx < 0;
            setAt(Math.max(0, Math.min(items.length - 1, at + (fwd ? 1 : -1))));
          }}>
          <div className="vdept__col vdept__col--before">
            <p className="vdept__lbl"><span aria-hidden="true" />{lb.before}</p>
            <p className="vdept__txt"><Ph t={d.before} /></p>
          </div>
          <span className="vdept__arrow" aria-hidden="true">{fwdArrow(lang)}</span>
          <div className="vdept__col vdept__col--after">
            <p className="vdept__lbl"><span aria-hidden="true">✓</span>{lb.after}</p>
            <p className="vdept__txt"><Ph t={d.after} /></p>
          </div>
          <div className="vdept__foot">
            {d.programs?.length ? (
              <p className="vdept__progs"><em>{lb.programs}</em>{d.programs.map((p) => <span key={p}>{p}</span>)}</p>
            ) : <span />}
            {page && (
              <a className="link vdept__more" href={`/${lang}/programs/${page.slug}/`}>
                {DEPT_COPY.readMore[lang].replace('{name}', page.name[lang])}<Arrow />
              </a>
            )}
            <div className="vdept__end">
              <div className="vdept__step">
                <button type="button" aria-label={lb.prev} disabled={at === 0} onClick={() => setAt(at - 1)}>{backArrow(lang)}</button>
                <button type="button" aria-label={lb.next} disabled={at === items.length - 1} onClick={() => setAt(at + 1)}>{fwdArrow(lang)}</button>
              </div>
              <ArrowButton href={primary}>{lb.cta}</ArrowButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
