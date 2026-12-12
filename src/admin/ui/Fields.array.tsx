'use client';
import { useRef, useState } from 'react';
import type { Field } from '@/admin/content';
import { emptyValue, newKey, sectionLabel } from '@/admin/content';
import { fmtSize, importLink, uploadFile } from './upload';
import { IcDown, IcEye, IcEyeOff, IcGrip, IcPlus, IcTrash, IcUp } from './icons';
import { DndContext, KeyboardSensor, PointerSensor, TouchSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { FieldList, Input } from './Fields';
import { MediaInput } from './Fields.media';
import { join, type Lang, type P } from './Fields.shared';

export function ArrayInput({ f, value, onChange, lang, path }: P) {
  const items: any[] = Array.isArray(value) ? value : [];
  const member = f.of?.[0] ?? { type: 'string', name: 'item' };
  const set = (next: any[]) => onChange(next);
  const move = (i: number, d: number) => { const n = [...items]; const [x] = n.splice(i, 1); n.splice(i + d, 0, x); set(n); };
  const del = (i: number) => set(items.filter((_, j) => j !== i));
  const add = () => {
    let item: any;
    if (member.type === 'object') item = { _key: newKey(), _type: member.name, ...(emptyValue(member) as object) };
    else if (member.type === 'localeString' || member.type === 'localeText') item = { _key: newKey(), _type: member.type, ar: '', en: '' };
    else if (member.type === 'image') item = { _key: newKey(), _type: 'image' };
    else item = '';
    set([...items, item]);
  };
  const simple = member.type === 'localeString' || member.type === 'localeText' || member.type === 'string';
  // a list whose lines can be hidden from visitors without deleting them (👁, the strip's client names — Nov 9, 2026)
  const hideable = !!f.options?.hideable && (member.type === 'localeString' || member.type === 'localeText');
  const addLabel = 'إضافة ' + (member.title || (member.type === 'image' ? 'صورة' : simple ? 'سطر' : 'عنصر'));
  // drag & drop to reorder (by the handle; the ↑ ↓ buttons and the keyboard still work)
  const ids = items.map((it, i) => String(it?._key ?? `i${i}`));
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }), useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 6 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const onDragEnd = (e: DragEndEvent) => {
    if (!e.over || e.active.id === e.over.id) return;
    const from = ids.indexOf(String(e.active.id)), to = ids.indexOf(String(e.over.id));
    if (from < 0 || to < 0) return;
    set(arrayMove(items, from, to));
  };
  return (
    <div className="arr">
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          {items.map((it, i) => (
            <SortRow key={ids[i]} id={ids[i]}>
              {(handle) => simple ? (
                <div className={'simple' + (hideable && it?.hidden ? ' is-off' : '')} data-path={join(path, i)}>
                  {handle}
                  <div style={{ flex: 1 }}>
                    <Input f={{ ...member, name: f.name + i }} value={it} lang={lang} path={join(path, i)} id={`${path}-${i}`} onChange={(x) => set(items.map((y, j) => (j === i ? (member.type === 'string' ? x : { ...x, _key: it?._key ?? newKey(), ...(it?.hidden ? { hidden: true } : {}) }) : y)))} />
                    {hideable && it?.hidden && <span className="tag tag--off">مخفي عن الزوار</span>}
                  </div>
                  {hideable && <HideButton off={!!it?.hidden} label={itemText(it, lang)} onToggle={() => set(items.map((y, j) => (j === i ? hideToggled(y) : y)))} />}
                  <ItemButtons i={i} n={items.length} move={move} del={del} />
                </div>
              ) : (
                <details className="item" data-path={join(path, i)}>
                  <summary>
                    {handle}
                    <span className="item__n">{i + 1}</span>
                    <span className="item__t">{itemTitle(it, member, lang) || `${member.title || 'عنصر'} ${i + 1}`}</span>
                    {it?.hide === true && <span className="tag tag--off">مخفي</span>}
                    <ItemButtons i={i} n={items.length} move={move} del={del} />
                  </summary>
                  <div className="item__body">
                    {member.type === 'image'
                      ? <MediaInput f={member} value={it} lang={lang} path={join(path, i)} onChange={(x) => set(items.map((y, j) => (j === i ? { ...(x ?? { _type: 'image' }), _key: it?._key ?? newKey() } : y)))} />
                      : <FieldList fields={member.fields ?? []} value={it} lang={lang} path={join(path, i)} onChange={(x) => set(items.map((y, j) => (j === i ? x : y)))} />}
                  </div>
                </details>
              )}
            </SortRow>
          ))}
        </SortableContext>
      </DndContext>
      <button type="button" className="add" onClick={add}><IcPlus /> {addLabel}</button>
      {f.options?.bulk === 'story' && <StoryBulk member={member} items={items} set={set} />}
    </div>
  );
}

