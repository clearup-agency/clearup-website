'use client';
import { useRef, useState } from 'react';
import { DndContext, closestCenter, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy } from '@dnd-kit/sortable';
import { splitLinks } from '@/lib/links';
import { stepText } from './upload';
import { IcImage, IcTrash } from './icons';
import { SRC, arNum, hasStory, hasTestimonial, type Job, type StoryClient } from './StoriesManager.shared';
import { LogoBox, PageLink, Part, Sortable, StoryPart, TestimonialPart, WorkCard, WorkSheet } from './StoriesManager.parts';

export function ClientEditor({ c, jobs, sensors, onChange, onFiles, onLinks, onDismiss, onDelete }: {
  c: StoryClient; jobs: Job[]; sensors: ReturnType<typeof useSensors>; onChange: (fn: (c: StoryClient) => StoryClient) => void;
  onFiles: (f: FileList | File[] | null) => void; onLinks: (t: string) => number; onDismiss: (id: string) => void; onDelete: () => void;
}) {
  const items = c.items ?? [];
  const [text, setText] = useState('');
  const [over, setOver] = useState(false);
  const [note, setNote] = useState('');
  const [edit, setEdit] = useState<string | null>(null);
  const files = useRef<HTMLInputElement>(null);
  const found = splitLinks(text);
  function onItemsDrag(e: DragEndEvent) {
    if (!e.over || e.active.id === e.over.id) return;
    onChange((x) => { const l = x.items ?? []; const a = l.findIndex((i) => i._key === e.active.id); const b = l.findIndex((i) => i._key === e.over!.id); return a < 0 || b < 0 ? x : { ...x, items: arrayMove(l, a, b) }; });
  }
  function submit(t = text) {
    const n = onLinks(t);
    if (!n) { setNote('ما لقينا رابط. الصق رابط يوتيوب أو إنستغرام أو فيسبوك أو Drive.'); return; }
    setNote(''); setText('');
  }
  const editing = items.find((i) => i._key === edit);
  return (
    <div className="sm-body">
      <div className="sm-grid2">
        <label className="sm-f"><span>اسم العميل</span>
          <input id={'cname-' + c._key} className="inp" dir="rtl" placeholder="مثلاً: مطعم السرايا" value={c.name?.ar ?? ''} onChange={(e) => onChange((x) => ({ ...x, name: { _type: 'localeString', ar: e.target.value, en: x.name?.en ?? '' } }))} />
        </label>
        <label className="sm-f"><span>الاسم بالإنجليزي <small>(اختياري)</small></span>
          <input className="inp" dir="ltr" placeholder="Saraya Restaurant" value={c.name?.en ?? ''} onChange={(e) => onChange((x) => ({ ...x, name: { _type: 'localeString', ar: x.name?.ar ?? '', en: e.target.value } }))} />
        </label>
      </div>

      <LogoBox c={c} onChange={onChange} />
      <PageLink c={c} />

      <Part n={1} title="الأعمال" hint="صور وفيديوهات من شغلكم. بتظهر بالستوري بالرئيسية." on={items.length > 0} onText={`${arNum(items.length)} ${items.length === 1 ? 'عمل' : 'أعمال'}`} open>
      <div className={'sm-drop' + (over ? ' is-over' : '')}
        onDragOver={(e) => { if (e.dataTransfer.types.includes('Files')) { e.preventDefault(); setOver(true); } }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { if (!e.dataTransfer.files?.length) return; e.preventDefault(); setOver(false); onFiles(e.dataTransfer.files); }}>
        <p className="sm-drop__t">ضيف أعمال</p>
        <button type="button" className="btn btn--lg" onClick={() => files.current?.click()}><IcImage /> اختر صور أو فيديوهات</button>
        <p className="sm-drop__or">أو اسحبها هنا · أو الصق روابط تحت</p>
        <textarea className="inp sm-links" dir="ltr" rows={4} value={text}
          placeholder={'الصق رابط أو أكثر (كل رابط بسطر)\nyoutube.com/shorts/…\ninstagram.com/reel/…\ndrive.google.com/…'}
          onChange={(e) => { setText(e.target.value); setNote(''); }}
          onPaste={(e) => { const t = e.clipboardData.getData('text'); if (splitLinks(t).length && !text.trim()) { e.preventDefault(); submit(t); } }}
          aria-label="روابط الأعمال" />
        {found.length > 0 && <button type="button" className="btn btn--soft btn--block" onClick={() => submit()}>أضف {found.length === 1 ? 'الرابط' : `${arNum(found.length)} روابط`}</button>}
        {note && <span className="err">{note}</span>}
        <p className="sm-drop__hint">بيقبل: يوتيوب وشورتس · ريلز وبوستات إنستغرام · فيديوهات وريلز فيسبوك العامة · ملف أو مجلد درايف (مشارك «أي شخص لديه الرابط») · صور وفيديوهات بأي حجم، الفيديو الكبير بينضغط لحاله.</p>
        <input ref={files} type="file" hidden multiple accept="image/*,video/*" onChange={(e) => { onFiles(e.target.files); e.target.value = ''; }} />
      </div>

      {(items.length > 0 || jobs.length > 0) && (
        <DndContext id={'sm-items-' + c._key} sensors={sensors} collisionDetection={closestCenter} onDragEnd={onItemsDrag}>
          <SortableContext items={items.map((i) => i._key)} strategy={rectSortingStrategy}>
            <div className="sm-works">
              {items.map((it, i) => (
                <Sortable key={it._key} id={it._key} className="sm-work" whole>
                  {() => <WorkCard it={it} n={i + 1} onOpen={() => setEdit(it._key)} onDelete={() => onChange((x) => ({ ...x, items: (x.items ?? []).filter((y) => y._key !== it._key) }))} />}
                </Sortable>
              ))}
              {jobs.map((j) => (
                <div key={j.id} className={'sm-work sm-job' + (j.error ? ' is-bad' : '')}>
                  <span className="sm-badge">{SRC[j.source] ?? 'رابط'}</span>
                  <div className="sm-job__in">
                    {j.error ? <><b>ما زبط</b><span>{j.error}</span></> : <><span className="sm-spin" aria-hidden="true" /><span>{stepText(j.step)}</span>{typeof j.step?.pct === 'number' && <i className="sm-bar"><i style={{ width: j.step.pct + '%' }} /></i>}</>}
                    <small dir="auto">{j.label}</small>
                    {j.error && <span className="sm-job__acts">{j.retry && <button type="button" className="btn btn--soft" onClick={j.retry}>جرّب ثاني</button>}<button type="button" className="btn btn--ghost" onClick={() => onDismiss(j.id)}>إخفاء</button></span>}
                  </div>
                </div>
              ))}
            </div>
          </SortableContext>
        </DndContext>
      )}
      {items.length > 1 && <p className="sm-tip">اسحب أي بطاقة لتغيير مكانها. اضغط عليها لإضافة وصف.</p>}
      </Part>

      <Part n={2} title="رأي العميل (فيديو)" hint="فيديو العميل وهو بيحكي + جملة قصيرة. بيظهر بقسم «عملاؤنا يحكون» وبصفحته." on={hasTestimonial(c)} open={hasTestimonial(c)}>
        <TestimonialPart c={c} onChange={onChange} />
      </Part>

      <Part n={3} title="قصة المشروع" hint="التحدي، شو عملتوا، والنتائج بالأرقام. بتظهر بصفحة العميل." on={hasStory(c)} open={hasStory(c)}>
        <StoryPart c={c} onChange={onChange} />
      </Part>

      <button type="button" className="sm-del" onClick={onDelete}><IcTrash /> حذف هذا العميل</button>

      {editing && <WorkSheet it={editing} onClose={() => setEdit(null)} onChange={(fn) => onChange((x) => ({ ...x, items: (x.items ?? []).map((y) => (y._key === editing._key ? fn(y) : y)) }))} />}
    </div>
  );
}
