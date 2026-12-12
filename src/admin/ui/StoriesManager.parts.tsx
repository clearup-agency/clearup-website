'use client';
import { useEffect, useRef, useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { newKey } from '@/admin/content';
import { splitLinks } from '@/lib/links';
import { importLink, stepText, uploadFile, type Imported, type Step } from './upload';
import { IcGrip, IcImage, IcPlus, IcTrash } from './icons';
import { SRC, arNum, asItems, kindOf, logoThumb, slugFor, sourceOf, thumbOf, type Ls, type Metric, type StoryClient, type StoryItem } from './StoriesManager.shared';

export function WorkCard({ it, n, onOpen, onDelete }: { it: StoryItem; n: number; onOpen: () => void; onDelete: () => void }) {
  const t = thumbOf(it);
  const src = sourceOf(it);
  const [bad, setBad] = useState(false);
  return (
    <>
      <button type="button" className="sm-work__pic" onClick={onOpen} aria-label={`العمل ${n}`}>
        {t && !bad ? <img src={t} alt="" loading="lazy" draggable={false} onError={() => setBad(true)} /> : <span className={'sm-ph sm-ph--' + src}>{src === 'instagram' ? 'IG' : src === 'youtube' ? '▶' : '🖼'}</span>}
        {kindOf(it) === 'video' && <span className="sm-play" aria-hidden="true">▶</span>}
      </button>
      <span className={'sm-badge sm-badge--' + src}>{SRC[src]}</span>
      <span className="sm-num">{arNum(n)}</span>
      <button type="button" className="sm-x" onClick={(e) => { e.stopPropagation(); onDelete(); }} onPointerDown={(e) => e.stopPropagation()} aria-label={`حذف العمل ${n}`}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></button>
    </>
  );
}

/** the few optional details of one work */
export function WorkSheet({ it, onChange, onClose }: { it: StoryItem; onChange: (fn: (i: StoryItem) => StoryItem) => void; onClose: () => void }) {
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [onClose]);
  const t = thumbOf(it);
  const isImg = kindOf(it) === 'image';
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__box sm-sheet" role="dialog" aria-modal="true" aria-label="تفاصيل العمل" onClick={(e) => e.stopPropagation()}>
        <div className="sm-sheet__top">
          {t ? <img src={t} alt="" /> : <span className={'sm-ph sm-ph--' + sourceOf(it)}>{sourceOf(it) === 'instagram' ? 'IG' : '▶'}</span>}
          <div><b>{SRC[sourceOf(it)]}</b>{it.link && <a href={it.link} target="_blank" rel="noopener" dir="ltr">فتح الأصل ↗</a>}</div>
        </div>
        <label className="sm-f"><span>وصف قصير <small>(اختياري، يظهر أسفل الستوري)</small></span>
          <input className="inp" dir="rtl" value={it.caption?.ar ?? ''} onChange={(e) => onChange((x) => ({ ...x, caption: { _type: 'localeString', ar: e.target.value, en: x.caption?.en ?? '' } }))} />
        </label>
        <label className="sm-f"><span>الوصف بالإنجليزي <small>(اختياري)</small></span>
          <input className="inp" dir="ltr" value={it.caption?.en ?? ''} onChange={(e) => onChange((x) => ({ ...x, caption: { _type: 'localeString', ar: x.caption?.ar ?? '', en: e.target.value } }))} />
        </label>
        {isImg && (
          <label className="sm-f"><span>مدة عرض الصورة</span>
            <select className="inp" value={String(it.duration ?? 5)} onChange={(e) => onChange((x) => ({ ...x, duration: Number(e.target.value) === 5 ? undefined : Number(e.target.value) }))}>
              {[3, 5, 7, 10, 15].map((s) => <option key={s} value={s}>{arNum(s)} ثوانٍ{s === 5 ? ' (عادي)' : ''}</option>)}
            </select>
          </label>
        )}
        <div className="modal__acts"><button type="button" className="btn" onClick={onClose}>تم</button></div>
      </div>
    </div>
  );
}

