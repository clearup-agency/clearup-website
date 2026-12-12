'use client';
import { useId } from 'react';
import type { Field } from '@/admin/content';
import { seedContent } from '@/lib/view';
import { join, type Lang, type P } from './Fields.shared';
import { BlockInput, FontInput, MediaInput } from './Fields.media';
import { ArrayInput } from './Fields.array';

export type { Lang } from './Fields.shared';

/** A list of fields (one object's worth). */
export function FieldList({ fields, value, onChange, lang, path = '' }: { fields: Field[]; value: any; onChange: (v: any) => void; lang: Lang; path?: string }) {
  const v = value && typeof value === 'object' ? value : {};
  return (
    <>
      {fields.filter((f) => f.name !== 'hidden').map((f) => (
        <FieldRow key={f.name} f={f} value={v[f.name]} lang={lang} path={join(path, f.name)} onChange={(x) => onChange({ ...v, [f.name]: x })} />
      ))}
    </>
  );
}

export function FieldRow(p: P) {
  const id = useId();
  const { f } = p;
  const isGroup = f.type === 'object' || f.type === 'array' || f.type === 'image' || f.type === 'file' || (f.options?.list && f.type !== 'string') || (f.type === 'string' && f.options?.layout === 'radio');
  const L = isGroup ? 'div' : 'label';
  return (
    <div className="fld" data-path={p.path}>
      {f.type !== 'object' && (
        <L className={isGroup ? 'lbl' : undefined} {...(isGroup ? { id: id + '-l' } : { htmlFor: id })}>
          {f.title || f.name}
          {f.description && <span className="desc">{f.description}</span>}
        </L>
      )}
      <Input {...p} id={id} />
    </div>
  );
}