/** Under a client's works: add several at once — a pasted link (Google Drive file or whole public folder,
 *  YouTube, Instagram) or several files picked together. Drive files are imported once into Cloudinary,
 *  compressed on the way in; a public Instagram reel/post is copied the same way (link kept); YouTube stays a link. */
function StoryBulk({ member, items, set }: { member: Field; items: any[]; set: (next: any[]) => void }) {
  const [link, setLink] = useState('');
  const [busy, setBusy] = useState('');
  const [err, setErr] = useState('');
  const [done, setDone] = useState<{ n: number; before: number; after: number } | null>(null);
  const files = useRef<HTMLInputElement>(null);
  const blank = () => ({ _key: newKey(), _type: member.name, ...(emptyValue(member) as object) });
  // an Instagram post copied into Cloudinary keeps its link too (where it came from); the copy is what plays
  const asItem = (r: { url?: string; kind?: string; link?: string; width?: number; height?: number }) =>
    r.kind === 'embed' ? { ...blank(), link: r.link }
      : r.kind === 'video' ? { ...blank(), video: { _type: 'file', url: r.url }, ...(r.link ? { link: r.link } : {}) }
        : { ...blank(), image: { _type: 'image', url: r.url, width: r.width, height: r.height }, ...(r.link ? { link: r.link } : {}) };
  async function run(jobs: (() => Promise<{ item: any; before?: number; after?: number | null }>)[]) {
    setErr(''); setDone(null);
    let acc = [...items]; let before = 0; let after = 0; let n = 0;
    for (let i = 0; i < jobs.length; i++) {
      setBusy(`${i + 1} / ${jobs.length}`);
      try {
        const r = await jobs[i]();
        acc = [...acc, r.item]; set(acc); n++;
        before += r.before ?? 0; after += r.after ?? 0;
      } catch (e) {
        setErr((jobs.length > 1 ? `الملف ${i + 1}: ` : '') + (e as Error).message);
      }
    }
    setBusy('');
    if (n && before) setDone({ n, before, after });
  }
  async function fromLink() {
    const u = link.trim();
    if (!u) return;
    setBusy('…'); setErr('');
    try {
      const r = await importLink(u, 'story');
      if (r.items) {
        await run(r.items.map((x) => async () => ({ item: asItem(x), before: x.before, after: x.after })));
      } else if (r.folder) {
        await run(r.folder.map((f) => async () => { const x = await importLink(f.url, 'story'); return { item: asItem(x), before: x.before, after: x.after }; }));
      } else {
        await run([async () => ({ item: asItem(r), before: r.before, after: r.after })]);
      }
      setLink('');
    } catch (e) {
      setErr((e as Error).message); setBusy('');
    }
  }
  async function fromFiles(list: FileList | null) {
    const arr = Array.from(list ?? []).filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/'));
    if (!arr.length) return;
    await run(arr.map((file) => async () => {
      const video = file.type.startsWith('video/');
      const u = await uploadFile(file, video ? 'story-video' : 'story-image');
      return { item: asItem({ ...u, kind: video ? 'video' : 'image' }), before: u.before, after: u.after };
    }));
    if (files.current) files.current.value = '';
  }
  return (
    <div className="bulk">
      <p className="bulk__t">إضافة أعمال بسرعة</p>
      <div className="row2 linkrow">
        <input type="url" className="inp" dir="ltr" placeholder="رابط Google Drive (ملف أو مجلد) أو YouTube أو Instagram أو Facebook" value={link}
          onChange={(e) => setLink(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); fromLink(); } }} disabled={!!busy} aria-label="رابط الأعمال" />
        <button type="button" className="btn btn--soft" onClick={fromLink} disabled={!!busy || !link.trim()}>إضافة من رابط</button>
      </div>
      <div className="row2">
        <button type="button" className="btn btn--ghost" onClick={() => files.current?.click()} disabled={!!busy}>رفع عدة صور / فيديوهات</button>
        <input ref={files} type="file" hidden multiple accept="image/png,image/jpeg,image/webp,video/mp4,video/quicktime" onChange={(e) => fromFiles(e.target.files)} />
      </div>
      {busy && <span className="desc">جارٍ الاستيراد والضغط… {busy}</span>}
      {err && <span className="err">{err}</span>}
      {done && <span className="desc ok">أُضيف {done.n} — الحجم بعد الضغط: <bdi dir="ltr">{fmtSize(done.before)} → {fmtSize(done.after)}</bdi></span>}
      <span className="desc">مجلد Drive يجب أن يكون «أي شخص لديه الرابط». الصور تُضغط إلى 1080×1920 والفيديو إلى 720p. ريلز إنستغرام العامة تُنسخ وتُضغط مثلها فتعمل بملء الشاشة؛ يوتيوب يُعرض من مصدره.</span>
    </div>
  );
}