// ——— the client screen's three parts: «الأعمال» (above), «رأي العميل», «قصة المشروع» ———
/** One part of a client: a numbered heading that opens/closes, and whether it shows on the site. */
export function Part({ n, title, hint, on, onText, open: open0, children }: { n: number; title: string; hint: string; on: boolean; onText?: string; open?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(!!open0);
  return (
    <section className={'sm-part' + (open ? ' is-open' : '')}>
      <button type="button" className="sm-part__h" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span className="sm-part__n" aria-hidden="true">{arNum(n)}</span>
        <span className="sm-part__t"><b>{title}</b><small>{hint}</small></span>
        <span className={'sm-part__st' + (on ? ' is-on' : '')}>{on ? (onText ?? 'بيظهر ✓') : 'فاضي (ما بيظهر)'}</span>
      </button>
      {open && <div className="sm-part__b">{children}</div>}
    </section>
  );
}

export function PageLink({ c }: { c: StoryClient }) {
  const slug = slugFor(c);
  return (
    <p className="sm-page">صفحته على الموقع: <bdi dir="ltr">/ar/work/{slug}/</bdi>
      {!(c.name?.en ?? '').trim() && !c.slug && <small> · اكتب الاسم بالإنجليزي عشان يطلع الرابط أحلى</small>}
      {c.slug && <> · <a href={`/ar/work/${c.slug}/`} target="_blank" rel="noopener">افتحها ↗</a></>}
    </p>
  );
}

/** a text in Arabic + English (English optional) */
function LsField({ label, value, onChange, long, ph, phEn }: { label: string; value?: Ls; onChange: (v: Ls) => void; long?: boolean; ph?: string; phEn?: string }) {
  const set = (k: 'ar' | 'en', x: string) => onChange({ _type: long ? 'localeText' : 'localeString', ar: value?.ar ?? '', en: value?.en ?? '', [k]: x });
  const A = long ? 'textarea' : 'input';
  return (
    <div className="sm-grid2">
      <label className="sm-f"><span>{label}</span><A className="inp" dir="rtl" rows={long ? 3 : undefined} placeholder={ph} value={value?.ar ?? ''} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => set('ar', e.target.value)} /></label>
      <label className="sm-f"><span>بالإنجليزي <small>(اختياري)</small></span><A className="inp" dir="ltr" rows={long ? 3 : undefined} placeholder={phEn} value={value?.en ?? ''} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => set('en', e.target.value)} /></label>
    </div>
  );
}

export function TestimonialPart({ c, onChange }: { c: StoryClient; onChange: (fn: (c: StoryClient) => StoryClient) => void }) {
  const t = c.testimonial ?? {};
  const set = (patch: Partial<NonNullable<StoryClient['testimonial']>>) => onChange((x) => ({ ...x, testimonial: { ...(x.testimonial ?? {}), ...patch } }));
  return (
    <>
      {/* Nov 9, 2026: the video first — with a short line it is a card in «عملاؤنا يحكون» */}
      <OneMedia label="1. فيديو العميل وهو بيحكي (رأيه بالفيديو)" kind="video" value={t.item} onChange={(it) => set({ item: it })} />
      <LsField label="2. جملة قصيرة تظهر على الفيديو (سطر واحد)" long value={t.quote} onChange={(v) => set({ quote: v })} ph="مثلاً: من أول شهر صار عنا طلبات أكثر من قدرتنا" phEn="From the first month…" />
      <LsField label="3. اسم الشخص اللي بيحكي" value={t.name} onChange={(v) => set({ name: v })} ph="الاسم" phEn="Name" />
      <LsField label="4. منصبه" value={t.role} onChange={(v) => set({ role: v })} ph="مثلاً: المدير التنفيذي" phEn="CEO" />
      <p className="le-hint" style={{ marginTop: 6 }}>اسم العميل (الشركة) هو الاسم اللي فوق. الفيديو + الجملة = كارد بقسم «عملاؤنا يحكون»: بيظهر بصفحة «أعمالنا» لحاله، وبالرئيسية لما تفعّل «يظهر بالرئيسية» له من «تعديل الموقع» ← قسم «عملاؤنا يحكون».</p>
    </>
  );
}

