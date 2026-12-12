'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef } from 'react';
import { DndContext, closestCenter, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { SectionRow } from '@/db/schema';
import { SCHEMA, SECTION_TYPES, sectionLabel, typeTitle, type Field } from '@/admin/content';
import { FieldList, type Lang } from './Fields';
import StoriesManager, { type StoryClient } from './StoriesManager';
import { IcBack, IcCopy, IcEye, IcEyeOff, IcGrip, IcPlus, IcTrash } from './icons';
import { CASE_TYPE, PAGE_IDS, PAGE_INFO } from '@/lib/pages';
import { same } from './LiveEditor.shared';

export function SectionList({ rows, cases, selected, sensors, onDragEnd, onSelect, onToggle, onDuplicate, onDelete, onAdd }: {
  rows: SectionRow[]; cases: boolean; selected: string | null; sensors: ReturnType<typeof useSensors>; onDragEnd: (e: DragEndEvent) => void;
  onSelect: (id: string) => void; onToggle: (s: SectionRow) => void; onDuplicate: (s: SectionRow) => void; onDelete: (s: SectionRow) => void;
  onAdd: () => void;
}) {
  const shown = rows.filter((s) => !s.hidden).length;
  return (
    <div className="le-pad">
      {cases
        ? <p className="le-hint">كل قصة = صفحة خاصة على <b>/work/…</b> وبطاقة في «أعمالنا» (والمميّزة في الرئيسية). اسحب <b>⋮⋮</b> للترتيب، 👁 للإظهار، ونسخ لتبدأ قصة جديدة من قصة جاهزة. أي نص بين [أقواس] ما بيظهر للزوار.</p>
        : <p className="le-hint">اضغط على <b>أي عنصر بالمعاينة</b> (عنوان، زر، صورة، رقم…) وبيفتح حقله هنا مباشرة. اسحب <b>⋮⋮</b> لتغيير الترتيب، و👁 للإظهار والإخفاء. Esc يرجعك خطوة.</p>}
      <div className="le-count">{rows.length} {cases ? 'قصص' : 'أقسام'} · {shown} ظاهرة</div>
      <DndContext id="le-sections" sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEnd}>
        <SortableContext items={rows.map((r) => r.id)} strategy={verticalListSortingStrategy}>
          <ol className="le-list">
            {rows.map((s, i) => (
              <ListRow key={s.id} s={s} i={i} active={s.id === selected} onSelect={() => onSelect(s.id)} onToggle={() => onToggle(s)} onDuplicate={() => onDuplicate(s)} onDelete={() => onDelete(s)} />
            ))}
          </ol>
        </SortableContext>
      </DndContext>
      <button className="add le-addbtn" onClick={onAdd}><IcPlus /> {cases ? 'إضافة قصة عميل' : 'إضافة قسم'}</button>
    </div>
  );
}

/** «إعدادات هذه الصفحة»: the page's own title, description and share image for Google / social apps. */
export function PageSettings({ page, value, lang, onChange }: {
  page: string; value: Record<string, unknown>; lang: Lang; onChange: (v: Record<string, unknown>, key: string) => void;
}) {
  const pmField = SCHEMA.settings.fields?.find((f) => f.name === 'pageMeta');
  const fields = pmField?.fields?.find((f) => f.name === page)?.fields ?? [];
  const all = (value.pageMeta ?? {}) as Record<string, Record<string, unknown>>;
  const mine = all[page] ?? {};
  if (!fields.length) return null;
  return (
    <div className="le-pad le-pad--top">
      <details className="card le-pagecfg">
        <summary>⚙ إعدادات هذه الصفحة <small>(العنوان والوصف في جوجل وصورة المشاركة)</small></summary>
        <p className="le-hint">فارغ = عنوان الموقع ووصفه العام. العنوان الظاهر في القائمة من «إعدادات الموقع» ← القائمة العلوية.</p>
        <FieldList fields={fields} value={mine} lang={lang}
          onChange={(v) => onChange({ ...value, pageMeta: { ...all, [page]: v } }, `pageMeta:${page}`)} />
      </details>
    </div>
  );
}