/** One draggable row of a list; `children` gets the drag handle to place where it fits. */
function SortRow({ id, children }: { id: string; children: (handle: React.ReactNode) => React.ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id });
  const style: React.CSSProperties = { transform: CSS.Transform.toString(transform), transition, position: 'relative', zIndex: isDragging ? 5 : undefined, opacity: isDragging ? 0.85 : undefined };
  const handle = (
    <button type="button" className="icon-btn grip" ref={setActivatorNodeRef} {...attributes} {...listeners} aria-label="اسحب لتغيير الترتيب" title="اسحب لتغيير الترتيب" onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
      <IcGrip />
    </button>
  );
  return <div ref={setNodeRef} style={style} className={isDragging ? 'sort-row is-drag' : 'sort-row'}>{children(handle)}</div>;
}

function itemTitle(it: any, member: Field, lang: Lang): string {
  if (!it || typeof it !== 'object') return '';
  if (member.type === 'image') return it.url ? decodeURIComponent(String(it.url).split('/').pop() || '') : '';
  const fromLang = (v: any) => (v && typeof v === 'object' && !Array.isArray(v) ? String(v[lang] || v.ar || '') : typeof v === 'string' ? v : '');
  for (const f of member.fields ?? []) {
    if (f.type === 'localeString' || f.type === 'string') { const t = fromLang(it[f.name]).trim(); if (t) return t; }
  }
  return sectionLabel(it);
}

/** A line of a hideable list, hidden ⇄ shown («hidden: true» on the line; nothing is deleted). */
function hideToggled(y: any): any {
  if (!y || typeof y !== 'object') return y;
  const { hidden, ...rest } = y;
  return hidden ? rest : { ...rest, hidden: true };
}
const itemText = (it: any, lang: Lang) => (it && typeof it === 'object' ? String(it[lang] || it.ar || '').trim() : '');

function HideButton({ off, label, onToggle }: { off: boolean; label: string; onToggle: () => void }) {
  return (
    <button type="button" className={'icon-btn' + (off ? ' is-off' : '')} onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggle(); }}
      aria-pressed={!off} aria-label={off ? `إظهار ${label}` : `إخفاء ${label}`} title={off ? 'مخفي عن الزوار — اضغط للإظهار' : 'ظاهر — اضغط للإخفاء (بدون حذف)'}>
      {off ? <IcEyeOff /> : <IcEye />}
    </button>
  );
}

function ItemButtons({ i, n, move, del }: { i: number; n: number; move: (i: number, d: number) => void; del: (i: number) => void }) {
  const stop = (fn: () => void) => (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); fn(); };
  return (
    <span style={{ display: 'flex', flex: 'none' }}>
      <button type="button" className="icon-btn" disabled={i === 0} onClick={stop(() => move(i, -1))} aria-label="للأعلى"><IcUp /></button>
      <button type="button" className="icon-btn" disabled={i === n - 1} onClick={stop(() => move(i, 1))} aria-label="للأسفل"><IcDown /></button>
      <button type="button" className="icon-btn danger" onClick={stop(() => del(i))} aria-label="حذف"><IcTrash /></button>
    </span>
  );
}
