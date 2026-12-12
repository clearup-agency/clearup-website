'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { DndContext, KeyboardSensor, PointerSensor, TouchSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { newKey } from '@/admin/content';
import { linkSource, splitLinks } from '@/lib/links';
import { importLink, uploadFile, type Imported, type Step } from './upload';
import { IcPlus } from './icons';
import { arNum, asItems, hasStory, hasTestimonial, logoThumb, nm, type Job, type StoryClient, type StoryItem } from './StoriesManager.shared';
import { ClientEditor } from './StoriesManager.editor';
import { Sortable } from './StoriesManager.parts';

export type { Metric, StoryClient, StoryItem } from './StoriesManager.shared';
export { hasStory, hasTestimonial, slugFor, sourceOf, thumbOf } from './StoriesManager.shared';
export { fmtSize } from './upload';

/* «أعمال العملاء (ستوري)» — the simple manager (one screen, phone first):
   «+ عميل جديد» → name + logo → one big «ضيف أعمال» box: drop/pick files, or paste links (several at once, any
   source: YouTube, Instagram, Google Drive file/folder). Each work is a card with a thumbnail and where it came
   from; drag to reorder, × to delete. Big videos are compressed on this device first (no 100 MB limit).
   Works on the section's `clients` array exactly as stored (schema unchanged; `source` is an optional extra). */