export function Input({ f, value, onChange, lang, id, path }: P & { id: string }) {
  switch (f.type) {
    case 'localeString':
    case 'localeText': {
      // العربي | English side by side (stacked on narrow panels) — no language tabs
      const v = value && typeof value === 'object' ? value : { _type: f.type, ar: '', en: '' };
      return (
        <div className="bi">
          {(['ar', 'en'] as const).map((l) => {
            const props = {
              id: l === 'ar' ? id : `${id}-en`, className: 'inp', dir: l === 'ar' ? 'rtl' : 'ltr', lang: l, value: v[l] ?? '',
              placeholder: l === 'en' && String(v.ar ?? '').trim() ? 'فارغ — يظهر النص العربي مكانه' : '',
              'aria-label': `${f.title || f.name} (${l === 'ar' ? 'عربي' : 'English'})`,
              onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange({ ...v, _type: f.type, [l]: e.target.value }),
            };
            return (
              <div className="bi__c" data-lang={l} key={l}>
                <span className="bi__t" aria-hidden="true">{l === 'ar' ? 'ع' : 'EN'}</span>
                {f.type === 'localeText' ? <textarea rows={3} {...props} /> : <input type="text" {...props} />}
                {/\[[^\]]*\]/.test(String(v[l] ?? '')) && (
                  <span className="desc ph-note">{l === 'ar'
                    ? 'فيه نص مؤقت بين [ ]: الموقع ما بيعرض هذا الحقل للزوار لحد ما تكتب النص الحقيقي (في الأسئلة: الجزء اللي بين الأقواس بس).'
                    : 'Holds a [placeholder]: visitors don’t see this field until the real text replaces it (FAQ answers: only the bracketed part).'}</span>
                )}
              </div>
            );
          })}
        </div>
      );
    }
    case 'localeBlock':
      return <BlockInput id={id} value={value} onChange={onChange} />;
    case 'string':
    case 'number': {
      const list = f.options?.list;
      if (list?.length) {
        const opts = list.map((o) => (typeof o === 'object' ? o : { title: String(o), value: o }));
        const cur = value ?? f.initialValue ?? (opts.some((o) => o.value === '') ? '' : undefined);
        if (opts.length <= 5 || f.options?.layout === 'radio') {
          return (
            <div className="seg" role="group" aria-labelledby={id + '-l'}>
              {opts.map((o) => (
                <button type="button" key={String(o.value)} aria-pressed={cur === o.value} onClick={() => onChange(o.value)}>{o.title}</button>
              ))}
            </div>
          );
        }
        return (
          <select id={id} className="inp" value={String(cur ?? '')} onChange={(e) => onChange(f.type === 'number' ? Number(e.target.value) : e.target.value)}>
            {opts.map((o) => <option key={String(o.value)} value={String(o.value)}>{o.title}</option>)}
          </select>
        );
      }
      if (f.type === 'number') return <input id={id} type="number" className="inp" dir="ltr" value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))} />;
      const ltr = /href|anchor|whatsapp|email|index|brand|url|link/i.test(f.name);
      const bad = f.name === 'whatsapp' && value && !/^[0-9]{8,15}$/.test(value) ? 'أرقام فقط مع رمز الدولة، بدون + أو مسافات' :
        f.name === 'anchor' && value && !/^[a-z0-9-]*$/.test(value) ? 'أحرف إنجليزية صغيرة وأرقام و - فقط' : '';
      return (
        <>
          <input id={id} type={f.name === 'email' ? 'email' : 'text'} className="inp" dir={ltr ? 'ltr' : 'auto'} value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
          {bad && <span className="err">{bad}</span>}
        </>
      );
    }
    case 'font':
      return <FontInput f={f} value={value} onChange={onChange} id={id} />;
    case 'range': {
      const o = (f.options ?? {}) as { min?: number; max?: number; step?: number; unit?: string; low?: string; high?: string };
      const cur = typeof value === 'number' ? value : Number(f.initialValue ?? o.min ?? 0);
      return (
        <div className="rng">
          <span className="rng__e">{o.low}</span>
          <input id={id} type="range" min={o.min} max={o.max} step={o.step} value={cur} onChange={(e) => onChange(Number(e.target.value))} dir="ltr" />
          <span className="rng__e">{o.high}</span>
          <output htmlFor={id} className="rng__v" dir="ltr">{o.unit === '%' ? `${Math.round(cur)}%` : `${cur.toFixed(1)}${o.unit ?? ''}`}</output>
        </div>
      );
    }
    case 'url':
      return <input id={id} type="url" className="inp" dir="ltr" placeholder="https://" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />;
    case 'boolean':
      return (
        <label className="sw">
          <input id={id} type="checkbox" checked={!!(value ?? f.initialValue)} onChange={(e) => onChange(e.target.checked)} />
          <span className="sw__t" /><span className="sw__l">{(value ?? f.initialValue) ? 'نعم' : 'لا'}</span>
        </label>
      );
    case 'color': {
      const hex = value?.hex ?? '';
      const set = (h: string) => onChange({ _type: 'color', hex: h });
      return (
        <div className="color">
          <input type="color" aria-label={f.title} value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : '#5b2096'} onChange={(e) => set(e.target.value.toUpperCase())} />
          <input id={id} className="inp" dir="ltr" value={hex} placeholder="#5B2096" onChange={(e) => set(e.target.value)} />
        </div>
      );
    }
    case 'image':
    case 'file':
      return <MediaInput f={f} value={value} onChange={onChange} lang={lang} path={path} />;
    case 'object':
      return (
        <fieldset className="obj">
          <legend>{f.title}</legend>
          {f.description && <span className="desc">{f.description}</span>}
          <div className={f.fields && f.fields.length > 4 && f.fields.every((x) => x.type === 'color') ? 'grid2' : undefined}>
            <FieldList fields={f.fields ?? []} value={value} onChange={onChange} lang={lang} path={path} />
          </div>
          {f.name === 'colors' && (
            <button type="button" className="btn btn--ghost reset" onClick={() => onChange((seedContent.settings as Record<string, unknown>).colors)}>↺ رجوع للألوان الأصلية</button>
          )}
        </fieldset>
      );
    case 'array':
      return <ArrayInput f={f} value={value} onChange={onChange} lang={lang} path={path} />;
    default:
      return <input id={id} className="inp" value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)} />;
  }
}