export function StoryPart({ c, onChange }: { c: StoryClient; onChange: (fn: (c: StoryClient) => StoryClient) => void }) {
  const st = c.story ?? {};
  const set = (patch: Partial<NonNullable<StoryClient['story']>>) => onChange((x) => ({ ...x, story: { ...(x.story ?? {}), ...patch } }));
  const results = st.results ?? [];
  const setRow = (k: string, patch: Partial<Metric>) => set({ results: results.map((m) => (m._key === k ? { ...m, ...patch } : m)) });
  return (
    <>
      <LsField label="التحدي: شو كانت المشكلة؟" long value={st.challenge} onChange={(v) => set({ challenge: v })} ph="مثلاً: متابعين كثير بس مبيعات قليلة…" />
      <LsField label="الحل: شو عملتوا؟" long value={st.solution} onChange={(v) => set({ solution: v })} ph="كل خطوة بسطر" />
      <div className="sm-f"><span>النتائج بالأرقام</span></div>
      <div className="sm-res">
        {results.map((m) => (
          <div key={m._key} className="sm-res__row">
            <input className="inp sm-res__v" dir="ltr" placeholder="+120%" value={m.v?.ar ?? ''} aria-label="الرقم"
              onChange={(e) => setRow(m._key, { v: { _type: 'localeString', ar: e.target.value, en: e.target.value } })} />
            <input className="inp" dir="rtl" placeholder="مثلاً: زيادة المبيعات" value={m.l?.ar ?? ''} aria-label="الوصف"
              onChange={(e) => setRow(m._key, { l: { _type: 'localeString', ar: e.target.value, en: m.l?.en ?? '' } })} />
            <input className="inp" dir="ltr" placeholder="Sales growth (optional)" value={m.l?.en ?? ''} aria-label="الوصف بالإنجليزي"
              onChange={(e) => setRow(m._key, { l: { _type: 'localeString', ar: m.l?.ar ?? '', en: e.target.value } })} />
            <button type="button" className="sm-x sm-res__x" onClick={() => set({ results: results.filter((y) => y._key !== m._key) })} aria-label="حذف النتيجة"><IcTrash /></button>
          </div>
        ))}
        <button type="button" className="btn btn--soft" onClick={() => set({ results: [...results, { _key: newKey(), _type: 'metric', v: { _type: 'localeString', ar: '', en: '' }, l: { _type: 'localeString', ar: '', en: '' } }] })}><IcPlus /> أضف نتيجة</button>
      </div>
      <OneMedia label="صورة غلاف لصفحته (اختيارية)" kind="image" value={st.cover?.url ? { _key: 'cover', image: st.cover } : undefined}
        onChange={(it) => set({ cover: it?.image?.url ? { _type: 'image', url: it.image.url, width: it.image.width, height: it.image.height } : undefined })} />
    </>
  );
}

/** One picture or video (the testimonial video, the cover): pick/drop a file or paste one link — the same
 *  upload, link reading and on-device compression as «ضيف أعمال». */
function OneMedia({ label, kind, value, onChange }: { label: string; kind: 'video' | 'image'; value?: StoryItem; onChange: (it: StoryItem | undefined) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<Step | null | false>(false);
  const [err, setErr] = useState('');
  const [link, setLink] = useState('');
  const [over, setOver] = useState(false);
  async function go(work: (s: (x: Step) => void) => Promise<Imported>) {
    setErr(''); setBusy(null);
    try {
      const r = await work((x) => setBusy(x));
      if (r.folder) throw new Error('هذا رابط مجلد. حط رابط ملف واحد.');
      const it = asItems(r)[0];
      if (kind === 'image' && !it.image?.url) throw new Error('هون لازم صورة.');
      onChange(it); setLink('');
    } catch (e) { setErr((e as Error).message || 'ما زبط'); }
    setBusy(false);
  }
  const file = (f: File) => go((s) => {
    const video = f.type.startsWith('video/') || /\.(mov|mp4|m4v)$/i.test(f.name);
    return uploadFile(f, video ? 'story-video' : 'story-image', s).then((u) => ({ ...u, kind: video ? 'video' : 'image', source: 'upload' } as Imported));
  });
  const th = value ? thumbOf(value) : null;
  const src = value ? sourceOf(value) : 'link';
  return (
    <div className="sm-f">
      <span>{label}</span>
      {value ? (
        <div className="sm-one">
          <span className="sm-one__pic">{th ? <img src={th} alt="" /> : <span className={'sm-ph sm-ph--' + src}>{src === 'instagram' ? 'IG' : '▶'}</span>}</span>
          <span className="sm-one__t"><b>{SRC[src]}</b>{value.link && <a href={value.link} target="_blank" rel="noopener" dir="ltr">فتح الأصل ↗</a>}</span>
          <button type="button" className="btn btn--ghost" onClick={() => onChange(undefined)}><IcTrash /> شيل</button>
        </div>
      ) : (
        <div className={'sm-onebox' + (over ? ' is-over' : '')}
          onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true); } }} onDragLeave={() => setOver(false)}
          onDrop={(e) => { const f = e.dataTransfer.files?.[0]; if (!f) return; e.preventDefault(); setOver(false); file(f); }}>
          <button type="button" className="btn btn--soft" onClick={() => input.current?.click()} disabled={busy !== false}><IcImage /> {busy !== false ? stepText(busy) : kind === 'video' ? 'اختر فيديو' : 'اختر صورة'}</button>
          {busy && typeof busy.pct === 'number' && <i className="sm-bar"><i style={{ width: busy.pct + '%' }} /></i>}
          <div className="row2 linkrow">
            <input type="url" className="inp" dir="ltr" placeholder={kind === 'video' ? 'أو الصق رابط (يوتيوب، إنستغرام، فيسبوك، درايف)' : 'أو الصق رابط صورة (درايف…)'} value={link} disabled={busy !== false}
              onChange={(e) => setLink(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && link.trim()) { e.preventDefault(); go((s) => importLink(link.trim(), 'story', s)); } }}
              onPaste={(e) => { const u = splitLinks(e.clipboardData.getData('text'))[0]; if (u && !link.trim()) { e.preventDefault(); go((s) => importLink(u, 'story', s)); } }}
              aria-label={label + ' — رابط'} />
            {link.trim() && <button type="button" className="btn btn--soft" onClick={() => go((s) => importLink(link.trim(), 'story', s))} disabled={busy !== false}>استخدم</button>}
          </div>
          {err && <span className="err">{err}</span>}
          <input ref={input} type="file" hidden accept={kind === 'video' ? 'video/*' : 'image/*'} onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) file(f); }} />
        </div>
      )}
    </div>
  );
}