export default function StoriesManager({ value, onChange, title, focus }: { value: StoryClient[] | undefined; onChange: (v: StoryClient[]) => void; title?: string; focus?: string | null }) {
  const clients: StoryClient[] = Array.isArray(value) ? value : [];
  // the latest list, for imports that finish later (they add to whatever the list is by then)
  const latest = useRef(clients);
  const changeRef = useRef(onChange);
  useLayoutEffect(() => { latest.current = clients; changeRef.current = onChange; });
  const apply = (fn: (c: StoryClient[]) => StoryClient[]) => { const next = fn(latest.current); latest.current = next; changeRef.current(next); };
  const [open, setOpen] = useState<string | null>(null);
  // a click on a client's part in the preview (a testimonial card, a story ring) opens that client here
  const focusKey = (() => { const m = /^clients\.(\d+)/.exec(focus ?? ''); return m ? clients[Number(m[1])]?._key ?? null : null; })();
  const [seenFocus, setSeenFocus] = useState<string | null>(null);
  if (focusKey && focusKey !== seenFocus) { setSeenFocus(focusKey); setOpen(focusKey); }
  const [jobs, setJobs] = useState<Job[]>([]);
  const order = useRef(new Map<string, { batch: string; idx: number }>());
  const [ask, setAsk] = useState<null | { kind: 'client'; c: StoryClient }>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const setClient = (key: string, fn: (c: StoryClient) => StoryClient) => apply((cs) => cs.map((c) => (c._key === key ? fn(c) : c)));
  function addClient() {
    const c: StoryClient = { _key: newKey(), _type: 'storyClient', name: { _type: 'localeString', ar: '', en: '' }, items: [] };
    apply((cs) => [...cs, c]);
    setOpen(c._key);
    setTimeout(() => document.getElementById('cname-' + c._key)?.focus(), 60);
  }
  function onClientsDrag(e: DragEndEvent) {
    if (!e.over || e.active.id === e.over.id) return;
    apply((cs) => { const a = cs.findIndex((c) => c._key === e.active.id); const b = cs.findIndex((c) => c._key === e.over!.id); return a < 0 || b < 0 ? cs : arrayMove(cs, a, b); });
  }

  // ——— adding works (files or links), several at a time, each with its own progress card ———
  const patchJob = (id: string, p: Partial<Job>) => setJobs((js) => js.map((j) => (j.id === id ? { ...j, ...p } : j)));
  function insert(clientKey: string, batch: string, idx: number, items: StoryItem[]) {
    items.forEach((it, k) => order.current.set(it._key, { batch, idx: idx + k / 100 }));
    setClient(clientKey, (c) => {
      const list = [...(c.items ?? [])];
      // keep the order things were pasted/picked in, even when a later one finishes first
      let at = list.length;
      for (let i = list.length - 1; i >= 0; i--) {
        const o = order.current.get(list[i]._key);
        if (o?.batch === batch && o.idx > idx) at = i; else if (o?.batch === batch) break;
      }
      list.splice(at, 0, ...items);
      return { ...c, items: list };
    });
  }
  async function runJob(job: Job, work: (onStep: (s: Step) => void) => Promise<Imported>) {
    setJobs((js) => [...js.filter((j) => j.id !== job.id), { ...job, step: null, error: undefined }]);
    try {
      const r = await work((s) => patchJob(job.id, { step: s }));
      if (r.folder) {
        // a Drive folder: each file is its own job, in the folder's order
        setJobs((js) => js.filter((j) => j.id !== job.id));
        await pool(r.folder.map((f, k) => () => runJob({ ...job, id: newKey(), idx: job.idx + (k + 1) / 1000, label: f.name || 'ملف من المجلد', source: 'drive' }, (s) => importLink(f.url, 'story', s))), 2);
        return;
      }
      insert(job.client, job.batch, job.idx, asItems(r));
      setJobs((js) => js.filter((j) => j.id !== job.id));
    } catch (e) {
      patchJob(job.id, { error: (e as Error).message || 'ما زبط', retry: () => runJob(job, work) });
    }
  }
  function addFiles(clientKey: string, list: FileList | File[] | null) {
    const files = Array.from(list ?? []).filter((f) => f.type.startsWith('image/') || f.type.startsWith('video/') || /\.(mov|mp4|m4v|heic|jpe?g|png|webp)$/i.test(f.name));
    if (!files.length) return;
    const batch = newKey();
    pool(files.map((file, i) => () => runJob(
      { id: newKey(), client: clientKey, batch, idx: i, label: file.name, source: 'upload', step: null },
      async (onStep) => {
        const video = file.type.startsWith('video/') || /\.(mov|mp4|m4v)$/i.test(file.name);
        const u = await uploadFile(file, video ? 'story-video' : 'story-image', onStep);
        return { ...u, kind: video ? 'video' : 'image', source: 'upload' } as Imported;
      })), 2);
  }
  function addLinks(clientKey: string, text: string): number {
    const urls = splitLinks(text);
    const batch = newKey();
    pool(urls.map((u, i) => () => {
      const s = linkSource(u);
      return runJob({ id: newKey(), client: clientKey, batch, idx: i, label: u.replace(/^https:\/\/(www\.)?/, '').slice(0, 60), source: s.startsWith('drive') ? 'drive' : s === 'unknown' || s === 'direct' ? 'link' : s, step: null }, (onStep) => importLink(u, 'story', onStep));
    }), 3);
    return urls.length;
  }

  return (
    <div className="sm">
      <div className="sm-head">
        <div>
          <h2 className="sm-h">{title ?? 'العملاء'}</h2>
          <p className="sm-sub">{clients.length ? `${arNum(clients.length)} ${clients.length === 1 ? 'عميل' : 'عملاء'} · اسحب من النقاط لتغيير الترتيب` : 'ما في عملاء لسا. ابدأ بأول عميل.'}</p>
        </div>
        <button type="button" className="btn btn--lg sm-new" onClick={addClient}><IcPlus /> عميل جديد</button>
      </div>

      <DndContext id="sm-clients" sensors={sensors} collisionDetection={closestCenter} onDragEnd={onClientsDrag}>
        <SortableContext items={clients.map((c) => c._key)} strategy={verticalListSortingStrategy}>
          <div className="sm-list">
            {clients.map((c, i) => (
              <Sortable key={c._key} id={c._key} className="sm-client" data-open={open === c._key || undefined}>
                {(handle) => (
                  <>
                    <div className="sm-row" data-path={`clients.${i}`}>
                      {handle}
                      <button type="button" className="sm-row__main" onClick={() => setOpen(open === c._key ? null : c._key)} aria-expanded={open === c._key}>
                        <span className="sm-logo">{c.logo?.url ? <img src={logoThumb(c.logo.url)} alt="" /> : <span>{nm(c).slice(0, 1) || arNum(i + 1)}</span>}</span>
                        <span className="sm-row__t">
                          <b>{nm(c) || 'عميل بدون اسم'}</b>
                          <small>{arNum(c.items?.length ?? 0)} {(c.items?.length ?? 0) === 1 ? 'عمل' : 'أعمال'}{hasTestimonial(c) ? ' · رأي ✓' : ''}{hasStory(c) ? ' · قصة ✓' : ''}{jobs.some((j) => j.client === c._key && !j.error) ? ' · جارٍ الإضافة…' : ''}{!c.logo?.url ? ' · بدون شعار' : ''}</small>
                        </span>
                        <span className="sm-row__go" aria-hidden="true">{open === c._key ? 'إغلاق' : 'تعديل'}</span>
                      </button>
                    </div>
                    {open === c._key && (
                      <ClientEditor c={c} jobs={jobs.filter((j) => j.client === c._key)} sensors={sensors}
                        onChange={(fn) => setClient(c._key, fn)}
                        onFiles={(f) => addFiles(c._key, f)} onLinks={(t) => addLinks(c._key, t)}
                        onDismiss={(id) => setJobs((js) => js.filter((j) => j.id !== id))}
                        onDelete={() => setAsk({ kind: 'client', c })} />
                    )}
                  </>
                )}
              </Sortable>
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {clients.length > 0 && <button type="button" className="btn btn--soft btn--block sm-new2" onClick={addClient}><IcPlus /> عميل جديد</button>}

      {ask && (
        <div className="modal" onClick={() => setAsk(null)}>
          <div className="modal__box" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <h2>حذف «{nm(ask.c) || 'هذا العميل'}» وكل أعماله ورأيه وقصته؟</h2>
            <p>بيختفي من الموقع بعد «حفظ ونشر».</p>
            <div className="modal__acts">
              <button type="button" className="btn btn--danger" autoFocus onClick={() => { const k = ask.c._key; setAsk(null); apply((cs) => cs.filter((x) => x._key !== k)); }}>نعم، احذف</button>
              <button type="button" className="btn btn--ghost" onClick={() => setAsk(null)}>إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** runs jobs with at most `n` at a time */
async function pool(fns: (() => Promise<unknown>)[], n: number) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, fns.length) }, async () => { while (i < fns.length) { const f = fns[i++]; await f().catch(() => {}); } }));
}