function ListRow({ s, i, active, onSelect, onToggle, onDuplicate, onDelete }: { s: SectionRow; i: number; active: boolean; onSelect: () => void; onToggle: () => void; onDuplicate: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging, setActivatorNodeRef } = useSortable({ id: s.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  const isCase = s.type === CASE_TYPE;
  const d = s.data as Record<string, any>;
  // a story's row shows the client's name, then its link; a section's row its kind, then its title
  const t = isCase ? (String(d.client?.ar || d.client?.en || '').trim() || 'قصة بدون اسم') : typeTitle(s.type);
  const label = isCase ? `/work/${String(d.slug ?? '')}/` + (d.featured ? ' · مميّزة' : '') : sectionLabel(s.data as Record<string, unknown>);
  return (
    <li ref={setNodeRef} style={style} className={'le-row' + (s.hidden ? ' is-hidden' : '') + (isDragging ? ' dragging' : '') + (active ? ' active' : '')} data-id={s.id}>
      <button type="button" className="handle" ref={setActivatorNodeRef} {...attributes} {...listeners} aria-label={`اسحب لتغيير ترتيب ${t}`}><IcGrip /></button>
      <button type="button" className="le-row__main" onClick={onSelect}>
        <span className="le-row__t"><span className="le-row__n">{i + 1}</span>{t}{s.hidden && <span className="tag tag--off">مخفي</span>}</span>
        {label && <span className="le-row__l">{label}</span>}
      </button>
      <button className="le-ib" onClick={onToggle} aria-label={s.hidden ? `إظهار ${t}` : `إخفاء ${t}`} title={s.hidden ? 'مخفي — اضغط للإظهار' : 'ظاهر — اضغط للإخفاء'} aria-pressed={!s.hidden}>{s.hidden ? <IcEyeOff /> : <IcEye />}</button>
      <button className="le-ib" onClick={onDuplicate} aria-label={`نسخ ${t}`} title="نسخ"><IcCopy /></button>
      <button className="le-ib danger" onClick={onDelete} aria-label={`حذف ${t}`} title="حذف"><IcTrash /></button>
    </li>
  );
}

/** Where you are, DevTools-style: الأقسام › الواجهة الرئيسية › الأرقام › 2 › الرقم — each step clickable; Esc goes up one. */
export function Crumbs({ root, section, trail, onRoot, onSection, onField }: {
  root: string; section: string | null; trail: { title: string; path: string; field?: unknown }[];
  onRoot: () => void; onSection: () => void; onField: (path: string) => void;
}) {
  return (
    <nav className="le-crumbs" aria-label="مكانك">
      <button type="button" onClick={onRoot}>{root}</button>
      {section && (<><span aria-hidden="true">›</span><button type="button" onClick={onSection} aria-current={trail.length ? undefined : 'location'}>{section}</button></>)}
      {trail.map((t, i) => (
        <span key={t.path} className="le-crumbs__s">
          <span aria-hidden="true">›</span>
          <button type="button" onClick={() => onField(t.path)} aria-current={i === trail.length - 1 ? 'location' : undefined}>{t.field ? t.title : '#' + t.title}</button>
        </span>
      ))}
      <span className="le-crumbs__esc" aria-hidden="true">Esc ↑</span>
    </nav>
  );
}

function grouped(fields: Field[], groups: { name: string; title: string }[]) {
  const names = groups.map((g) => g.name);
  const m = new Map<string, Field[]>();
  for (const f of fields) {
    if (f.name === 'hidden') continue;
    const g = f.group && names.includes(f.group) ? f.group : names[0] ?? 'content';
    m.set(g, [...(m.get(g) ?? []), f]);
  }
  return m;
}

/** The note on a section that shows another section's text: where the text lives, and that a change here
 *  changes it there too. */
export function sharedNote(src: SectionRow): string {
  const where = PAGE_NAMES[src.page || 'home'] ?? '';
  return `نفس المحتوى بكل الموقع: هذا القسم بيعرض نص «${typeTitle(src.type)}»${where ? ' من ' + where : ''}. أي تعديل هون بيتعدل هناك كمان. التصميم ومكان القسم خاصّين فيه.`;
}
const PAGE_NAMES: Record<string, string> = Object.fromEntries(PAGE_IDS.map((p) => [p, 'صفحة ' + PAGE_INFO[p].title]));

export function SectionEditor({ s, lang, shared, testimonials, focus, onBack, onChange, onToggle, onDuplicate, onDelete }: {
  s: SectionRow; lang: Lang; shared?: string; focus?: string | null; testimonials?: React.ReactNode; onBack: () => void; onChange: (data: Record<string, unknown>, key: string) => void;
  onToggle: () => void; onDuplicate: () => void; onDelete: () => void;
}) {
  const t = SECTION_TYPES[s.type];
  const groups = useMemo(() => {
    const g = t?.groups?.length ? t.groups : [{ name: 'content', title: 'المحتوى' }];
    // the stories section: the clients first (that's what is edited there), the titles after
    return s.type === 'clientStoriesSection' ? [...g].sort((a, b) => Number(b.name === 'media') - Number(a.name === 'media')) : g;
  }, [t, s.type]);
  const byGroup = useMemo(() => grouped(t?.fields ?? [], groups), [t, groups]);
  // one undo step per field while typing
  const onField = (data: Record<string, unknown>) => {
    const changed = Object.keys(data).find((k) => !same(data[k], (s.data as Record<string, unknown>)[k])) ?? '';
    onChange(data, `${s.id}:${changed}`);
  };
  return (
    <div className="le-pad le-ed">
      <button className="le-back" onClick={onBack}><IcBack /> كل الأقسام</button>
      <div className="le-edh">
        <h2>{t?.title ?? s.type}</h2>
        <div className="le-edh__acts">
          <label className="sw" title={s.hidden ? 'مخفي عن الزوار' : 'ظاهر للزوار'}>
            <input type="checkbox" checked={!s.hidden} onChange={onToggle} aria-label="إظهار هذا القسم على الموقع" />
            <span className="sw__t" /><span className="sw__l">{s.hidden ? 'مخفي' : 'ظاهر'}</span>
          </label>
          <button className="le-ib" onClick={onDuplicate} aria-label="نسخ القسم" title="نسخ"><IcCopy /></button>
          <button className="le-ib danger" onClick={onDelete} aria-label="حذف القسم" title="حذف"><IcTrash /></button>
        </div>
      </div>
      {shared && <p className="le-hint le-hint--box">🔗 {shared}</p>}
      {testimonials}
      {groups.map((g) => {
        // the testimonials' count, order and Home switches are edited in the videos card above (TestimonialsManager)
        const list = s.type === 'proofSection' ? byGroup.get(g.name)?.filter((f) => !['limit', 'order', 'onHome'].includes(f.name)) : byGroup.get(g.name);
        if (!list?.length) return null;
        if (s.type === 'clientStoriesSection' && g.name === 'media') {
          const d = s.data as Record<string, unknown>;
          return (
            <section className="card" key={g.name}>
              <FieldList fields={list.filter((f) => f.name === 'mirror')} value={s.data} lang={lang} onChange={onField} />
              {d.mirror ? <p className="le-hint">هذا القسم بيعرض نفس عملاء أول قسم ستوري (بالرئيسية).</p>
                : <StoriesManager value={d.clients as StoryClient[]} focus={focus} onChange={(clients) => onChange({ ...d, clients }, `${s.id}:clients`)} />}
              <p className="le-hint" style={{ marginTop: 12 }}>أسهل على الجوال: <Link href="/admin/stories/">افتح صفحة «العملاء» لحالها</Link>.</p>
            </section>
          );
        }
        const body = <FieldList fields={list} value={s.data} lang={lang} onChange={onField} />;
        return g.name === 'settings' || g.name === 'design'
          ? <details className="card" key={g.name}><summary>{g.name === 'design' ? '🎨 تصميم القسم (خلفية، مسافات، محاذاة)' : 'إعدادات متقدمة'}</summary>{body}</details>
          : <section className="card" key={g.name}><h2>{g.title}</h2>{body}</section>;
      })}
    </div>
  );
}

export function SettingsEditor({ value, lang, open, setOpen, onChange, onShow }: {
  value: Record<string, unknown>; lang: Lang; open: string; setOpen: (g: string) => void;
  onChange: (v: Record<string, unknown>, key: string) => void; onShow: (g: string) => void;
}) {
  const t = SCHEMA.settings;
  const byGroup = useMemo(() => grouped(t.fields ?? [], t.groups ?? []), [t]);
  const groups = t.groups ?? [];
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.querySelector(`[data-g="${open}"]`)?.scrollIntoView({ block: 'nearest' }); }, [open]);
  const onField = (data: Record<string, unknown>) => {
    const changed = Object.keys(data).find((k) => !same(data[k], value[k])) ?? '';
    onChange(data, `settings:${changed}`);
  };
  return (
    <div className="le-pad" ref={ref}>
      <p className="le-hint">الشعار والألوان والخطوط والحركة والتواصل والشات بوت والقائمة وأسفل الصفحة ومحركات البحث. كل تغيير بيبين بالمعاينة فوراً.</p>
      {groups.map((g) => {
        const list = byGroup.get(g.name);
        if (!list?.length) return null;
        return (
          <details className="card le-acc" key={g.name} data-g={g.name} open={open === g.name}
            onToggle={(e) => { if ((e.target as HTMLDetailsElement).open) { setOpen(g.name); if (g.name === 'header' || g.name === 'footer' || g.name === 'chatbot') onShow(g.name); } }}>
            <summary>{g.title}</summary>
            <FieldList fields={list} value={value} lang={lang} onChange={onField} />
          </details>
        );
      })}
    </div>
  );
}