export function LogoBox({ c, onChange }: { c: StoryClient; onChange: (fn: (c: StoryClient) => StoryClient) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<Step | null | false>(false);
  const [err, setErr] = useState('');
  const [link, setLink] = useState('');
  const [over, setOver] = useState(false);
  const set = (u: { url?: string; width?: number; height?: number }) => onChange((x) => ({ ...x, logo: { ...(x.logo ?? {}), _type: 'image', url: u.url, width: u.width, height: u.height } }));
  async function go(work: () => Promise<{ url?: string; width?: number; height?: number; kind?: string }>) {
    setErr(''); setBusy(null);
    try { const u = await work(); if (u.kind && u.kind !== 'image') throw new Error('الشعار لازم يكون صورة'); set(u); setLink(''); } catch (e) { setErr((e as Error).message); }
    setBusy(false);
  }
  return (
    <div className="sm-f">
      <span>الشعار <small>(مربع، بيظهر داخل الدائرة)</small></span>
      <div className={'sm-logobox' + (over ? ' is-over' : '')}
        onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true); } }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { const f = e.dataTransfer.files?.[0]; if (!f) return; e.preventDefault(); setOver(false); go(() => uploadFile(f, 'logo')); }}>
        <button type="button" className="sm-logo sm-logo--lg" onClick={() => input.current?.click()} aria-label="اختيار الشعار">
          {c.logo?.url ? <img src={logoThumb(c.logo.url)} alt="" /> : <span>+</span>}
        </button>
        <div className="sm-logobox__r">
          <button type="button" className="btn btn--soft" onClick={() => input.current?.click()} disabled={busy !== false}>{busy !== false ? stepText(busy) : c.logo?.url ? 'تغيير الشعار' : 'اختر الشعار'}</button>
          <div className="row2 linkrow">
            <input type="url" className="inp" dir="ltr" placeholder="أو الصق رابط صورة (Drive…)" value={link} onChange={(e) => setLink(e.target.value)} disabled={busy !== false}
              onKeyDown={(e) => { if (e.key === 'Enter' && link.trim()) { e.preventDefault(); go(() => importLink(link.trim(), 'logo')); } }} aria-label="رابط الشعار" />
            {link.trim() && <button type="button" className="btn btn--soft" onClick={() => go(() => importLink(link.trim(), 'logo'))} disabled={busy !== false}>استخدم</button>}
          </div>
          {err && <span className="err">{err}</span>}
        </div>
        <input ref={input} type="file" hidden accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) go(() => uploadFile(f, 'logo')); }} />
      </div>
    </div>
  );
}

/** A sortable block; `whole` = the whole block is the drag handle (work cards), else a ⋮⋮ handle is passed in. */
export function Sortable({ id, className, whole, children, ...rest }: { id: string; className: string; whole?: boolean; children: (handle: React.ReactNode) => React.ReactNode; 'data-open'?: boolean }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style: React.CSSProperties = { transform: CSS.Transform.toString(transform), transition, zIndex: isDragging ? 5 : undefined, position: 'relative' };
  const handle = whole ? null : (
    <button type="button" className="handle" ref={setActivatorNodeRef} {...attributes} {...listeners} aria-label="اسحب لتغيير الترتيب" title="اسحب لتغيير الترتيب"><IcGrip /></button>
  );
  return (
    <div ref={setNodeRef} style={style} className={className + (isDragging ? ' is-drag' : '')} {...rest} {...(whole ? { ...attributes, ...listeners } : {})}>
      {children(handle)}
    </div>
  );
}
